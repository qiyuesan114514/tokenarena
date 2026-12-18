"use strict";

// 池归单局所有，离开对局即可整体回收。标记不可枚举，复制伤害快照不会复制对象所有权。
const POOL_OWNER = Symbol("poolOwner");
const POOL_SCRATCH = Symbol("poolScratch");
const POOL_BOUNDS = Object.freeze({
  text: 240, effects: 256, hostile: 1024, foe: 384, shots: 768, volley: 256, drops: 2048,
  seals: 64, eggLobs: 64, poisonFields: 256, ghosts: 16, zones: 128, hazardBolts: 9,
  sauce: 96, phantoms: 12, herd: 12,
  cups: 4, stains: 6, fragments: 48,
});
function poolTake(run, kind) {
  const table = run.pools || (run.pools = Object.create(null));
  const bucket = table[kind] || (table[kind] = {
    kind, free: [], active: 0, peak: 0, created: 0, reused: 0, released: 0, discarded: 0,
  });
  let obj = bucket.free.pop();
  if (obj) bucket.reused++;
  else {
    obj = kind === "volley" ? new Map() : {};
    Object.defineProperty(obj, POOL_OWNER, { value: null, writable: true });
    if (kind === "shots" || kind === "eggLobs" || kind === "hazardBolts" || kind === "cups") {
      Object.defineProperty(obj, POOL_SCRATCH, { value: { to: { x: 0, y: 0 } } });
    }
    bucket.created++;
  }
  obj[POOL_OWNER] = bucket;
  bucket.active++;
  if (bucket.active > bucket.peak) bucket.peak = bucket.active;
  return obj;
}
function poolGive(run, kind, obj) {
  const bucket = run.pools?.[kind];
  // 测试夹具、跨局误传及重复归还都不会混入可用池。
  if (!bucket || !obj || obj[POOL_OWNER] !== bucket) return false;
  if (kind === "shots") {
    // 散弹同轮共享一张分伤表，最后一颗离场才清。穿透、回旋和脉冲去重集每弹独享。
    if (obj.volley && --obj.volley.users === 0) poolGive(run, "volley", obj.volley);
    const scratch = obj[POOL_SCRATCH];
    scratch.hits?.clear();
    scratch.resolved?.clear();
  } else if (kind === "volley") obj.clear();
  else if (kind === "eggLobs") poolGive(run, "lobHit", obj.hit);
  // 不用 delete，保留热对象的隐藏类；所有关联对象、可选布尔开关和计时器均要断开。
  for (const key in obj) obj[key] = undefined;
  obj[POOL_OWNER] = null;
  bucket.active--;
  bucket.released++;
  if (bucket.free.length < (POOL_BOUNDS[kind] ?? 128)) bucket.free.push(obj);
  else bucket.discarded++;
  return true;
}
function releaseListed(run, name, obj) {
  poolGive(run, name === "effects" && obj.kind === "text" ? "text" : name, obj);
}
function poolClear(run, name) {
  const list = run[name];
  if (!list) return (run[name] = []);
  for (let i = 0; i < list.length; i++) releaseListed(run, name, list[i]);
  list.length = 0;
  return list;
}
// 保持绘制和命中次序，不为每一帧创建 filter 结果数组。
function poolFilter(run, name, keep, dt) {
  const list = run[name];
  let write = 0;
  for (let i = 0; i < list.length; i++) {
    const obj = list[i];
    if (keep(obj, run, dt)) list[write++] = obj;
    else releaseListed(run, name, obj);
  }
  list.length = write;
}
const keepShot = shot => shot.left > 0;
const keepEnemyShot = (b, run) => b.life > 0 && b.x > -10 && b.x < run.w + 10 && b.y > -10 && b.y < run.h + 10;
const keepEgg = lob => lob.age + 1e-9 < lob.flight;
const keepCloud = field => field.age + 1e-9 < field.life;
const keepZone = zone => zone.time > 0;
const keepDrop = drop => !drop.done;
const keepEffect = (fx, run, dt) => (fx.age += dt) < fx.life;
const keepGhost = (ghost, run, dt) => (ghost.age += dt) < 0.28;
function spawnDrop(run, kind, x, y, amount = 0, large = false, margin = 16) {
  const drop = poolTake(run, "drops");
  drop.kind = kind;
  drop.x = x;
  drop.y = y;
  drop.age = 0;
  drop.amount = amount;
  drop.large = large;
  drop.done = drop.magnet = false;
  run.drops.push(Y(run, drop, margin));
  return drop;
}
function poolPoint(entity, point) {
  const pos = entity[POOL_SCRATCH].to;
  pos.x = point.x;
  pos.y = point.y;
  return pos;
}
function spawnShot(run, hit, x, y, dir, speed, radius, left) {
  const shot = poolTake(run, "shots");
  shot.id = hit.id;
  shot.core = hit.core;
  shot.power = hit.power;
  shot.tier = hit.tier;
  shot.color = hit.color;
  shot.affix = hit.affix;
  shot.x = x;
  shot.y = y;
  shot.dir = dir;
  shot.r = radius;
  shot.speed = speed;
  shot.left = left;
  shot.age = 0;
  const scratch = shot[POOL_SCRATCH];
  shot.hits = scratch.hits || (scratch.hits = new Set());
  if (hit.volley) {
    shot.volley = hit.volley;
    hit.volley.users++;
  }
  if (hit.id === "pulse") shot.resolved = scratch.resolved || (scratch.resolved = new Set());
  run.shots.push(shot);
  return shot;
}
function spawnVFX(run, kind, x, y) {
  const items = run.effects;
  // 达到画面预算时复用最老一项；特效不负责战斗计时或碰撞。
  if (items.length >= 220) releaseListed(run, "effects", items.shift());
  const fx = poolTake(run, kind === "text" ? "text" : "effects");
  fx.kind = kind;
  fx.x = x;
  fx.y = y;
  fx.age = 0;
  items.push(fx);
  return fx;
}
function spawnHitFX(run, foe, hit, direction, amount, crit, permanent) {
  if (!permanent && amount > 0) {
    const text = spawnVFX(run, "text", foe.x, foe.y);
    text.text = Math.round(amount * 10) / 10;
    text.damage = true;
    text.crit = crit;
    text.dir = direction;
    text.lane = foe.numberLane = ((foe.numberLane ?? 1) + 1) % 3;
    text.color = crit ? "#ffdc72" : "#fff8eb";
    text.life = crit ? 0.56 : 0.44;
  }
  const spark = spawnVFX(run, "spark", foe.x, foe.y);
  spark.color = hit.color;
  spark.life = 0.21;
  spark.crit = crit;
  spark.dir = hit.dir ?? direction;
}
// 只报实回量，过量治疗仍照常给法则蓄能。小额连续再生攒到 1 点再报，连吸在同一行合计
function showHealing(run, gained, requested) {
  const p = run.p;
  p.healed = (p.healed || 0) + gained;
  if (p.healed < .05 || (requested < 1 && p.healed < 1-1e-8)) return;
  let fx = p.healText;
  // 目标被短效预算挤出后不可改写复用的对象
  if (!fx?.healing || fx.age >= .39) {
    fx = p.healText = spawnVFX(run,"text",p.x+29,p.y-21);
    fx.life=.59;
    fx.color="#80ffb0";
    fx.healing=0;
  }
  fx.healing += p.healed;
  fx.text="+" + Number(fx.healing.toFixed(1));
  p.healed = 0;
}
function spawnTick(run, x, y, value, color, life) {
  const text = spawnVFX(run, "text", x, y);
  text.text = value;
  text.color = color;
  text.life = life;
}
