"use strict";

// 同一材料可用在多个配方上，按实际背包优先级而非配置表首项展示。
function recipeInfo(run, id) {
  if (!run) return {label:"", order:5, state:""};
  const held = run.kit.filter(wp=>wp.id===id);
  const pending = held.filter(wp=>!wp.evolved);
  const tier = Math.max(0, ...pending.map(wp=>wp.tier));
  const item = itemsById.get(EVOLUTION_RECIPES[id].passive);
  const has = run.items.includes(item.id);
  if (tier === MAX_TIER && has) {
    const first = nextEvolution(run)?.id === id;
    return {label:first?"下箱必进化":"配方已齐", order:first?0:1, state:"ready"};
  }
  if (tier === MAX_TIER) return {label:"缺 " + item.name, order:2, state:"missing"};
  if (tier) return {label:mt[tier-1] + " 阶 · " + (has?"配件已齐":"缺 "+item.name), order:3, state:"held"};
  if (held.length) return {label:"本局已进化", order:4, state:"done"};
  return {label:has?"已有配件":"", order:has?5:6, state:""};
}

function evolutionDetail(run, entry) {
  if (evolvedForm(entry)) return '<p class="good">已进化 · 保留原武器的羁绊和改造</p>';
  const material = entry.type === "item";
  const options = material
    ? (EVO_BY_ITEM.get(entry.id)||[]).filter(id=>canUseWeapon(id,run.hero,run))
    : [entry.id];
  // 购买前先看当前背包能用的配方；没装备的保留在原位，可按需展开。
  const current=[], others=[];
  for (const row of options.filter(id=>EVOLUTION_RECIPES[id]).map(id=>({id,...recipeInfo(run,id)}))
      .sort((a,b)=>a.order-b.order)) {
    const { id, state, label }=row;
    const spec = EVOLUTION_RECIPES[id], item = itemsById.get(spec.passive);
    const message = material && state==="missing" ? "买下后可进化" : label;
    const target = material && !state ? others : current;
    target.push(`<div class="evo-detail" data-recipe="${state}">${D(spec.art)}<div><b>宝箱进化 · ${spec.name}${message?" · "+message:""}</b>
      <div>${w[id].name} Ⅴ ＋ ${item.name}</div><span>${spec.desc}</span></div></div>`);
  }
  if (others.length) current.push(`<details class="other-recipes">
    <summary>未装备的武器配方 · ${others.length}</summary>${others.join("")}</details>`);
  return current.join("");
}

function recipeSlot(run, wp) {
  if (!recipeReady(wp,run.items)) return "";
  return `data-evo="${nextEvolution(run)===wp?"下箱":"就绪"}"`;
}
function loadoutNote(run) {
  const wp = nextEvolution(run);
  return wp ? `<span class="next-recipe">下箱必进化 · ${w[wp.id].recipe.name}</span>` : "<span>点武器看详情或卖出</span>";
}

function evolutionBook(run) {
  const next = nextEvolution(run);
  return `<section class="v4-report">
    <h3>${D("v4_evolve")}宝箱进化 <small>满阶武器 + 对应道具，开箱进化一把</small></h3>
    ${Object.entries(EVOLUTION_RECIPES).map(([id,spec]) => {
      const held = run.kit.filter(k => k.id === id);
      if(!held.length)return "";
      const done = held.filter(k => k.evolved).length;
      const ready = held.some(k => !k.evolved && k.tier === MAX_TIER);
      const hasItem = run.items.includes(spec.passive);
      const rank = Math.max(0, ...held.filter(k => !k.evolved).map(k => k.tier));
      const note = next?.id === id ? "下箱进化" : ready && hasItem ? "已就绪" :
        rank ? "现有 " + mt[rank-1] + " 阶" : done ? "" : "未装备";
      return `<div class="evo-detail" data-recipe="${recipeInfo(run,id).state}">${D(spec.art)}<div><b>${spec.name}${done ? " · 已进化 ×" + done : ""}${note ? " · " + note : ""}</b>
        <div>${w[id].name} Ⅴ ＋ ${itemsById.get(spec.passive).name}${hasItem ? "（已有）" : ""}</div>
        <span>${spec.desc}</span></div></div>`;
    }).join("")}
    <p>这里只列当前装着的武器，全配方去图鉴翻，第 2 波起每 3 波商店会照顾着补同阶合成件或满阶缺的配件（记得留空位），多把同时凑齐按武器栏顺序一个个进化，配件不会被吃掉</p>
    </section>`;
}

