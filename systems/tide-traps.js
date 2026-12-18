"use strict";
// 异步武器共用弹池、出场保护、同轮去重和目标生命周期。离开战斗时由 shots 统一回收。
function tidePayload(run, wp, target, hit) {
  const obj = spawnShot(run, hit, wp.x, wp.y, O(wp, target), 0, 9, 1);
  obj.arsenal = true;
  return obj;
}
function tideBlast(run, obj, spec, knock, burn = false) {
  const radius = spec.radius * (1 + run.stats.range / 100);
  for (const foe of foeCandidates(run, obj, obj, radius, 1)) {
    if (!foeReady(foe) || M(foe, obj) > (radius + foe.r) ** 2) continue;
    J(run, foe, obj, knock);
    if (burn) markStatus(run, foe, "burn", obj.power, 1.5, true, obj.id);
  }
  weaponFX(run, obj, burn ? "rocket_sparks" : "v4_splash", radius * 2, .28);
  if (burn) weaponFX(run, obj, "v4_fire", radius * 1.55, .31);
  shake(run, 1.6, obj);
  obj.left = 0;
}
const TIDE_TRAPS = {
  v5_mine: {
    cast(run, wp, target, hit, spec) {
      // 前后各埋一枚，后雷慢半拍。落点固定，可把新一批怪引回来。
      const dir = O(run.p, target);
      for (let n = 0; n < 2; n++) {
        const mine = tidePayload(run, wp, target, hit);
        mine.to = poolPoint(mine, Y(run, A(target, dir, n ? 78 : -22), 16));
        mine.arm = spec.flight + spec.arm + n * .32;
        mine.triggerAt = spec.life;
      }
      run.sound("shot");
    },
    step(run, mine, dt, spec) {
      const t = W(dt / Math.max(1e-8, spec.flight - mine.age + dt), 0, 1);
      mine.x += (mine.to.x - mine.x) * t;
      mine.y += (mine.to.y - mine.y) * t;
      if (mine.age + 1e-8 < mine.triggerAt) {
        if (mine.age + 1e-8 < mine.arm || !Tt(run.foes, mine, spec.trigger)) return;
      }
      // 链式引爆按模拟时间排队，不递归调用命中，不引爆仍在飞行的雷。
      for (const other of run.shots) {
        if (other === mine || other.id !== mine.id || other.left <= 0 || other.age < spec.flight - 1e-8) continue;
        if (M(mine, other) <= spec.chain ** 2) other.triggerAt = Math.min(other.triggerAt, other.age + spec.fuse);
      }
      mine.origin = mine.to;
      tideBlast(run, mine, spec, 63, true);
      run.sound("flame");
    },
    draw(ctx, mine, spec) {
      const lift = 45 * Math.sin(Math.PI * Math.min(1, mine.age / spec.flight));
      const chained = mine.triggerAt < spec.life;
      const size = chained ? 51 : mine.age >= mine.arm ? 39 + Math.sin(mine.age * 18) * 3 : 33;
      if (chained) drawWeaponSprite(ctx, "v4_fire", mine.x, mine.y - 12, 55, null);
      drawWeaponSprite(ctx, payloadArtId(mine), mine.x, mine.y - lift, size, null, lift * .1);
    },
  },
  v5_hourglass: {
    cast(run, wp, target, hit, spec) {
      const mark = tidePayload(run, wp, target, hit);
      mark.x = target.x; mark.y = target.y;
      mark.target = target; mark.baseline = target.hp;
      markStatus(run, target, "slow", 0, spec.wait);
      weaponFX(run, wp, "v4_trail", 12, .19, {to:qt(target)});
      run.sound("sealLock");
    },
    step(run, mark, dt, spec) {
      const victim = mark.target;
      mark.x = victim.x; mark.y = victim.y;
      if (victim.hp > 0 && mark.age + 1e-8 < spec.wait) return;
      const lost = Math.max(0, mark.baseline - Math.max(0, victim.hp));
      const echo = Math.min(Math.round(lost * spec.echo), mark.power * spec.cap);
      mark.power += echo;
      mark.origin = poolPoint(mark, mark);
      tideBlast(run, mark, spec, 24);
      if (echo > 0) weaponFX(run, mark, "v4_disc_slash", 145, .32);
      run.sound("sealFall");
    },
    draw(ctx, mark, spec) {
      const t = Math.min(1, mark.age / spec.wait);
      const charged = W((mark.baseline - mark.target.hp) * spec.echo / (mark.power * spec.cap), 0, 1);
      const size = 34 + 14 * charged;
      drawWeaponSprite(ctx, payloadArtId(mark), mark.x, mark.y - mark.target.r - size / 2, size, null, t * Math.PI);
    },
  },
};
