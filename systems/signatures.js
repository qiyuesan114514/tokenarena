"use strict";

function signatureStage(run) {
  return SIGNATURES[run.hero.id]?.stages[specialTier(run) - 1];
}
function signatureStats(run, stats) {
  const stage = signatureStage(run);
  run.noSlow = !!stage?.noSlow;
  if (run.noSlow) {
    // 装备、事件与地图不能抵消康复。正向加成仍受全局 +100% 上限约束。
    stats.speed = Math.max(0, stats.speed);
    if (run.p) run.p.chill = run.p.chillUntil = run.p.frostLock = 0;
  }
  if (stage?.mods) Q(stats, stage.mods);
  if (stage?.move && run.foes) for (const foe of run.foes) applyLag(foe, stage);
}
// HP、盾量按比例换算。波内重算属性或续刷状态不能叠乘减益，奖励、碰撞半径保持不变。
function applyLag(foe, stage) {
  if (!stage || foe.moveRate === stage.move) return;
  const rate = stage.other / (foe.attackRate || 1);
  foe.speed *= stage.move / (foe.moveRate || 1);
  foe.moveRate = stage.move;
  foe.attackRate = stage.other;
  for (const key of ["hp", "max", "damage", "armor", "shield", "reach"])
    if (Number.isFinite(foe[key])) foe[key] *= rate;
}
function subscribeSignatures(run, bus) {
  const id = run.hero.id;
  if (!SIGNATURES[id] && id !== "mistral" && id !== "doubao") return;
  bus.on("onWaveStart", startSignature);
  bus.on("onWaveEnd", () => {
    for (const list of ["sauce", "herd", "phantoms"]) if (run[list]) poolClear(run, list);
    run.bunAim = null;
    run.signature = null;
  });
  if (id === "mimo") bus.on("onSpawn", ({foe}) => applyLag(foe, signatureStage(run)));
  if (id === "minimax") {
    bus.on("onHit", recordSlate);
    bus.on("onStatusTick", recordSlate);
  }
  if (id === "naibao") bus.on("onGuard", () => {
    const state = run.signature;
    if (!state || run.p.inv > 0 || state.guardAt > run.elapsed) return;
    state.guardAt = run.elapsed + signatureStage(run).guard;
    state.bounceAt = run.elapsed;
    run.p.inv = .42;
    weaponFX(run, run.p, "v8_bounce", 112, .29);
    run.sound("bounce");
  });
}
function startSignature({run}) {
  const id = run.hero.id;
  if (id === "doubao") {
    run.bunAim = null;
    run.sauceRegen = 0;
    poolClear(run, "sauce");
    return;
  }
  if (id === "mistral") {
    run.crust = breadHardness(run.wave);
    if (run.kit.some(wp => wp.id === "v8_bread"))
      spawnTick(run, run.p.x, run.p.y - 34, run.crust.name + " · 硬度 " + run.wave, "#ffde85", 1.3);
    return;
  }
  const stage = signatureStage(run);
  if (!stage) return;
  const state = run.signature = { next:stage.delay, guardAt:0, traceAt:0, sleepAt:SIGNATURE_TIMING.muse.sleepPeriod,
    slamAt:stage.slam, dreamUntil:0 };
  if (id === "muse") poolClear(run, "herd");
  if (id === "seed") poolClear(run, "phantoms");
  if (id === "minimax") { state.times = []; state.peaks = []; }
  if (id === "wenxin" && stage.power && !run.recovered) {
    run.recovered = true;
    signatureCall(run, "移速 +" + stage.mods.speed + "%", "#ffde68");
    weaponFX(run, run.p, "v8_miracle", 246, 1.14);
    weaponFX(run, run.p, "v8_star", 166, .82, {shards:7, lift:29});
  }
}
function signatureCall(run, text, color) {
  spawnTick(run, run.p.x, run.p.y-32, text, color, .65);
  run.sound("ult");
}
function signatureHit(run, power) {
  return {id:run.special.id, tier:specialTier(run), power:power*(1+run.stats.damage/100), color:run.hero.color};
}
function stunSignature(run, foe, seconds) {
  foe.stunUntil = Math.max(foe.stunUntil || 0, run.elapsed + seconds);
}
function applyAuraSlow(run, f, rate, seconds) {
  const active = f.auraUntil > run.elapsed;
  f.auraSlow = Math.max(active ? f.auraSlow : 0, rate);
  f.auraUntil = run.elapsed + seconds;
  // 豆沙与梦境光环按「进入」触发一次，不把每帧驻留算成重复施加。
  if (!active) run.events.emit("onStatusApply", f, null, 0, "slow");
}
function stepSignature(run, dt) {
  const stage = signatureStage(run), state = run.signature;
  if (!stage) return;
  if (stage.move) return;
  if (stage.mods) {
    if (stage.power && run.p.moving) driveChair(run, state, stage);
    return;
  }
  if (stage.frames) stepPhantoms(run, dt);
  if (stage.sleep) stepDream(run, state, stage, dt);
  if (stage.guard) stepBelly(run, state, stage);
  if (run.elapsed + 1e-8 < state.next) return;
  const target = Tt(run.foes, run.p, Infinity);
  if (!target && !stage.sleep && !stage.guard && !run.hostile.length) return;
  if (stage.frames) {
    if (!target) return;
    const cluster = crowdTarget(run, Math.hypot(run.viewW,run.viewH)*.52, stage.size*.5, false);
    projectPrism(run, stage, cluster || target);
  } else if (stage.sleep) releaseHerd(run, state, stage, target);
  else if (stage.guard) breatheGold(run, stage, target);
  else clapSlate(run, stage);
  state.next = run.elapsed + stage.delay;
}
function driveChair(run, state, stage) {
  const p = run.p;
  if (run.elapsed >= state.traceAt && p.dash <= 0) {
    state.traceAt = run.elapsed + .055;
    const ghost = poolTake(run, "ghosts");
    ghost.x = p.x; ghost.y = p.y; ghost.age = 0; ghost.pose = heroPose(run);
    run.ghosts.push(ghost);
  }
  for (const f of foeCandidates(run, p, p, 39, 2)) {
    if (!foeReady(f) || f.bumpUntil > run.elapsed || M(f, p) > (f.r + 36)**2) continue;
    f.bumpUntil = run.elapsed + stage.lock;
    stunSignature(run, f, .15);
    J(run, f, signatureHit(run, stage.power), stage.knock);
    weaponFX(run, f, "v8_impact", 83, .24);
  }
}

