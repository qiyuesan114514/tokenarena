"use strict";
function getWaveCfg(wave) {
  if (wave <= CLEAR_WAVE) return WAVE_CFG[wave - 1];
  const ex = wave - CLEAR_WAVE;
  const last = WAVE_CFG.at(-1);
  const extra = Math.min(3, Math.floor(ex / 2));
  const endlessTide = (ex - 1) / (ex + 17);
  const late = Math.max(0, ex - 10);
  const reinforcements = ENDLESS_REINFORCEMENTS.find(chunk => wave >= chunk.from)?.slots ?? [];
  return {
    ...last,
    init: 6 + Math.min(2, Math.floor(ex / 12)),
    bMin: 4 + extra,
    bMax: 7 + extra,
    spMin: 0.5 - 0.10 * endlessTide,
    spMax: 0.76 - 0.15 * endlessTide,
    cap: ENDLESS_CAP - reinforcements.length,
    hp: last.hp + ex * 0.32 + ex * ex * 0.045,
    spd: Math.min(1.85, last.spd + ex * 0.045) + 0.12 * late / (late + 18),
    endlessTide,
    reinforcements,
    slime: 0.16,
    encounter: wave % 10 === 0 ? "abyss" : wave % 5 === 0 ? "firewall" : null,
  };
}
const At = (wave) => getWaveCfg(wave).encounter;

function rollTrials(danger, rng) {
  const schedule = [];
  let eliteIndex = 0;
  // 先按波次排好再分配精英种类，前期不会提前遭遇高血量首领。
  const windows = TRIAL_WINDOWS.slice(0, DANGER_RULES[danger].trials).sort((a,b)=>a.first-b.first);
  for (const { first, horde } of windows) {
    const wave = first + Number(rng() >= .5);
    const swarm = horde > 0 && rng() < horde;
    schedule.push(Object.freeze({
      wave, kind: swarm ? "horde" : "elite",
      encounter: swarm ? null : (first < 11 || eliteIndex++ % 2 === 0 ? "elite" : "firewall"),
    }));
  }
  return Object.freeze(schedule);
}
function dangerWave(run) {
  const rules = DANGER_RULES[run.danger];
  const trial = run.trials.find(event => event.wave === run.wave);
  const cfg = {
    ...getWaveCfg(run.wave),
    factor: 1 + rules.bonus / 100,
    trial: trial?.kind, supply: WAVE_SUPPLIES[run.wave],
    twin: run.wave === CLEAR_WAVE ? rules.twin : null,
  };
  const tuning = run.enemyTuning || DEFAULT_ENEMY_TUNING;
  cfg.hpScale = tuning.hp / 100;
  cfg.damageScale = tuning.damage / 100 * (1 + 0.28 * (cfg.endlessTide ?? 0));
  cfg.rushRate = tuning.speed / 100;
  cfg.spd *= (1 + rules.speed / 100) * cfg.rushRate;
  if (rules.king && cfg.encounter === "abyss") cfg.encounter = rules.king;
  const named=TRENCH_ENCOUNTERS[run.wave] || shoalEncounter(run.danger,run.wave,run.trials);
  if (named && !(_t[named].minDanger>run.danger)) cfg.encounter=named;
  if (trial?.encounter) cfg.encounter = trial.encounter;
  if (trial?.kind === "horde") {
    cfg.init += HORDE_RULES.extraBatch;
    cfg.bMin += HORDE_RULES.extraBatch;
    cfg.bMax += HORDE_RULES.extraBatch;
    cfg.cap += HORDE_RULES.extraCap;
    cfg.spMin *= HORDE_RULES.interval;
    cfg.spMax *= HORDE_RULES.interval;
  }
  return cfg;
}
function spawnEncounter(run) {
  const { encounter, twin } = run.waveCfg;
  if (!encounter) return;
  if (!twin) return B(run, encounter);
  // 对角分列，两个首领在同一帧预告、同一帧解除保护，窄屏也能同时看到。
  const dx = run.viewW * .28, dy = run.viewH * .16;
  B(run, encounter, { x: run.p.x - dx, y: run.p.y - dy });
  B(run, twin,      { x: run.p.x + dx, y: run.p.y + dy });
}
function dropIncome(run, foe) {
  if (run.waveCfg.trial !== "horde") return foe.value;
  // 细分到百分之一枚，避免 1 Token 的小怪在逐只向下取整时颗粒无收。
  const units = run.hordeCarry + foe.value * HORDE_RULES.tokenPercent;
  run.hordeCarry = units % 100;
  return Math.floor(units / 100);
}

// 同场上限要把正在预告的怪也算进去
function activeFoeCounts(t) {
  // 一批最多九只。只扫一遍存活与预警队列，同批后续抽取复用计数。
  const counts = t.spawnCounts ??= new Map();
  counts.clear();
  for (const f of t.foes) if (f.hp > 0) counts.set(f.id, (counts.get(f.id) || 0) + 1);
  for (const f of t.warnings) counts.set(f.id, (counts.get(f.id) || 0) + 1);
  return counts;
}
class Re {
  constructor(hero) {
    this.quotes = hero?.quotes || {};
    (this.readyAt = {}),
      (this.queue = []),
      (this.current = null),
      (this.nextAt = 0),
      (this.pickups = []),
      this.say("start", 0);
  }
  say(e, i) {
    if (i < this.readyAt[e] || this.queue.some((r) => r.event === e)) return;
    const s = Object.hasOwn(j.bossLines, e),
      local = s ? this.quotes.bossLines?.[e] : this.quotes[e],
      a = Array.isArray(local) && local.length ? local : (s ? j.bossLines : j.battleQuotes)[e];
    if (!a?.length) return;
    if (s) (this.queue.length = 0), (this.nextAt = i);
    else if (!nt.has(e) && this.queue.length) return;
    const n = a[Math.floor(Math.random() * a.length)],
      o = { event: e, boss: s, text: n, expires: i + (nt.has(e) ? 6 : 3.5) };
    nt.has(e) && (this.queue = this.queue.filter((r) => nt.has(r.event))),
      this.queue.push(o),
      (this.readyAt[e] = i + (je[e] ?? 0)),
      this.update(i);
  }
  pickup(e) {
    for (this.pickups.push(e); e - this.pickups[0] > 1.5; ) this.pickups.shift();
    this.pickups.length >= 8 && ((this.pickups.length = 0), this.say("tokenRich", e));
  }
  update(e) {
    if ((this.current && e >= this.current.until && (this.current = null), !(e < this.nextAt))) {
      for (; this.queue.length && this.queue[0].expires < e; ) this.queue.shift();
      this.queue.length &&
        ((this.current = this.queue.shift()),
        (this.current.until = e + (this.current.boss ? 3 : 2.15)),
        (this.nextAt = this.current.until + 0.55));
    }
  }
}
const BASIC_FOE = Object.freeze({rank:0,traits:Object.freeze([])});
const LORD_FOE = Object.freeze({rank:4,traits:Object.freeze(["phases"])});

