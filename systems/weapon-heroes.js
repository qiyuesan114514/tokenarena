"use strict";

const isGrokRocket = (entry) => entry.id === "grok_axe" && entry.tier === MAX_TIER;
const weaponArtId = (entry) => evolvedForm(entry)?.art || (isGrokRocket(entry) ? "grok_rocket" : w[entry.id]?.art || entry.id);
const payloadArtId = hit => hit.core ? weaponArtId(hit.core) : w[hit.id]?.art || hit.id;
const weaponDisplayName = (entry) => evolvedForm(entry)?.name || (isGrokRocket(entry) ? "火箭冲撞" : w[entry.id].name);
function eggDescription(tier) {
  const { rate, life } = POISON_TIERS[tier - 1];
  return `毒场每秒扣最大生命的 ${Math.round(rate * 100)}%，持续 ${life} 秒，可叠加`;
}

// 加成来自角色而不是装备；换用普通武器时仍然有效。
function weaponHeroStats(run, stats) {
  if (run.hero.id === "grok") {
    Q(stats, { dashReduction: 30 });
    if (run.dashTempo > 0) Q(stats, { melee: 10, crit: 15 });
  } else if (run.hero.id === "glm") {
    Q(stats, { slow: 20 });
    if (run.dashTempo > 0) Q(stats, { speed: 25 });
  }
}
function onWeaponHeroDash(run) {
  if (run.hero.id !== "grok" && run.hero.id !== "glm") return;
  // 玩家主动冲刺优先于自动突进，绝不吃掉方向键或消耗第二份冷却。
  run.rocketCharge = null;
  run.dashTempo = run.hero.id === "grok" ? 1.8 : 2;
  Mt(run);
  spawnTick(run, run.p.x, run.p.y-27, run.hero.id==="grok" ? "近战 +10  暴击 +15%" : "移速 +25%", run.hero.color, .7);
}

function beginGrokStrike(run, weapon, target, radius, hit) {
  const p = run.p, dir = O(p, target);
  if (!isGrokRocket(weapon)) {
    beginSwing(weapon, dir, radius, Math.sqrt(M(p, target)));
    Object.assign(weapon.swing, { hit: { ...hit, dir, resolved: new Set() } });
    run.sound("swish");
    return;
  }
  // 多把满阶战斧轮流推进；冲刺期间不抢夺手动方向，也不白白进入冷却。
  if (run.rocketCharge || p.dash > 0 || p.frostLock > 0) {
    weapon.cool = weapon.recoil = 0;
    return;
  }
  weapon.swing = null;
  const distance = Math.min(radius + 54, Math.max(150, Math.sqrt(M(p, target)) + 68));
  run.rocketCharge = {
    weapon, dir, dx: Math.cos(dir), dy: Math.sin(dir), left: distance,
    speed: Math.max(1240, distance / 0.26), age: 0,
    hit: { ...hit, dir, resolved: new Set() },
  };
  p.inv = Math.max(p.inv, 0.1);
  if (!run.rocketAnnounced) {
    run.rocketAnnounced = true;
    run.talk.say("ignition", run.elapsed);
  }
  run.sound("ult");
}

// 判定与贴图共用角度曲线：每个时间片覆盖完整扫过的扇面，只伤害同一目标一次。
function axeProgress(swing, age = swing.age) {
  return smooth01((age / swing.duration - 0.06) / 0.78);
}
function stepAxe(run, swing, dt) {
  const from = axeProgress(swing), to = axeProgress(swing, swing.age + dt);
  if (to <= from) return;
  const middle = swing.dir + ((from + to) * 0.5 - 0.5) * AXE_ARC * swing.turn;
  for (const foe of foeCandidates(run, run.p, run.p, swing.radius, 2)) {
    if (!foeReady(foe) || swing.hit.resolved.has(foe)) continue;
    const distance = Math.sqrt(M(run.p, foe));
    if (distance > swing.radius + foe.r) continue;
    const half = (to - from) * AXE_ARC / 2 + Math.asin(Math.min(1, foe.r / (distance || 1)));
    if (distance <= foe.r || Math.cos(O(run.p, foe) - middle) >= Math.cos(Math.min(Math.PI, half)))
      J(run, foe, swing.hit, 460);
  }
}

function stepRocket(run, prev, dt) {
  const p = run.p, charge = run.rocketCharge;
  const travel = Math.min(charge.left, charge.speed * dt);
  charge.left -= travel;
  charge.age += dt;
  p.inv = Math.max(p.inv, 0.12);
  const tip = A(p, charge.dir, 54);
  // 从上一帧的玩家位置扫到本帧火箭头，快速跨越小怪或贴墙时也不会漏判。
  for (const foe of foeCandidates(run, prev, tip, 34, 2)) {
    if (!foeReady(foe) || charge.hit.resolved.has(foe) || !Nt(prev, tip, foe, 34)) continue;
    J(run, foe, charge.hit, 0);
    const force = (foe.staged ? 130 : 1280) * (1 + run.stats.knock / 100);
    foe.kx += charge.dx * force;
    foe.ky += charge.dy * force;
    run.effect("rocketImpact", foe, { dir: charge.dir, life: 0.27 });
    shake(run, 2.7, foe);
  }
  if (charge.left <= 1e-8 || M(prev, p) + 1e-6 < travel * travel) {
    run.effect("rocketImpact", Y(run, tip, 6), { dir: charge.dir, life: 0.32 });
    run.rocketCharge = null;
  }
}