// 每槽两把有独立挥击进度的临时武器。远程弹道仍走原武器的命中逻辑，进化触发沿用本体冷却。
function copyArm(run, arm, slot, target, side) {
  const ghost = run.phantoms[slot] ??= poolTake(run, "phantoms");
  const angle = O(run.p, target) + side * (1.14 + slot * .24);
  const pos = Y(run, A(run.p, angle, 64 + 6 * slot), 12);
  Object.assign(ghost, pos, { id:arm.id, tier:arm.tier, original:arm, evolved:arm.evolved,
    volleyIndex:arm.volleyIndex, affix:arm.affix, aim:O(pos, target), swing:null });
  weaponFX(run, pos, "v8_phantom", 82, .55, {opacity:.67});
  weaponFX(run, pos, weaponArtId(arm), 45, .48, {opacity:.9});
  Be(run, ghost, target, vt(ghost, run.stats));
}
function projectPrism(run, stage, first) {
  const frames = [qt(first)], range = stage.size / 2, scan = SIGNATURE_TIMING.prism;
  const hit = signatureHit(run, stage.power);
  for (let k=1; k<stage.frames; k++) {
    let pick, best = range**2;
    for (const f of run.foes) {
      if (!foeReady(f) || M(f, run.camera) > (run.viewW**2 + run.viewH**2) / 4) continue;
      let min = Infinity;
      for (const point of frames) min = Math.min(min, M(f, point));
      if (min > best) { best = min; pick = f; }
    }
    const fallback = A(first, O(first, run.p) + (k===1 ? -.93 : .93), stage.size*.86);
    frames.push(pick ? qt(pick) : Y(run, fallback, range*.5));
  }
  const all = stage.copies === 2;
  const index = all ? 0 : Math.floor(run.rng()*run.kit.length);
  for (let i=index; i<(all ? run.kit.length : index+1); i++) {
    for (let j=0; j<stage.copies; j++) {
      const target = Tt(run.foes, run.p, Infinity) || first;
      copyArm(run, run.kit[i], all ? i*2+j : 0, target, j ? -1 : 1);
    }
  }
  for (let k=0; k<frames.length; k++) {
    const point = frames[k];
    const fx = spawnVFX(run, "prismFrame", point.x, point.y);
    fx.life = stage.stun; fx.size = stage.size;
    weaponFX(run, point, "v8_split", stage.size*.95, scan.scan);
    for (const f of foeCandidates(run, point, point, stage.size, 2)) {
      if (!foeReady(f) || Math.abs(f.x-point.x) > range+f.r || Math.abs(f.y-point.y) > range+f.r) continue;
      stunSignature(run, f, stage.stun);
      J(run, f, hit, 0);
    }
    if (frames.length === 1) continue;
    const end = frames[(k+1)%frames.length];
    weaponFX(run, point, "v8_laser", 28, .56, {to:qt(end)});
    for (const f of foeCandidates(run, point, end, scan.width, 2))
      if (foeReady(f) && Nt(point, end, f, scan.width)) J(run, f, hit, 30);
  }
  run.sound("laser");
}
function stepPhantoms(run, dt) {
  for (const arm of run.phantoms) {
    const s = arm.swing;
    if (!s?.stroke) continue;
    advanceStroke(run, s, dt);
    if ((s.age += dt) >= s.duration) arm.swing = null;
  }
}