function makeRankCycle(run) {
  // 同一波重进能复现阶位，不额外消耗地图、商店、掉落的随机序列。
  const seed = run.rng.cursor?.() ?? Math.floor(run.rng() * 4294967296);
  const random = runRandom(seed ^ Math.imul(run.wave, 0x9e3779b1));
  const frequency = W(run.enemyTuning?.frequency ?? 100, 50, 200) / 100 * (1 + 1.30 * (run.waveCfg.endlessTide ?? 0));
  const start = 2.5, end = run.duration - 5;
  const slots = [];
  for (const {rank, from, perWave, perDanger} of RANK_SCHEDULE) {
    if (run.wave < from) continue;
    const gap = (end-start) / ((perWave + perDanger * run.danger) * frequency);
    slots.push({rank, gap, next:start + random() * gap});
  }
  return {random, slots, end};
}
function planFoeRank(run,id,natural) {
  const species = _t[id];
  if (species.boss || run.waveCfg.twin === id) return LORD_FOE;
  // 召唤物、分裂体和会自行引爆的敌人不晋阶，防止套娃或精英自爆吞箱子。
  if (!species.elite && (!natural || run.wave < 2 || id === "mini" || id === "bomb" ||
      species.move === "tideBurst" || species.move === "seedMine")) return BASIC_FOE;
  const {random, slots, end} = run.rankCycle;
  let rank = species.elite ? 2 : 0;
  if (!rank) {
    if (run.elapsed < end) for (const slot of slots) {
      if (run.elapsed < slot.next) continue;
      rank = slot.rank;
      // 满场时错过的名额不补刷，避免清场后精英扎堆
      slot.next = run.elapsed + slot.gap;
      break;
    }
    if (!rank && random() < .045 + run.danger * .002) rank = 1;
    if (!rank) return BASIC_FOE;
  }
  return rollRankTraits(species,id,rank,random);
}
function rollRankTraits(species,id,rank,random) {
  // 不给原本带盾、会分裂的物种再抽同一种词条。
  const pool = ["haste"];
  if (!species.barrier && id !== "guard") pool.push("shield");
  if (rank === 2) pool.push("rage");
  if (rank > 1 && id !== "slime" && !species.deathSpawn) pool.push("split");
  const rolled = pool[Math.floor(random() * pool.length)];
  return {rank,traits:rank === 3 ? ["rage",rolled] : [rolled]};
}
function applyFoeRank(foe, warning) {
  foe.rank = warning.rank ?? (foe.boss ? 4 : foe.elite ? 2 : 0);
  foe.traits = warning.traits ?? BASIC_FOE.traits;
  // 弹体、地面残留、灼烧都只带走文字，绝不保留会被复用的怪物引用
  foe.hitSource = HIT_RANK_PREFIX[foe.rank] + (_t[foe.id]?.name || foe.name);
  if (!foe.rank) return;
  const spec = FOE_RANKS[foe.rank];
  if (!foe.boss && !foe.elite) {
    foe.r = warning.r;
    foe.hp = foe.max = Math.max(1, Math.round(foe.max * spec.hp));
    foe.damage *= spec.damage;
    foe.value *= spec.loot;
    if (foe.id === "guard") foe.shield = Math.ceil(foe.max * .6);
    if (foe.rank === 2) foe.elite = "promoted";
  }
  let badge = spec.mark;
  for (const id of foe.traits) {
    const trait = FOE_AFFIXES[id];
    badge += trait.mark;
    if (id === "shield") foe.shield += Math.ceil(foe.max * trait.shield);
    if (id === "haste") foe.speed *= trait.speed;
    if (id === "rage") foe.rageReady = true;
    if (id === "split") foe.splitCount = trait.count;
  }
  foe.rankBadge = badge;
}
function B(t, e, i, plan = planFoeRank(t,e,!i)) {
  const def = _t[e];
  const s = def.r * (def.boss || def.elite ? 1 : FOE_RANKS[plan.rank].size);
  let a = i;
  if (!a) {
    // 从玩家附近的可见区域采样，保留完整落点和预警时间。显式召唤位置仍按世界坐标结算。
    const margin = Math.max(42, s + 19);
    const dx = t.viewW / 2 - margin,
      dy = t.viewH / 2 - margin;
    const safe = Math.max(180, Math.min(t.viewW, t.viewH) * 0.35);
    let best = -1;
    for (let attempt = 0; attempt < 24; attempt++) {
      const candidate = { x: t.camera.x + (2 * t.rng() - 1) * dx, y: t.camera.y + (2 * t.rng() - 1) * dy };
      const dist = M(t.p, candidate);
      const clear = t.warnings.every((other) => M(other, candidate) > (s + other.r + 20) ** 2);
      if (dist > best) {
        a = candidate;
        best = dist;
      }
      if (clear && dist > safe ** 2 && dist < (safe + 310) ** 2) {
        a = candidate;
        break;
      }
    }
  }
  t.warnings.push(Y(t, { id: e, ...a, r: s, rank: plan.rank, traits: plan.traits, wait: 1 }, s + 9));
}
function admitEndlessReinforcement(run) {
  const cfg = run.waveCfg, cycle = run.rankCycle;
  const next = cycle.reinforced ?? 0;
  const slot = cfg.reinforcements?.[next];
  if (!slot || run.elapsed + 1e-8 < slot[0] || run.left < 1.1 + FOE_ARRIVAL) return;
  const counts = activeFoeCounts(run);
  // 普通怪和召唤共用 cap，尚未亮起的增援位不让它们挤占。
  if ([...counts.values()].reduce((sum,n) => sum+n,0) > cfg.cap) return;
  const table = run.field.spawns ??= localSpawnTable(run);
  const eligible = id => id !== "mini" && id !== "bomb" &&
    _t[id].move !== "tideBurst" && _t[id].move !== "seedMine";
  const experts = table.specialists.filter(d => eligible(d.id) && (counts.get(d.id) ?? 0) < d.cap);
  const choices = experts.length ? experts.map(d => d.id) : table.basic.filter(eligible);
  if (!choices.length) return;
  const id = wt(choices,cycle.random);
  const plan = rollRankTraits(_t[id],id,slot[1],cycle.random);
  B(run,id,undefined,plan);
  cycle.reinforced = next + 1;
  cfg.cap++;
}
function Zt(t, e) {
  const { wave: i, elapsed: s } = t;
  let pending = 0;
  for (const o of t.warnings) {
    if ((o.wait -= e) > 1e-8) { t.warnings[pending++] = o; continue; }
    const { id: r, x: c, y: l } = o,
      h = _t[r],
      cfg = t.waveCfg,
      f = Math.max(0, i - CLEAR_WAVE),
      d = h.elite || h.boss ? 1 + 0.32 * f : cfg.hp,
      // 原早期精英移到中后期后按波次成长；首领和普通敌人复用各自原有基准。
      growth = cfg.trial === "elite" && r === "elite" ? 2.6 * cfg.hp : 1,
      b = Math.max(1, Math.round(Math.round(h.hp * d * growth) * cfg.factor * (cfg.hpScale ?? 1)));
    invalidateFoeGrid(t);
    t.foes.push(acquireEnemy(t, r, c, l, h, cfg, f, b, i));
    applyFoeRank(t.foes.at(-1),o);
    t.events.emit("onSpawn", t.foes.at(-1), null, 0, r, !!o.debut);
  }
  const cfg = t.waveCfg;
  t.warnings.length = pending;
  if (cfg.reinforcements?.length) admitEndlessReinforcement(t);
  t.spawnIn -= e;
  if (t.left < 1.1 + FOE_ARRIVAL || t.spawnIn > 0 || t.foes.length + t.warnings.length >= cfg.cap) return;
  const a = s === 0;
  const prog = s / Math.max(1, t.duration);
  const n = a ? cfg.init : Math.round(cfg.bMin + (cfg.bMax - cfg.bMin) * (prog * 0.7 + t.rng() * 0.3));
  const room = Math.max(0, cfg.cap - t.foes.length - t.warnings.length);
  const counts = activeFoeCounts(t);
  // 只给本地首发留位，换地图时优先亮出一只已解锁的招牌怪
  const slots = Math.min(9, n, room);
  let used = 0;
  if(a) {
    const table=t.field.spawns??=localSpawnTable(t);
    for(const d of table.specialists) {
      if(used===slots)break;
      if(d.first!==i || counts.has(d.id))continue;
      B(t,d.id);
      t.warnings.at(-1).debut=true;
      counts.set(d.id,1);
      used++;
    }
    if(!used && slots) {
      const id=table.specialists.find(d=>!counts.has(d.id))?.id || table.basic[0];
      B(t,id);
      counts.set(id,(counts.get(id)||0)+1);
      used++;
    }
  }
  for (; used < slots; used++) {
    const id = waveFoe(t, false, counts);
    counts.set(id, (counts.get(id) || 0) + 1);
    B(t, id);
  }
  t.spawnIn = W(cfg.spMax - (cfg.spMax - cfg.spMin) * prog, cfg.spMin, cfg.spMax);
}
const HIT_RANK_PREFIX = ["", "强化·", "精英·", "变异·", ""];
const VOLLEY_LABELS = {
  doubleSpiral: "螺旋弹幕", mirrorShell: "反弹", wheelRush: "侧刺", tideBurst: "自爆尖刺",
  crossClaws: "交叉弹", drumRoll: "环形弹幕", gateLock: "盾后齐射", cloakFan: "闪现散射",
};
function ot(t, e, i, s, a, n) {
  const attack = VOLLEY_LABELS[e.move] || (e.move === "foldFan" ? (e.center ? "补射" : "扇形弹幕")
    : e.id === "sting" ? "环形尖刺" : s === 1 ? "射击"
    : Math.abs(a*s - $) < 1e-6 ? "环形弹幕" : "扇形弹幕");
  for (let o = 0; o < s; o++) {
    const r = i + a * (o - (s - 1) / 2);
    const shot = poolTake(t, "hostile");
    const x = Math.cos(r), y = Math.sin(r);
    shot.x = e.x + x * e.r * 0.8;
    shot.y = e.y + y * e.r * 0.8;
    shot.vx = x * n * (e.attackRate ?? 1);
    shot.vy = y * n * (e.attackRate ?? 1);
    shot.r = e.staged ? 7 : 6;
    shot.damage = e.damage * (e.staged ? 0.68 : 1);
    shot.hitSource = e.hitSource || e.name;
    shot.hitAttack = attack;
    shot.life = 6;
    t.hostile.push(shot);
  }
}
function phaseForHealth(foe) {
  const d = BOSS_PHASES[foe.move] || BOSS_PHASES.standard;
  const hp = foe.hp, max = foe.max;
  if (d.inclusive) return hp <= max*d.third ? 3 : hp <= max*d.second ? 2 : 1;
  return hp < max*d.third ? 3 : hp < max*d.second ? 2 : 1;
}
function sealFloor(foe) {
  const d = BOSS_PHASES[foe.move] || BOSS_PHASES.standard;
  const boundary = foe.max * (foe.phase === 2 ? d.third : d.second);
  return d.inclusive ? Math.floor(boundary) : Math.ceil(boundary) - 1;
}
function Fe(t, e, i, s) {
  const a = e.id === "abyss",
    n = phaseForHealth(e);
  if (e.phase !== n) {
    (e.phase = n), t.talk.say("enrage", t.elapsed), t.sound("warn"), (e.skill = 0.6);
    const room = reinforcementRoom(t);
    for (let o = 0; o < Math.min(room,n); o++) B(t, a ? "slime" : "crawler", A(e, (o * $) / n, 120));
  }
  if (e.attack <= 0) {
    const o = 6 + 2 * n + (a ? 3 : 0);
    ot(t, e, e.age * 1.4, o, $ / o, 105 + n * 14), n > 1 && ot(t, e, i, 3, 0.22, 186), (e.attack = 2.2 - n * 0.32);
  }
  if (((e.skill -= s), e.skill <= 0)) {
    if (a)
      for (let o = 0; o <= n; o++) {
        const r = o ? A(t.p, ($ * o) / n + e.age, 135) : t.p;
        const zone = poolTake(t, "zones");
        zone.x = r.x; zone.y = r.y; zone.r = 74; zone.time = 1.2; zone.damage = e.damage;
        zone.hitSource = e.hitSource || e.name;
        t.zones.push(zone);
      }
    else (e.charge = 0.88), (e.heading = i);
    e.skill = 5 - n * 0.64;
  }
  if (!(e.charge > 0)) return [i, e.speed * n * 0.7];
  // 蓄力使用攻击时钟，冲撞使用世界时钟；跨过预警边界时只移动本帧剩余的部分。
  const rate = e.attackRate || 1, dt = s / rate;
  const locked = Math.min(s, Math.max(0, e.charge - FIREWALL_TIME));
  const travel = Math.min((s - locked) / rate, FIREWALL_TIME, e.charge);
  e.charge = Math.max(0, e.charge - locked - travel);
  return [e.heading, FIREWALL_SPEED * chargeRate(e) * (dt ? travel / dt : 0)];
}
// 伤害扣减集中结算。百分比毒场与强制封禁保留自身语义；持续伤害不逐帧取整。
function foeDamage(run, foe, amount, options = {}) {
  if (!foeReady(foe) || !(amount > 0)) return 0;
  if (options.trueDamage) return amount;
  let dealt = amount * (foe.shockTime > 0 ? 1.2 : 1);
  if (foe.armor && !(foe.breakTime > 0)) dealt *= 1 - foe.armor * (1 - (options.pierce || 0));
  if (options.direct) dealt = Math.max(1, Math.round(dealt));
  if (foe.shield > 0) {
    const blocked = Math.min(foe.shield, dealt);
    foe.shield -= blocked;
    dealt = Math.max(0, dealt - blocked);
    if (foe.shield <= 1e-8) {
      foe.shield = 0;
      run.sound("shieldBlock");
      run.effect("wardBreak", foe, { radius: foe.r, life: 0.3 });
      run.effect("text", { x: foe.x, y: foe.y - 18 }, { text: "破盾", life: 0.58, color: "#98f3ff" });
    } else if (run.elapsed >= (foe.wardPing || 0)) {
      foe.wardPing = run.elapsed + 0.32;
      run.effect("text", foe, { text: "吸收", life: 0.42, color: "#98f3ff" });
    }
  }
  return dealt;
}
function pulseShoal(run, source) {
  if (source.id === "bloom") {
    let patient;
    for (const other of run.foes) {
      if (!foeReady(other) || other.elite || other.boss || other.id === "bloom" ||
        other.hp >= other.max || M(source, other) > 190 ** 2) continue;
      if (!patient || other.hp / other.max < patient.hp / patient.max) patient = other;
    }
    source.attack = patient ? 2.65 : 0.34;
    if (!patient) return;
    const amount = Math.min(patient.max - patient.hp, Math.max(3, Math.ceil(patient.max * 0.18)));
    patient.hp += amount;
    run.effect("foeMend", patient, { radius: patient.r, life: 0.62 });
    run.effect("foeMend", source, { radius: source.r, life: 0.46 });
    run.effect("text", patient, { text: "+" + Number(amount.toFixed(1)), life: 0.56, color: "#a8ffce" });
  } else {
    // 同类光环只刷新持续时间，不叠乘；光环来源被击杀后至多残留 0.3 秒。
    source.attack = 0.21;
    for (const other of run.foes) {
      if (!foeReady(other) || other.elite || other.boss || other.id === "warden" ||
        M(source, other) > HASTE_RADIUS ** 2) continue;
      other.rushUntil = Math.max(other.rushUntil || 0, run.elapsed + 0.30);
    }
  }
}
function specialistMove(run, foe, heading, dist, dt) {
  const type = foe.id;
  let velocity = foe.speed;
  if (type === "sting") {
    // 停步鼓气，再朝锁定的八个方向齐射；冰冻会暂停鼓气。
    if (foe.inflateTime > 0) {
      foe.inflateTime = Math.max(0, foe.inflateTime - dt);
      if (!foe.inflateTime) {
        ot(run, foe, foe.heading, foe.burst, $ / foe.burst, 145);
        foe.attack = foe.interval;
      }
      return [heading, 0];
    }
    if (foe.attack <= 0 && dist <= foe.reach &&
      Math.abs(foe.x - run.camera.x) < run.viewW / 2 && Math.abs(foe.y - run.camera.y) < run.viewH / 2) {
      foe.inflateTime = foe.windup;
      foe.heading = heading + Math.PI / foe.burst;
      run.sound("chargeWind");
      velocity = 0;
    }
  } else if (type === "bloom" || type === "warden") {
    if (foe.attack <= 0) pulseShoal(run, foe);
    if (dist < 195) velocity = dist < 98 ? -velocity * 0.55 : 0;
  } else if (type === "lancer" || type === "sniper") {
    const melee = type === "lancer";
    const onScreen = Math.abs(foe.x - run.camera.x) < run.viewW / 2 - 8 &&
      Math.abs(foe.y - run.camera.y) < run.viewH / 2 - 8;
    if (foe.aimTime > 0) {
      // 蓄力开始即锁角，之后不再追踪。冰冻会暂停蓄力倒计时。
      foe.aimTime = Math.max(0, foe.aimTime - dt);
      if (!foe.aimTime) {
        if (melee) foe.lungeTime = LUNGE_TIME;
        else {
          ot(run, foe, foe.heading, 1, 0, SNIPE_SPEED);
          Object.assign(run.hostile.at(-1), {
            sniper: true, r: 7.5, life: (SNIPE_REACH - foe.r * 0.8) / (SNIPE_SPEED * (foe.attackRate ?? 1)),
          });
        }
        foe.attack = melee ? 3.05 : 3.55;
      }
      return [foe.heading, 0];
    }
    if (foe.lungeTime > 0) {
      const realDt = dt / (foe.attackRate || 1);
      velocity = LUNGE_SPEED * chargeRate(foe) * Math.min(1, foe.lungeTime / Math.max(1e-8, realDt));
      foe.lungeTime = Math.max(0, foe.lungeTime - realDt);
      return [foe.heading, velocity];
    }
    if (foe.attack <= 0 && onScreen && dist <= (melee ? 245 : 540) && dist > 38) {
      foe.heading = heading;
      foe.aimTime = foe.aimDuration = melee ? 0.66 : 0.92;
      run.sound(melee ? "chargeWind" : "snipeWind");
      velocity = 0;
    } else if (!melee && onScreen && dist < 415) velocity = dist < 215 ? -velocity : 0;
  }
  return [heading, velocity];
}
function touchPlayer(run, foe, charging = false) {
  const hp = run.p.hp;
  run.hurt(foe.damage, foe.hitSource || foe.name,
    charging ? "冲锋" : foe.cut > 0 ? "突袭" : "碰撞");
  // 近身怪没有独立射击时钟，按原受击间隔应用同样的攻速减益。
  if (foe.attackRate && run.p.hp < hp) foe.touchAt = run.elapsed + run.p.inv / foe.attackRate;
}
function Ve(t, e) {
  invalidateFoeGrid(t);
  const i = t.p;
  for (const s of t.foes) {
    if (s.arrival > 0) {
      s.arrival = s.arrival <= e + 1e-8 ? 0 : s.arrival - e;
      s.age += e;
      continue;
    }
    if (s.sealTime > 0) s.sealTime = Math.max(0, s.sealTime - e);
    if (s.riceTime > 0 && (s.riceTime -= e) <= 1e-8) s.riceTime = s.riceSlow = 0;
    if (s.hp <= 0) continue;
    if (s.rageReady && s.hp <= s.max * FOE_AFFIXES.rage.threshold) {
      s.rageReady = false;
      s.enraged = true;
      s.speed *= FOE_AFFIXES.rage.speed;
      s.damage *= FOE_AFFIXES.rage.damage;
    }
    s.age += e;
    s.flash -= e;
    s.slowTime -= e;
    s.freeze -= e;
    // 眩晕会打断移动、攻击和接触伤害；击飞惯性仍在衰减。
    if (s.stunUntil > t.elapsed) {
      s.x += s.kx * e;
      s.y += s.ky * e;
      s.kx *= Math.exp(-8 * e);
      s.ky *= Math.exp(-8 * e);
      continue;
    }
    if (s.freeze > 0) continue;
    const attackDt = e * (s.attackRate ?? 1);
    const rushing = s.lungeTime > 0 || s.rushLeft > 0 || s.charge > 0;
    // 首领可行动时间。眩晕或冻结时不白白消耗反击窗口；不拦截任何常规伤害。
    if (s.sealRecovery > 0) s.sealRecovery = Math.max(0, s.sealRecovery - attackDt);
    s.attack -= attackDt*(s.boostUntil>t.elapsed?1.5:1);
    const a = Math.sqrt(M(i, s));
    let n = O(s, i),
      o = s.speed;
    if(s.move) {
      s.skill-=attackDt;
      [n,o]=TRENCH_MOVES[s.move](t,s,n,a,attackDt);
      s.face=enemyFacing(s, Math.cos(n)>=0);
    } else if (FOE_DEBUT.has(s.id)) {
      [n, o] = specialistMove(t, s, n, a, attackDt);
      s.face = Math.cos(n) >= 0 ? 1 : -1;
    } else if (s.id === "block")
      s.attack <= 0 && a < 480 && (ot(t, s, n, 3, 0.24, 143), (s.attack = 2.9)),
        a < 225 && (o = a < 140 ? -o * 0.7 : 0);
    else if (s.id === "bomb") {
      if ((a < 76 && !s.fuse && (s.fuse = 0.72), s.fuse && ((o = 0), (s.fuse -= attackDt), s.fuse <= 0))) {
        (s.hp = 0),
          t.effect("pop", s, { id: s.id, radius: s.r, dir: n, grade: 1, life: 0.33 }),
          t.effect("blast", s, { radius: 95, color: "#ff8465", life: 0.4 }),
          a <= 95 + i.r && t.hurt(s.damage, s.hitSource || s.name, "自爆");
        continue;
      }
    } else
      s.staged
        ? ([n, o] = Fe(t, s, n, attackDt))
        : s.id === "elite" && s.attack <= 0 && (ot(t, s, n, 6, $ / 6, 130), (s.attack = 3.1));
    // 减速独立到期，取当前最强的一种。
    const slow = Math.max(s.chillTime > 0 ? 0.4 : 0, s.slowTime > 0 ? s.slow : 0, s.sealTime > 0 ? 0.5 : 0,
      s.riceTime > 0 ? s.riceSlow : 0, s.poisonSlowUntil > t.elapsed ? 0.2 : 0, s.teaUntil > t.elapsed ? TEA.slow : 0,
      s.auraUntil > t.elapsed ? s.auraSlow : 0);
    if (!rushing && s.rushUntil > t.elapsed && o <= s.speed) o *= 1.25;
    // 闪现已在 move 内落地；只扫本次实际移动段，绝不扫闪现前后的连线。
    const prev = rushing && o > 0 ? qt(s) : null;
    slow && (o *= 1 - slow),
      (s.x += (Math.cos(n) * o + s.kx) * e),
      (s.y += (Math.sin(n) * o + s.ky) * e),
      (s.kx *= Math.exp(-8 * e)),
      (s.ky *= Math.exp(-8 * e)),
      !s.fuse && !(s.vanish>0 || s.reveal>0) && !(s.touchAt > t.elapsed) &&
        (a < s.r + i.r || (prev && Nt(prev, s, i, s.r))) && touchPlayer(t, s, !!prev);
  }
  retireFoes(t);
  Me(t, t.foes);
  advanceHostileGrid(t, e);
  poolFilter(t, "hostile", keepEnemyShot);
  for (const s of t.zones) {
    if(s.kind) { updateThreat(t,s,e);continue; }
    (s.time -= e),
      s.time <= 0 &&
        (t.effect("blast", s, { color: "#ff8367", radius: s.r, life: 0.32 }),
        M(s, i) < (s.r + i.r) ** 2 && t.hurt(s.damage, s.hitSource, "落点轰炸"));
  }
  poolFilter(t, "zones", keepZone);
}
const qt = (t) => ({ x: t.x, y: t.y });
function sealTarget(foes, player, range) {
  let best = null,
    distance = Infinity;
  for (const foe of foes) {
    const d = M(foe, player);
    if (!foeReady(foe) || d > (range + foe.r) ** 2) continue;
    if (!best || foe.hp > best.hp || (foe.hp === best.hp && d < distance)) {
      best = foe;
      distance = d;
    }
  }
  return best;
}
// 落印按战斗时间推进，锁定对象随敌人移动。特效截断或屏幕旋转都不会吞掉待结算的命中。
function stepSeals(t, dt) {
  if (!t.seals.length) return;
  poolFilter(t, "seals", (seal) => {
    const foe = seal.target;
    if (foe.hp <= 0) return false;
    const age = seal.age;
    seal.age += dt;
    if (age < SEAL_LOCK && seal.age >= SEAL_LOCK) t.sound("sealFall");
    if (seal.age < SEAL_LOCK + SEAL_DROP) return true;
    J(t, foe, seal, 0);
    return false;
  });
}
function sealImpact(t, foe, permanent, execute, staged) {
  shake(t, permanent ? 3.1 : 1.9, foe);
  const radius = Math.max(foe.r + 9, permanent ? 36 : 25);
  const pos = { x: foe.x, y: foe.y + foe.r * 0.7 };
  t.effect("sealWax", pos, { radius, permanent, life: permanent ? 1.15 : 0.82 });
  t.effect("sealBurst", pos, { radius, foeRadius: foe.r, permanent, life: permanent ? 0.5 : 0.36 });
  t.sound(permanent ? "sealBan" : "sealStrike");
  if (permanent) {
    t.effect(
      "text",
      {
        x: W(foe.x, 134, t.w - 134),
        y: Math.max(98, foe.y - foe.r - 15),
      },
      {
        text: staged ? "封禁 · 换阶段" : execute ? "永久封禁" : "封禁 · 剩 1%",
        crit: true,
        verdict: true,
        color: "#ffdc76",
        life: 0.92,
      },
    );
    t.talk.say("verdict", t.elapsed);
  }
}
function rewardVerdict(t) {
  t.p.cd = Math.max(0, t.p.cd - 0.8);
  t.heal(2);
}
// 同轮对每只敌人分别判定暴击，首粒拿较高份额，余量平均分配且总和精确。
function splitVolley(total, count, index) {
  const first = Math.min(total - count + 1, Math.round(total * 0.6));
  if (index === 0) return first;
  const share = (total - first) / (count - 1);
  return Math.round(share * index) - Math.round(share * (index - 1));
}
function J(t, e, i, s = 20) {
  if (t.events.inHit) return; // 拒绝监听器把同一击再次递进命中管线。
  if (!foeReady(e)) return;
  if (i.resolved?.has(e)) return;
  i.resolved?.add(e);
  const { id: a, power: n, color: o } = i,
    r = i.sourceStats ?? t.stats,
    seal = a === "ban_seal",
    review = seal && i.tier >= SEAL_REVIEW_TIER,
    permanent = seal && i.tier === MAX_TIER && !(e.sealRecovery > 1e-8),
    staged = permanent && e.staged && t.danger >= SEAL_PHASE_DANGER && (e.phase || 1) < 3,
    threshold = staged ? sealFloor(e) : permanent ? Math.ceil(e.max * 0.01) : 0,
    execute = permanent && !staged && e.hp <= threshold,
    verdict = t.hero.id === "claude" && (e.hp === e.max || e.elite || e.boss),
    echo = t.hero.id === "kimi" && M(t.p, e) >= t.hero.trait.distance ** 2 ? t.hero.trait.boost : 1,
    previous = i.volley?.get(e),
    c = i.replay ? false : previous?.crit ?? (review || i.guaranteedCrit || t.rng() * 100 < r.crit + (a === "knife" ? 15 : i.critBonus || 0)),
    // 永久封禁结算绝对血量差，暴击和品质裁决不能再次放大这部分伤害。
    total =
      previous?.total ??
      (permanent ? e.hp - (execute ? 0 : threshold) : Math.round(n * (c ? 1.9 : 1) * (verdict ? 1.2 : 1) * echo));
  // 同一帧的多个印章不能跨过尚未结算的阶段或把血量抬回阈值。
  if (staged && total <= 0) return;
  let l = total;
  if (i.volley) {
    const index = previous?.count || 0;
    l = splitVolley(total, w[a].pellets, index);
    i.volley.set(e, { count: index + 1, total, crit: c });
  }
  l = foeDamage(t, e, l, { direct: true, trueDamage: permanent || i.replay, pierce: i.armorPierce });
  (e.hp -= l), (e.flash = 0.096);
  if (staged && l > 0) e.sealRecovery = SEAL_PHASE_PAUSE;
  if (c && !previous) shake(t, 1.35, e);
  const h = s * (1 + r.knock * 0.01) * (e.staged ? 0.04 : e.id === "shell" && !(e.breakTime > 0) ? 0.44 : 1),
    f = O(i.origin ?? t.p, e);
  e.hitDir = f;
  (e.kx += Math.cos(f) * h),
    (e.ky += Math.sin(f) * h),
    // 暴击只定格受击贴图的弹性形变；坐标、走位、射击与敌人行动仍每帧推进。
    c && !(e.impactReady > t.elapsed) &&
      ((e.impactUntil = t.elapsed + .038), (e.impactReady = t.elapsed + .23)),
    spawnHitFX(t, e, i, f, l, c, permanent),
    r.leech &&
      t.leechTime <= 0 &&
      ((t.siphon += Math.min(1, (l * r.leech) / 100)),
      t.siphon >= 1 && (t.heal(1), t.siphon--, (t.leechTime = 0.13)));
  // 米粒只对实际受伤且存活的目标挂独立减速。先写入再通知命中订阅者；
  // 每次连续命中只续时，不让五粒米各弹一次提示，也不写入霜冻计时器。
  if (a === "white_rice" && l > 0 && e.hp > 0) {
    const percent = riceSlow(i.tier || 1);
    if (!(e.riceTime > 0) && !(t.procAt.riceNotice > t.elapsed)) {
      t.procAt.riceNotice = t.elapsed + 1.5;
      t.effect("text", {x:e.x, y:e.y - e.r - 21}, {text:"减速 " + percent + "%", color:"#ffe6ac", life:0.62});
    }
    e.riceSlow = e.riceTime > 0 ? Math.max(percent / 100, e.riceSlow) : percent / 100;
    e.riceTime = 1.5;
  }
  t.events.emit("onHit", e, i, l, a, c);
  if (seal) {
    e.sealTime = 1;
    sealImpact(t, e, permanent, execute, staged);
  }
  // 同一次命中同时满足两项条件时只结算一次。
  if (t.hero.id === "claude" && (review || (e.elite && e.hp <= 0))) rewardVerdict(t);
  if (!seal) t.sound(c ? "crit" : "hit");
  if (e.hp <= 0) t.kill(e,i);
}
function rt(t, e, i, s, a, n) {
  const o = s * (1 + t.stats.range * 0.01);
  t.effect("blast", e, { radius: o, color: i.color, life: 0.34 });
  for (const r of foeCandidates(t, e, e, o, 1)) r !== n && M(r, e) <= (o + r.r) ** 2 && J(t, r, i, a);
}
function Be(t, e, i, s) {
  const a = e.id,
    n = w[a].tag,
    o = { id: a, tier: e.tier, power: bt(e, t.stats), color: We[n], affix: e.affix, core:e.evolved ? e.original || e : null },
    r = qt(e.station || e),
    c = O(r, i),
    l = t.p,
    h = (d, b, p = "beam") => t.effect(p, d, { to: qt(b), color: o.color, life: 0.15 });
  e.cool = kt(e, t.stats);
  e.recoil = 1;
  if (a === "v8_bun") return throwBuns(t, e, i, o);
  if (a === "v8_bread") return swingBread(t, e, i, s, o);
  if (w[a].style) return castWorkshop(t,e,i,s,o);
  if (castDeepArm(t,e,i,s,o)) return;
  if (castTidalArm(t, e, i, s, o)) return;
  if (castEvolution(t, e, i, s, o)) return;
  if (fireArsenal(t, e, i, s, o)) return;
  if (a === "grok_axe") return beginGrokStrike(t, e, i, s, o);
  if (a === "glm_poison_egg") return throwGLMEgg(t, e, i, o);
  if (w[a].stroke) return castStroke(t, e, i, s, o);
  if (a === "ban_seal") {
    const seal = Object.assign(poolTake(t, "seals"), o);
    seal.color = "#ffad5a"; seal.age = 0; seal.target = i;
    t.seals.push(seal);
    t.sound("sealLock");
    return;
  }
  t.sound(a === "knife" ? "swish" : "shot");
  if (a === "knife") {
    beginSwing(e,O(l,i),s,Math.sqrt(M(l,i)));
    return J(t,i,o,45);
  }
  if (a === "chain") {
    const d = new Set();
    let b = r;
    for (let p = 0; i && p < 4 + t.stats.pierce; p++)
      h(b, i, "arc"), J(t, i, o), d.add(i), (b = i), (i = Tt(t.foes, b, 170, d));
    return;
  }
  if (w[a].pellets) {
    o.volley = poolTake(t, "volley");
    o.volley.users = 0;
  }
  const f = (d, b = 0, p = 510, k = 6) => {
    const shot = spawnShot(t, o, r.x - Math.sin(c) * b, r.y + Math.cos(c) * b, d, p, k, s + 64);
    shot.target = i;
    shot.pierce = w[a].role === "single" ? 0 : t.stats.pierce;
  };
  const fan = (gap, speed, radius) => {
    const count = w[a].pellets;
    for (let k = 0; k < count; k++) f(c + (k - (count - 1) / 2) * gap, 0, speed, radius);
  };
  switch (a) {
    case "white_rice":
      o.color = "#ffe6ac";
      fan(0.17, 520, 5);
      break;
    case "scatter":
      fan(0.155, 568, 4);
      break;
    case "drone":
      f(c - 0.12, -7, 430), f(c + 0.12, 7, 430);
      break;
    case "turret":
      f(c, 0, 665, 5);
      break;
    default:
      f(c, 0, 520, 8);
  }
}
function Ke(t, e, i) {
  if (e.folded) return advanceFoldedVolley(t, e, i);
  if (e.fuseLine) return advanceFuseLine(t, e, i);
  if (e.id === "arcana_bounce") return advanceArcanaBounce(t, e, i);
  if (e.signature) return advanceSignatureShot(t, e, i);
  if (e.id === TEA.id || e.id === PIANO.id) return advanceMusicOrPearl(t, e, i);
  if (e.workshop) return stepWorkshop(t,e,i);
  if (e.deep) return stepDeepArm(t,e,i);
  if (e.tidal) return stepTidalArm(t, e, i);
  if (e.orbit) return stepOrbit(t, e, i);
  if (e.arsenal) return advancePayload(t, e, i);
  const s = qt(e);
  (e.age += i),
    e.id === "drone" &&
      ((e.target?.hp <= 0 || e.hits.has(e.target)) && (e.target = Tt(t.foes, e, e.left, e.hits)),
      e.target && (e.dir = O(e, e.target)));
  const a = Math.min(e.left, i * e.speed);
  Object.assign(e,A(e,e.dir,a));
  e.left-=a;
  for (const n of foeCandidates(t, s, e, e.r))
    if (foeReady(n) && !e.hits.has(n) && Nt(s, e, n, e.r)) {
      e.hits.add(n);
      if (
        (J(t, n, e), e.id === "pulse" && rt(t, e, { ...e, power: e.power * 0.65 }, 59, 45, n), e.pierce-- <= 0)
      ) {
        e.left = 0;
        return;
      }
    }
}
function Qt(t, e, input) {
  stepSurges(t,e);
  stepSeals(t, e);
  stepSignatureWeapons(t, e);
  for (const [i, s] of t.kit.entries()) {
    if (s.id === "v8_bread" && s.swing) advanceBread(t, s, e);
    if (s.id === "grok_axe" && s.swing) stepAxe(t, s.swing, e);
    if (s.swing?.stroke) advanceStroke(t, s.swing, e);
    if (s.swing && (s.swing.age += e) >= s.swing.duration) s.swing = null;
    (s.cool -= e), (s.recoil = Math.max(0, s.recoil - e * 5.9));
    const a = (i * $) / t.kit.length - 0.22 + Math.sin(t.elapsed * 1.7) * 0.15;
    Object.assign(s, A(t.p, a, 51));
    Y(t, s, 3);
    if (s.id === "turret") deployTurret(t,s,a);
    const n = s.station || t.p,
      o = vt(s, t.stats),
      r = s.id === "v8_bun" ? bunTarget(t, input, o) :
        s.id === "v8_bread" ? breadTarget(t, s, o) :
        s.id === "ban_seal" && s.tier >= SEAL_REVIEW_TIER ? sealTarget(t.foes, n, o) :
        s.wing ? crossfireTarget(t,s,o) : Tt(t.foes, n, o);
    (s.aim = r ? O(s, r) : a),
      s.station && (s.station.aim = r ? O(s.station, r) : a),
      r && s.cool <= 0 && !s.swing?.stroke && Be(t, s, r, o);
  }
  for (const i of t.shots) Ke(t, i, e);
  poolFilter(t, "shots", keepShot);
}
function Ne(t) {
  poolClear(t, "hostile"),
    rt(t, t.p, { id: "dash", power: 10 + Math.round(t.wave * 1.55), color: "#7decff" }, 154, 580);
}
const ct = (t, e) => t.id === e.id && t.tier === e.tier && t.tier < MAX_TIER;
function Et(t, e) {
  if (Number.isInteger(e)) {
    const i = t[e];
    if (!i) return null;
    const s = t.findIndex((a, n) => e !== n && ct(i, a));
    return s >= 0 ? [e, s] : null;
  }
  for (let i = 0; i < t.length; i++) {
    const s = t.findIndex((a, n) => n > i && ct(t[i], a));
    if (s >= 0) return [i, s];
  }
  return null;
}
function Yt(t) {
  const base = 4 + t.wave + t.wave ** 2 * 0.15, factor = 1 - t.stats.discount / 100;
  // 和强化刷新一样，即便高额减费也不会因向上取整连续同价。
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(Math.ceil(base * factor) + t.rolls, Math.ceil((base + t.rolls * 3) * factor)));
}
const Jt = (t) => Math.floor((t.cost ?? _(t)) * 0.6),
  Xt = (t, e) =>
    e.type === "special" ? canMergeSpecial(t, e) :
    (e.type==="weapon" ? canUseWeapon(e.id,t.hero,t) : canUse(definition(e),t.hero)) && (t.kit.length < 6 || e.type === "item" || t.kit.some((i) => ct(i, e)));

