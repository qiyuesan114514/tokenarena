"use strict";

// 只复用实际战斗时钟和现有命中/掉落管线。特效与结算分开：220 个短效的预算不会吞掉命中。
function weaponFX(run, point, sprite, size, life = 0.26, extras = null) {
  const fx = spawnVFX(run, "weaponVFX", point.x, point.y);
  fx.sprite = sprite; fx.size = size; fx.life = life;
  if (extras) Object.assign(fx, extras);
}
function statusInRange(run, point, radius, kind, time) {
  for (const foe of run.foes)
    if (foeReady(foe) && M(point, foe) <= (radius + foe.r) ** 2) markStatus(run, foe, kind, 0, time);
}

// 直接伤害、套装、词条及伙伴共用状态入口。原有 GLM 毒场独立积分，
// 与毒瓶中毒可同时生效；普通同种持续伤害只续时，绝不重置下次跳伤。
function breakVisible(foe) {
  return foe.armor>0 || foe.reflect || foe.id==="shell";
}
function markStatus(run, foe, kind, power = 8, seconds = 1.6, allowTriggers = true, source=run.events?.source) {
  if (!foeReady(foe) || !(seconds > 0)) return;
  if (kind === "slow") {
    foe.chillTime = Math.max(foe.chillTime || 0, seconds);
    foe.slow = Math.max(foe.slowTime > 0 ? foe.slow : 0, 0.4);
    foe.slowTime = Math.max(foe.slowTime || 0, seconds);
  } else if (kind === "freeze") {
    const duration = foe.staged || foe.elite ? Math.min(0.22, seconds) : seconds;
    if (!(foe.freeze > 0)) weaponFX(run, foe, "v4_snow", 3.3 * foe.r, 0.22, { shards: 3 });
    foe.freeze = Math.max(foe.freeze || 0, duration);
    foe.hasIce = true;
  } else if (kind === "shock" || kind === "break") {
    const key = kind + "Time";
    if (!(foe[key] > 0) && (kind!=="break" || breakVisible(foe)))
      weaponFX(run, foe, "v4_" + kind, 3.2 * foe.r, 0.19);
    foe[key] = Math.max(foe[key] || 0, seconds);
  } else if (kind === "burn" || kind === "venom") {
    const key = kind + "Time";
    const timed = kind + "Pulse";
    if (!(foe[key] > 0)) {
      foe[timed] = { delay: 0.5, beats: [], sources: [] };
      weaponFX(run, foe, kind === "burn" ? "v4_fire" : "v4_venom", 3.5 * foe.r);
    }
    // 每个 0.5 秒的跳伤槽只保留能覆盖它的最高伤害。弱攻击续时不会把临时神力永久续下去。
    const pulse = foe[timed], amount = Math.max(1, power * 0.25);
    const covered = Math.max(0, Math.floor((seconds - pulse.delay + 1e-8) * 2) + 1);
    for (let n=0; n<covered; n++) if (!(pulse.beats[n] >= amount)) {
      pulse.beats[n]=amount;
      pulse.sources[n]=source;
    }
    foe[key] = Math.max(foe[key] || 0, seconds);
  } else return;
  if (allowTriggers) run.events.emit("onStatusApply", foe, null, 0, kind);
}
function dotStep(run, foe, dt, kind) {
  const key = kind + "Time", pulse = foe[kind + "Pulse"];
  if (!pulse || !(foe[key] > 0)) return;
  pulse.delay -= Math.min(dt, foe[key]);
  foe[key] = Math.max(0, foe[key] - dt);
  if (foe[key] < 1e-8) foe[key] = 0;
  while (pulse.delay <= 1e-8 && foeReady(foe)) {
    pulse.delay += 0.5;
    const source = pulse.sources.shift();
    const damage = foeDamage(run, foe, pulse.beats.shift() || 0);
    if (!(damage > 0)) continue;
    foe.hp -= damage;
    run.events.emit("onStatusTick", foe, null, damage, kind);
    if (foe.hp <= 1e-8) {
      foe.hp = 0;
      run.kill(foe,source ? {id:source} : null);
    }
  }
}
function resetArsenal(run) {
  run.synergy.pending.length = 0;
  run.heliumHits = 0;
  for (const wp of run.kit) {
    wp.volleyIndex = wp.heat = 0;
    wp.lastFire = -Infinity;
  }
}
function stepArsenal(run, dt) {
  resolveLinks(run);
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    if (foe.freeze > 0) foe.hasIce = true;
    else if (foe.hasIce) {
      foe.hasIce = false;
      weaponFX(run, foe, "v4_snow", 3.7 * foe.r, 0.31, { shards: 5 });
    }
    if (foe.chillTime > 0) foe.chillTime = Math.max(0, foe.chillTime - dt);
    if (foe.shockTime > 0) foe.shockTime = Math.max(0, foe.shockTime - dt);
    if (foe.breakTime > 0) foe.breakTime = Math.max(0, foe.breakTime - dt);
    if (foe.burnTime > 0) dotStep(run, foe, dt, "burn");
    if (foe.venomTime > 0 && foe.hp > 0) dotStep(run, foe, dt, "venom");
  }
}
function stepCloud(run, dt) {
  // 恰好在第 1、2、3、4、5 秒各落一次。剩余冷却随神化保留，跨波不白送一次。
  run.cloudClock -= Math.min(dt, run.godTime);
  while (run.cloudClock <= 1e-8) {
    cloudBurst(run, true);
    run.cloudClock += 1;
  }
}
function cloudBurst(run, divine) {
  const p = run.p, radius = divine ? 224 : 160;
  statusInRange(run, p, radius, "shock", 1.5);
  if (divine) poolFilter(run, "hostile", b => M(b, p) > radius ** 2);
  weaponFX(run, p, "v4_shock", 2 * radius, 0.36, { opacity: 0.64 });
  run.sound("shock");
}

