"use strict";

// 桶只存下标。中心只注册一次；查询矩形按本批次最大的实体半径外扩，
// 因而跨桶的首领、穿越多桶的飞轮都不会漏检，也不用额外 Set 去重。
const HASH_SIDE = 64;
const bucketKey = (x, y) => y * 1048576 + x;
const inCreationOrder = (a, b) => a - b;
class CombatGrid {
  constructor() {
    this.table = new Map();
    this.used = [];
    this.indices = [];
    this.output = [[], [], [], [], []];
    this.queries = this.candidates = this.possible = this.rebuilds = 0;
    this.invalidate();
  }
  invalidate(keepSlots = false) {
    for (const bucket of this.used) bucket.length = 0;
    this.used.length = 0;
    if (this.table.size > 4096) this.table.clear();
    if (!keepSlots) for (const result of this.output) result.length = 0;
    this.source = null;
    this.count = this.maxRadius = 0;
  }
  begin(source) {
    this.invalidate(true);
    this.source = source;
    this.count = source.length;
    this.rebuilds++;
  }
  insert(index, cell) {
    const f = this.source[index];
    const key = cell ?? bucketKey(Math.floor(f.x / HASH_SIDE), Math.floor(f.y / HASH_SIDE));
    let bucket = this.table.get(key);
    if (!bucket) this.table.set(key, bucket = []);
    if (!bucket.length) this.used.push(bucket);
    bucket.push(index);
    if (f.r > this.maxRadius) this.maxRadius = f.r;
  }
  rebuild(source) {
    this.begin(source);
    for (let i = 0; i < source.length; i++) this.insert(i);
  }
  // 返回借用缓冲区，不能跨帧保存。各槽给弹道、爆炸、近战、附加效果和击杀传染，避免嵌套覆盖。
  query(from, to, radius, slot = 0) {
    const out = this.output[slot], indices = this.indices;
    indices.length = out.length = 0;
    const growth = radius + this.maxRadius + 1e-7;
    const x0 = Math.floor((Math.min(from.x, to.x) - growth) / HASH_SIDE);
    const y0 = Math.floor((Math.min(from.y, to.y) - growth) / HASH_SIDE);
    const x1 = Math.floor((Math.max(from.x, to.x) + growth) / HASH_SIDE);
    const y1 = Math.floor((Math.max(from.y, to.y) + growth) / HASH_SIDE);
    this.queries++;
    this.possible += this.count;
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 4096) {
      // 超大半径的全图技能不遍历一大片空桶。
      for (let j = 0; j < this.count; j++) out.push(this.source[j]);
    } else {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const bucket = this.table.get(bucketKey(x, y));
        if (bucket) for (let j = 0; j < bucket.length; j++) indices.push(bucket[j]);
      }
      // 同时命中时仍与原来数组遍历顺序一致；穿透、击杀、选靶和随机数序列不变。
      if (indices.length > 1) indices.sort(inCreationOrder);
      for (let j = 0; j < indices.length; j++) out.push(this.source[indices[j]]);
    }
    this.candidates += out.length;
    return out;
  }
}
function invalidateFoeGrid(run) {
  // 这里只标脏；区域技或事件在迭代中触发位移时，不截断外层借用的候选列表。
  // 下次查询重建桶，只复用自己这一槽。生命回收边界才清空所有临时引用。
  if (run.foeGrid) run.foeGrid.source = null;
}
function foeCandidates(run, from, to, radius, slot = 0) {
  const grid = run.foeGrid ??= new CombatGrid();
  if (grid.source !== run.foes || grid.count !== run.foes.length) grid.rebuild(run.foes);
  return grid.query(from, to, radius, slot);
}
function clearEncounterGrids(run) {
  run.foeGrid?.invalidate();
  run.hostileGrid?.invalidate();
  run.separationGrid?.invalidate();
}

