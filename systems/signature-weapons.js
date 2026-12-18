"use strict";

// 连抛、碎屑、弹反和火球都借用 shots。落点用池内坐标保存，不持有目标引用。
function bunTarget(run, input, reach) {
  if (input?.autoBun) run.bunAim = null;
  const point = run.bunAim || input?.cursor;
  if (point && (run.bunAim || Tt(run.foes, point, 80))) {
    const dist = Math.sqrt(M(run.p, point));
    return dist <= reach ? point : A(run.p, O(run.p, point), reach);
  }
  return Tt(run.foes, run.p, reach);
}
function throwBuns(run, arm, target, hit) {
  run.bunAim = null;
  const stage = BUN_STAGES[Math.min(arm.tier, w[arm.id].skillCap) - 1];
  const time = SIGNATURE_TIMING.bun, dir = O(run.p, target);
  for (let i = 0; i < stage.count; i++) {
    const to = A(target, dir + Math.PI/2, (i - (stage.count-1)/2) * stage.radius * .59);
    const bun = spawnShot(run, hit, arm.x, arm.y, dir, 0, 12, 1);
    bun.signature = "bun";
    bun.stage = stage;
    bun.to = Y(run, poolPoint(bun, to), 12);
    bun.age = -i * time.gap;
    bun.color = "#ff9073";
    bun.flight = time.flight;
  }
  run.sound("shoot");
}
function landBun(run, bun) {
  const { stage, to, power } = bun;
  const field = poolTake(run, "sauce");
  field.x = to.x; field.y = to.y;
  field.age = 0; field.next = 0; field.life = stage.life;
  field.r = stage.radius * (1 + run.stats.range / 100);
  field.stage = stage; field.power = power;
  run.sauce.push(field);
  weaponFX(run, to, "v8_burst", field.r * 2.12, .36);
  weaponFX(run, to, "v8_drop", field.r, .37, {shards:5, lift:21});
  weaponFX(run, to, "v8_steam", field.r, .48, {opacity:.65});
  bun.origin = to;
  for (const f of foeCandidates(run, to, to, field.r, 2))
    if (foeReady(f) && M(f, to) <= (field.r + f.r)**2) J(run, f, bun, stage.knock);
  if (stage.chance === 1 || run.rng() < stage.chance) {
    const snack = spawnDrop(run, "v8_snack", to.x, to.y, stage.heal);
    snack.shield = stage.shield;
  }
  pulseSauce(field, run, 0);
  run.sound("hit");
  if (stage.regen) shake(run, 2, to);
  bun.left = 0;
}
function pulseSauce(field, run, dt) {
  const { stage } = field;
  field.age += dt;
  if (field.age >= field.life) return false;
  if (field.age + 1e-8 >= field.next) {
    const interval = SIGNATURE_TIMING.bun.pulse;
    field.next += interval;
    for (const f of foeCandidates(run, field, field, field.r, 2)) {
      if (!foeReady(f) || M(field, f) > (field.r + f.r)**2) continue;
      applyAuraSlow(run, f, stage.slow, interval + .05);
      if (stage.burn) markStatus(run, f, "burn", field.power * stage.burn, 1.5, true, "v8_bun");
    }
  }
  // 多块豆沙重叠时取最高回复，避免同一轮三连抛重复计时。
  if (stage.regen && M(run.p, field) <= field.r**2) run.sauceRegen = Math.max(run.sauceRegen, stage.regen);
  return true;
}
function stepSignatureWeapons(run, dt) {
  if (!run.sauce?.length) return;
  run.sauceRegen = 0;
  poolFilter(run, "sauce", pulseSauce, dt);
  if (run.sauceRegen) run.heal(run.sauceRegen * dt);
}