// 只在首次命中后进入。直接伤害走 J，持续伤害不产生二次命中、吸血或循环触发。
function onArsenalHit(run, foe, hit, damage) {
  const id = hit.id, power = hit.power;
  // 仍按命中次数掷一次，致命一击不改变后续随机序列。冰冻不能缩短更长的冻结，
  // 并且要把真实的「冰冻」而非「减速」广播给霜雷。米粒本身只会挂独立减速。
  const stats = hit.sourceStats ?? run.stats;
  const chill = stats.slow > 0 || id === "ice";
  const freeze = chill && run.rng() * 100 < stats.freeze;
  if (foeReady(foe)) {
    if (chill) {
      foe.slowTime = Math.max(foe.slowTime, 1.2);
      foe.slow = Math.max(stats.slow, id === "ice" ? 40 : 0) / 100;
    }
    if (id === "kimi_helium") {
      foe.slow = Math.max(foe.slowTime > 0 ? foe.slow : 0, .24);
      foe.slowTime = Math.max(foe.slowTime, .65);
    }
    if (freeze) markStatus(run, foe, "freeze", 0, foe.staged ? .18 : .7, damage > 0);
    else if (damage > 0 && (chill || id === "kimi_helium" || id === "white_rice" && foe.riceTime > 0 || id === "ban_seal"))
      run.events.emit("onStatusApply", foe, null, 0, "slow");
  }
  switch (id) {
    case "grok_axe":
      markStatus(run, foe, "burn", power, hit.tier === MAX_TIER ? 3 : 1.5);
      break;
    case "glm_poison_egg":
      markStatus(run, foe, "break", 0, 1.5);
      if (hit.tier === MAX_TIER) markStatus(run, foe, "freeze", 0, 0.8);
      break;
    case "ban_seal":
      if (hit.tier === MAX_TIER) {
        statusInRange(run, foe, 136, "break", 2);
        statusInRange(run, foe, 136, "shock", 2);
        weaponFX(run, foe, "v4_shock", 224, 0.3);
      } else markStatus(run, foe, "break", 0, 2);
      break;
    case "kimi_helium":
      if (++run.heliumHits % 3 === 0) markStatus(run, foe, "freeze", 0, 0.6);
      break;
    case "kimi_neon":
      markStatus(run, foe, "shock", 0, 1);
      break;
    case "kimi_carbon":
      markStatus(run, foe, "break", 0, 1.5);
      if (specialTier(run) === 4) markStatus(run, foe, "burn", power, 2);
      break;
    case "v13_venom": markStatus(run, foe, "venom", power, w[id].time); break;
    case "v4_flare": markStatus(run, foe, "burn", power, 2); break;
    case "v4_frost":
      markStatus(run, foe, "slow", 0, 1.2);
      if (hit.crystallize) markStatus(run, foe, "freeze", 0, 0.65);
      break;
    case "v4_coil": markStatus(run, foe, "shock", 0, 2); break;
    case "v4_drill": markStatus(run, foe, "break", 0, 2.5); break;
    case "v4_anchor": markStatus(run, foe, "slow", 0, 1.2); break;
    case "chain": markStatus(run, foe, "shock", 0, 0.9); break;
    case "pliers": markStatus(run, foe, "break", 0, 1.3); break;
    case "ice": weaponFX(run, foe, "v4_snow", 40, 0.19, { shards: 3 }); break;
    case "knife": weaponFX(run, foe, "v4_trail", 79, 0.14, { thin: true, angle: O(run.p, foe) }); break;
    case "ram": weaponFX(run, foe, "v4_icebolt", 54, 0.18, { thin: true, angle: O(run.p, foe) }); break;
    case "turret": weaponFX(run, foe, "v4_trail", 48, 0.12, { thin: true, angle: hit.dir }); break;
    case "beam": weaponFX(run, foe, "rocket_sparks", 64, 0.21); break;
    case "mine": case "bubble":
      weaponFX(run, foe, id === "mine" ? "rocket_sparks" : "v4_disc_slash", 48, 0.19);
      break;
  }
  if (foe.hp <= 0 && (foe.hasIce || foe.freeze > 0))
    weaponFX(run, foe, "v4_snow", 3.8 * foe.r, 0.3, { shards: 4 });
}