// 递减队列存时间与伤害数值，不保存敌人、弹道或事件对象。回放永远不能成为下一次的样本。
function slatePeak(run) {
  const {times, peaks} = run.signature;
  while (times.length && run.elapsed - times[0] > SIGNATURE_TIMING.slate.record + 1e-8) {
    times.shift(); peaks.shift();
  }
  return peaks[0] || 0;
}
function recordSlate({run, hit, damage, type, kind}) {
  if (!run.signature || !(damage > 0) || hit?.replay) return;
  if (type === "onStatusTick" && (kind === "lava" || kind === run.field?.spec.id || Object.hasOwn(HAZARDS, kind))) return;
  slatePeak(run);
  const {times, peaks} = run.signature;
  while (peaks.length && peaks.at(-1) <= damage) { times.pop(); peaks.pop(); }
  if (times.at(-1) !== run.elapsed) { times.push(run.elapsed); peaks.push(damage); }
}
function interruptFoe(f) {
  f.aimTime = f.inflateTime = f.lungeTime = f.charge = f.cut = f.vanish = f.reveal = 0;
  f.fuse = 0; f.blinkTo = null;
  // 新怪的蓄力、连段和扫射有独立时钟。只眩晕会在解控第一帧补发旧招。
  // 已经投出的落区独立存在；打断尚未发出的追加炮，不抹去地上已显示的预警。
  if (f.move) {
    f.cast = f.laser = f.rushLeft = f.lines = f.followUp = f.rounds = f.chain = 0;
    f.charging = f.turned = f.returnRush = f.center = false;
    f.ground = f.focus = null;
    // 闪现落地到冲刺期间临时禁用接触；若冲刺被取消，不能永久穿过玩家。
    if (f.move === "tideBlink" && f.touchAt === Infinity) f.touchAt = 0;
  }
  f.attack = Math.max(f.attack, 1);
  f.skill = Math.max(f.skill, 1);
}
function clapSlate(run, stage) {
  const full = !!stage.replay, p = run.p;
  const peak = slatePeak(run);
  const hit = {id:run.special.id, power:peak*(stage.replay || 0), replay:true, color:"#ff978c"};
  if (!full) weaponFX(run, p, "v8_wave", stage.radius*2, .4, {opacity:.62});
  weaponFX(run, p, "v8_slate", 90, .43);
  weaponFX(run, p, "v8_clap", 156, .38);
  if (full) {
    run.sound("ult");
    weaponFX(run, run.camera, "v8_film", run.viewW*.48, .39, {opacity:.16});
    const wave = spawnVFX(run, "echoWave", run.camera.x, run.camera.y);
    wave.life = .82; wave.width = run.viewW; wave.height = run.viewH;
  }
  run.sound("clap");
  poolFilter(run, "hostile", b => !full && M(b, p) > (stage.radius+b.r)**2);
  for (const f of run.foes) {
    if (!foeReady(f) || (!full && M(f, p) > (stage.radius+f.r)**2)) continue;
    interruptFoe(f);
    stunSignature(run, f, stage.stun);
    if (full && peak > 0) J(run, f, hit, stage.knock);
    else {
      const angle = O(p, f), force = stage.knock * (f.staged ? .1 : 1);
      f.kx += Math.cos(angle)*force; f.ky += Math.sin(angle)*force;
    }
    if (full) markStatus(run, f, "shock", 0, stage.expose);
  }
}
function stepDream(run, state, stage, dt) {
  const sleep = run.elapsed >= state.sleepAt;
  if (sleep) state.sleepAt += SIGNATURE_TIMING.muse.sleepPeriod;
  if (state.dreamUntil > run.elapsed) run.heal(SIGNATURE_TIMING.muse.regen * dt);
  for (const f of foeCandidates(run, run.p, run.p, stage.radius, 2)) {
    if (!foeReady(f) || M(run.p, f) > (stage.radius+f.r)**2) continue;
    if (!(f.auraUntil > run.elapsed)) weaponFX(run, f, "v8_nap", 35, .52);
    applyAuraSlow(run, f, stage.slow, .12);
    if (sleep) {
      stunSignature(run, f, stage.sleep);
      f.asleep = true;
    }
  }
  if (run.herd.length) poolFilter(run, "herd", advanceAlpaca, dt);
}
function releaseHerd(run, state, stage, target) {
  const cfg = SIGNATURE_TIMING.muse, dir = target ? O(run.p, target) : 0;
  if (stage.shield) {
    state.dreamUntil = run.elapsed + stage.shield;
    signatureCall(run, "减伤 " + Math.round((1-cfg.damage)*100) + "%", "#d1caff");
    weaponFX(run, run.p, "v8_infinity", 168, .68);
  }
  const hit = signatureHit(run, stage.power + run.stats.engineering);
  for (let i=0; i<stage.count; i++) {
    const a = poolTake(run, "herd");
    a.age = 0; a.hit = hit; a.dream = !!stage.shield;
    a.phase = $ * i / stage.count;
    a.lane = (i%3-1)*.18;
    a.life = stage.shield || cfg.flight;
    const angle = dir + .66*(i-(stage.count-1)*.5);
    a.vx = Math.cos(angle)*cfg.speed; a.vy = Math.sin(angle)*cfg.speed;
    a.x = run.p.x; a.y = run.p.y;
    if (a.dream) dreamPoint(run, a);
    weaponFX(run, a, "v8_bubble", 66, .42);
    run.herd.push(a);
  }
  run.sound("heal");
}
function dreamPoint(run, a) {
  const phase = a.phase + a.age * $ / SIGNATURE_TIMING.muse.cycle;
  a.x = run.camera.x + Math.sin(phase) * run.viewW * .485;
  a.y = run.camera.y + (Math.sin(2*phase)*.31 + a.lane) * run.viewH;
}
function advanceAlpaca(a, run, dt) {
  a.age += dt;
  if (a.age > a.life) return false;
  const from = qt(a);
  if (a.dream) {
    dreamPoint(run, a);
    a.vx = a.x - from.x;
  } else {
    a.x += a.vx * dt; a.y += a.vy * dt;
    if (a.x < 18 || a.x > run.w-18) a.vx *= -1;
    if (a.y < 18 || a.y > run.h-18) a.vy *= -1;
    Y(run, a, 18);
  }
  const cfg = SIGNATURE_TIMING.muse, width = a.dream ? 47 : 24;
  for (const f of foeCandidates(run, from, a, width, 2)) {
    if (!foeReady(f) || f.alpacaAt > run.elapsed || !Nt(from, a, f, width)) continue;
    f.alpacaAt = run.elapsed + cfg.lock;
    if (a.dream) { stunSignature(run, f, .43); f.asleep = true; }
    a.hit.origin = from;
    J(run, f, a.hit, cfg.knock);
    weaponFX(run, f, "v8_star", 52, .23);
    if (!a.dream) {
      const next = Tt(run.foes, a, 600);
      const dir = next && next !== f ? O(a, next) : O(f, a);
      a.vx = Math.cos(dir)*cfg.speed; a.vy = Math.sin(dir)*cfg.speed;
      break;
    }
  }
  return true;
}

