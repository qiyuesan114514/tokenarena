"use strict";
// 这些弹体沿用 shots 对象池。只有牵电叉借用两只敌人作端点，放到池已追踪的 target / origin 字段。
const TIDAL_ACTIONS = {
  v5_tesla: {
    start(run, shot, victim, def) {
      shot.target = victim;
      shot.origin = Tt(run.foes, victim, def.linkRange, new Set([victim])) || run.p;
      shot.to = poolPoint(shot, victim);
      shot.width = def.width;
      shot.beat = 0;
    },
    step(run, shot, dt, def) {
      // 端点死亡后，最后一次落点原地放完剩下的电，不突跳到下一只怪身上。
      if (foeReady(shot.origin) || shot.origin === run.p || !shot.anchored) {
        shot.x = shot.origin.x; shot.y = shot.origin.y; shot.anchored = true;
      }
      if (foeReady(shot.target)) poolPoint(shot, shot.target);
      while (shot.beat < 3 && shot.age >= shot.beat * def.interval - 1e-8) {
        shot.beat++;
        for (const f of foeCandidates(run, shot, shot.to, shot.width)) {
          if (!foeReady(f) || !Nt(shot, shot.to, f, shot.width)) continue;
          J(run, f, { ...shot, power: shot.power * 0.54 }, 8);
          markStatus(run, f, "shock", 0, 1.1);
        }
      }
      if (shot.age >= def.interval * 2 + 0.13) shot.left = 0;
    },
    paint(ctx, shot, def) {
      const flash = 1 - (shot.age % def.interval) / def.interval;
      beamSprite(ctx, shot, shot.to, "v4_trail", 15 + 9 * flash, 0.4 + 0.58 * flash);
      for (const point of [shot, shot.to])
        drawWeaponSprite(ctx, "v4_shock", point.x, point.y, 34 + 20 * flash, null, shot.age * 11);
    },
  },
  v5_manta: {
    start(run, shot, victim, def) {
      const dx = Math.sqrt(M(shot, victim));
      // 始终把第二枚投在出手时的目标点，首尾各偏移一格；贴身时从身后进入，不额外偷伤。
      const start = A(victim, shot.dir, -Math.max(dx, def.spacing + 34));
      shot.x = start.x; shot.y = start.y;
      shot.to = poolPoint(shot, A(victim, shot.dir, def.spacing + 58));
      shot.count = 0;
      shot.blast = def.blast * (1 + run.stats.range / 100);
      shot.duration = Math.sqrt(M(shot, shot.to)) / def.speed;
      shot.interval = def.spacing / def.speed;
      shot.next = shot.duration - (def.spacing * 2 + 58) / def.speed;
    },
    step(run, shot, dt) {
      const d = W(dt / Math.max(1e-8, shot.duration - (shot.age - dt)), 0, 1);
      shot.x += (shot.to.x - shot.x) * d;
      shot.y += (shot.to.y - shot.y) * d;
      while (shot.count < 3 && shot.age >= shot.next - 1e-8) {
        const point = qt(shot);
        weaponFX(run, point, "v4_splash", 2 * shot.blast, 0.32);
        weaponFX(run, point, "rocket_sparks", 1.4 * shot.blast, 0.23);
        const strike = { ...shot, origin: point };
        for (const f of foeCandidates(run, point, point, shot.blast, 1))
          if (foeReady(f) && M(f, point) <= (shot.blast + f.r) ** 2) J(run, f, strike, 41);
        shot.next += shot.interval;
        shot.count++;
      }
      if (shot.age >= shot.duration) shot.left = 0;
    },
    paint(ctx, shot) {
      const dir = O(shot, shot.to), back = A(shot, dir, -39);
      drawWeaponSprite(ctx, "v4_icebolt", back.x, back.y, 85, 19, dir);
      drawWeaponSprite(ctx, payloadArtId(shot), shot.x, shot.y, 72, null, dir + Math.PI / 2);
    },
  },
  v5_bell: {
    start(run, shot, victim, def, range) {
      shot.x = run.p.x; shot.y = run.p.y;
      shot.maxRadius = range;
      shot.ring = 0;
      shot.to = shot.origin = poolPoint(shot, run.p); // 旋转时跟随世界缩放，只变换一次。
    },
    step(run, shot, dt, def) {
      const from = shot.ring;
      const fraction = Math.min(1, shot.age / def.duration);
      const reach = shot.ring = shot.maxRadius * fraction;
      // 只命中扫到的环带；波前已经经过的安全区不反复补伤。
      for (const f of foeCandidates(run, shot, shot, reach)) {
        if (!foeReady(f) || shot.hits.has(f)) continue;
        const distance = Math.sqrt(M(shot, f));
        if (distance > reach + f.r || distance + f.r < from - 5) continue;
        shot.hits.add(f);
        markStatus(run, f, "break", 0, 2);
        J(run, f, shot, 128 + 330 * fraction);
      }
      if (fraction >= 1) shot.left = 0;
    },
    paint(ctx, shot, def) {
      const size = 2.2 * shot.ring;
      drawWeaponSprite(ctx, "v5_evo_fx_2", shot.x, shot.y, size, size, shot.age * 1.2,
        0.79 - 0.56 * shot.age / def.duration);
    },
  },
  v5_viper: {
    start(run, shot, victim, def, range) {
      shot.speed = def.speed;
      shot.left = range + 70;
      shot.blast = def.blast * (1 + run.stats.range / 100);
    },
    step(run, shot, dt, def) {
      const prev = qt(shot), travel = Math.min(shot.left, dt * shot.speed);
      Object.assign(shot, A(prev, shot.dir, travel));
      shot.left -= travel;
      let victim, nearest = Infinity;
      for (const f of foeCandidates(run, prev, shot, shot.r)) {
        if (!foeReady(f) || !Nt(prev, shot, f, shot.r)) continue;
        const distance = M(prev, f);
        if (distance < nearest) { victim = f; nearest = distance; }
      }
      if (!victim) return;
      shot.left = 0;
      if (!(victim.viperUntil >= run.elapsed)) {
        victim.viperUntil = run.elapsed + def.mark;
        victim.viperHits = 0;
      }
      const detonate = ++victim.viperHits >= 3;
      if (detonate) { victim.viperHits = 0; victim.viperUntil = -1; }
      J(run, victim, shot, 21);
      markStatus(run, victim, "venom", shot.power, 1.5,true,shot.id);
      if (!detonate) {
        if (foeReady(victim)) weaponFX(run, victim, "poison_bubble", 30, 0.34, { shards: victim.viperHits, lift: 10 });
        return;
      }
      weaponFX(run, victim, "v4_venom", 2 * shot.blast, 0.52);
      weaponFX(run, victim, "poison_bubble", shot.blast, 0.39, { shards: 7, lift: 15 });
      const burst = { ...shot, origin: qt(victim), power: shot.power * 1.32 };
      for (const f of foeCandidates(run, victim, victim, shot.blast, 1)) {
        if (!foeReady(f) || M(f, victim) > (shot.blast + f.r) ** 2) continue;
        J(run, f, burst, 48);
        markStatus(run, f, "venom", shot.power, 2,true,shot.id);
      }
    },
    paint(ctx, shot) {
      const tail = A(shot, shot.dir, -16);
      drawWeaponSprite(ctx, "v4_trail", tail.x, tail.y, 59, 13, shot.dir);
      drawWeaponSprite(ctx, "poison_bubble", shot.x, shot.y, 19, null, shot.dir);
    },
  },
};
function castTidalArm(run, wp, victim, range, hit) {
  const spec = TIDAL_ARMS[wp.id];
  if (!spec) return false;
  hit.color = spec.color;
  run.sound(spec.cue);
  const shot = spawnShot(run, hit, wp.x, wp.y, O(wp, victim), 0, 7, 1);
  shot.tidal = true;
  shot.sourceWeapon = wp;
  TIDAL_ACTIONS[wp.id].start(run, shot, victim, spec, range);
  return true;
}
function stepTidalArm(run, shot, dt) {
  shot.age += dt;
  TIDAL_ACTIONS[shot.id].step(run, shot, dt, TIDAL_ARMS[shot.id]);
}
function drawTidalArm(ctx, run, wp) {
  if (!TIDAL_ARMS[wp.id]) return false;
  if (wp.id === "v5_manta" && run.shots.some(s => s.sourceWeapon === wp)) return true;
  const angle = wp.id === "v5_bell" ? 0.32 * Math.sin(wp.recoil * $) : wp.id === "v5_viper" ? wp.aim - 2.46 : 0;
  drawWeaponSprite(ctx, weaponArtId(wp), wp.x, wp.y - 4 * wp.recoil, 46, null, angle);
  return true;
}