function fireArsenal(run, wp, target, range, hit) {
  const id = wp.id;
  if (TIDE_TRAPS[id]) {
    TIDE_TRAPS[id].cast(run, wp, target, hit, w[id].trap);
    return true;
  }
  const family = ARM_FX[id];
  if (!family) return false;
  const p = run.p, origin = qt(wp), dir = O(p, target);
  wp.volleyIndex = (wp.volleyIndex || 0) + 1;
  hit.color = family[0];
  run.sound(family[1]);
  if (id === "v4_frost") {
    const empowered = wp.volleyIndex % 2 === 0;
    beginSwing(wp, dir, range, Math.sqrt(M(p, target)));
    wp.swing.crystallize = empowered;
    hit.crystallize = empowered;
    for (const foe of run.foes)
      if (foeReady(foe) && M(p, foe) <= (range + foe.r) ** 2 && Math.cos(O(p, foe) - dir) >= -0.5)
        J(run, foe, hit, 108);
    return true;
  }
  if (id === "v4_coil") {
    let bolts = 0;
    for (const foe of run.foes) {
      if (!foeReady(foe) || M(p, foe) > (range + foe.r) ** 2) continue;
      const boost = foe.shockTime > 0;
      if (bolts++ < 6) weaponFX(run, origin, "v4_trail", 13, 0.16, { to: qt(foe) });
      J(run, foe, boost ? { ...hit, power: hit.power * 1.5 } : hit, 92);
    }
    weaponFX(run, p, "v4_shock", range * 2, 0.24, { opacity: 0.62 });
    return true;
  }
  return false;
}