function signatureShot(run, origin, hit, dir, kind) {
  const spec = SIGNATURE_SHOTS[kind];
  const shot = spawnShot(run, hit, origin.x, origin.y, dir, spec.speed, spec.radius, spec.reach);
  shot.signature = kind;
  shot.power = Math.max(1, hit.power * spec.power);
  shot.pierce = spec.pierce;
  return shot;
}
function advanceSignatureShot(run, shot, dt) {
  shot.age += dt;
  if (shot.signature === "bun") {
    if (shot.age >= shot.flight) landBun(run, shot);
    return;
  }
  const spec = SIGNATURE_SHOTS[shot.signature];
  const from = poolPoint(shot, shot), distance = Math.min(shot.left, shot.speed * dt);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir) * distance;
  shot.y += Math.sin(shot.dir) * distance;
  for (const foe of foeCandidates(run, from, shot, shot.r)) {
    if (!foeReady(foe) || shot.hits.has(foe) || !Nt(from, shot, foe, shot.r)) continue;
    shot.hits.add(foe);
    J(run, foe, shot, spec.knock);
    if (spec.burn) markStatus(run, foe, "burn", shot.power, spec.burn, true, shot.id);
    if (shot.pierce-- <= 0) { shot.left = 0; break; }
  }
}

// 只弹回普通敌弹。狙击线、深海特殊弹和地图异变有各自的预警与结算。
const reflectable = b => !b.sniper && !b.deep && !b.hazard && b.life > 0;
function breadTarget(run, arm, reach) {
  const near = Tt(run.foes, run.p, reach);
  if (near || arm.tier < w[arm.id].skillCap) return near;
  return run.hostile.find(b => reflectable(b) && M(b, run.p) <= (reach + b.r)**2);
}
function sweepContains(p, target, swing) {
  const { radius, dir, stage } = swing;
  return M(p, target) <= (radius + target.r)**2 && Math.cos(O(p, target) - dir) >= Math.cos(stage.arc);
}
function reflectBread(run, swing) {
  if (!run.hostile.length) return;
  poolFilter(run, "hostile", b => {
    if (!reflectable(b) || !sweepContains(run.p, b, swing)) return true;
    const shot = signatureShot(run, b, swing.hit, Math.atan2(-b.vy, -b.vx), "return");
    shot.power = Math.max(shot.power, b.damage * 2);
    weaponFX(run, b, "v8_clang", 54, .23);
    return false;
  });
}
function swingBread(run, arm, target, radius, hit) {
  const stage = BREAD_STAGES[Math.min(arm.tier, w[arm.id].skillCap) - 1];
  const crust = run.crust;
  const heavy = ++arm.volleyIndex % 2 === 0, dir = O(run.p, target);
  hit.power *= crust.power * (heavy ? 1.5 : 1);
  hit.armorPierce = heavy && stage.heavyPierce || Math.min(1, stage.pierce + crust.pierce);
  hit.color = "#ffcb63";
  beginSwing(arm, dir, radius, Math.sqrt(M(run.p, target)));
  const swing = arm.swing;
  Object.assign(swing, {stage, hit, heavy, duration:Math.min(swing.duration, SIGNATURE_TIMING.bread.duration)});
  const tip = A(run.p, dir, radius);
  weaponFX(run, A(run.p, dir, radius * .45), heavy ? "v8_impact" : "v8_slash",
    radius * (heavy ? .85 : 1.54), .25, {angle:dir});
  let connected = false;
  for (const foe of foeCandidates(run, run.p, run.p, radius + stage.width, 2)) {
    if (!foeReady(foe) || !(heavy ? Nt(run.p, tip, foe, stage.width) : sweepContains(run.p, foe, swing))) continue;
    if (!connected) {
      connected = true;
      weaponFX(run, foe, "v8_clang", heavy ? 102 : 72, .24);
      shake(run, heavy ? 3 : 1.5, foe);
      run.sound("clang");
    }
    J(run, foe, hit, stage.knock * crust.knock * (heavy ? 1.35 : 1));
    if (!foeReady(foe)) continue;
    if (heavy && stage.stun) {
      markStatus(run, foe, "break", 0, SIGNATURE_TIMING.bread.breakTime, true, arm.id);
      stunSignature(run, foe, stage.stun);
    }
  }
  if (!connected) run.sound("swish");
  if (!stage.crumbs) return;
  reflectBread(run, swing);
  for (let k = 0; k < stage.crumbs; k++)
    signatureShot(run, run.p, hit, dir + (2*k/(stage.crumbs-1)-1)*stage.arc, "crumb");
}
function advanceBread(run, arm, dt) {
  const swing = arm.swing;
  if (swing.stage.crumbs && swing.age < swing.duration && dt > 0) reflectBread(run, swing);
}
