"use strict";
// 只做静态推演：不改背包，不抽随机数。使用交易的同阶判断、角色限制、套装表与融合核心定义。
function fusionSlots(run, pair, counts=run.counts) {
  const indices = [];
  run.kit.forEach((wp,i) => {
    const tag = w[wp.id].tag;
    if (pair.some(name => {
      const spec = DUO_CORES[name];
      return isCoreWeapon(spec,wp) || (spec.tag === tag && counts[tag] >= (spec.count || 2)) ||
        (spec.crit && tag === "算力" && counts[tag] >= 2);
    })) indices.push(i);
  });
  if (pair.includes("召唤") && run.special?.id === "chemical_cat") indices.push(6);
  return indices;
}
function comboCue(run, entry) {
  const syn = run.synergy, labels = [], slots = new Set();
  const matching = predicate => run.kit.flatMap((wp,i) => predicate(wp) ? [i] : []);
  const add = (label,indices=[]) => {
    if (!labels.includes(label)) labels.push(label);
    for (const i of indices) if (i >= 0) slots.add(i);
  };
  if (!entry) return null;
  const {id, type, duo} = entry, wp = type === "weapon", item = type === "item";
  if (wp && !Xt(run,entry)) return null;
  if (duo) {
    const card = DUO_TABLE[duo];
    if (duoReady(run,duo)) add("双重祝福",fusionSlots(run,card.cores));
  } else {
    const kit = run.kit.slice(), counts = {...run.counts};
    const mods = item ? (definition(entry).mods || {}) : entry.key ? {[entry.key]:entry.value} : {};
    let crit = syn.rawCrit + (mods.crit || 0);
    const recipe = wp && EVOLUTION_RECIPES[id];
    let addsSlot = false;
    if (wp) {
      const tag = w[id].tag, same = matching(k=>ct(k,entry));
      addsSlot = kit.length < 6;
      if (recipe && run.items.includes(recipe.passive) &&
          (entry.tier===MAX_TIER || entry.tier===MAX_TIER-1 && same.length))
        add(entry.tier===MAX_TIER ? "开箱进化" : "合后进化",same);
      if (same.length) add("可合成",same);
      if (addsSlot) {
        kit.push(entry);
        if (++counts[tag] % 2 === 0) {
          crit += (yt[tag].bonus(counts[tag]/2).crit || 0) - (yt[tag].bonus(counts[tag]/2-1).crit || 0);
          add("羁绊+1", matching(k=>w[k.id].tag===tag));
          for (const pair of V4_LINKS)
            if (pair.includes(tag) && !linkActive(run,pair) && linkActive({counts},pair))
              add("双系联动",matching(k=>pair.slice(0,2).includes(w[k.id].tag)));
        }
      }
    }
    if (item && !run.items.includes(id)) {
      const pair = matching(k => !k.evolved && EVOLUTION_RECIPES[k.id]?.passive === id);
      const ready = pair.filter(i=>run.kit[i].tier === MAX_TIER);
      if (ready.length) add("开箱进化",ready);
      else if (pair.length) add("进化配件",pair);
    }
    for (const [key, spec] of Object.entries(DUO_TABLE)) {
      if (!duoReady(run,key) && spec.cores.every(name=>hasCore(run,DUO_CORES[name],kit,counts,crit)))
        add(syn.learned.has(key) ? "恢复祝福" : "祝福入池",fusionSlots(run,spec.cores,counts));
    }
    if (entry.key) {
      const relevant = matching(k=> w[k.id].stat===entry.key ||
        (entry.key==="crit" && (w[k.id].tag==="算力"||w[k.id].traits.includes("暴击"))));
      if(relevant.length) add("属性联动",relevant);
    }
    if (syn.wire) {
      const {trigger,weapon} = syn.wire, selected = run.kit.indexOf(weapon);
      const tag = wp && w[id].tag;
      const grantsStatus = wp && (counts[tag]>=2 || run.stats.slow>0 || w[id].elements?.length ||
        ["pliers","v4_drill","v4_anchor","ban_seal","white_rice"].includes(id) ||
        Object.values(DUO_CORES).some(spec=>hasElement(spec,id)));
      const betterCrit = trigger==="crit" && crit>syn.rawCrit && syn.rawCrit<100;
      const boost = {...run.stats};
      Q(boost,mods);
      const stronger = wirePower({stats:boost},weapon,trigger) > wirePower(run,weapon,trigger);
      if (addsSlot && (trigger!=="status" || grantsStatus) || betterCrit || stronger)
        add("接线联动",[selected]);
    }
  }
  return labels.length ? { labels,slots:[...slots] } : null;
}
function comboBadge(run, entry) {
  const cue = comboCue(run,entry);
  if (!cue) return "";
  return `data-combo="${cue.labels[0]}" data-badge="${cue.labels[0]==="开箱进化"?"可进化":cue.labels[0]}" data-combo-all="${cue.labels.join(" · ")}" data-slots="${cue.slots.join(" ")}" aria-description="${cue.labels.join("，")}"`;
}
function cueStrip(run,cue=null) {
  return `<div class="v5-echo" aria-label="已装备武器">${run.kit.map((wp,i) =>
     `<span data-gear="${i}" title="${weaponDisplayName(wp)} · ${mt[wp.tier-1]}" class="${cue?.slots.includes(i) ? "v5-match" : ""}">${D(weaponArtId(wp))}</span>`).join("")}
    ${run.special?.id === "chemical_cat" ? `<span data-gear="6" class="${cue?.slots.includes(6) ? "v5-match" : ""}" title="专属道具 · 化学猫猫？！">${D(definition(run.special).icon)}</span>` : ""}
    <small>${cue?.labels.join(" · ") || "已装备"}</small></div>`;
}
function cueDetail(run,entry) {
  const cue = comboCue(run,entry);
  return cue ? cueStrip(run,cue) : "";
}
// 预览沿用交易详情的隔离试算，包含角色被动、上限和羁绊，不把商品文案当作实际增量。
const shopCueTarget = ":is([data-combo],.shop .product:not(.sold))";
function shopLedger(run, index) {
  const offer = run.shop[index];
  const quote = offer && tradePreview(run, "buy", Number(index));
  const changed = quote?.stats || [];
  const core = ["hp","damage","armor","crit","speed","haste","dodge","harvest"];
  const keys = [...new Set([...changed.map(stat => stat.key), ...core])].slice(0,Math.max(8,changed.length));
  const num = n => Math.round(n * 100) / 100;
  const hint = !offer ? "选商品看变化" : !quote ? "武器位已满" :
    run.balance < offer.price ? "还差 "+(offer.price-run.balance)+" Token" :
    changed.length ? "购入后 · "+definition(offer).name : "角色属性不变";
  const short = { hp:"生命", haste:"攻速", dashReduction:"冲刺减冷", leech:"吸血", crit:"暴击" };
  return `<header><b>角色属性</b><small>${hint}</small></header>
    <div class="v15-values">${keys.map(key => {
      const [name,,unit=""] = Z[key];
      const row = changed.find(s => s.key === key);
      const value = num(run.stats[key]) + unit;
      return `<div data-stat="${key}" title="${row ? row.text : name+" "+value}"><span>${short[key] || name}</span>
        <b>${value}</b>${row ? `<strong class="v15-delta ${row.down?"down":"up"}">→${num(row.to)}${unit}</strong>` : ""}</div>`;
    }).join("")}</div>`;
}
function shopImpulse(screen, action, index) {
  if (tt.motion.matches) return;
  const selector = {lock:`[data-action="lock"][data-i="${index}"]`,
    roll:".product:not(.locked)",buy:".product.sold",merge:".inventory"}[action];
  const nodes = action === "buy" ? [screen.querySelectorAll(".product")[index]] : screen.querySelectorAll(selector);
  for (const el of nodes) el?.animate?.([{transform:"scale(.955)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],
    {duration:210, easing:"ease-out"});
}
// 点击查看详情时保留对应的装备提示；触屏从按下时就显示，划离或取消则清掉。
function markCue(screen, card) {
  const slots = card?.dataset.slots?.split(" ") || [];
  for (const el of screen.querySelectorAll("[data-gear]"))
    el.classList.toggle("v5-match", slots.includes(el.dataset.gear));
  for (const el of screen.querySelectorAll("[data-combo]"))
    el.classList.toggle("v5-seeing", el === card);
  const ledger = screen.querySelector(".shop .v15-ledger");
  if (ledger && m?.phase === "shop") {
    const index = card?.querySelector('[data-action="buy"]')?.dataset.i || "";
    if ((ledger.dataset.preview || "") !== index) {
      ledger.dataset.preview = index;
      ledger.innerHTML = shopLedger(m,index);
    }
  }
  const line = screen.querySelector(".v5-echo small");
  if (line) line.textContent = card?.dataset.comboAll || "已装备";
}
// 方向键 / Tab 操作货架时，静止在另一张商品上的鼠标不能抢走报价。
function currentCue(screen) {
  const focused = document.activeElement?.closest(shopCueTarget);
  if (focused && screen.contains(focused) && document.activeElement.matches(":focus-visible")) return focused;
  return screen.querySelector(`${shopCueTarget}:hover`) || screen.querySelector(`${shopCueTarget}:focus-within`);
}
function bindComboCues(screen) {
  // 同一按钮在局部刷新后仍有焦点。按住回车不应连扣费用、连选强化或连收几箱。
  // 只在战间的离散动作拦截浏览器自动重复；松开再按、点击、战斗按键均不受影响。
  const onePress = new Set(["roll","rollUpgrade","choose","take","recycle","loot-keep","lock","buy","merge","next"]);
  screen.addEventListener("keydown", e => {
    if (!e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    const button = e.target.closest?.("button[data-action]");
    if (button?.closest(".shop,.upgrade,.reward.reveal") && onePress.has(button.dataset.action))
      e.preventDefault();
  });
  const show = e => {
    const card = e.target.closest(shopCueTarget);
    if (card) markCue(screen,card);
  };
  const leave = e => {
    const card = e.target.closest(shopCueTarget);
    if (!card || card.contains(e.relatedTarget)) return;
    const fallback = e.type==="pointerout" && document.activeElement?.matches(":focus-visible")
      ? document.activeElement.closest(shopCueTarget)
      : e.type==="focusout" ? screen.querySelector(`${shopCueTarget}:hover`) : null;
    markCue(screen, fallback && screen.contains(fallback) ? fallback : null);
  };
  for (const key of ["pointerover","pointerdown","focusin"]) screen.addEventListener(key,show);
  for (const key of ["pointerout","pointercancel","focusout"]) screen.addEventListener(key,leave);
}

// 商店账单只在打开面板、更新报价或点按操作时计算。复用真实交易和属性重算；
// 映射武器本体，隔离接线、玩家、货架与补货额度，不触发成就、存档或下一手抽牌。
function tradePreview(run, action, index, slot) {
  if (run.phase !== "shop") return null;
  const kit = run.kit.map(wp=>({...wp})), wire = run.synergy.wire;
  const next = {...run, previewOnly:true, kit, items:run.items.slice(), shop:run.shop.slice(),
    special:run.special && {...run.special}, p:run.p && {...run.p}, foes:[],
    restockPrices:run.restockPrices && {...run.restockPrices},
    forge:{...run.forge}, events:{emit(){}}, rng:()=>.5,
    synergy:{...createSynergy(), learned:new Set(run.synergy.learned),
      wire:wire && {weapon:kit[run.kit.indexOf(wire.weapon)],trigger:wire.trigger}}};
  const pair = action === "merge" && Et(kit,index);
  const offer = action === "buy" && run.shop[index];
  const auto = offer?.type === "weapon" && kit.length === 6;
  const primary = pair ? pair[0] : auto ? kit.findIndex(k=>ct(k,offer)) : slot;
  const held = kit[primary];
  const before = run.kit[primary];
  const changes=[], warnings=[], stats=[];
  let title, price=0;
  if (action === "imprint") {
    const now = V4_AFFIX[run.forge.cards[index]], old = V4_AFFIX[held?.affix];
    if (!held || !now || held.affix===run.forge.cards[index]) return null;
    title = weaponDisplayName(held) + " · " + (old ? old.name+" → " : "装上") + now.name;
    if (!next.forge.charges) price = forgeCost(run);
    else next.forge.charges--;
    held.affix = run.forge.cards[index];
    Mt(next);
  } else {
    if (action === "sell" && !kit[index]) return null;
    if (!["buy","sell","merge"].includes(action)) return null;
    if (offer) next.balance = Math.max(run.balance,offer.price); // 买不起也能先看详情。
    if (!Ge(next,action,index)) return null;
    price = offer ? offer.price : run.balance - next.balance;
    if (pair || auto) {
      const target = pair ? "第 "+(pair[0]+1)+"、"+(pair[1]+1)+" 格" : "第 "+(primary+1)+" 格";
      title = target+" · "+weaponDisplayName(held)+" "+mt[before.tier-1]+" → "+mt[held.tier-1];
      if (pair) {
        const right = run.kit[pair[1]];
        if (right.affix) changes.push((before.affix?"移除":"继承")+"「"+V4_AFFIX[right.affix].name+"」");
      }
    } else if (action==="sell") {
      const wp = run.kit[index];
      title = "出售 · "+weaponDisplayName(wp)+" "+mt[wp.tier-1];
      if (wp.affix) changes.push("移除「"+V4_AFFIX[wp.affix].name+"」");
    } else {
      title = (offer.type==="special"?"升阶":"买入")+" · "+definition(offer).name+" "+mt[offer.tier-1];
      if (offer.type==="special") changes.push("不占武器位");
    }
  }
  if (price>run.balance) changes.push("还差 "+(price-run.balance)+" Token");
  else if (price) changes.push("Token "+run.balance+" → "+(run.balance-price));
  const delta = run.kit.length-next.kit.length;
  if (delta) changes.push(delta>0?"空出 1 格":"占用 1 格");
  const parts = next.forge.charges-run.forge.charges;
  if (parts) changes.push(parts>0?"返还 1 零件":"消耗 1 零件");
  if (held && before) {
    if (pair || auto) {
      const rate = (wp,s)=>bt(wp,s)/kt(wp,s);
      const prev = rate(before,run.stats)+(pair?rate(run.kit[pair[1]],run.stats):0);
      const after = rate(held,next.stats);
      if (held.id==="ban_seal" && held.tier===MAX_TIER) changes.push("解锁永久封禁");
      else changes.push("所选武器面板直伤/秒 "+prev.toFixed(1)+" → "+after.toFixed(1)+"（不含特效与暴击）");
    } else if (action==="imprint") {
      if (kt(held,next.stats)!==kt(before,run.stats))
        changes.push("间隔 "+kt(before,run.stats).toFixed(2)+" → "+kt(held,next.stats).toFixed(2)+" 秒");
      if (vt(held,next.stats)!==vt(before,run.stats))
        changes.push("范围 "+Math.round(vt(before,run.stats))+" → "+Math.round(vt(held,next.stats)));
    }
  }
  for (const tag of Object.keys(yt)) {
    const a=Math.floor(run.counts[tag]/2)*2, b=Math.floor(next.counts[tag]/2)*2;
    if (a!==b) (b<a?warnings:changes).push(tag+" "+(a?a+" 件":"未成套")+" → "+(b?b+" 件":"失效"));
  }
  for (const pair of V4_LINKS) {
    const was=linkActive(run,pair), now=linkActive(next,pair);
    if (was!==now) (was?warnings:changes).push(pair[2]+(was?"断开":"生效"));
  }
  if (wire && !next.synergy.wire) warnings.push("接线断开");
  for (const [id,spec] of Object.entries(DUO_TABLE)) {
    const was=!!run.synergy.active[id], now=!!next.synergy.active[id];
    if (was!==now) (was?warnings:changes).push(spec.name+(was?"暂停":"恢复"));
    else if (!next.synergy.learned.has(id) && duoReady(run,id)!==duoReady(next,id))
      changes.push(spec.name+(duoReady(next,id)?"入池":"退出天赋池"));
  }
  for (const [key,[name,,unit=""]] of Object.entries(Z)) {
    const from=run.stats[key], to=next.stats[key];
    if (from!==to) stats.push({key,from,to,down:to<from,text:name+" "+from+unit+" → "+to+unit});
  }
  return {title,changes,warnings,stats,confirm:warnings.length>0};
}
function tradeSummary(quote) {
  if (!quote) return "";
  return [quote.title,...quote.warnings,...quote.changes,...quote.stats.map(s=>s.text)].join(" · ");
}
function tradeStrip(quote, offerHeader = false) {
  if (!quote) return "";
  return `<div class="trade-strip">${offerHeader ? "" : `<b>${quote.title}</b>`}
    ${quote.warnings.length?`<strong>${quote.warnings.join(" · ")}</strong>`:""}
    <div>${quote.changes.join(" · ")}</div>
    ${quote.stats.map(s=>`<span class="${s.down?"bad":"good"}">${s.text}</span>`).join("")}
  </div>`;
}
// 只有已生效的套装/联动降档、暂停或断线才多问一步。普通合成与满槽补单操作不变。
function reviewTrade(run,action,index) {
  const slot = action==="imprint" ? Number(T.querySelector(".v4-forge")?.dataset.slot) : undefined;
  const quote = tradePreview(run,action,index,slot);
  if (!quote?.confirm) return false;
  const label = {sell:"出售",buy:"购买",merge:"合并",imprint:"替换"}[action];
  const from = et;
  dt("trade-review",`<section class="dialog trade-review">
    <h2>这会改变当前联动</h2>${tradeStrip(quote)}
    <div><button class="sub" data-action="cancel-trade">先不动</button>
    <button class="primary" data-action="accept-trade">仍要${label}</button></div>
    </section>`);
  T.querySelector(".trade-review").trade = {action,index,slot,from,summary:tradeSummary(quote)};
  return true;
}
function restoreTradePane(run,trade) {
  const {from,index,slot}=trade;
  if (from==="workshop") dt(from,workshopView(run,slot));
  else if (from==="detail") dt(from,cs(run,index));
  else if (from==="inspect") dt(from,productDetails(run,index));
  else ut();
}