// 发现位先抽从未上架的基础武器，轮完后只在最早展示的四分之一里抽取。
// 前十波按已经实际展示过的独立武器数补齐五类，先避开同架搭档，再打散最近三把。
function discoveryPool(history, next, other, early) {
  const paired = other && armFamily(other.id);
  const different = next.filter(id=>armFamily(id)!==paired);
  if (different.length) next=different;
  if (early) {
    const counts = new Map(ARM_FAMILIES.map(([key])=>[key,0]));
    for (const id of history) {
      const key=armFamily(id);
      counts.set(key, counts.get(key)+1);
    }
    const least = Math.min(...next.map(id=>counts.get(armFamily(id))));
    next=next.filter(id=>counts.get(armFamily(id))===least);
  }
  const recent = new Set(history.slice(-3).map(armFamily));
  const fresh = next.filter(id=>!recent.has(armFamily(id)));
  return fresh.length ? fresh : next;
}
function rollWeapon(t, slot, other, discovery) {
  // 前三波首次进店会沿用这次抽武器的签，不消耗战斗或后续货架的随机数
  const draw = () => {
    const ticket = t.rng();
    if (discovery?.draws) discovery.draws[slot] = ticket;
    return ticket;
  };
  const tier = xt(t), history = t.shelfHistory || [];
  const pool = Ft.filter(id => !w[id].exclusiveFor && id !== other?.id && canUseWeapon(id,t.hero,t));
  if (!pool.length) return null;
  const held = new Set(t.kit.map(k=>k.id));
  const previous = new Set(t.shop.filter(s=>s?.type==="weapon").map(s=>s.id));
  const candidates = pool.filter(id=>!previous.has(id));
  if (slot===0 && t.kit.length<6 && !held.has(other?.id)) {
    const copies = t.kit.filter(k=>k.tier<MAX_TIER && candidates.includes(k.id));
    const same = copies.filter(k=>k.tier===tier);
    // 先按常规概率抽品质；品质不同只留少量同名副本，不挤占第二个发现位。
    const bias = same.length ? (t.rolls===0 ? .30 : .16) : .04;
    if (copies.length && t.rng()<bias) return it(wt(same.length ? same : copies,draw).id,tier);
  }
  const available = candidates.filter(id=>!held.has(id));
  if (!available.length) return it(wt(candidates.length ? candidates : pool,draw),tier);
  let next = available.filter(id=>!history.includes(id));
  if (!next.length) next = history.filter(id=>available.includes(id)).slice(0,Math.ceil(available.length/4));
  const ticket=draw();
  // 首格可能被锁价补货、专武或满槽保底替换。第二格只保留同一张随机签，不重复扣随机序列。
  if (discovery && slot===1 && t.wave<=10) Object.assign(discovery,{next,ticket,other});
  return it(wt(discoveryPool(history,next,other,t.wave<=10),()=>ticket),tier);
}
// 满六槽时不能直接买新武器。只在当前货架还不能合成时补一件同阶副本。
// 不抢锁卡、专武或保底，不绕过波次品质上限。若可选，避开上一架。
function reserveMerge(run, previous) {
  if (run.kit.length<6 || run.shop.some(o=>o?.type==="weapon" && run.kit.some(k=>ct(k,o)))) return;
  const slot=run.shop.findIndex(o=>o?.type==="weapon" && !o.locked && qualityOf(o)!==EXCLUSIVE && !o.regularPrice);
  if (slot<0) return;
  const choices=run.kit.filter(k=>k.tier<MAX_TIER && k.tier<=unlockedTier(run.wave) &&
    !w[k.id].exclusiveFor && canUseWeapon(k.id,run.hero,run) &&
    !run.shop.some((o,i)=>i!==slot && o?.type==="weapon" && o.id===k.id));
  if (!choices.length) return;
  const different=choices.filter(k=>!previous.some(o=>o?.type==="weapon" && o.id===k.id));
  const k=wt(different.length ? different : choices,run.rng);
  run.shop[slot]={id:k.id,tier:k.tier,type:"weapon",price:Math.floor(_(k)*shopMarkup(run.wave)),locked:false};
}
function rememberShelf(run) {
  // 用最终货架记历史，不记被专武或进化保底覆盖的候选；锁卡留在原位也不会重复计数。
  const shown=run.shop.filter(o=>o?.type==="weapon" && !o.locked).map(o=>o.id);
  if (!shown.length) return;
  run.shelfHistory=(run.shelfHistory||[]).filter(id=>!shown.includes(id)).concat(shown);
}
function rollExclusive(t, slots) {
  // 每次整店刷新只掷一次，锁住的红卡保留，但不会重复投放同一件。
  const pool = [];
  for (const type of ["weapon", "item"]) {
    const first = type === "weapon" ? 0 : 2;
    const open = [first, first + 1].filter((i) => !slots[i]);
    if (!open.length) continue;
    for (const def of type === "weapon" ? Object.values(w) : V) {
      if (!def.exclusiveFor || !canUse(def, t.hero) || (type==='weapon' && !canUseWeapon(def.id,t.hero,t))) continue;
      if (type==="weapon" && t.shop.some(s=>s?.type===type && s.id===def.id)) continue;
      if (!slots.some((s) => s?.type === type && s.id === def.id)) pool.push({ type, def, open });
    }
  }
  if (!pool.length || t.rng() >= EXCLUSIVE_CHANCE) return null;
  const { type, def, open } = wt(pool, t.rng);
  let product = def;
  if (type === "weapon") {
    const copies = t.kit.filter((k) => k.id === def.id && k.tier < MAX_TIER && k.tier <= unlockedTier(t.wave));
    product = it(def.id, copies.length ? wt(copies, t.rng).tier : xt(t));
  }
  return { slot: type==="weapon" ? open[0] : wt(open,t.rng), product };
}
function canMergeSpecial(run, offer) {
  const current = specialTier(run);
  return current > 0 && current < SPECIAL_MAX_TIER && offer.type === "special" &&
    offer.id === run.special.id && offer.tier === current + 1;
}
function stockSpecial(run, slots, exclusive, markup) {
  const tier = specialTier(run);
  if (!tier || tier >= SPECIAL_MAX_TIER || slots.some((s) => s?.type === "special")) return;
  const open = [2, 3].filter((i) => !slots[i] && i !== exclusive?.slot);
  if (!open.length) return;
  const due = run.wave - run.lastSpecialWave >= SPECIAL_PITY_WAVES;
  if (!due && run.rng() >= 1 - (1 - SPECIAL_SLOT_CHANCE) ** open.length) return;
  const def = specialItems.get(run.special.id);
  slots[wt(open, run.rng)] = {
    type: "special", id: def.id, tier: tier + 1, price: Math.floor(def.price * markup), locked: false,
  };
  run.lastSpecialWave = run.wave;
}
function shopMarkup(wave) {
  const age = W(wave - 1, 0, 12);
  return 1 + age * .215 + age ** 2 * .035;
}
function sameStock(a,b) {
  return a?.id === b.id && a.type === b.type && a.tier === b.tier;
}
// 首次进店发放一次补货价。重抽只在同款回架时沿用，不补货、不抽额外随机数。
// 锁货跨波保留成交价；解锁后也能在本波沿用一次，未锁的旧额度则过期。
function applyRestockQuotes(run, reset) {
  if (reset && run.restockPrices?.wave !== run.wave) {
    const coupons = run.shop.filter(e=>e?.locked && e.regularPrice > e.price)
      .map(({id,type,tier,price,regularPrice,issuedWave})=>({id,type,tier,price,regularPrice,issuedWave}));
    run.restockPrices = {wave:run.wave, coupons};
    stockEvolution(run);
  }
  if (run.restockPrices?.wave !== run.wave) return;
  for (const quote of run.restockPrices.coupons) {
    const match = run.shop.find(e=>sameStock(e,quote));
    if (!match || match.locked || match.price <= quote.price) continue;
    match.regularPrice = match.price;
    match.issuedWave = quote.issuedWave;
    match.price = quote.price;
  }
}
// 只调整前三波首次进店的普通武器。锁卡、专属、补货价和满槽合成优先；
// 角色的真实羁绊看 tag，不看选武器时用于浏览的五大类。
function openingPair(run, previous, draws) {
  const arms = run.shop.slice(0,2), held = new Set(run.kit.map(k=>k.id));
  const counts = Object.create(null);
  for (const k of run.kit) {
    const tag = w[k.id].tag;
    counts[tag] = (counts[tag] || 0) + 1;
  }
  const open = arms.map((o,i)=>o?.type==="weapon" && !o.locked && !o.regularPrice &&
    qualityOf(o)!==EXCLUSIVE && draws[i]!==undefined);
  const fits = (id,tier) => held.has(id) ? run.kit.some(k=>ct(k,{id,tier})) : counts[w[id].tag] % 2 === 1;
  // 已保留的一格能合成或正好凑套，另一格不再强塞搭档
  if (arms.some((o,i)=>!open[i] && o && fits(o.id,o.tier))) return;
  const pool = Ft.filter(id=>!w[id].exclusiveFor && canUseWeapon(id,run.hero,run));
  const seen = run.shelfHistory || [], last = new Set(previous.filter(o=>o?.type==="weapon").map(o=>o.id));
  const price = (id,tier) => Math.floor(_({id,tier})*shopMarkup(run.wave));
  // 沿用原阶数和原价。优先能直接凑成 2/4/6 件或同阶合成、且手头买得起的选择。
  // 全部标签都已经成对、又没同阶可合时，留一件不同名的同系武器向下一档过渡。
  let options = [];
  for (const [i,o] of arms.entries()) if (open[i]) {
    for (const id of pool) {
      if (id===arms[i^1]?.id || !counts[w[id].tag]) continue;
      const direct = fits(id,o.tier);
      if (!direct && held.has(id)) continue;
      options.push({i,id,direct,price:price(id,o.tier)});
    }
  }
  if (!options.length) return;
  const prefer = test => {
    const filtered = options.filter(test);
    if (filtered.length) options = filtered;
  };
  prefer(c=>c.direct);
  prefer(c=>c.price<=run.balance);
  prefer(c=>!last.has(c.id));
  prefer(c=>c.id===arms[c.i].id);
  prefer(c=>!seen.includes(c.id));
  prefer(c=>armFamily(c.id)!==armFamily(arms[c.i^1]?.id));
  prefer(c=>c.i===0);
  const chosen = wt(options,()=>draws[options[0].i]);
  const {i,id} = chosen, j = i^1, partner = arms[i], other = arms[j];
  partner.id = id;
  partner.price = chosen.price;
  // 发现位只在撞类或撞到持有武器时重排，仍然优先没见过的新类别
  if (!open[j] || (!held.has(other.id) && armFamily(other.id)!==armFamily(id))) return;
  const diverse = pool.filter(key=>!held.has(key) && !last.has(key) && armFamily(key)!==armFamily(id));
  if (!diverse.length) return;
  const fresh = diverse.filter(key=>!seen.includes(key));
  other.id = wt(discoveryPool(seen,fresh.length ? fresh : diverse,partner,true),()=>draws[j]);
  other.price = price(other.id,other.tier);
}
function te(t, reset = false) {
  if (reset) t.rolls = 0;
  const slots = Array.from({ length: 4 }, (_, i) => {
    const old = t.shop[i];
    if (!old?.locked) return null;
    if (old.type === "special") return canMergeSpecial(t, old) ? old : null;
    return (old.type==="weapon" ? canUseWeapon(old.id,t.hero,t) : canUse(definition(old), t.hero)) ? old : null;
  });
  const exclusive = rollExclusive(t, slots), discovery = {};
  if (reset && t.wave>=1 && t.wave<=3 && t.kit.length<6) discovery.draws = [];
  const markup = shopMarkup(t.wave);
  stockSpecial(t, slots, exclusive, markup);
  for (let i = 0; i < slots.length; i++) {
    if (slots[i]) continue;
    const type = i < 2 ? "weapon" : "item";
    const other = slots[i ^ 1];
    const product =
      exclusive?.slot === i
        ? exclusive.product
        : type === "weapon"
          ? rollWeapon(t, i, other, discovery)
          : $t(t, 1, MAX_TIER, other?.id);
    if (!product) continue;
    const price = Math.floor((type === "weapon" ? _(product) : product.price) * markup);
    slots[i] = { id: product.id, tier: product.tier, type, price, locked: false };
  }
  const previous=t.shop, second=slots[1];
  t.shop = slots;
  trackSignatureOffers(t);
  // 满槽时先保留一次能买的机会；同阶补货价仍由原报价逻辑统一处理。
  reserveMerge(t,previous);
  applyRestockQuotes(t, reset);
  // 第一格临时让给保底时，不让它原本占用的类别从实际货架上消失。价格只重算普通发现位。
  if (discovery.next && t.shop[0]!==discovery.other && t.shop[1]===second && !second.regularPrice) {
    const next=discoveryPool(t.shelfHistory||[],discovery.next,t.shop[0],true);
    const id=wt(next,()=>discovery.ticket);
    second.id=id;
    second.price=Math.floor(_(it(id,second.tier))*markup);
    // 本波若已把原本持有的武器卖掉，重排时它仍可能享受之前发放的同阶补货价。
    applyRestockQuotes(t,false);
  }
  if (discovery.draws) {
    openingPair(t,previous,discovery.draws);
    applyRestockQuotes(t,false);
  }
  rememberShelf(t);
}
function Ge(t, e, i) {
  if (t.phase !== "shop") return !1;
  const s = t.shop[i],
    a = t.kit;
  const merged = e==="merge" || (e==="buy" && s?.type==="weapon" && a.length===6);
  switch (e) {
    case "lock":
      if (!s) return !1;
      s.locked = !s.locked;
      break;
    case "buy": {
      if (!s || t.balance < s.price || !Xt(t, s)) return !1;
      if (s.type === "special") {
        // 同名复制品即买即合；旧报价即使被锁定也失效，不能再扣款或跳阶。
        t.special.tier = s.tier;
        t.shop = t.shop.map((entry) => entry?.type === "special" ? null : entry);
      } else if (s.type === "item") t.items.push(s.id);
      else if (a.length < 6) a.push({ ...it(s.id, s.tier), cost: s.price });
      else {
        const n = a.find((o) => ct(o, s));
        (n.cost = (n.cost ?? _(n)) + s.price), n.tier++;
      }
      if (t.restockPrices?.wave === t.wave)
        t.restockPrices.coupons = t.restockPrices.coupons.filter(q=>!sameStock(s,q));
      (t.balance -= s.price), (t.shop[i] = null);
      break;
    }
    case "sell":
      if (a.length <= 1 || !a[i]) return !1;
      t.balance += Jt(a.splice(i, 1)[0]);
      break;
    case "merge": {
      const n = Et(a, i);
      if (!n) return !1;
      const [o, r] = n.map((c) => a[c]);
      mergeAffixes(t, o, r);
      (o.cost = (o.cost ?? _(o)) + (r.cost ?? _(r))), o.tier++, a.splice(n[1], 1);
      break;
    }
    case "roll": {
      const n = Yt(t);
      if (t.balance < n || t.shop.every((o) => o?.locked)) return !1;
      (t.balance -= n), t.rolls++, te(t);
      break;
    }
    default:
      return !1;
  }
  Mt(t);
  if(e!=="roll" && e!=="lock") t.events.emit("onLoadout",null,null,0,merged?"merge":e);
  return true;
}
function rollChest(t, kind, previous = null) {
  const spec = CHESTS[kind];
  let item = $t(t, spec.minTier, spec.maxTier);
  if (!item) return null;
  // 保留原稀有度曲线，连开时同档还有其它道具就不重复。
  if (previous?.some(draw => draw.id === item.id)) {
    const alternatives = itemPools[item.tier - 1].filter(d=>!previous.some(r=>r.id===d.id));
    if (alternatives.length) item = wt(alternatives,t.rng);
  }
  return { kind, id: item.id, recycle: Math.floor(item.price * 0.6) + spec.bonus };
}
function xpForLevel(level) {
  const gained = level - 1;
  return 12 + 6 * gained + Math.floor(0.22 * gained * gained);
}
const formatXP = (value) => Number(value.toFixed(2));
const dashCooldown = (t) => (t.hero.id === "tide" ? 4 : 5) * (1 - t.stats.dashReduction / 100);
function upgradePrice(t) {
  const factor = 1 - t.stats.discount / 100,
    base = 4 + t.wave;
  // 高减费与整数取整也应保证下一次比本次至少贵一枚。
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(Math.ceil(base * factor) + t.upgradeRolls, Math.ceil((base + 3 * t.upgradeRolls) * factor)));
}
// 仅用于选跑姿。屏幕坐标从右起顺时针编号 0..7，沿墙时以实际位移为准。
function runDirection(p, vx, vy) {
  const angle = (Math.atan2(vy, vx) * 180 / Math.PI + 360) % 360;
  if (p.moving) {
    // 取最短角距，让跨过 0° 的两个边界同样保留 8° 迟滞。
    const delta = Math.abs(angle - p.runDir * 45);
    if (Math.min(delta, 360 - delta) <= 22.5 + 8) return p.runDir;
  }
  return Math.floor((angle + 22.5) / 45) % 8;
}

