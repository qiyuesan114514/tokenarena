"use strict";

// 配装手账只读本局快照：切换时只挂载选中页，标题与关闭键保持不动。
const loadout = (() => {
  const groups = [
    ["生存", ["hp","regen","armor","dodge","leech","dashReduction"], []],
    ["输出", ["damage","haste","crit","melee","ranged","engineering"], ["pierce","swing","drone"]],
    ["机能", ["speed","range","pickup","luck","harvest","xpGain"], ["interest","discount","knock","slow","freeze"]]
  ];
  const tabs = new Map([
    ["attributes", ["属性", attributes]],
    ["combos", ["羁绊", combos]],
    ["gear", ["道具", gear]]
  ]);

  function shell(run) {
    return `<section class="dialog v16-loadout" aria-label="本局配装">
      <header><nav role="tablist" aria-label="查看配装">${[...tabs].map(([key,[name]],i)=>
        `<button role="tab" id="tab-${key}" data-action="report-section" data-v="${key}" aria-controls="loadout-page"
          tabindex="${i ? -1 : 0}" aria-selected="${!i}">${name}</button>`).join("")}</nav>
        ${P("close", "关闭", "x")}</header>
      <div id="loadout-page" role="tabpanel" aria-labelledby="tab-attributes" data-section="attributes" tabindex="0">${attributes(run)}</div>
    </section>`;
  }

  function statRow(run,key) {
    const [label,icon,unit=""] = Z[key], value = run.stats[key];
    const sign = value > 0 ? "positive" : value < 0 ? "negative" : "zero";
    return `<div class="v16-stat" data-key="${key}" data-sign="${sign}">
      ${u(icon)}<span>${label}</span><b>${value > 0 && key!=="hp" ? "+" : ""}${value}${unit}</b></div>`;
  }

  function signature(run) {
    const sig = V4_SIGNATURES[run.hero.id];
    const special = specialItems.get(sig.id);
    const def = special || w[sig.id], cap = special ? SPECIAL_MAX_TIER : def.skillCap || MAX_TIER;
    const held = special ? run.special : run.kit.filter(k=>k.id===sig.id).sort((a,b)=>b.tier-a.tier)[0];
    const tier = special ? specialTier(run) : (held?.tier || 0), full = tier >= cap;
    const art = special ? (full && def.evolvedIcon || def.icon) : held ? weaponArtId(held) : def.id;
    const rank = tier ? mt[tier-1] + " 阶" : "未装备";
    const current = special ? def.levels[Math.max(0,tier-1)][1] :
      def.unlocks?.find(s=>s.tier===tier)?.desc || weaponDesc(held || it(def.id));
    const status = full && sig.id==="astar_power" && run.godUsed ? " · " + specialStatus(run) : "";
    const perk = sig.id==="piano" ? "每 " + def.slam.delay + " 秒自动锁死首领、精英或怪堆搬整架三角钢琴砸脸，击飞眩晕再炸一圈音浪" : sig.evolved;
    return `<article class="v16-signature">${D(art)}
      <div><div class="v16-name"><small>专属${special ? "道具" : "武器"}</small><strong>${def.name}</strong>
        <b>${rank}${status}</b></div>
        ${!full ? `<div><em>${tier ? "当前" : "装备后"}</em>${current}</div>` : ""}
        <div><em>${full ? "已满阶" : mt[cap-1] + " 阶"} · ${sig.evolution}</em>${perk}</div>
      </div></article>`;
  }

  function attributes(run) {
    const hero = run.hero;
    return `<header class="v16-profile">${heroArt(hero)}
      <div><div class="v16-name"><strong>${hero.name}</strong><b>${hero.type}</b>
        <small>Lv.${run.level}　经验 ${formatXP(run.xp)}/${run.xpNext}　冲刺 ${+dashCooldown(run).toFixed(2)} 秒</small></div>
        <div>${hero.desc}</div>
      </div><details class="v16-trait"><summary>被动 · ${hero.trait.name}</summary>${hero.trait.desc}</details>
    </header>
    <div class="v16-sheet">${groups.map(([name,basic,extra])=>`
      <section class="v16-group"><h3>${name}</h3>
        ${[...basic,...extra.filter(key=>run.stats[key])].map(key=>statRow(run,key)).join("")}
      </section>`).join("")}</div>
    ${signature(run)}`;
  }

  function bonds(run) {
    const tags = Object.entries(run.counts).sort((a,b)=>b[1]-a[1]);
    const active = V4_LINKS.filter(pair=>linkActive(run,pair));
    const off = V4_LINKS.filter(pair=>!linkActive(run,pair));
    const pair = ([a,b,name,text])=>`<div><b>${name}</b> · ${a}＋${b}　${text}</div>`;
    const tagRow = ([tag,count])=>{
      const stage = Math.floor(count/2), data = yt[tag], skill = V4_TAGS[tag];
      return `<details class="v16-bond${stage ? " live" : ""}" data-count="${count}"><summary>
        ${u(data.icon)}<b>${tag} · ${count} 件</b>
        <span>${stage ? "已激活　" + data.text(stage) : "再带 " + (2-count) + " 件"}</span>
        </summary><div>
        ${!stage ? "2 件 · " + data.text(1) + " · " : ""}
        ${skill.name}：${skill.text}（冷却 ${V4_COOLDOWNS[stage || 1]} 秒）
        ${stage && stage<3 ? "<br>下档 " + (stage+1)*2 + " 件 · " + data.text(stage+1) : ""}
        </div></details>`;
    };
    return `<h3>武器羁绊 <small>同标签 2 / 4 / 6 件升档</small></h3>
      ${tags.filter(([,count])=>count).map(tagRow).join("")}
      <div class="v16-empty-tags">${tags.filter(([,count])=>!count).map(tagRow).join("")}</div>
      ${active.length ? '<div class="v16-linked">' + active.map(pair).join("") + '</div>' : ""}
      <details class="v16-more"><summary>其他双系搭配 · 各带 2 把</summary>${off.map(pair).join("")}</details>`;
  }

  function wireStatus(run) {
    const {wire,casts} = run.synergy;
    if (!wire) return `<div class="v16-wire">${u("plug")} 还没连线呢，去商店改造台挑个触发条件绑把武器，达成就能白嫖追加一招</div>`;
    const {trigger,weapon} = wire, skill = WIRE_SKILLS[w[weapon.id].tag];
    const icons = {hit:"target",kill:"skull",crit:"star",status:"bolt"};
    return `<div class="v16-wire">
      <div>${u(icons[trigger])}${WIRE_TRIGGERS[trigger].name} <b>→</b> ${D(weaponArtId(weapon))} ${weaponDisplayName(weapon)}
        <small>已触发 ${casts.wire || 0} 次</small></div>
      <div>${skill.name} · ${skill.text} · ${wirePower(run,weapon,trigger)} 伤害 · 冷却 ${WIRE_CD} 秒</div></div>`;
  }

  function source(run, core) {
    const spec = DUO_CORES[core], parts = [];
    // 核心判定仍由 refreshSynergy 负责。此处只列本角色可使用的来源，不推荐他人专属。
    if (spec.affix) parts.push("改造·" + V4_AFFIX[spec.affix].name);
    if (spec.tag) parts.push((spec.count || 2) + " 把" + spec.tag);
    if (spec.special && run.special?.id === spec.special) parts.push(specialItems.get(spec.special).name);
    if (spec.crit) parts.push("常驻暴击率 ≥ " + spec.crit + "%（当前 " + run.synergy.rawCrit + "%）");
    for (const id of Ft) if (hasElement(spec,id) && canUseWeapon(id,run.hero,run)) parts.push(w[id].name);
    return `<div class="v16-source"><b>${run.synergy.cores[core] ? "已有" : "缺"} · ${core}</b>　
      ${parts.join("、") || "当前角色暂无可用来源"}</div>`;
  }

  function blessings(run) {
    const {active,learned,cores,casts} = run.synergy;
    const cards = Object.entries(DUO_TABLE).map(([id,spec])=>{
      const missing = spec.cores.filter(core=>!cores[core]);
      const state = active[id] ? "active" : !missing.length ? "ready" : missing.length===1 ? "missing" : "inactive";
      const text = active[id] ? "已激活 · " + (casts[id] || 0) + " 次" :
        !missing.length ? "可在升级时选取" : (learned.has(id) ? "已暂停 · " : "") +
          (missing.length===1 ? "差 1 项核心：" + missing[0] : "缺 2 项核心");
      return {state, html:`<details class="v16-duo" data-state="${state}" data-id="${id}">
        <summary>${D(spec.icon)}<b>${spec.name}</b><span>${spec.cores.join("＋")}</span><strong>${text}</strong></summary>
        <div>${spec.trigger} → ${spec.effect}（冷却 ${spec.cooldown} 秒）</div>
        <small>每项核心随便凑一个来源就行，拆掉核心时已学祝福会暂时停工</small>
        ${spec.cores.map(name=>source(run,name)).join("")}</details>`};
    });
    const list = state=>cards.filter(c=>c.state===state).map(c=>c.html).join("");
    const inactive = list("inactive");
    return `<h3>融合祝福 <small>展开看核心来源</small></h3>${list("active")}${list("ready")}${list("missing")}
      ${inactive ? `<details class="v16-more v16-duo-more"><summary>还缺两项核心 · ${cards.filter(c=>c.state==="inactive").length} 组</summary>${inactive}</details>` : ""}`;
  }

  function combos(run) {
    return `<div class="v16-links"><section>${bonds(run)}</section>
      <section><h3>接线联动</h3>${wireStatus(run)}${blessings(run)}</section></div>`;
  }

  function gear(run) {
    const inventory = new Map();
    for (const id of run.items) inventory.set(id, (inventory.get(id) || 0)+1);
    let first = "";
    function tile(kind,id,art,name,badge,desc,grade) {
      const heading = `<strong>${name}</strong>${badge ? " · " + badge : ""}`;
      const detail = `<header>${art}<div>${heading}</div></header>${desc}`;
      const initial = !first;
      if (initial) first = detail;
      return `<button class="v16-tile" data-kind="${kind}" data-id="${id}" data-action="loadout-inspect"
        aria-pressed="${initial}" aria-label="${name} ${badge}" aria-controls="v16-inspection" ${grade}>
        ${art}${badge ? "<span>" + badge + "</span>" : ""}<template>${detail}</template></button>`;
    }
    const special = specialTier(run) ? definition(run.special) : null;
    const rank = specialTier(run);
    const gearHTML = (special ? tile("special",special.id,
      D(rank===SPECIAL_MAX_TIER && special.evolvedIcon || special.icon),special.name,mt[rank-1],
      `<small>专属道具 · 不占武器位</small><div>${special.levels[rank-1][1]}</div>` +
      (special.id==="astar_power" && run.godUsed ? "<b>"+specialStatus(run)+"</b>" : ""),X(EXCLUSIVE)) : "") +
      [...inventory].map(([id,count])=>{
        const item = itemsById.get(id);
        return tile("item",id,D(item.icon),item.name,count>1 ? "×"+count : "",
          `<small>${Rt[qualityOf(item)-1]} · ${count>1 ? "每件加成" : "道具"}</small>
          <div class="effects">${lt(item.mods)}</div>
          <div>${item.quote || ""}</div>`,X(item));
      }).join("");
    const weapons = run.kit.map(k=>{
      const def = w[k.id], recipe = def.recipe;
      const has = run.items.includes(recipe.passive), name = itemsById.get(recipe.passive).name;
      const upgrade = k.evolved ? "已进化" : recipe.name + " · " +
        (recipeReady(k,run.items) ? (nextEvolution(run)===k ? "下箱必进化" : "已就绪") :
          [k.tier<MAX_TIER ? "升至Ⅴ阶" : "", has ? "配件已齐" : "缺" + name].filter(Boolean).join("，"));
      return tile("weapon",k.id,D(weaponArtId(k)),weaponDisplayName(k),mt[k.tier-1],
        `<small>${def.tag} · ${armCategoryName(k.id)}</small><div>${weaponDesc(k)}</div>
        ${affixLine(k)}<div class="v16-gear-evo">${upgrade}</div>`,X(k));
    }).join("");
    const cards = [...run.arcana.owned].map(id=>{
      const d = ARCANA[id];
      return tile("arcana",id,D(d.art,"",true),d.name,"",
        `<small>核心法则 · ${d.tag}</small><div>${d.text(d)}</div>`,`style="--grade:${d.color}"`);
    }).join("");
    const deals = run.forge.deals;
    return `<div class="v16-pack">
      <div class="v16-grids">
        <h3>道具 <small>${run.items.length + Number(!!special)} 件</small></h3>
        ${gearHTML ? '<div class="v16-grid">' + gearHTML + '</div>' : "<small>暂未获得道具</small>"}
        <h3>武器 <small>${run.kit.length} / 6</small></h3><div class="v16-grid">${weapons}</div>
        <h3>核心法则 <small>${run.arcana.owned.size} / ${ARCANA_WAVES.length}</small></h3>
        ${cards ? '<div class="v16-grid">' + cards + '</div>' : "<small>暂未选择</small>"}
        ${deals.length ? `<details class="v16-more"><summary>本局奇遇 · ${deals.length} 次</summary>
          ${deals.map(d=>`<div>第 ${d.wave} 波 · ${d.name} · ${d.choice.name}${dealMods(d.choice)}</div>`).join("")}</details>` : ""}
        <details class="v16-more v16-recipes"><summary>已装备武器的进化配方</summary>${evolutionBook(run)}</details>
      </div>
      <aside class="v16-preview" id="v16-inspection" aria-live="polite" aria-atomic="true">${first}</aside>
    </div>`;
  }

  function select(run,key) {
    const page = T.querySelector("#loadout-page");
    if (!page || !tabs.has(key)) return;
    for (const button of T.querySelectorAll(".v16-loadout [role=tab]")) {
      const selected = button.dataset.v===key;
      button.tabIndex = selected ? 0 : -1;
      button.setAttribute("aria-selected", String(selected));
      if (selected) button.focus({preventScroll:true});
    }
    if (page.dataset.section===key) return;
    page.dataset.section = key;
    page.setAttribute("aria-labelledby", "tab-"+key);
    page.innerHTML = tabs.get(key)[1](run);
    page.scrollTop = 0;
    for (const fold of page.querySelectorAll(".v16-duo")) hoverFold(fold);
  }

  // 鼠标停留时临时揭开来源，按下可固定。触屏和键盘仍使用原生 details。
  function hoverFold(fold) {
    let timer, temporary = false;
    fold.addEventListener("pointerenter",e=>{
      if (e.pointerType!=="mouse" || fold.open) return;
      timer = setTimeout(()=>{
        if (!fold.open && fold.isConnected) fold.open = temporary = true;
      },320);
    });
    fold.addEventListener("pointerleave",()=>{
      clearTimeout(timer);
      if (temporary) fold.open = temporary = false;
    });
    fold.querySelector("summary").addEventListener("click",e=>{
      clearTimeout(timer);
      if (temporary && e.detail) e.preventDefault();
      temporary = false;
    });
  }

  function inspect(e) {
    if (e.type==="pointerover" && e.pointerType!=="mouse") return;
    const button = e.target.closest(".v16-tile");
    if (!button || button.getAttribute("aria-pressed")==="true") return;
    const root = button.closest(".v16-pack");
    root.querySelector(".v16-tile[aria-pressed=true]")?.setAttribute("aria-pressed","false");
    button.setAttribute("aria-pressed","true");
    const pane = root.querySelector(".v16-preview");
    pane.replaceChildren(button.querySelector("template").content.cloneNode(true));
    pane.scrollTop = 0;
  }

  // 小屏展开时尽量把说明一并卷入视野，不让用户点开后只看见箭头变了。
  function reveal(e) {
    const fold = e.target;
    if (!fold.open || !fold.isConnected || !fold.matches("details")) return;
    const port = fold.closest(".v16-grids, #loadout-page");
    if (!port) return;
    const box = fold.getBoundingClientRect(), area = port.getBoundingClientRect();
    const shift = Math.min(box.top - area.top - 3, box.bottom - area.bottom + 3);
    if (shift > 0) port.scrollTop += Math.ceil(shift);
  }

  function bind(root) {
    root.addEventListener("toggle",reveal,true);
    for (const event of ["pointerover","focusin","click"]) root.addEventListener(event,inspect);
    root.addEventListener("keydown",e=>{
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key==="Tab") {
        const controls = [...root.querySelectorAll("button,summary,[tabindex]")].filter(el=>el.tabIndex>=0 && el.getClientRects().length);
        const first = controls[0], last = controls.at(-1);
        if (e.shiftKey ? e.target===first : e.target===last) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.target.getAttribute("role")!=="tab") return;
      const buttons = [...root.querySelectorAll("[role=tab]")];
      const index = buttons.indexOf(e.target), n = buttons.length;
      const next = {ArrowLeft:(index+n-1)%n, ArrowRight:(index+1)%n, Home:0, End:n-1}[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      buttons[next].click();
    });
  }

  return {shell, select, bind};
})();