// 邻近排斥保持原来的逐个插入、相同遍历顺序；半径大于格宽时再多取一圈。
function separateFoes(run, foes) {
  const grid = run.separationGrid ??= new CombatGrid();
  grid.begin(foes);
  for (let index = 0; index < foes.length; index++) {
    const s = foes[index];
    if (!foeReady(s)) continue;
    const cx = Math.floor(s.x / HASH_SIDE), cy = Math.floor(s.y / HASH_SIDE);
    const span = Math.ceil((s.r + grid.maxRadius) * 0.84 / HASH_SIDE);
    for (let y = cy - span; y <= cy + span; y++) for (let x = cx - span; x <= cx + span; x++) {
      const nearby = grid.table.get(bucketKey(x, y));
      if (!nearby) continue;
      for (let j = 0; j < nearby.length; j++) {
        const h = foes[nearby[j]], min = (s.r + h.r) * 0.84;
        if (M(s, h) >= min * min) continue;
        let dx = s.x - h.x, dy = s.y - h.y;
        let distance = Math.hypot(dx, dy);
        // 召唤或聚怪可能把两个中心压到同一点。给它们一个稳定的分离方向，不消耗掉落随机数。
        if (distance < 1e-7) {
          const angle = (index + nearby[j] * .5) * 2.399963;
          dx = Math.cos(angle); dy = Math.sin(angle); distance = 1;
        }
        const amount = (min - distance) * 0.38 / distance;
        if (!s.staged) { s.x += amount * dx; s.y += amount * dy; }
        // 早先入桶的敌人可能被后一个重新推过边界，不等到下一帧再回收。
        if (!h.staged) { h.x -= amount * dx; h.y -= amount * dy; Y(run,h); }
      }
    }
    Y(run, s);
    grid.insert(index);
  }
}