function stepBelly(run, state, stage) {
  const cfg = SIGNATURE_TIMING.belly, p = run.p;
  for (const f of foeCandidates(run, p, p, stage.radius, 2)) {
    if (!foeReady(f) || f.bumpUntil > run.elapsed || M(p, f) > (stage.radius+f.r)**2) continue;
    f.bumpUntil = run.elapsed + cfg.lock;
    if (state.bounceAt !== run.elapsed) run.sound("bounce");
    state.bounceAt = run.elapsed;
    J(run, f, signatureHit(run, stage.power*.68), stage.knock);
    weaponFX(run, f, "v8_bounce", 64, .24);
  }
  if (!stage.slam) return;
  if (run.elapsed + 1e-8 >= state.slamAt) {
    state.slamAt = run.elapsed + stage.slam;
    state.growAt = run.elapsed;
    state.ring = 0;
    state.slam = null;
    run.sound("ult");
  }
  if (state.ring == null || state.ring >= cfg.rings.length ||
      run.elapsed < state.growAt + .31 + state.ring * cfg.gap) return;
  const hit = signatureHit(run, stage.power*1.4);
  if (!state.ring) {
    state.slam = qt(p);
    for (let j=0; j<cfg.flames; j++) signatureShot(run, p, hit, $ * j/cfg.flames, "flame");
  }
  const radius = cfg.rings[state.ring++], center = state.slam;
  hit.origin = center;
  shake(run, 3, center);
  weaponFX(run, center, "v8_quake", radius*2.1, .48, {opacity:.81});
  weaponFX(run, center, "v8_flicker", radius, .39, {shards:8});
  for (const f of foeCandidates(run, center, center, radius, 2)) {
    if (!foeReady(f) || M(f, center) > (radius+f.r)**2) continue;
    J(run, f, hit, stage.knock*.68);
    markStatus(run, f, "burn", hit.power, cfg.burn, true, hit.id);
  }
}
function breatheGold(run, stage, target) {
  const cfg = SIGNATURE_TIMING.belly, p = run.p;
  const dir = target ? O(p, target) : p.runDir*Math.PI/4;
  const hit = signatureHit(run, stage.power);
  const fx = spawnVFX(run, "goldBreath", p.x, p.y);
  fx.dir = dir; fx.life = cfg.breath; fx.reach = stage.reach; fx.arc = stage.arc;
  run.sound("flame");
  nearbyArc(run, p, stage.reach, dir, stage.arc, f => {
    J(run, f, hit, 120);
    markStatus(run, f, "burn", hit.power, cfg.burn, true, hit.id);
    weaponFX(run, f, "v8_burn", 47, .5);
  });
}