class Ue {
  constructor(e = 0, i = () => {}, s = Math.random, sw = null, openingMap = rollArena(s), danger = 0, book = collection) {
    this.book=book;
    this.trial=book.trial;
    this.enemyTuning=DEFAULT_ENEMY_TUNING;
    this.pools = Object.create(null);
    this.hero = gt[e];
    this.defeated = new WeakSet();
    this.events = subscribeCombat(this);
    this.arcana = createArcana(this.events);
    this.closedWave = -1;
    this.deathCause = null;
    this.arenaRoute = makeArenaRoute(openingMap, s());
    this.danger = Number.isInteger(danger) && DANGER_RULES[danger] ? danger : 0;
    this.trials = rollTrials(this.danger, s);
    const initW = canUseWeapon(sw, this.hero,this) ? sw : starterId(this.hero);
    (this.kit = [it(initW)]),
      (this.rng = s),
      (this.sound = i),
      (this.tideBuff = 0),
      (this.godTime = 0),
      (this.cloudClock = 1),
      (this.godUsed = false),
      (this.divineActive = false),
      (this.kimis = []),
      (this.viewW = 1152),
      (this.viewH = 562),
      (this.w = this.viewW * WORLD_SCALE),
      (this.h = this.viewH * WORLD_SCALE),
      (this.upgradeRolls = 0),
      (this.wave = this.kills = this.bossKills = this.balance = this.total = this.survived = 0),
      (this.level = 1),
      (this.xp = 0),
      (this.xpNext = xpForLevel(this.level)),
      (this.pendingLevelUps = 0),
      (this.choices = []),
      (this.items = []),
      (this.special = initialSpecial(this.hero)),
      (this.lastSpecialWave = 0),
      (this.shop = []),
      (this.bonus = {}),
      (this.forge = initForge()),
      (this.synergy = createSynergy()),
      (this.phase = "ready"),
      Mt(this);
  }
  resize(width, height, safeW, safeH) {
    resizeWorld(this, width, height, safeW, safeH);
  }
  startWave() {
    if (!(this.phase !== "ready" && this.phase !== "shop")) {
      (this.phase = "fight"),
        this.wave++,
        (this.waveCfg = dangerWave(this)),
        (this.hordeCarry = 0),
        (this.procAt = {}),
        initField(this),
        poolClear(this, "ghosts"),
        (this.shake = 0),
        (this.shakeGate = 0),
        (this.duration = this.left = this.waveCfg.dur),
        (this.finalDefeated = false),
        (this.finalTargets = this.wave === CLEAR_WAVE
          ? new Set([this.waveCfg.encounter, this.waveCfg.twin].filter(Boolean)) : null),
        (this.revival = this.deathCause = null),
        (this.waveStart = this.total),
        (this.groundSalvage = null),
        (this.elapsed = this.siphon = this.leechTime = this.tideBuff = 0),
        Mt(this),
        (this.spawnIn = 0),
        poolClear(this, "shots"),
        poolClear(this, "seals"),
        (this.foes ??= []),
        poolClear(this, "effects"),
        (this.warnings = []),
        (this.rocketCharge = null),
        poolClear(this, "eggLobs"),
        poolClear(this, "poisonFields"),
        poolClear(this, "hostile"),
        poolClear(this, "drops"),
        (this.chests = []),
        poolClear(this, "zones"),
        (this.talk = new Re(this.hero)),
        (this.p = {
          x: this.w / 2,
          y: this.h / 2,
          r: 14,
          hp: this.stats.hp,
          inv: 0,
          hurt: 0,
          cd: 0,
          dash: 0,
          walk: 0,
          stride: 0,
          runDir: 0,
          moving: false,
          face: 1,
        });
      this.camera = qt(this.p);
      recallTurrets(this);
      for (const e of this.kit) Object.assign(e, { cool: 0, recoil: 0, swing: null });
      retireFoes(this, true);
      resetArsenal(this);
      stepField(this, 0);
      resetKimis(this);
      startPerformance(this);
      this.events.emit("onWaveStart");
      this.rankCycle = makeRankCycle(this);
      spawnEncounter(this);
      Qt(this, 0);
      Zt(this, 0);
    }
  }
  effect(e, i, s) {
    if (e === "blast" && s.radius >= 50) shake(this, Math.min(2.6, s.radius / 47), i);
    Object.assign(spawnVFX(this, e, i.x, i.y), s);
  }
  heal(e) {
    captureExcess(this, e);
    const p = this.p, hp = p.hp;
    if (hp <= 0) return;
    p.hp = Math.min(this.stats.hp, hp + e);
    if (p.hp > hp && (this.phase === "fight" || this.phase === "collect"))
      showHealing(this, p.hp - hp, e);
  }
  reviveWithRice() {
    const bowl = this.kit.find((weapon) => weapon.id === "white_rice" && weapon.tier === MAX_TIER);
    if (!bowl) return false;
    // 唯一的消耗是本次触发的这一碗降一阶。合并或装备另一碗即可再次使用。
    bowl.tier--;
    bowl.evolved = false;
    Mt(this);
    const p = this.p;
    p.hp = this.stats.hp;
    p.burning = p.chillUntil = p.chill = p.frostLock = 0;
    p.burnSource = this.deathCause = null;
    p.inv = 1.5;
    p.hurt = 0;
    poolClear(this, "hostile");
    for (const foe of this.foes) {
      if (!foeReady(foe) || M(p, foe) > (185 + foe.r) ** 2) continue;
      const angle = O(p, foe),
        push = foe.staged ? 200 : 660;
      invalidateFoeGrid(this);
      Object.assign(foe, A(foe, angle, foe.staged ? 9 : 26));
      Y(this, foe);
      foe.kx = Math.cos(angle) * push;
      foe.ky = Math.sin(angle) * push;
    }
    this.revival = { ...qt(p), age: 0 };
    this.onKitChange?.();
    this.sound("revive");
    return true;
  }
  hurt(e, source, attack) {
    const i = this.p,
      s = this.stats;
    if (this.phase !== "fight" || i.inv > 0 || i.hp <= 0) return;
    if (this.rng() * 100 < s.dodge) {
      (i.inv = 0.25), this.effect("text", i, { text: "闪避", color: "#89e9ff", life: 0.58 });
      return;
    }
    if (this.signature?.dreamUntil > this.elapsed) e *= SIGNATURE_TIMING.muse.damage;
    const a = Math.max(1, Math.round(e * (s.armor < 0 ? 1 - 0.06 * s.armor : 1 / (1 + 0.075 * s.armor))));
    this.events.emit("onGuard",null,null,a);
    if (i.inv > 0) return;
    if (i.hp <= a && this.reviveWithRice()) return;
    // 只记录实扣生命；闪避、盾挡和白米饭复活都已在上面返回
    if (i.hp <= a && source && attack)
      this.deathCause = Object.freeze({wave: this.wave, source, attack, amount: i.hp});
    shake(this, 2.9, i);
    (i.hp = Math.max(0, i.hp - a)),
      (i.inv = 0.72),
      (i.hurt = 0.25),
      this.effect("text", i, { text: "−" + a, crit: !0, color: "#ff967f", life: 0.68 }),
      this.sound("hurt"),
      i.hp < s.hp * 0.34 && this.talk.say("lowHp", this.elapsed);
  }
  kill(e, source=null) {
    if (this.defeated.has(e)) return;
    this.defeated.add(e);
    if (
      (this.kills++,
      this.effect("pop", e, {
        id: e.id, dir: e.hitDir ?? O(this.p, e), face: e.face,
        radius: e.r,
        color: e.elite || e.boss ? "#ffbf50" : "#ffdf9e",
        grade: e.boss ? 3 : e.elite ? 2 : e.value > 1 ? 1 : 0,
        life: e.elite || e.boss ? 0.62 : 0.33,
      }),
      this.sound(e.elite || e.boss ? "heavyKill" : "kill"),
      e.id === "slime")
    ) {
      const i = this.rng() * Math.PI;
      const room = reinforcementRoom(this);
      if (room > 0) B(this, "mini", A(e, i, 34));
      if (room > 1) B(this, "mini", A(e, i + Math.PI, 34));
    }
    if (e.splitCount && this.phase === "fight") tideHatch(this,e,"mini",e.splitCount,44);
    if (e.staged) this.talk.say("defeat", this.elapsed);
    if (e.boss) {
      this.bossKills++;
      if (this.wave === CLEAR_WAVE && this.finalTargets?.delete(e.id)) {
        // 首领仍在预警队列、同帧双杀、重复击杀回调都不以场上活怪数误判。
        this.finalDefeated = this.finalTargets.size === 0;
      }
    }
    const amount = dropIncome(this, e);
    if (amount > 0) spawnDrop(this, "coin", e.x, e.y, amount, !!(e.elite || e.boss || amount > 5));
    this.events.emit("onKill", e, source, 0, e.id);
    if (this.rng() < W(0.05 + this.stats.luck * 0.0018, 0.015, 0.2))
      spawnDrop(this, "medkit", e.x - 13, e.y);
  }
  dropEliteChest(e) {
    if (e.elite || e.boss) {
      const endless = this.wave > CLEAR_WAVE && e.elite !== "promoted";
      const kind = endless ? "rare_chest" : e.chest || (e.boss ? "rare_chest" : "gold_chest");
      if (kind) {
        const offsets = endless ? [-25, 25] : [0];
        for (const offset of offsets) {
          const box = spawnDrop(this, kind, e.x + offset, e.y + 18, 0, false, 23);
          box.chestSource = e.boss ? "boss" : "elite";
          if (e.elite === "promoted") box.promoted = true;
        }
      }
    }
  }
  gainXP(amount) {
    // 以百分之一经验为单位累加，避免单枚晶体取整吞掉经验加成。
    let units = Math.round(this.xp * 100) + Math.round(amount * (100 + this.stats.xpGain));
    let gained = 0;
    while (units >= this.xpNext * 100) {
      units -= this.xpNext * 100;
      this.level++;
      this.pendingLevelUps++;
      this.xpNext = xpForLevel(this.level);
      gained++;
      this.sound("level");
    }
    this.xp = units / 100;
    if (gained) {
      if (this.hero.id === "dragon_girl") Mt(this);
      this.effect(
        "text",
        { x: W(this.p.x, 80, this.w - 80), y: Math.max(65, this.p.y - 32) },
        { text: "LEVEL UP!" + (gained > 1 ? " ×" + gained : ""), color: "#ffdf71", crit: true, life: 1.15 },
      );
    }
  }
  pickups(dt, sweep = false) {
    const player = this.p;
    const radius = Math.max(58, 112 * (1 + this.stats.pickup / 100));
    for (const drop of this.drops) {
      drop.age += dt;
      if (drop.kind === "v8_snack" && drop.age >= SIGNATURE_TIMING.bun.pickupLife) { drop.done = true; continue; }
      const distance = Math.sqrt(M(player, drop));
      const healing = drop.kind === "medkit";
      const fullHealthKit = healing && player.hp >= this.stats.hp;
      // 满血时只消耗贴身的补给。已经吸附的掉落不会因回血或冲刺而悬停。
      const reach = fullHealthKit ? 42 : 28;
      if (!sweep && !drop.magnet && distance > (fullHealthKit ? reach : radius)) continue;
      drop.magnet = true;
      const travel = (sweep ? Math.max(850, distance * 8) : 960) * dt;
      if (distance > travel + (sweep ? 15 : reach) && (!sweep || this.sweepTime < 0.84)) {
        drop.x += ((player.x - drop.x) * travel) / distance;
        drop.y += ((player.y - drop.y) * travel) / distance;
        continue;
      }
      drop.done = true;
      if (healing) this.events.emit("onPickup",null,null,1,"kits");
      if (drop.kind === "coin") {
        Kt(this, drop.amount);
        if (this.tea && !sweep) stampTeaCard(this, drop.amount);
        this.events.emit("onPickup",null,null,drop.amount,"tokens");
        this.gainXP(drop.amount);
        this.sound("token");
        this.talk.pickup(this.elapsed);
      } else if (CHESTS[drop.kind]) {
        const chest = CHESTS[drop.kind];
        const reward = rollChest(this, drop.kind);
        if (!reward) continue;
        reward.source = drop.chestSource || "supply";
        if (drop.promoted) reward.promoted = true;
        this.chests.push(reward);
        this.sound("ready");
        this.effect("text", player, { text: chest.name + " +1", color: chest.color, life: 0.85 });
      } else if (drop.kind === "v8_snack") {
        this.heal(drop.amount);
        if (drop.shield) {
          player.inv = Math.max(player.inv, drop.shield);
          weaponFX(this, player, "v8_guard", 98, drop.shield);
        }
        this.sound("heal");
      } else if (fullHealthKit) {
        Kt(this, 3);
        this.sound("token");
        this.effect("text", player, { text: "+3 Token", color: "#ffdf71", life: 0.8 });
      } else {
        this.heal(8);
        this.sound("heal");
        this.talk.say("medkit", this.elapsed);
      }
    }
    poolFilter(this, "drops", keepDrop);
  }
  move(e, i) {
    const s = this.p;
    (s.hurt -= e), (s.inv -= e), (s.cd = Math.max(0, s.cd - e)), (s.dash -= e);
    if(s.burning>0 && this.elapsed>=s.burnAt) {
      s.burning--;s.burnAt+=.86;
      this.hurt(2 * this.enemyTuning.damage / 100, s.burnSource, "持续灼烧");
      if (!s.burning) s.burnSource = null;
      if(s.hp<=0)return;
    }
    if (this.noSlow) s.chillUntil = s.frostLock = 0;
    if (s.frostLock > 0) {
      s.frostLock = s.frostLock > e + 1e-8 ? s.frostLock - e : 0;
      i = FROZEN_INPUT;
    }
    let { x: a = 0, y: n = 0 } = i;
    const o = Math.hypot(a, n);
    const strength = Math.min(1, o);
    o && ((a /= o), (n /= o));
    if (o) {
      s.lastX = a;
      s.lastY = n;
    }
    if (i.dash && !s.cd) {
      // 原地按键沿上次移动方向冲刺。右键静止时优先朝指针冲刺。
      if (!o && i.aim && M(i.aim, s) > 1) {
        const angle = O(s, i.aim);
        a = Math.cos(angle);
        n = Math.sin(angle);
      } else if (!o) {
        a = s.lastX ?? s.face;
        n = s.lastY ?? 0;
      }
      poolClear(this, "ghosts");
      s.traces = 0;
      this.effect("wind", s, { life: 0.38, dir: Math.atan2(n, a), color: "#87faff" });
      shake(this, 2.4, s);
      const cdMax = dashCooldown(this);
      (s.cd = cdMax),
        (s.dash = 0.16),
        (s.inv = Math.max(s.inv, 0.48)),
        (s.dx = a),
        (s.dy = n),
        Ne(this),
        this.sound("ult"),
        this.talk.say("ult", this.elapsed);
      this.events.emit("onDash");
      onWeaponHeroDash(this);
      if (this.hero.id === "dragon_girl") cloudBurst(this, false);
      if (this.hero.id === "tide") {
        this.heal(4);
        this.tideBuff = 2.5;
        Mt(this);
        spawnTick(this,s.x,s.y-45,"攻速 +25%","#73e7ec",.67);
      }
    }
    if (s.dash > 0) {
      a = s.dx;
      n = s.dy;
      if (0.16 - s.dash >= s.traces * 0.039 && s.traces < 4) {
        const ghost = poolTake(this, "ghosts");
        ghost.x = s.x; ghost.y = s.y;
        ghost.pose = heroPose(this); ghost.age = 0;
        this.ghosts.push(ghost);
        s.traces++;
      }
    }
    const charge = this.rocketCharge;
    if (charge) {
      a = charge.dx;
      n = charge.dy;
    }
    const r = charge ? Math.min(charge.speed, charge.left / Math.max(e, 1e-8)) :
      s.dash > 0 ? 760 : 184 * (1 + this.stats.speed / 100) * strength * (s.chillUntil>this.elapsed ? 1-s.chill : 1);
    const x = s.x,
      y = s.y;
    s.x += r * a * e;
    s.y += r * n * e;
    Y(this, s, 36);
    if (charge) stepRocket(this, { x, y }, e);
    follow(this, e);
    const vx = s.x - x, vy = s.y - y;
    const distance = Math.hypot(vx, vy);
    const moving = distance > 0.001;
    if (moving) s.runDir = runDirection(s, vx, vy);
    s.moving = moving;
    // 从双脚靠近的姿势起步。松开输入后让重心在 0.13 秒内回落，碰撞中心立即停止。
    if (s.moving) {
      if (!s.stride) s.walk = 1;
      s.walk = (s.walk + Math.min(14 * e, distance / 21)) % 4;
      s.stride = Math.min(1, s.stride + e / 0.105);
    } else {
      s.stride = Math.max(0, s.stride - e / 0.13);
      if (!s.stride) s.walk = s.runDir = 0;
    }
    if (Math.abs(a) > 0.05) s.face = Math.sign(a);
    this.heal(this.stats.regen * e);
    arcanaStep(this, e, distance);
  }
  // 仅以当前波的战斗时钟（非 HUD 倒数）或最终战全部首领的死亡为准。
  waveCleared() {
    return this.wave === CLEAR_WAVE
      ? this.finalDefeated === true && !this.finalTargets?.size
      : this.duration > 0 && Number.isFinite(this.elapsed) && this.elapsed + 1e-8 >= this.duration;
  }
  resolveWaveBoundary() {
    if (this.phase !== "fight") return true;
    // hurt() 通常已同步复活；直接扣血也必须先处理保命，再处理同帧超时/首领倒下。
    if (this.p.hp <= 0) this.endWave("lost");
    if (this.phase === "fight" && this.waveCleared()) this.beginCollect();
    return this.phase !== "fight";
  }
  endWave(outcome) {
    if (this.phase !== "fight" || this.closedWave === this.wave) return;
    if (outcome === "cleared") {
      if (!(this.p.hp > 0) || !this.waveCleared()) return;
    } else if (outcome === "lost") {
      if (this.p.hp > 0 || this.reviveWithRice()) return;
    } else if (outcome !== "abandoned") return;
    // 先封口再广播：监听器重入时无法清场、发奖、开店或启动下一波。
    this.closedWave = this.wave;
    this.phase = "closing";
    endPerformance(this);
    this.events.emit("onWaveEnd", null, null, 0, outcome);
    recallTurrets(this);
    poolClear(this,"kimis");
    poolClear(this, "terrainZones");
    this.field.active = false;
    if (outcome === "cleared") this.#startSweep();
    else {
      this.finishReason = outcome;
      this.phase = "lost";
      if (outcome === "lost") this.sound("over");
    }
    return this.groundSalvage;
  }
  settleGroundTokens(reward = true) {
    if (this.groundSalvage) return this.groundSalvage;
    if (this.phase !== "closing" || this.closedWave !== this.wave) return;
    if (reward) this.onSweepStart?.(this);
    let left = 0;
    poolFilter(this, "drops", (drop) => {
      if (drop.kind !== "coin") return true;
      if (!drop.done) left += drop.amount;
      return false;
    });
    // 先合计后折半：两枚 1 Token 晶体合计返还 1，而不是每枚都舍掉。
    const returned = reward ? Math.floor(left * GROUND_TOKEN_RATE) : 0;
    this.groundSalvage = Object.freeze({ left, returned, lost: left - returned });
    Kt(this, returned);
    return this.groundSalvage;
  }
  beginCollect() {
    return this.endWave("cleared");
  }
  #startSweep() {
    this.phase = "collect";
    if (this.wave !== CLEAR_WAVE) this.left = 0;
    this.dashTempo = 0;
    this.rocketCharge = null;
    poolClear(this, "eggLobs");
    poolClear(this, "poisonFields");
    this.tideBuff = 0;
    this.p.moving = false;
    this.p.hurt = this.p.inv = this.p.dash = this.p.walk = this.p.stride = this.p.runDir = 0;
    Mt(this);
    for (const entry of this.kit) entry.swing = null;
    this.sweepTime = 0;
    poolClear(this, "hostile");
    poolClear(this, "zones");
    this.warnings = [];
    poolClear(this, "shots");
    poolClear(this, "seals");
    retireFoes(this, true);
  }
  step(e, i = {}) {
    if (this.arcana?.offer) return;
    // 只接受固定时钟的小步进。丢弃异常长帧，不把挂起/切后台时间当作战斗。
    if (!Number.isFinite(e) || !(e > 0 && e <= 0.2)) return;
    if (this.phase !== "fight" || this.hero.id !== "dragon_girl") return this.stepFrame(e, i);
    if (i.god && (this.wave === CLEAR_WAVE || this.left > e + 1e-8)) activateDivinity(this);
    this.stepFrame(e, i);
    tickDivinity(this, e);
  }
  stepFrame(e, i) {
    if (this.phase !== "fight" && this.phase !== "collect") return;
    this.shake = Math.max(0, this.shake - 18 * e);
    this.shakeGate = Math.max(0, this.shakeGate - e);
    if (this.ghosts.length) poolFilter(this, "ghosts", keepGhost, e);
    if (this.revival && (this.revival.age += e) >= 1.5) this.revival = null;
    poolFilter(this, "effects", keepEffect, e);
    if (this.phase === "collect") {
      follow(this, e);
      this.sweepTime += e;
      this.pickups(e, true);
      if (this.sweepTime > 0.9 && this.paidWave !== this.wave) {
        this.paidWave = this.wave;
        we(this);
        this.nextReward();
      }
      return;
    }
    this.elapsed += e;
    this.survived += e;
    this.left = Math.max(0, this.duration - this.elapsed);
    this.leechTime -= e;
    if (this.tideBuff > 0 && (this.tideBuff = Math.max(0, this.tideBuff - e)) === 0) Mt(this);
    this.talk.update(this.elapsed);
    if (this.divineActive) stepCloud(this, e);
    if (this.resolveWaveBoundary()) return;
    if (this.dashTempo > 0 && (this.dashTempo = Math.max(0, this.dashTempo - e)) <= 1e-8) {
      this.dashTempo = 0;
      Mt(this);
    }
    stepArsenal(this, e);
    stepGLM(this, e);
    if (!this.finalDefeated && this.p.hp > 0 && (this.tea || this.piano)) stepPerformance(this, e, i);
    if (this.resolveWaveBoundary()) return;
    // 在武器更新前锁定落点，队列只保留最近一次指令。
    if (i.throwBun && i.cursor && this.hero.id === "doubao") this.bunAim = qt(i.cursor);
    this.move(e, i);
    if(this.p.hp<=0 && this.resolveWaveBoundary())return;
    stepField(this, e);
    if (this.resolveWaveBoundary()) return;
    Zt(this, e);
    stepKimis(this, e);
    if (this.signature) stepSignature(this, e);
    Qt(this, e, i);
    if (this.resolveWaveBoundary()) return;
    Ve(this, e);
    // 接触伤害可能在敌群遍历中途触发复活，一并清掉本帧余下敌人发射的弹幕。
    if (this.revival?.age === 0) poolClear(this, "hostile");
    if (this.resolveWaveBoundary()) return;
    this.pickups(e);
  }
  rerollUpgrade() {
    if (this.phase !== "upgrade" || !this.pendingLevelUps) return false;
    const cost = upgradePrice(this);
    if (cost > this.balance) return false;
    this.choices = ge(this, this.choices);
    this.balance -= cost;
    this.upgradeRolls++;
    return true;
  }
  choose(index) {
    if (this.phase !== "upgrade" || this.pendingLevelUps <= 0 || !this.choices[index]) return;
    const { key, value, duo } = this.choices[index];
    if (duo) {
      if (!duoReady(this,duo) || this.synergy.learned.has(duo)) return;
      this.synergy.learned.add(duo);
      this.events.emit("onLoadout",null,null,0,"duo");
    } else Q(this.bonus, { [key]: value });
    this.pendingLevelUps--;
    this.nextReward();
  }
  openChest(recycle = false) {
    settleChest(this,recycle);
  }
  nextReward() {
    if (this.phase !== "upgrade" && this.phase !== "chest" &&
        !(this.phase === "collect" && this.paidWave === this.wave)) return;
    Mt(this);
    this.choices = [];
    if (this.pendingLevelUps > 0) {
      this.upgradeRolls = 0;
      this.choices = ge(this);
      this.phase = "upgrade";
    } else if (this.chests.length) {
      this.phase = "chest";
      revealChest(this);
    }
    else if (this.wave === CLEAR_WAVE && this.finalDefeated) this.phase = "won";
    else this.enterShop();
  }
  enterShop() {
    if (this.phase === "fight" || this.phase === "closing" || this.phase === "lost" ||
        (this.phase === "collect" && this.paidWave !== this.wave) ||
        (this.phase === "won" && (this.wave !== CLEAR_WAVE || !this.finalDefeated)) ||
        (this.phase === "shop" && this.forge.wave === this.wave) ||
        this.pendingLevelUps > 0 || this.chests?.length) return;
    (this.phase = "shop"), te(this, !0);
    stockForge(this);
  }
}