function advanceHostileGrid(run, dt) {
  const shots = run.hostile, p = run.p;
  if (!shots.length) { run.hostileGrid?.invalidate(); return; }
  const grid = run.hostileGrid ??= new CombatGrid();
  grid.begin(shots);
  let padding = 0;
  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    if (shot.life <= 0) continue;
    // 寿命决定射程。最后不足一帧也要判定，但只扫到预警线终点。
    const span = Math.min(dt, shot.life);
    const dx = shot.vx * span, dy = shot.vy * span;
    shot.prevX = shot.x;
    shot.prevY = shot.y;
    shot.x += dx;
    shot.y += dy;
    shot.life -= dt;
    padding = Math.max(padding, Math.abs(dx), Math.abs(dy));
    grid.insert(i);
  }
  // 敌弹按终点入桶。先补齐本帧最大位移，再按线段最近点判定命中/擦弹。
  for (const s of grid.query(p, p, p.r + 10 + padding)) {
    const dx = s.x - s.prevX, dy = s.y - s.prevY;
    const q = W(((p.x - s.prevX) * dx + (p.y - s.prevY) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    const distance2 = (p.x - s.prevX - q * dx) ** 2 + (p.y - s.prevY - q * dy) ** 2;
    if (distance2 < (p.r + s.r) ** 2) {
      s.life = 0;
      run.hurt(s.damage, s.hitSource, s.sniper ? "狙击" : s.hitAttack);
      // 白米饭复活同步清屏，后面的借用对象此时都已归还弹池。
      if (!shots.length) break;
    } else if (!s.near && distance2 < (p.r + s.r + 10) ** 2) {
      s.near = true;
      run.talk.say("graze", run.elapsed);
    }
  }
  grid.invalidate();
}

const chargeRate = foe => (foe.moveRate ?? 1) * (foe.rushRate ?? 1);

function enemyFacing(foe, right) {
  const base = foe.spriteFace ?? (foe.move ? -1 : 1);
  return base === 0 ? 1 : right ? base : -base;
}

// 生命 ID 只供诊断/事件识别。持续命中仍依赖对象身份，所以死者先隔离，
// 等所有追踪弹、裁决、弹组、挥击和冲锋都不再引用它，才真正归池。
function acquireEnemy(run, id, x, y, def, cfg, extra, health, wave) {
  const foe = poolTake(run, "foe");
  Object.assign(foe, def);
  run.nextFoeId = (run.nextFoeId || 0) + 1;
  foe.lifeId = run.nextFoeId;
  foe.id = id;
  foe.name = def.boss && extra > 0 ? def.name + "（无尽）" : def.name;
  foe.x = x; foe.y = y;
  foe.hp = foe.max = health;
  foe.age = 0;
  foe.arrival = FOE_ARRIVAL;
  foe.shield = id === "guard" ? Math.ceil(health * 0.6) : 0;
  foe.face = enemyFacing(foe, x < run.p.x);
  foe.phase = 1;
  foe.attack = id === "lancer" || id === "sniper" ? 0.35 : id === "bloom" || id === "warden" ? 0.05 : 1.1;
  foe.skill = 3.9;
  foe.speed = def.speed * cfg.spd;
  foe.damage = Math.max(1, def.damage + Math.floor((wave - 1) * 0.39) - (wave === 1 ? 1 : 0));
  // 在基础攻击及波次加值之后乘一次。敌弹、冲锋和首领落点引用同一个面板。
  foe.damage *= (cfg.factor ?? 1) * (cfg.damageScale ?? 1);
  // 冲刺不用普攻时钟或步行速度，预警和实冲共用同一倍率，不加快弹速和瞬移
  foe.rushRate = cfg.rushRate ?? 1;
  if (def.rushSpeed) foe.rushSpeed = def.rushSpeed * foe.rushRate;
  if (cfg.twin === id) {
    foe.elite = undefined;
    foe.boss = true;
  }
  if (cfg.trial === "elite" && cfg.encounter === id) foe.chest = "rare_chest";
  foe.flash = foe.freeze = foe.slowTime = foe.slow = foe.sealTime = 0;
  foe.riceTime = foe.riceSlow = foe.kx = foe.ky = 0;
  return foe;
}
// 一次清场可能同时杀死大量敌人。批量回收只遍历一次当前弹幕的引用边，
// 不为每个死者都做一次完整扫描；少量死者仍以 Set.has / Map.has 作常数时间判定。
function pinEnemy(foe, epoch) {
  if (foe?.lifeId && foe.hp <= 0) foe.pinnedAtEpoch = epoch;
}
function pinAttack(hit, epoch) {
  if (!hit) return;
  pinEnemy(hit.target, epoch);
  pinEnemy(hit.origin, epoch);
  if (hit.hits) for (const f of hit.hits) pinEnemy(f, epoch);
  if (hit.resolved) for (const f of hit.resolved) pinEnemy(f, epoch);
  if (hit.volley) for (const f of hit.volley.keys()) pinEnemy(f, epoch);
}
function pinActiveAttacks(run) {
  const epoch = run.retirementEpoch = (run.retirementEpoch || 0) + 1;
  for (const shot of run.shots) pinAttack(shot, epoch);
  for (const seal of run.seals) pinEnemy(seal.target, epoch);
  for (const entry of run.kit) pinAttack(entry.swing?.hit, epoch);
  pinAttack(run.rocketCharge?.hit, epoch);
  return epoch;
}
function pinsFoe(hit, foe) {
  return hit && (hit.target === foe || hit.origin === foe || hit.hits?.has(foe) ||
    hit.resolved?.has(foe) || hit.volley?.has(foe));
}
function foePinned(run, foe) {
  for (const shot of run.shots) if (pinsFoe(shot, foe)) return true;
  for (const seal of run.seals) if (seal.target === foe) return true;
  for (const entry of run.kit) if (pinsFoe(entry.swing?.hit, foe)) return true;
  return pinsFoe(run.rocketCharge?.hit, foe);
}
function retireFoes(run, endWave = false) {
  const foes = run.foes;
  if (!foes) return;
  run.foeGrid?.invalidate();
  const held = run.quarantinedFoes ??= [];
  let live = 0;
  for (let i = 0; i < foes.length; i++) {
    const f = foes[i];
    if (endWave || f.hp <= 0) held.push(f);
    else foes[live++] = f;
  }
  foes.length = live;
  const epoch = !endWave && held.length > 4 ? pinActiveAttacks(run) : 0;
  let pending = 0;
  for (let j = 0; j < held.length; j++) {
    const f = held[j];
    if (!endWave && (epoch ? f.pinnedAtEpoch === epoch : foePinned(run, f))) held[pending++] = f;
    else poolGive(run, "foe", f);
  }
  held.length = pending;
  if (endWave) clearEncounterGrids(run);
}
