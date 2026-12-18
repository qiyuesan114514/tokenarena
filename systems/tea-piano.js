"use strict";

// 两件专属道具不注册到武器池。抛物和落琴用战斗时钟，命中走 J，弹体走通用 shots 池。
const TEA = specialItems.get("milk_tea"), PIANO = specialItems.get("piano");

function startPerformance(run) {
  if (run.special?.id === TEA.id) {
    run.tea = { cool: 0, series: 0, hintAt: 0, aim: { x: run.p.x, y: run.p.y } };
    run.teaPoints ??= 0;
    poolClear(run, "cups");
    poolClear(run, "stains");
  } else if (run.special?.id === PIANO.id) {
    const origin = { x: 0, y: 0 };
    run.piano = { x: 0, y: 0, cool: 0, beat: 0, remaining: 0, next: 0, tempoUntil: 0,
      slamCool: 0, age: -1, serial: 0, glow: 0,
      note: { id: PIANO.id }, pulse: { id: "resonance", color: "#c9aaff" },
      smash: { id: "piano_slam", color: "#ffe6b2", origin }, echo: { id: "piano_wave", color: "#ccbaff", origin } };
  } else return;
  poolClear(run, "fragments");
}

function endPerformance(run) {
  if (!run.tea && !run.piano) return;
  if (run.tea) {
    poolClear(run, "cups");
    poolClear(run, "stains");
  }
  poolClear(run, "fragments");
  poolClear(run, "shots");
  run.tea = run.piano = null;
}

function stampTeaCard(run, amount) {
  const trait = run.hero.trait;
  run.teaPoints += amount;
  const bonus = Math.floor(run.teaPoints / trait.threshold) * trait.bonus;
  if (!bonus) return;
  run.teaPoints %= trait.threshold;
  run.extraTea = true;
  Kt(run, bonus);
  spawnTick(run, run.p.x, run.p.y - 40, "加料！+" + bonus + " Token", "#ffe592", 0.82);
}

function performancePower(run, base) {
  return Math.max(1, (base + run.stats.ranged * 0.32) * (1 + run.stats.damage / 100));
}

// 只在就绪选点时统计，避免每个预览帧查询整群。优先级相同时以距离打破平局。
function crowdTarget(run, reach, radius, piano) {
  const p = run.p, dx = p.lastX ?? p.face, dy = p.lastY ?? 0;
  let best = null, high = -Infinity;
  for (const f of run.foes) {
    const d = M(p, f);
    if (!foeReady(f) || f.vanish > 0 || d > reach * reach) continue;
    const front = (f.x - p.x) * dx + (f.y - p.y) * dy >= 0;
    const rank = f.boss ? 3 : f.elite ? 2 : front ? 1 : 0;
    let score = piano ? rank * (run.foes.length + 1) : 0;
    score -= Math.sqrt(d) / reach * (piano ? 1 : 3);
    for (const other of foeCandidates(run, f, f, radius, 2))
      if (foeReady(other) && !(other.vanish > 0) && M(f, other) <= (radius + other.r) ** 2) score++;
    if (score > high) { best = f; high = score; }
  }
  return best;
}

function teaReach(run) {
  return TEA.reach * W(1 + run.stats.range / 100, 0.65, 1.35);
}
function aimTea(run, input, stage) {
  const { tea, p } = run, aim = tea.aim;
  const reach = teaReach(run);
  let dx = input.x || 0, dy = input.y || 0;
  if (input.cursor) {
    dx = input.cursor.x - p.x;
    dy = input.cursor.y - p.y;
    const scale = Math.min(1, reach / (Math.hypot(dx, dy) || 1));
    aim.x = p.x + dx * scale;
    aim.y = p.y + dy * scale;
  } else {
    const strength = Math.hypot(dx, dy);
    if (!strength && (input.throwTea || run.elapsed >= (tea.refreshAt || 0))) {
      const target = crowdTarget(run, reach, stage.radius, false);
      tea.refreshAt = run.elapsed + 0.15;
      if (target) {
        aim.x = target.x;
        aim.y = target.y;
        return;
      }
    } else if (!strength) return;
    const distance = Math.min(TEA.stickReach, reach);
    aim.x = p.x + distance * (strength ? dx / strength : p.lastX ?? p.face);
    aim.y = p.y + distance * (strength ? dy / strength : p.lastY ?? 0);
  }
  Y(run, aim, 9);
}