function advancePayload(run, shot, dt) {
  shot.age += dt;
  if (TIDE_TRAPS[shot.id]) return TIDE_TRAPS[shot.id].step(run, shot, dt, w[shot.id].trap);
  // 双月飞轮进化仍保留双程碰撞。基础弩箭由 v14-edge 独立推进。
  if (shot.id === "v4_disc") {
    const from = qt(shot);
    if (shot.returning) {
      shot.left = Math.sqrt(M(run.p, shot));
      shot.dir = O(shot, run.p);
    }
    const dist = Math.min(shot.speed * dt, shot.left);
    Object.assign(shot, A(shot, shot.dir, dist));
    shot.left -= dist;
    for (const foe of foeCandidates(run, from, shot, shot.r)) {
      if (!foeReady(foe) || shot.hits.has(foe) || !Nt(from, shot, foe, shot.r)) continue;
      shot.hits.add(foe);
      J(run, foe, shot, 42);
    }
    if (shot.age > 2.75) shot.left = 0;
    else if (!shot.returning && (shot.left < 1 || shot.x < 8 || shot.y < 8 || shot.x > run.w - 8 || shot.y > run.h - 8)) {
      shot.returning = true;
      shot.speed = 852;
      shot.hits.clear();
      shot.left = 1;
      weaponFX(run, shot, "v4_disc_slash", 70, 0.23, { angle: shot.dir + Math.PI });
    } else if (shot.returning && shot.left < 8) shot.left = 0;
    return;
  }

}