// 翻牌不触碰战斗时钟和掉落逻辑。相邻宝箱切换动画名，保留/回收只更新卡片现状。
function chestPanel(run) {
  const box = revealChest(run), spec = CHESTS[box.kind];
  const loot = box.loot, n = loot.length;
  const {kept, refund, total, chosen} = chestPayout(run, box);
  const automatic = nextEvolution(run);
  const title = n===5 ? "五连奖励" : n===3 ? "三连奖励" : automatic ? "超武进化" : spec.name;
  const source = box.promoted ? "野外精英掉落" : box.source==="elite"?"精英掉落":box.source==="boss"?"首领掉落":"波次补给";
  const item = itemsById.get(box.id);
  const evolution = chosen && EVOLUTION_RECIPES[chosen.id];
  const passive = evolution && itemsById.get(evolution.passive);
  const solo = `<div class="loot"><div class="ritual-loot-face">
    ${D(item.icon,"item-art")}<div>${It(qualityOf(item),"道具")}<h2>${item.name}</h2></div></div></div>
    <div class="effects">${lt(item.mods)}</div>`;
  const treasures = n===1 ? solo :
    `<div class="haul" style="--count:${n}">${loot.map((draw,i)=>{
      const reward = itemsById.get(draw.id);
      return `<button class="treasure" data-action="loot-keep" data-i="${i}" aria-pressed="${draw.keep}"
          data-quality="${qualityOf(reward)}" style="--tone:${toneOf(reward)};--delay:${150+i*118}ms">
        <span class="ritual-loot-face">${D(reward.icon,"item-art")}<b>${reward.name}</b>
        <span class="mods">${lt(reward.mods)}</span>
        <small>${draw.keep?"收下":"回收 +"+draw.recycle}</small></span></button>`;
    }).join("")}</div>`;
  const note = evolution ? `<div class="evo-detail evo-reward" data-recipe="ready" data-arm="${chosen.id}">
    <div class="evo-seals" aria-hidden="true">${D(weaponArtId(chosen))} ＋ ${D(passive.icon)}</div>
    <div><b>${w[chosen.id].name} Ⅴ ＋ ${passive.name} → ${evolution.name}</b>
    <span>${automatic?"收下、回收都进化":"收下才进化"}${n===1?" · "+evolution.desc:""}</span></div></div>` :
    n===1 ? `<p>“${item.quote}”</p>` : "";
  return `<section class="dialog reward reveal v15-panel" data-kind="${box.kind}" data-loot="${n}" data-sequence="${box.serial%2}" style="--chest:${spec.color};--tone:${toneOf(item)}" data-quality="${qualityOf(item)}">
    <div class="chest-light" aria-hidden="true"></div>
    <div class="chest-art">${D("v4_chest")}<div><b>${title} · 零件 +${forgeLoot(box.kind)}</b>
    <small>${source} · 剩余 ${run.chests.length} 箱${n>1?" · 点卡片切换收下 / 回收":""}</small></div>
    <button class="ritual-skip" data-action="ritual-skip" aria-label="跳过开箱动画">跳过</button></div>
    ${treasures}${note}
    <div class="reward-actions"><button class="primary" data-action="take" ${kept.length?"":"disabled"}>${u("bag")} 收下${n>1?" "+kept.length+" 件":""}${refund && kept.length?" ＋"+C(refund):""}</button>
      <button class="sub" data-action="recycle">${n>1?"全部回收":"回收"} ${C(total)}</button></div></section>`;
}
function skipChestReveal() {
  const panel = K.querySelector(".reward.reveal");
  if (!panel?.getAnimations) return;
  for (const a of panel.getAnimations({subtree:true})) {
    if (a.animationName?.startsWith("revealLoot")) a.finish();
  }
  if (document.activeElement?.classList.contains("ritual-skip")) {
    panel.querySelector(".reward-actions button:enabled")?.focus({preventScroll:true});
  }
}

// 动画只读已经结算的结果。回收掉唯一配件时不伪播进化，不消耗材料，也不阻塞下一箱。
function presentChestDecision(run,recycle) {
  const box=run.chests[0];
  if (!box || run.payingChest) return;
  const candidate=box.loot && chestPayout(run,box,recycle).chosen;
  const before=candidate && weaponArtId(candidate);
  run.openChest(recycle);
  H();
  if (!candidate || !evolvedForm(candidate) || tt.motion.matches) return;
  const evo=evolvedForm(candidate), passive=itemsById.get(evo.passive);
  const node=document.createElement("aside");
  node.className="v15-fusion";
  node.dataset.arm=candidate.id;
  node.setAttribute("role","status");
  node.innerHTML=`<span class="fusion-beam" aria-hidden="true"></span>
    <div class="fusion-seals">${D(before,"fusion-arm")}${D(passive.icon,"fusion-passive")}${D(evo.art,"fusion-result")}</div>
    <strong>${evo.name}</strong><small>${w[candidate.id].name} Ⅴ ＋ ${passive.name}</small>`;
  zt.append(node);
  // 只撤下演出，不拦截也不重放玩家下一次操作。
  const remove=()=>{
    clearTimeout(timer);
    window.removeEventListener("pointerdown",remove,true);
    window.removeEventListener("keydown",remove,true);
    node.remove();
  };
  const timer=setTimeout(remove,1300);
  node.addEventListener("animationend",e=>{if(e.target===node)remove()});
  window.addEventListener("pointerdown",remove,true);
  window.addEventListener("keydown",remove,true);
}