function throwTea(run, stage) {
  const tea = run.tea;
  if (run.balance < stage.cost) {
    if (run.elapsed >= tea.hintAt) {
      spawnTick(run, run.p.x, run.p.y - 44, "还差 1 Token", "#ffdda0", 0.78);
      tea.hintAt = run.elapsed + 0.5;
    }
    return;
  }
  if (tea.cool > 1e-8) return;
  // 先验证，再一次性扣款并锁定落点和加料。累计收入、经验和拾取成就保持独立。
  run.balance -= stage.cost;
  tea.cool = stage.delay;
  const cup = poolTake(run, "cups");
  cup.x = run.p.x;
  cup.y = run.p.y;
  cup.to = poolPoint(cup, tea.aim);
  cup.age = 0;
  cup.flight = 0.23 + Math.sqrt(M(cup, cup.to)) / 1550;
  cup.tier = run.special.tier;
  cup.serial = ++tea.series;
  cup.boost = run.extraTea ? run.hero.trait.boost : 1;
  run.extraTea = false;
  run.cups.push(cup);
  run.sound("swish");
}

function advanceCup(cup, run, dt) {
  if ((cup.age += dt) + 1e-8 < cup.flight) return true;
  const stage = TEA.stages[cup.tier - 1], spot = cup.to, full = cup.tier === SPECIAL_MAX_TIER;
  const stain = poolTake(run, "stains");
  stain.x = spot.x;
  stain.y = spot.y;
  stain.r = stage.radius;
  stain.time = TEA.stainTime;
  run.stains.push(stain);
  cup.id = TEA.id;
  cup.origin = spot;
  cup.color = "#ffcd83";
  cup.power = performancePower(run, stage.impact) * cup.boost;
  for (const foe of foeCandidates(run, spot, spot, stage.radius, 1))
    if (foeReady(foe) && M(spot, foe) <= (stage.radius + foe.r) ** 2) J(run, foe, cup, full ? 110 : 58);
  cup.power = performancePower(run, stage.power) * cup.boost;
  const angle = O(cup, spot);
  for (let i = 0; i < stage.count; i++) {
    const shot = spawnShot(run, cup, spot.x, spot.y, angle + i * $ / stage.count,
      stage.speed, full ? 8 : 6, stage.travel);
    shot.serial = cup.serial;
    shot.pierce = stage.pierce;
    shot.bounces = stage.bounce;
  }
  weaponFX(run, spot, "v7_splash", stage.radius * 2.25, 0.38);
  scatterFragments(run, spot, full ? 16 : 7, false);
  shake(run, full ? 2.4 : 1.25, spot);
  run.sound("teaSplash");
  return false;
}

function advanceStain(stain, run, dt) {
  for (const f of foeCandidates(run, stain, stain, stain.r, 1)) {
    if (!foeReady(f) || M(stain, f) > (stain.r + f.r) ** 2) continue;
    if (!(f.teaUntil >= run.elapsed)) run.events.emit("onStatusApply", f, null, 0, "slow");
    f.teaUntil = run.elapsed + dt + 1e-6;
  }
  return (stain.time -= dt) > 0;
}

function playNote(run, piano, stage, target, reach) {
  const tone = stage.notes - piano.remaining;
  piano.remaining--;
  piano.next = PIANO.interval;
  piano.glow = 0.24;
  // 已起奏的三连即使首个目标倒下也会奏完。空拍沿用上次朝向，飞行中可重新追踪。
  if (target) piano.direction = O(run.p, target);
  const note = piano.note;
  note.tier = run.special.tier;
  note.color = tone === 1 ? "#f1acff" : "#a0efff";
  note.power = performancePower(run, stage.power);
  const shot = spawnShot(run, note, run.p.x, run.p.y, piano.direction, stage.speed,
    stage.notes === 1 ? 7 : 11, reach + 75);
  shot.target = target;
  shot.pierce = stage.pierce;
  shot.tone = tone;
  run.sound(tone === 0 ? "noteLow" : tone === 1 ? "noteMid" : "noteHigh");
}