function throwGLMEgg(run, weapon, target, hit) {
  // 固定落点，不在半空改为追踪。起落点都是可随窗口缩放的独立坐标。
  const lob = poolTake(run, "eggLobs");
  lob.x = weapon.x; lob.y = weapon.y;
  lob.to = poolPoint(lob, target);
  lob.age = 0;
  lob.flight = W(Math.sqrt(M(weapon, target)) / 890, 0.23, 0.52);
  lob.hit = Object.assign(poolTake(run, "lobHit"), hit);
  lob.hit.color = "#b8ff76";
  run.eggLobs.push(lob);
  run.sound("shot");
}

function makePoisonField(point, tier, stats, run = null) {
  const field = run ? poolTake(run, "poisonFields") : {};
  const spec = POISON_TIERS[tier - 1];
  field.x = point.x; field.y = point.y; field.age = 0;
  field.rate = spec.rate; field.life = spec.life;
  field.r = (94 + 4 * (tier - 1)) * (1 + stats.range / 100);
  return field;
}

function tickPoisonField(run, field, dt) {
  const delta = Math.max(0, Math.min(dt, field.life - field.age));
  if (delta <= 0) return;
  field.age += delta;
  for (const foe of foeCandidates(run, field, field, field.r, 3)) {
    if (!foeReady(foe) || M(field, foe) > field.r ** 2) continue;
    // 每个场独立按实际停留秒数积分。绝不逐帧取整，也不让暴击、吸血重复结算。
    const amount = foe.max * field.rate * delta * (foe.boss ? POISON_BOSS_SCALE : 1);
    foe.hp -= amount;
    foe.poisonSlowUntil = run.elapsed + 0.12;
    if (foe.hp > 0 && !(foe.mistUntil > run.elapsed)) run.events.emit("onStatusApply",foe,null,0,"poisonField");
    foe.mistUntil = run.elapsed + 0.22;
    if (foe.hp <= 1e-8) foe.hp = 0;
    run.events.emit("onStatusTick", foe, null, amount, "poisonField");
    if (foe.hp === 0) run.kill(foe,w.glm_poison_egg);
  }
}

function stepGLM(run, dt) {
  if (run.poisonFields.length === 0 && run.eggLobs.length === 0) return;
  for (const field of run.poisonFields) tickPoisonField(run, field, dt);
  for (const lob of run.eggLobs) {
    lob.age += dt;
    if (lob.age + 1e-9 < lob.flight) continue;
    const field = makePoisonField(lob.to, lob.hit.tier, run.stats, run);
    run.poisonFields.push(field);
    // 碎壳的瞬间伤害单独计算，前几波低血量目标也可被有效击杀。
    for (const foe of foeCandidates(run, lob.to, lob.to, field.r * 0.52, 1))
      if (foe.hp > 0 && M(lob.to, foe) <= (field.r * 0.52 + foe.r) ** 2) J(run, foe, lob.hit, 0);
    tickPoisonField(run, field, Math.max(0, lob.age - lob.flight));
  }
  poolFilter(run, "eggLobs", keepEgg);
  poolFilter(run, "poisonFields", keepCloud);
}

// 以下只对图像模型生成的透明贴图进行缩放、旋转及透明度动画；没有程序绘制的替身。
function drawWeaponSprite(ctx, id, x, y, width, height, angle = 0, opacity = 1) {
  const art = v[id];
  if (!art || opacity <= 0) return;
  const h = height ?? width * art.height / art.width;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (id === "grok_rocket" && Math.cos(angle) < 0) ctx.scale(1, -1);
  ctx.globalAlpha *= W(opacity, 0, 1);
  ctx.drawImage(art, -width / 2, -h / 2, width, h);
  ctx.restore();
}