// 所有新增视觉均来自透明 PNG。引擎只变换和混合实际图片，没有缺图时代绘的几何体。
function drawAilments(ctx, run, foe, reduced, clear=false) {
  if (foe.hp <= 0) return;
  const { x, y, r } = foe;
  const t = reduced ? 0 : foe.age;
  const pulse = Math.sin(t * 6 + x * 0.72);
  const size = Math.max(39, r * 2.68);
  // 多重状态时局部显示：毒在脚下、火在左侧、电在右侧、碎甲在血条旁，不遮住怪物本体。
  const toxin = foe.venomTime > 0 || foe.mistUntil > run.elapsed;
  const lit = foe.burnTime > 0;
  const chilled = foe.freeze > 0 || foe.slowTime > 0 || foe.sealTime > 0 || foe.riceTime>0 || foe.poisonSlowUntil>run.elapsed;
  const charged = foe.shockTime > 0;
  const crowded = clear || Number(toxin) + Number(lit) + Number(chilled) + Number(charged) >= 2;
  if (toxin) {
    drawWeaponSprite(ctx, "v4_venom", x, y + r * (crowded ? 1.05 : 0.35), size * 1.25,
      size * ((crowded ? 0.63 : 1.03) + 0.05 * pulse), pulse * 0.13, 0.94);
    const cycle = (t * 1.9 + x * 0.11) % 1;
    if (!clear) drawWeaponSprite(ctx, "poison_bubble", x - 0.72 * r, y - r * cycle, 11 + 5 * cycle, null, 0, 0.93);
  }
  if (foe.freeze > 0) {
    drawWeaponSprite(ctx, "v4_frozen", x, y - 1, size * 1.12, size * 1.15, 0, 0.96);
  } else if (foe.chillTime>0 || foe.slowTime>0 && !(foe.riceTime>0) && !(foe.poisonSlowUntil>run.elapsed)) {
    drawWeaponSprite(ctx, "v4_snow", x, y + r * 0.72, size, size * 0.41, 0, 0.8);
    if (!clear) drawWeaponSprite(ctx, "v4_snow", x - 0.76 * r, y + 0.4 * r, 15 + r * 0.26, null, 0.27 * t);
  }
  if(chilled && !(foe.freeze>0 || foe.chillTime>0) && (foe.riceTime>0 || foe.poisonSlowUntil>run.elapsed || foe.sealTime>0))
    drawWeaponSprite(ctx,"v6_vortex",x,y+r*.88,size*.88,size*.35,.04*pulse,.82);
  if (foe.burnTime > 0) {
    const h = size * ((crowded ? 0.73 : 1.08) + 0.11 * Math.sin(t * 22));
    drawWeaponSprite(ctx, "v4_fire", x + r * (crowded ? -1.1 : 0.13), y + r * 0.96 - h / 2,
      size * (crowded ? 0.72 : 1.19), h, pulse * 0.12);
  }
  if (foe.shockTime > 0) {
    const side = crowded ? 1 : 0;
    const diameter = size * (crowded ? 0.68 : 1.24);
    drawWeaponSprite(ctx, "v4_shock", x + r * 1.2 * side, y + r * 0.33 * side, diameter, diameter, t * 2.6,
      0.9 + 0.09 * Math.sin(t * 21));
  }
  if (foe.breakTime > 0 && breakVisible(foe)) {
    drawWeaponSprite(ctx, "v4_break", x + r * 1.31, y - r * 1.08, Math.max(28, r * 0.9), null, 0.04 * pulse);
  }
}
function beamSprite(ctx, from, to, key, width, alpha) {
  const distance = Math.sqrt(M(from, to));
  if (distance < 1) return;
  drawWeaponSprite(ctx, key, (from.x + to.x) / 2, (from.y + to.y) / 2, distance, width, O(from, to), alpha);
}
function drawArsenalFX(ctx, fx) {
  const p = W(fx.age / fx.life, 0, 1);
  const fade = (fx.opacity ?? 1) * (1 - p * p);
  if (fx.to) return beamSprite(ctx, fx, fx.to, fx.sprite, fx.size, fade);
  if (fx.shards) {
    const inward = fx.inward;
    for (let i = 0; i < fx.shards; i++) {
      const angle = i * $ / fx.shards + fx.x * 0.21;
      const point = A(fx, angle, fx.size * ((inward ? 1 - p : Math.sqrt(p) * 0.67) + 0.08));
      const width = fx.size * (inward ? 0.62 : 0.36) * (1 - 0.35 * p);
      drawWeaponSprite(ctx, fx.sprite, point.x, point.y - (fx.lift || 0) * p, width,
        inward ? 21 : width, angle + (inward ? Math.PI : p * 2), fade);
    }
    return;
  }
  const width = fx.size * (0.35 + 0.65 * (1 - (1 - p) ** 3));
  drawWeaponSprite(ctx, fx.sprite, fx.x, fx.y, width, fx.thin ? 19 : null, fx.angle || 0, fade);
}
function drawArsenalWeapon(ctx, run, wp) {
  const id = wp.id;
  if (!ARM_FX[id] && !TIDE_TRAPS[id]) return false;
  if (id === "v4_frost" && wp.swing) {
    const s = wp.swing;
    const progress = smooth01(s.age / s.duration);
    const angle = s.dir + s.turn * (progress - 0.5) * 4.19;
    const tip = A(run.p, angle, s.radius * 0.72);
    const follow = angle - s.turn * 0.57;
    const trail = A(run.p, follow, s.radius * 0.55);
    drawWeaponSprite(ctx, "v4_icebolt", trail.x, trail.y, s.radius * 1.25, 41,
      follow + s.turn * Math.PI / 2, Math.sin(Math.PI * progress));
    if (s.crystallize) drawWeaponSprite(ctx, "v4_snow", tip.x, tip.y, 85, null, angle, 0.7);
    drawWeaponSprite(ctx, weaponArtId(wp), tip.x, tip.y, 68, 68, angle + Math.PI / 2);
    return true;
  }
  const shift = -6 * wp.recoil;
  const point = A(wp, wp.aim, shift);
  drawWeaponSprite(ctx,weaponArtId(wp),point.x,point.y,44,44,0);
  return true;
}
function drawPayload(ctx, shot) {
  const {x, y, dir, age, id} = shot;
  if (TIDE_TRAPS[id]) {
    TIDE_TRAPS[id].draw(ctx, shot, w[id].trap);
    return true;
  }
  if (!shot.arsenal) {
    // 老武器保留米粒、碎晶等弹头，统一补一条沿实际弹道的短尾迹。
    const d = Math.min(52, shot.speed * age);
    if (d > 4) {
      const point = A(shot, dir, -d / 2);
      const cold = id === "drone" || id === "pulse";
      drawWeaponSprite(ctx, cold ? "v4_icebolt" : "v4_trail", point.x, point.y, d, Math.min(22, shot.r * 2.6), dir, 0.89);
    }
    return false;
  }
  if (id === "v4_disc") {
    drawWeaponSprite(ctx, "v4_disc_slash", x, y, 62, 57, age * 20);
    drawWeaponSprite(ctx, payloadArtId(shot), x, y, 42, 42, age * 20);
  }
  return true;
}
