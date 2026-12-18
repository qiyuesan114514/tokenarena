"use strict";

function specialHeroStats(run, stats) {
  if (run.hero.id !== "dragon_girl") return;
  const growth = Math.max(0, run.level - 1);
  Q(stats, { hp: growth, damage: growth * 2 });
  Q(stats, ASTAR_SEAL[specialTier(run)] || {});
  const active = run.phase === "fight" && run.godTime > 0;
  if (active) {
    for (const [key, cap] of Object.entries(DIVINE_CAPS)) stats[key] = Math.max(stats[key], cap);
  }
  // 只在形态切换时按比例换算生命与正在进行的冷却。场地或升级触发重算时不重复换算。
  if (run.divineActive !== active) {
    run.divineActive = active;
    if (run.p && run.stats) {
      run.p.hp = W((run.p.hp / run.stats.hp) * stats.hp, 0, stats.hp);
      run.p.cd *= (100 - W(stats.dashReduction, 0, 60)) / (100 - run.stats.dashReduction);
      for (const arm of run.kit) if (arm.cool > 0) arm.cool *= kt(arm, stats) / kt(arm, run.stats);
    }
  }
}
function canAscend(run) {
  return run.hero.id === "dragon_girl" && run.phase === "fight" && !run.finalDefeated &&
    run.p?.hp > 0 && specialTier(run) === 4 && !run.godUsed && !(run.godTime > 0);
}
function activateDivinity(run) {
  if (!canAscend(run)) return false;
  run.godUsed = true; // 在按下时消耗次数，避免同帧多指或键盘连发。
  run.onDivinitySpent?.();
  run.godTime = DIVINE_DURATION;
  Mt(run);
  run.sound("ult");
  run.talk.say("ascend", run.elapsed);
  run.effect("text", run.p, { text: "神化 5 秒", color: "#ffdc72", crit: true, life: 0.9 });
  return true;
}
// 只结算战斗帧，含暴击停顿。暂停、结算、升级与商店不耗时，也不带神化属性；
// 波末未用完的时间随下一波继续。神化状态不能充能，只有新开一局才能重置。
function tickDivinity(run, dt) {
  if (!(run.godTime > 0)) return;
  run.godTime -= dt;
  if (run.godTime < 1e-8 || run.phase === "lost") {
    run.godTime = 0;
    Mt(run);
  }
}

function inheritKimi(pet, stats) {
  for (const key of KIMI_STAT_KEYS) pet.stats[key] = stats[key] * pet.ratio;
}
function resetKimis(run) {
  poolClear(run,"kimis");
  run.kimiAidReady = 0;
  if (run.hero.id !== "jiqi_cat" || run.phase !== "fight") return;
  const tier = specialTier(run);
  for (const [index, species] of KIMI_SPECIES.entries()) {
    if (tier !== 4 && tier !== index + 1) continue;
    const angle = -2.55 + (index * $) / 3;
    const pet = Object.assign(poolTake(run,"kimis"), species, {
      ...Y(run, A(run.p, angle, 85), 25),
      stats: {},
      angle,
      face: 1,
      cool: 0,
      kick: 0,
      aim: 0,
    });
    inheritKimi(pet, run.stats);
    run.kimis.push(pet);
  }
  run.kimiTier = tier;
}
function kimiHit(run, pet, foe, power, knock) {
  if (!foeReady(foe)) return;
  // 走原有命中、击杀、掉落和首领逻辑，但暴击、击退、吸血等只读取这只基米继承的数值。
  J(run, foe, {
    id: pet.id, power, color: pet.color, sourceStats: pet.stats, origin: pet, dir: O(pet, foe),
  }, knock);
  if (run.elapsed >= run.kimiAidReady && run.p.hp > 0 && run.p.hp < run.stats.hp) {
    run.heal(1);
    run.kimiAidReady = run.elapsed + 1.5;
  }
}
function fireKimi(run, pet, target) {
  const s = pet.stats;
  const carbon = pet.id === "kimi_carbon";
  const flat = s.engineering + (carbon ? s.melee : s.ranged) * 0.4;
  const power = Math.max(1, (pet.base + flat) * (1 + s.damage / 100));
  pet.cool = pet.delay / W(1 + (s.haste + s.drone) / 100, 0.3, 5);
  pet.kick = 1;
  pet.aim = O(pet, target);
  if (carbon) {
    // 碳：向近处目标扑击，释放高击退冲击波。
    const radius = 68 * (1 + W(s.range / 100, -0.32, 0.75));
    run.effect("blast", target, { color: pet.color, radius, life: 0.32 });
    for (const enemy of run.foes)
      if (M(target, enemy) <= (radius + enemy.r) ** 2) kimiHit(run, pet, enemy, power, 235);
  } else if (pet.id === "kimi_neon") {
    // 氖：至多三段电弧，不重复命中同一敌人。
    const struck = new Set();
    let source = pet;
    for (let hop = 0; target && hop < 3; hop++) {
      run.effect("arc", source, { to: qt(target), color: pet.color, life: 0.18 });
      kimiHit(run, pet, target, Math.max(1, power * 0.8 ** hop), 42);
      struck.add(target);
      source = target;
      target = Tt(run.foes, source, 154, struck);
    }
  } else {
    // 氦：冷色单束，优先压住最靠近的威胁。
    run.effect("beam", pet, { to: qt(target), color: pet.color, life: 0.14 });
    kimiHit(run, pet, target, power, 28);
  }
}
function stepKimis(run, dt) {
  if (run.hero.id !== "jiqi_cat") return;
  if (specialTier(run) !== run.kimiTier) resetKimis(run);
  for (const pet of run.kimis) {
    inheritKimi(pet, run.stats);
    pet.cool = Math.max(0, pet.cool - dt);
    pet.kick = Math.max(0, pet.kick - dt * 4.8);
    const reach = pet.reach * (1 + W(pet.stats.range / 100, -0.55, 1.5));
    // 以主人周围的威胁为活动范围，追击时保持各自的射程和侧翼位置，落单则加速归队。
    const home = A(run.p, pet.angle + run.elapsed * 0.58, 86);
    const leash = Math.min(350, Math.min(run.viewW, run.viewH) * 0.5);
    const foe = Tt(run.foes, pet, leash + reach) || Tt(run.foes, run.p, leash + reach);
    let goal = home;
    if (foe && M(foe, run.p) <= (leash + reach + foe.r) ** 2) {
      const back = O(foe, run.p) + Math.sin(pet.angle + run.elapsed * 1.4) * 0.34;
      goal = A(foe, back, Math.min(reach * 0.64, 146) + foe.r);
      if (M(goal, run.p) > leash ** 2) goal = A(run.p, O(run.p, goal), leash);
    }
    const distance = Math.sqrt(M(pet, goal));
    const following = M(pet, run.p) > (leash + 44) ** 2;
    const speed = following ? 680 : (pet.id === "kimi_carbon" ? 294 : 239) * (1 + pet.stats.speed / 100);
    if (distance > 0.01) {
      const move = Math.min(1, (speed * dt) / distance);
      pet.x += (goal.x - pet.x) * move;
      pet.y += (goal.y - pet.y) * move;
      Y(run, pet, pet.size * 0.5);
    }
    const lookAt = foe || goal;
    if (Math.abs(lookAt.x - pet.x) > 1) pet.face = Math.sign(lookAt.x - pet.x);
    if (pet.cool > 0 || following) continue;
    const target = Tt(run.foes, pet, reach);
    if (target) fireKimi(run, pet, target);
  }
}