function drawRocketRide(ctx, run) {
  const c = run.rocketCharge;
  if (!c) return;
  const p = run.p, trail = A(p, c.dir, -108);
  drawWeaponSprite(ctx, "rocket_flame", trail.x, trail.y + 13, 121 + 14 * Math.sin(c.age * 99), 49, c.dir);
  drawWeaponSprite(ctx, weaponArtId(c.weapon), p.x, p.y + 13, 148, c.weapon.evolved ? null : 65, c.dir + (c.weapon.evolved ? .75 : 0));
}
function drawRocketImpact(ctx, fx) {
  const progress = fx.age / fx.life;
  const size = 58 + 84 * Math.sqrt(progress);
  drawWeaponSprite(ctx, "rocket_sparks", fx.x, fx.y, size, size, fx.dir, 1 - progress ** 2);
}
function drawSignatureWeapon(ctx, run, weapon) {
  if (weapon.id === "glm_poison_egg") {
    drawWeaponSprite(ctx, weaponArtId(weapon), weapon.x, weapon.y - weapon.recoil * 9, 40, 40, Math.sin(run.elapsed * 3) * 0.16);
    return true;
  }
  if (weapon.id !== "grok_axe") return false;
  const s = weapon.swing;
  if (isGrokRocket(weapon)) {
    if (run.rocketCharge?.weapon !== weapon)
      drawWeaponSprite(ctx, weaponArtId(weapon), weapon.x, weapon.y, 69, weapon.evolved ? null : 32, weapon.aim + (weapon.evolved ? .75 : 0));
  } else if (s) {
    const progress = axeProgress(s), angle = s.dir + (progress - 0.5) * AXE_ARC * s.turn;
    const size = W(s.radius * 0.74, 70, 116);
    const reach = Math.max(38, s.radius - size * 0.44);
    const point = A(run.p, angle, reach);
    const arc = A(run.p, angle - s.turn * 0.74, s.radius * 0.53);
    drawWeaponSprite(ctx, "axe_slash", arc.x, arc.y, 1.15 * s.radius, 1.9 * s.radius,
      angle - s.turn * 0.74, 0.95 * Math.sin(progress * Math.PI));
    drawWeaponSprite(ctx, "grok_axe", point.x, point.y, size, size, angle + Math.PI / 4);
  } else {
    drawWeaponSprite(ctx, "grok_axe", weapon.x, weapon.y, 55, 55, weapon.aim + Math.PI / 4);
  }
  return true;
}

function drawEggLob(ctx, lob) {
  const pct = W(lob.age / lob.flight, 0, 1);
  const lift = Math.sin(pct * Math.PI), size = 34 + 12 * lift;
  const x = lob.x + (lob.to.x - lob.x) * pct;
  const y = lob.y + (lob.to.y - lob.y) * pct - 82 * lift;
  drawWeaponSprite(ctx, payloadArtId(lob.hit), x, y, size, size, pct * $);
}

function drawPoisonField(ctx, field) {
  const { age, life, x, y, r } = field;
  const opacity = Math.min(1, (life - age) * 4), swell = 1 + Math.sin(age * 5) * 0.025;
  const size = 2.16 * r * swell;
  drawWeaponSprite(ctx, "poison_field", x, y, size, size, 0, opacity * 0.83);
  // 将原始毒蛋贴图的上下两半向两侧弹开，避免小屏上碎裂与绿雾出现脱节。
  const egg = v.glm_poison_egg;
  if (egg && age < 0.32) {
    const progress = age / 0.32, size = 42 - 9 * progress;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(x + dir * progress * r * 0.53, y - Math.sin(progress * Math.PI) * 28 + dir * 7 * progress);
      ctx.rotate(dir * progress * 2.3);
      ctx.globalAlpha *= 1 - progress * progress;
      ctx.drawImage(egg, 0, dir < 0 ? 0 : egg.height / 2, egg.width, egg.height / 2,
        -size / 2, dir < 0 ? -size / 2 : 0, size, size / 2);
      ctx.restore();
    }
  }
  // 绿雾起伏、气泡上浮；在同一坐标重叠的毒场有各自独立的时钟。
  for (let n = 0; n < 4; n++) {
    const t = (age * (0.8 + n * 0.16) + n * 0.37) % 1;
    const a = n * 2.4 + 0.12 * Math.sin(age * 3), bubble = A(field, a, r * (0.24 + 0.13 * n));
    const d = (0.08 + 0.18 * t) * r;
    drawWeaponSprite(ctx, "poison_bubble", bubble.x, bubble.y - r * t * 0.32, d, d, 0, opacity * Math.sin(Math.PI * t));
  }
}

// 六把角色专武共用保底，不改变原四格商店的红卡随机抽取，不覆盖锁定卡。
// 四波未见本人专武，优先补一份当前最高可合成阶。仍需花 Token 并合成。
function trackSignatureOffers(run) {
  if (!w[run.hero.defaultWeapon]?.exclusiveFor) return;
  const id = run.hero.defaultWeapon;
  // 新专武的随机与保底报价完全一致；锁卡跨波保留原价。
  const priceOf = (entry) => Math.floor(_(entry) * (1 + W(run.wave - 1, 0, 12) * 0.06));
  const offered = run.shop.find((entry) => entry?.type === "weapon" && entry.id === id);
  if (offered) {
    if (!offered.locked) offered.price = priceOf(offered);
    run.lastSignatureWave = run.wave;
    return;
  }
  if (run.wave - (run.lastSignatureWave || 0) < 4) return;
  const owned = run.kit.filter((entry) => entry.id === id);
  if (owned.some((entry) => entry.tier === MAX_TIER)) return;
  const slot = run.shop.findIndex((item, i) => i < 2 && !item?.locked && (!item || qualityOf(item) !== EXCLUSIVE));
  if (slot < 0) return;
  const tier = Math.max(1, ...owned.map((entry) => entry.tier).filter((tier) => tier <= unlockedTier(run.wave)));
  const entry = { id, tier, type: "weapon", locked: false };
  entry.price = priceOf(entry);
  run.shop[slot] = entry;
  run.lastSignatureWave = run.wave;
}
