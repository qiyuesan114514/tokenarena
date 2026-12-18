"use strict";
const WORLD_SCALE = 1.72;
// 摄像机中心和投影都以世界单位计算，HUD 与设备像素比只在渲染时参与换算。
function follow(run, dt, snap = false) {
  const c = run.camera;
  const ease = snap ? 1 : -Math.expm1(-10.5 * dt);
  for (const axis of ["x", "y"]) {
    const horizontal = axis === "x";
    const half = (horizontal ? run.viewW : run.viewH) / 2;
    const limit = (horizontal ? run.w : run.h) - half;
    // 朝未钳制的目标插值，抵达边缘时直接停靠，避免贴墙缓慢爬行。
    c[axis] = W(c[axis] + (run.p[axis] - c[axis]) * ease, half, limit);
  }
}

function resizeWorld(run, width, height, safeW = width / WORLD_SCALE, safeH = height / WORLD_SCALE) {
  clearEncounterGrids(run);
  const sx = width / run.w,
    sy = height / run.h;
  run.w = width;
  run.h = height;
  // viewW / viewH 是扣除 HUD 后用于靠墙停靠、刷怪和屏内提示的安全区域。
  run.viewW = safeW;
  run.viewH = safeH;
  if (!run.p) return;
  // 炮台和光束端点各自保存坐标。锁定的敌人、追踪弹目标均是引用，避免重复变换。
  // 同一端点可能同时给主束和进化特效使用，按引用去重，不作二次缩放。
  const transformed = new WeakSet();
  const transform = (obj) => {
    if (!obj || !Number.isFinite(obj.x) || !Number.isFinite(obj.y) || transformed.has(obj)) return;
    transformed.add(obj);
    obj.x *= sx;
    obj.y *= sy;
  };
  for (const list of [
    [run.p, run.camera, run.revival, run.hazard],
    run.hazardBolts || [],
    run.foes,
    run.kit,
    run.drops,
    run.shots,
    run.surges || [],
    run.eggLobs,
    run.poisonFields,
    run.sauce || [], run.herd || [], run.phantoms || [], [run.signature?.slam],
    run.warnings,
    run.hostile,
    run.zones,
    run.effects,
    run.ghosts,
    run.kimis || [],
    [run.tea?.aim, run.piano, run.bunAim],
    run.cups || [],
    run.stains || [],
    run.fragments || [],
    run.field.zones,
  ]) {
    for (const item of list) {
      transform(item);
      transform(item?.from);
      transform(item?.blinkTo);
      transform(item?.focus); transform(item?.ground);
      transform(item?.station);
      transform(item?.wing);
      transform(item?.swing?.landing);
      transform(item?.to);
    }
  }
  for (const z of run.field.zones) if (z.length) z.length = Math.min(560, width * 0.72);
  for (const pet of run.kimis || []) Y(run, pet, pet.size * 0.5);
  for (const foe of run.foes) Y(run, foe);
  for (const warning of run.warnings) Y(run, warning, warning.r + 9);
  for (const drop of run.drops) Y(run, drop, 14);
  Y(run, run.p, 36);
  alignHazardLanes(run);
  follow(run, 0);
}
const $ = Math.PI * 2,
  M = (t, e) => (t.x - e.x) ** 2 + (t.y - e.y) ** 2,
  O = (t, e) => Math.atan2(e.y - t.y, e.x - t.x),
  A = (t, e, i) => ({ x: t.x + Math.cos(e) * i, y: t.y + Math.sin(e) * i });
function Y(t, e, i = e.r) {
  return (e.x = W(e.x, i, t.w - i)), (e.y = W(e.y, i, t.h - i)), e;
}
// 出场保护和死亡均排除在自动索敌之外；碰撞、范围技与持续伤害也复用同一判定。
function foeReady(foe) {
  return !!foe && foe.hp > 0 && !(foe.arrival > 0);
}
function Tt(t, e, i, s) {
  let a = null,
    n = 1 / 0;
  for (const o of t) {
    if (!foeReady(o) || o.vanish>0 || s?.has(o)) continue;
    const r = M(o, e);
    r < n && r <= (i + o.r) ** 2 && ((a = o), (n = r));
  }
  return a;
}
function Nt(t, e, i, s) {
  const a = e.x - t.x,
    n = e.y - t.y,
    o = W(((i.x - t.x) * a + (i.y - t.y) * n) / (a * a + n * n || 1), 0, 1);
  return (t.x + o * a - i.x) ** 2 + (t.y + o * n - i.y) ** 2 <= (i.r + s) ** 2;
}
function Me(t, e) {
  invalidateFoeGrid(t);
  separateFoes(t, e);
}
