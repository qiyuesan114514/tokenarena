"use strict";
// UI 只读取当前局；打开、切槽、看属性不会改变商店或消耗随机数。
function sigCard(hero, run) {
  const sig = V4_SIGNATURES[hero.id], def = specialItems.get(sig.id) || w[sig.id];
  const special = def.type === "special", top = special ? SPECIAL_MAX_TIER : def.skillCap || MAX_TIER;
  const tier = run ? (special ? specialTier(run) : Math.max(0, ...run.kit.filter(k => k.id === sig.id).map(k => k.tier))) : 0;
  const mark = run ? tier ? " · " + mt[tier - 1] + " 阶" : " · 未装备" : special ? " · 自带，不占武器位" : " · 装备后生效";
  return `<div class="v4-sig">
    <div>${D(def.icon || def.id)}<div><b>${def.name} · ${sig.name}${mark}</b><span>${sig.skill}</span></div></div>
    <div${tier >= top ? ' class="unlocked"' : ""}>${D(def.evolvedIcon || "v4_evolve")}<div><b>${mt[top - 1]} 阶招式 · ${sig.evolution}</b><span>${sig.evolved}</span></div></div>
    </div>`;
}
function sigDialog(hero) {
  return `<section class="dialog v4-skills">${P("close","关闭","x")}<h2>${hero.name}</h2>${sigCard(hero)}
    <p>${initialSpecial(hero) ? "专属道具自带出场、不占武器格，去商店买同名卡最高升到 Ⅳ 阶" : "专属武器占 1 个武器格，开局能直接选，本角色商店里也会刷"}</p><button class="sub" data-action="close">返回选武器</button></section>`;
}
function affixLine(weapon) {
  const part = V4_AFFIX[weapon.affix];
  return part ? `<span class="v4-mod${part.curse ? " risk" : ""}">${D(part.curse ? "v4_curse" : "v4_traits")}
      <b>${part.name}</b>${part.text}</span>` : "";
}
function dealMods(choice) {
  return `<span class="effects">${choice.charges ? '<span class="good">零件 +' + choice.charges + '</span>' : ""}${lt(choice.mods || {})}</span>`;
}
function workshopButton(run) {
  const f = run.forge, event = f.event;
  return `<button class="sub v4-workshop" data-action="workshop" aria-haspopup="dialog" aria-label="${event ? "有新奇遇，" : ""}武器改造，零件 ${f.charges} 个"${event ? ' data-event="true"' : ""}>
    ${D(event ? "v4_event" : "v4_traits")}${event ? "奇遇" : "改造"}${f.charges ? " · " + f.charges : ""}</button>`;
}
function workshopView(run, slot) {
  const f = run.forge, event = f.event;
  const selected = run.kit[slot], old = V4_AFFIX[selected.affix], paid = !f.charges, price = forgeCost(run);
  return `<section class="dialog v4-forge" data-slot="${slot}">
  ${P("close", "返回商店", "x")}
  <header><h2>改造台</h2><button class="sub v5-plug" data-action="wire" data-i="${slot}">${run.synergy.wire ? "已接线" : "接线"}</button>${D("v4_chest")}<b>零件 ${f.charges}</b>${C(run.balance)}</header>
  ${event ? `<section class="v4-event">
    <div>${D("v4_event")}<b>${event.name}</b><small>只留这波 · 二选一，本局有效</small></div>
    <p>${event.text}</p>
    <div class="v4-choices">${event.choices.map((choice, i) => `<button data-action="deal" data-i="${i}" class="${i ? "risk" : ""}">
      ${i ? D("v4_curse") : ""}${choice.name}${dealMods(choice)}</button>`).join("")}</div>
  </section>` : ""}
  <section class="v4-forge-parts"><div class="v4-slots" role="group" aria-label="选择一把改造">
  ${run.kit.map((k, i) => `<button data-action="forgeSlot" aria-pressed="${slot === i}" aria-label="武器 ${i+1}，${weaponDisplayName(k)} ${mt[k.tier-1]}" data-i="${i}">${D(weaponArtId(k))}<span>${mt[k.tier-1]} ${V4_AFFIX[k.affix]?.name || ""}</span></button>`).join("")}
  </div>
  <div class="v4-quote"><b>${weaponDisplayName(selected)} ${mt[selected.tier-1]}</b><span>${old ? "替换「" + old.name + "」" : "加一条变异"} · ${paid ? C(price) : "消耗 1 零件"}</span></div>
  ${old ? affixLine(selected) : ""}
  <div class="v4-cards">${f.cards.map((id, i) => {
    const card = V4_AFFIX[id], same = id === selected.affix, broke = paid && run.balance < price;
    const preview = same ? null : tradePreview(run,"imprint",i,slot);
    return `<button class="${card.curse ? "risk" : ""}" data-i="${i}" title="${tradeSummary(preview)}" data-action="imprint" ${same || broke ? "disabled" : ""}>
      <b>${D(card.curse ? "v4_curse" : "v4_traits")}${card.curse ? "诅咒 · " : ""}${card.name}</b>
      <span>${card.text}</span>
      ${preview && (old || preview.confirm) ? `<small class="trade-affix">${[...preview.warnings,...preview.stats.map(s=>s.text),...preview.changes.filter(s=>!s.includes("零件")&&!s.includes("Token"))].join(" · ") || "属性不变"}</small>` : ""}
      <strong>${same ? "已装上" : broke ? "Token 不够" : old ? "替换" : "装上"}</strong></button>`;
  }).join("")}</div>
  </section>
  <details class="v4-forge-help"><summary>改造、合成和费用</summary>
  <p>每把武器只留 1 条改造词条，合成时保留主件词条，两把都有就返你 1 个零件，卖掉武器词条也会跟着没</p>
  <p>第 1 波白送 1 个零件，开箱还能接着拿，没零件也能直接花 Token 改（波次和改造次数越高越贵）</p></details>
  <button class="sub" data-action="close">返回商店</button></section>`;
}
function workshopReceipt(title, value, index) {
  return `<section class="dialog v4-skills">${P("close","关闭","x")}<h2>${title}</h2>${value}
   <button data-action="close" class="primary">返回商店</button>
   <button data-action="workshop" data-i="${index}" class="sub">继续改造</button></section>`;
}
// 结果另列，避免连续轻点同一位置，把下一批词条也买下。
function forgeInput(action, index) {
  if (Dt() !== "shop" || m.phase !== "shop") return;
  if (action === "workshop") return dt("workshop", workshopView(m, m.kit[index] ? index : 0));
  const root = T.querySelector(".v4-forge");
  if (!root || et !== "workshop") return;
  const slot = Number(root.dataset.slot);
  if (action === "forgeSlot" && m.kit[index]) {
    const top = T.scrollTop;
    const template = document.createElement("template");
    template.innerHTML = workshopView(m, index);
    patchStageNode(root, template.content.firstElementChild);
    T.scrollTop = top;
    return;
  }
  let receipt;
  if (action === "deal" && signDeal(m, index)) {
    const deal = m.forge.deals.at(-1);
    receipt = workshopReceipt(deal.choice.name, dealMods(deal.choice), slot);
  } else if (action === "imprint" && imprintWeapon(m, slot, index)) {
    const held = m.kit[slot];
    receipt = workshopReceipt("已装上 · " + V4_AFFIX[held.affix].name,
      `<p>${weaponDisplayName(held)} ${mt[held.tier-1]}</p>${affixLine(held)}`, slot);
  } else return;
  x.sfx("merge");
  syncStagePanel(fe(m));
  dt("forged", receipt);
}

