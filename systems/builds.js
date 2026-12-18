"use strict";
// 所有改造与契约都只属于当前局；没有全局持久状态。红品道具不会进入六个武器槽。

function initForge() {
  return { wave: -1, charges: 0, cards: [], event: null, lastEvent: null, deals: [], used: 0 };
}
function forgeHand(run) {
  const safe = Object.keys(V4_AFFIX).filter(id => !V4_AFFIX[id].curse);
  const pick = wt(safe, run.rng), second = wt(safe.filter(id => id !== pick), run.rng);
  run.forge.cards = [pick, second, wt(["haste", "reach"], run.rng)];
}
function stockForge(run) {
  const forge = run.forge;
  if (forge.wave === run.wave) return;
  forge.wave = run.wave;
  if (run.wave === 1) forge.charges++;
  forgeHand(run);
  forge.event = null;
  if (run.wave >= 2 && (run.wave - 2) % 3 === 0) {
    forge.event = wt(V4_EVENTS.filter(e => e.id !== forge.lastEvent), run.rng);
    forge.lastEvent = forge.event.id;
  }
}
function forgeLoot(kind) { return kind === "rare_chest" ? 2 : 1; }
function forgeCost(run) { return 10 + 3 * run.wave + 5 * run.forge.used; }
function signDeal(run, index) {
  const forge = run.forge, event = forge?.event;
  if (run.phase !== "shop" || forge?.wave !== run.wave || !event || (index !== 0 && index !== 1)) return false;
  const choice = event.choices[index];
  if (choice.mods) Q(run.bonus, choice.mods);
  forge.charges += choice.charges || 0;
  forge.deals.push({ wave: run.wave, name: event.name, choice, risky: index === 1 });
  forge.event = null;
  Mt(run);
  return true;
}
function imprintWeapon(run, index, card) {
  const forge = run.forge, weapon = run.kit[index];
  if (run.phase !== "shop" || !weapon || forge?.wave !== run.wave || !Number.isInteger(index) ||
      !Number.isInteger(card) || !forge.cards[card] || weapon.affix === forge.cards[card]) return false;
  if (forge.charges > 0) forge.charges--;
  else {
    const cost = forgeCost(run);
    if (run.balance < cost) return false;
    run.balance -= cost;
  }
  weapon.affix = forge.cards[card];
  forge.used++;
  forgeHand(run);
  Mt(run);
  return true;
}
// 词条随武器走，清掉后不残留扣甲/扣血。两个带词条的武器合并，保留主件，副件返一份改造材料。
function mergeAffixes(run, left, right) {
  if (run.synergy.wire?.weapon === right) run.synergy.wire.weapon = left;
  if (!right.affix) return;
  if (left.affix) run.forge.charges++;
  else left.affix = right.affix;
}
function forgeStats(run, stats) {
  for (const weapon of run.kit) {
    const mods = V4_AFFIX[weapon.affix]?.mods;
    if (mods) Q(stats, mods);
  }
}

function linkActive(run, pair) { return run.counts[pair[0]] >= 2 && run.counts[pair[1]] >= 2; }
function buildHit(run, target, hit) {
  const tag = w[hit.id]?.tag;
  if (!tag || run.phase !== "fight") return;
  const power = Math.min(60, Math.max(8, hit.power || 8));
  const affix = V4_AFFIX[hit.affix];
  if (affix?.kind && foeReady(target)) markStatus(run, target, affix.kind, power, 2);
  const level = Math.floor(run.counts[tag] / 2);
  if (!level || run.elapsed < (run.procAt[tag] ?? 0)) return;
  run.procAt[tag] = run.elapsed + V4_COOLDOWNS[level];
  const proc = V4_TAGS[tag], radius = 125, inArea = f => M(target, f) <= (radius + (f.r || 0)) ** 2;
  const crowd = run.foes.filter(f => foeReady(f) && inArea(f));
  function spread(kind, time) {
    for (const foe of crowd) markStatus(run, foe, kind, power, time);
  }
  spread(proc.kind, proc.time);
  if (tag === "近战") run.p.cd = Math.max(0, run.p.cd - 0.4);
  if (tag === "召唤") for (const item of run.kit)
    if (w[item.id].tag !== "召唤") item.cool = Math.max(0, item.cool - 0.3);
  for (const pair of V4_LINKS) {
    if (!pair.includes(tag) || !linkActive(run, pair)) continue;
    const kind = pair[4];
    if (kind === "clear") {
      // 让清掉的弹在原位置碎开，不在角色头顶报招式名
      let sparks = 0;
      poolFilter(run, "hostile", shot => {
        if (!inArea(shot)) return true;
        if (++sparks <= 5) weaponFX(run,shot,"v4_hit",34,.16);
        return false;
      });
    }
    else if (kind === "heal") run.heal(1);
    else spread(kind, kind === "freeze" ? 0.5 : kind === "burn" ? 2 : 1.5);
  }
}