function resonate(run, target) {
  const spec = PIANO.resonance;
  target.marks = (target.markUntil > run.elapsed ? target.marks : 0) + 1;
  target.markUntil = run.elapsed + spec.life;
  if (target.marks < spec.stacks) return;
  target.marks = 0;
  const hit = run.piano.pulse;
  hit.power = performancePower(run, spec.power);
  hit.origin = target;
  weaponFX(run, target, "v7_wave", 2 * spec.radius, 0.32);
  for (const f of foeCandidates(run, target, target, spec.radius, 1)) {
    if (!foeReady(f) || M(target, f) > (spec.radius + f.r) ** 2) continue;
    J(run, f, hit, 86);
    if (!foeReady(f)) continue;
    stunWithMusic(run, f, spec.stun);
    markStatus(run, f, "shock", hit.power, spec.vulnerable);
  }
  hit.origin = null;
}

function stunWithMusic(run, f, duration) {
  const time = f.boss || f.elite ? Math.min(0.22, duration) : duration;
  f.stunUntil = Math.max(f.stunUntil || 0, run.elapsed + time);
}

function stepPiano(run, dt) {
  const piano = run.piano, tier = run.special.tier, stage = PIANO.stages[tier - 1];
  const reach = PIANO.reach * W(1 + run.stats.range / 100, 0.55, 2.5);
  piano.cool -= dt;
  piano.next -= dt;
  piano.glow = Math.max(0, piano.glow - dt);
  if (piano.tempoUntil && piano.tempoUntil <= run.elapsed) {
    piano.tempoUntil = 0;
    Mt(run);
  }
  if (piano.remaining ? piano.next <= 0 : piano.cool <= 0) {
    const target = Tt(run.foes, run.p, reach);
    if (target || piano.remaining) {
      if (!piano.remaining) {
        piano.remaining = stage.notes;
        if (tier >= 2 && ++piano.beat === 3) {
          piano.beat = 0;
          piano.tempoUntil = run.elapsed + PIANO.tempoTime;
          Mt(run);
          weaponFX(run,run.p,"v4_haste",59,.3,{lift:22});
        }
        piano.cool = stage.delay / W(1 + run.stats.haste / 100, 0.45, 2);
      }
      playNote(run, piano, stage, target, reach);
    }
  }
  if (tier === SPECIAL_MAX_TIER) stepGrandPiano(run, piano, reach, dt);
}

function stepGrandPiano(run, piano, reach, dt) {
  const spec = PIANO.slam;
  if ((piano.slamCool -= dt) <= 0) {
    const target = crowdTarget(run, reach, spec.radius, true);
    if (target) {
      piano.slamCool = spec.delay;
      piano.x = target.x;
      piano.y = target.y;
      piano.age = 0;
      piano.serial++;
      run.sound("pianoLift");
      run.talk.say("finale", run.elapsed);
    }
  }
  if (piano.age < 0) return;
  const before = piano.age;
  piano.age += dt;
  const impact = spec.warning + spec.fall;
  if (piano.age < impact) return;
  // 砸落与余震共享原点，横竖屏切换后按最新世界位置结算。
  piano.smash.origin.x = piano.x;
  piano.smash.origin.y = piano.y;
  if (before < impact) {
    const hit = piano.smash;
    hit.power = performancePower(run, spec.power);
    for (const f of foeCandidates(run, piano, piano, spec.radius, 1)) {
      if (!foeReady(f) || M(piano, f) > (spec.radius + f.r) ** 2) continue;
      J(run, f, hit, spec.knock);
      stunWithMusic(run, f, spec.stun);
      f.crushedAt = run.elapsed;
    }
    scatterFragments(run, piano, spec.shards, true);
    shake(run, 3.1, piano);
    run.sound("pianoImpact");
  }
  // 冲击波逐圈命中，每条生命每次砸琴只受一次余震，和粒子预算无关。
  piano.wave = Math.min(1, (piano.age - impact) / spec.waveTime);
  const radius = spec.waveRadius * piano.wave;
  const previous = Math.max(0, (before - impact) / spec.waveTime) * spec.waveRadius;
  const echo = piano.echo;
  echo.power = performancePower(run, spec.wavePower);
  for (const f of foeCandidates(run, piano, piano, radius, 1)) {
    if (!foeReady(f) || f.lastWave === piano.serial) continue;
    const d = M(piano, f);
    if (d > (radius + f.r) ** 2 || d < Math.max(0, previous - f.r) ** 2) continue;
    f.lastWave = piano.serial;
    J(run, f, echo, 195);
  }
  if (piano.wave >= 1) piano.age = -1;
}