// 融合卡沿用四选一的占位和点击入口；只有选择后才记入本局。
function duoChoice(run, id, index) {
  const card = DUO_TABLE[id], power = duoPower(run,id,run.wave+1);
  const copy = card.trigger + " → " + card.effect + "，" + power + " 伤害，冷却 " + card.cooldown + " 秒";
  return `<button class="rarity pick v5-duo" ${X(5)} data-action="choose" data-i="${index}" data-duo="${id}" ${comboBadge(run,{duo:id})} title="${copy}">
    <small class="tag">融合 · ${card.cores.join("＋")}</small>
    ${D(card.icon, "gem")}<h3>${card.name}</h3>
    <span>${card.trigger}<br>${card.effect}</span>
    <small>${power}${card.bursts ? " × 3" : ""} 伤害 · ${card.cooldown} 秒</small></button>`;
}
function wireView(run, slot, trigger) {
  const k = run.kit[slot], spec = WIRE_SKILLS[w[k.id].tag];
  return `<section class="dialog v4-forge v5-wire" data-slot="${slot}" data-trigger="${trigger}">
    ${P("close","关闭","x")}<h2>接线</h2>
    <p>挑个触发条件再绑把武器，完全免费，达成就能白嫖追加一招（整套装备限接一条）</p>
    <div class="v5-conditions">${Object.entries(WIRE_TRIGGERS).map(([key,cond]) =>
      `<button data-action="wireTrigger" data-v="${key}" aria-pressed="${key===trigger}">${cond.name}<small>×${cond.rate}</small></button>`).join("")}</div>
    <div class="v4-slots">${run.kit.map((wp,i)=>
      `<button data-action="wireSlot" aria-label="${weaponDisplayName(wp)} ${mt[wp.tier-1]}" data-i="${i}" aria-pressed="${i===slot}">
       ${D(weaponArtId(wp))}<span>${w[wp.id].tag} ${mt[wp.tier-1]}</span></button>`).join("")}</div>
    <div class="v5-preview"><b>${WIRE_TRIGGERS[trigger].name} → ${weaponDisplayName(k)} · ${spec.name}</b>
      <span>${spec.text}，${wirePower(run,k,trigger)} 伤害 · 冷却 ${WIRE_CD} 秒</span></div>
    <div class="v5-wire-actions"><button class="sub" data-action="workshop" data-i="${slot}">返回</button>
      <button class="sub" data-action="wireOff" ${run.synergy.wire ? "" : "disabled"}>断开</button>
      <button class="primary" data-action="wireSet">接通</button></div>
    <details class="v4-forge-help"><summary>倍率怎么算？</summary>
      <p>命中和暴击看任意武器或基米，异常看我方挂上或刷新异常，击杀看怪倒下，追击本身不会套娃再触发接线</p>
      <p>伤害按所选武器单轮面板算（吃伤害和阶数加成，不复制处决、毒场百分比和暴击），合成保留、卖掉就断</p></details>
  </section>`;
}
function wireInput(action, value) {
  if (Dt() !== "shop" || m.phase !== "shop") return;
  if (action === "wire") {
    const wire = m.synergy.wire;
    const slot = wire ? m.kit.indexOf(wire.weapon) : value;
    if (et === "workshop" && m.kit[slot]) dt("wire", wireView(m,slot,wire?.trigger || "hit"));
    return;
  }
  const root = T.querySelector(".v5-wire");
  if (!root || et !== "wire") return;
  const slot = action === "wireSlot" ? value : Number(root.dataset.slot);
  const trigger = action === "wireTrigger" ? value : root.dataset.trigger;
  if (!m.kit[slot] || !Object.hasOwn(WIRE_TRIGGERS,trigger)) return;
  if (action === "wireSet" || action === "wireOff") {
    if (connectWire(m,slot,action === "wireOff" ? null : trigger)) {
      x.sfx("merge");
      dt("workshop",workshopView(m,slot));
    }
    return;
  }
  const template = document.createElement("template");
  template.innerHTML = wireView(m,slot,trigger);
  patchStageNode(root,template.content.firstElementChild);
}