// 所有新增角色、伙伴和光环均为预生成的透明 PNG；这里只调整位置和朝向。
function paintSpecialHeroes(ctx, run, reducedMotion) {
  if (run.divineActive) {
    ctx.save();
    ctx.translate(run.p.x, run.p.y - 4);
    if (!reducedMotion) ctx.rotate(run.elapsed * 1.47);
    L(ctx, "divinity_aura", 0, 0, 142 + (reducedMotion ? 0 : 6 * Math.sin(run.elapsed * 9)));
    ctx.restore();
  }
  for (const pet of run.kimis) {
    const wave = run.elapsed * 4.3 + pet.angle;
    const kick = reducedMotion ? 0 : Math.sin(pet.kick * Math.PI);
    const leap = pet.id === "kimi_carbon" ? 25 * kick : -6 * kick;
    const bob = reducedMotion ? 0 : (pet.id === "kimi_helium" ? 5 : 2.5) * Math.sin(wave);
    ctx.save();
    ctx.translate(pet.x + Math.cos(pet.aim) * leap, pet.y + Math.sin(pet.aim) * leap + bob - kick * 4);
    // 基米是正面立绘，不翻转异色瞳和星形发夹。索敌时向目标稍稍倾身。
    if (!reducedMotion)
      ctx.rotate(0.045 * Math.sin(wave * 1.4) + pet.face * (0.04 + 0.07 * kick));
    if (M(run.p, pet) < 48 ** 2) ctx.globalAlpha = 0.65;
    ctx.imageSmoothingQuality = "high";
    L(ctx, pet.id, 0, 0, pet.size + 5 * kick);
    ctx.restore();
  }
}
function divinityButton(run) {
  if (run.hero.id !== "dragon_girl") return "";
  return '<button id="god-power" data-action="god" type="button" aria-keyshortcuts="E" disabled>' +
    '<strong>神力</strong><small></small></button>';
}
function refreshDivinityButton(run) {
  const button = document.getElementById("god-power");
  if (!button) return;
  const ready = canAscend(run);
  const state = run.divineActive ? "active" : run.godUsed ? "spent" : ready ? "ready" : "locked";
  const label = {
    locked: "Ⅳ阶解锁",
    ready: "E · 5s",
    active: (Math.ceil(run.godTime * 10 - 1e-8) / 10).toFixed(1) + "s",
    spent: "已使用",
  }[state];
  if (button.dataset.state !== state) {
    button.dataset.state = state;
    button.disabled = !ready;
    const hint = {
      locked: "神力升到Ⅳ阶就能开启五秒真神",
      ready: "按 E 或点这里开五秒真神，每局一次",
      active: "五秒真神生效中",
      spent: "这局已经开过神力啦",
    }[state];
    button.setAttribute("aria-label", hint);
    button.title = hint;
  }
  R(button.lastElementChild, label);
}