// 线段扫掠防止高速穿靶。每杯每个敌人只结算一颗珍珠，避免贴脸时 16 倍叠伤。
function advanceMusicOrPearl(run, shot, dt) {
  const tea = shot.id === TEA.id;
  const start = poolPoint(shot, shot);
  if (!tea && !shot.hits.size) {
    if (!foeReady(shot.target) || shot.target.vanish > 0) shot.target = Tt(run.foes, shot, shot.left);
    if (shot.target) shot.dir = O(shot, shot.target);
  }
  shot.age += dt;
  const distance = Math.min(shot.left, dt * shot.speed);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir) * distance;
  shot.y += Math.sin(shot.dir) * distance;
  if (tea) {
    const wallX = shot.x < shot.r || shot.x > run.w - shot.r;
    const wallY = shot.y < shot.r || shot.y > run.h - shot.r;
    if (wallX || wallY) {
      Y(run, shot);
      if (shot.bounces) {
        shot.bounces--;
        if (wallX) shot.dir = Math.PI - shot.dir;
        if (wallY) shot.dir = -shot.dir;
        weaponFX(run, shot, "v7_drop", 25, 0.18);
      } else shot.left = 0;
    }
  }
  const candidates = foeCandidates(run, start, shot, shot.r);
  for (const f of candidates) {
    if (!foeReady(f) || f.vanish > 0 || shot.hits.has(f) || !Nt(start, shot, f, shot.r)) continue;
    if (tea && f.lastCup === shot.serial) continue;
    shot.hits.add(f);
    if (tea) f.lastCup = shot.serial;
    const hp = f.hp;
    shot.origin = start;
    J(run, f, shot, tea ? 70 : 38);
    shot.origin = null;
    if (!tea && shot.tier >= 3 && f.hp < hp) resonate(run, f);
    if (shot.bounces) {
      shot.bounces--;
      const next = Tt(run.foes, shot, shot.left, shot.hits);
      shot.dir = next ? O(shot, next) : shot.dir + Math.PI;
      weaponFX(run, shot, "v7_splash", 30, 0.16);
      return;
    }
    if (shot.pierce-- <= 0) { shot.left = 0; return; }
  }
}

const KEY_FRAGMENTS = ["v7_ivory", "v7_ebony", "v7_note", "v7_chord"];
function scatterFragments(run, point, count, piano) {
  for (let i = 0; i < count; i++) {
    const piece = poolTake(run, "fragments");
    const angle = i * $ / count + run.elapsed, spread = 0.65 + (i * 7 % 11) / 17;
    const velocity = (piano ? 230 : 165) * spread;
    piece.sprite = piano ? KEY_FRAGMENTS[i % 4] : "v7_drop";
    piece.x = point.x;
    piece.y = point.y;
    piece.vx = Math.cos(angle) * velocity;
    piece.vy = Math.sin(angle) * velocity * 0.74;
    piece.z = 6;
    piece.vz = (piano ? 275 : 160) * spread;
    piece.angle = angle;
    piece.spin = (i % 2 ? -1 : 1) * spread * 11;
    piece.size = (piano ? 26 : 13) * spread;
    piece.life = piano ? 0.84 : 0.47;
    piece.age = 0;
    run.fragments.push(piece);
  }
}
function flyFragment(piece, run, dt) {
  piece.x += piece.vx * dt;
  piece.y += piece.vy * dt;
  piece.z += (piece.vz -= 1120 * dt) * dt;
  piece.angle += piece.spin * dt;
  if (piece.z <= 0) {
    piece.z = 0;
    piece.vz *= -0.34;
    piece.vx *= 0.64;
    piece.vy *= 0.64;
  }
  return (piece.age += dt) < piece.life;
}

function stepPerformance(run, dt, input) {
  if (run.fragments.length) poolFilter(run, "fragments", flyFragment, dt);
  if (run.tea) {
    const stage = TEA.stages[run.special.tier - 1];
    run.tea.cool = Math.max(0, run.tea.cool - dt);
    aimTea(run, input, stage);
    if (input.throwTea) throwTea(run, stage);
    poolFilter(run, "cups", advanceCup, dt);
    poolFilter(run, "stains", advanceStain, dt);
  } else stepPiano(run, dt);
}
