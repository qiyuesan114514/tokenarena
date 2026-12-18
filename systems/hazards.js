"use strict";

// 同时只有一场异变。预警、伤害、退场共享模拟时钟，和特效池裁剪、暂停、帧率无关。
function initHazards(run) {
  poolClear(run, "hazardBolts");
  run.hazard = { kind: "", sequence: 0, next: HAZARD_PLAN.first, previous: {} };
}
function closeHazards({ run }) {
  poolClear(run, "hazardBolts");
  if (run.hazard) run.hazard.kind = "";
  if (run.p) run.p.frostLock = 0;
}
const FROZEN_INPUT = Object.freeze({});

function warnHazard(run) {
  const h = run.hazard, p = run.p, index = h.sequence++;
  const rules = DANGER_RULES[run.danger ?? 0];
  const bolts = run.wave >= rules.barrage && (rules.double
    ? HAZARD_PLAN.doubleSlots.includes(index) : index === HAZARD_PLAN.barrageSlot);
  h.kind = bolts ? "barrage" : (run.wave + index) % 2 ? "meteor" : "cold";
  h.age = h.ticks = 0;
  h.next = rules.interval;
  h.hitPlayer = false;
  // 只锁一次落点。沿当前移动方向略提前，留出转身把怪群引进圈内的时间。
  if (bolts) {
    h.x = p.x; h.y = p.y;
    prepareHazardLanes(run);
  } else {
    const inset = HAZARDS[h.kind].radius * .8;
    h.x = W(p.x + (p.moving ? p.lastX || 0 : 0) * 32, inset, run.w - inset);
    h.y = W(p.y + (p.moving ? p.lastY || 0 : 0) * 32, inset, run.h - inset);
  }
  run.sound("warn");
}

function prepareHazardLanes(run) {
  const h = run.hazard, c = run.camera, spec = HAZARDS.barrage;
  // 从视野较空的一边扫过刚才的位置。两条相邻弹道之间至少留一人宽。
  const horizontal = h.horizontal = run.viewW >= run.viewH;
  const axis = horizontal ? "x" : "y", cross = horizontal ? "y" : "x";
  const half = (horizontal ? run.viewW : run.viewH) / 2 - 28;
  const side = (horizontal ? run.viewH : run.viewW) / 2 - 18;
  const sign = h[axis] >= c[axis] ? 1 : -1;
  const from = h[axis] - sign * Math.min(spec.length / 2, half + Math.abs(c[axis] - h[axis]));
  const to = W(from + sign * spec.length, 8, (horizontal ? run.w : run.h) - 8);
  h.angle = (horizontal ? 0 : Math.PI / 2) + (sign < 0 ? Math.PI : 0);
  for (let j = -4; j <= 4; j++) {
    const lane = h[cross] + spec.gap * j;
    if (j && Math.abs(lane - c[cross]) > side) continue;
    const bolt = poolTake(run, "hazardBolts");
    bolt[axis] = from;
    bolt[cross] = lane;
    bolt.lane = j;
    bolt.to = poolPoint(bolt, bolt);
    bolt.to[axis] = to;
    run.hazardBolts.push(bolt);
  }
}
// 旋转屏幕后保留间隙，不能因纵横比改变而让弹道挤成一堵墙。
function alignHazardLanes(run) {
  const h = run.hazard;
  if (h?.kind !== "barrage") return;
  const cross = h.horizontal ? "y" : "x";
  for (const b of run.hazardBolts) b[cross] = b.to[cross] = h[cross] + b.lane * HAZARDS.barrage.gap;
}

function hitByHazard(run, foe, kind) {
  const spec = HAZARDS[kind];
  const ratio = foe.boss || foe.staged ? spec.boss : foe.elite ? spec.elite : spec.mob;
  const damage = foeDamage(run, foe, Math.max(1, Math.ceil(foe.max * ratio - 1e-8)), { direct: true });
  if (damage > 0) {
    foe.hp = Math.max(0, foe.hp - damage);
    foe.flash = .08;
    spawnTick(run, foe.x, foe.y - foe.r, Math.round(damage * 10) / 10, spec.color, .58);
    run.events.emit("onStatusTick", foe, null, damage, kind);
    if (foe.hp <= 0) run.kill(foe);
  }
  // 中立寒潮不是玩家命中：不偷血，不套用玩家的暴击、技能或异常联动。
  if (kind === "cold" && foe.hp > 0) markStatus(run, foe, "freeze", 0, spec.freeze, false);
}

function pulseHazard(run, kind) {
  const h = run.hazard, p = run.p, rr = HAZARDS[h.kind].radius ** 2, spec = HAZARDS[kind];
  for (const foe of run.foes) if (foeReady(foe) && M(foe, h) <= rr) hitByHazard(run, foe, kind);
  if (M(p, h) > rr) return;
  const before = p.hp, revival = run.revival;
  run.hurt(spec.player, "地图异变", spec.name);
  // 闪避、复活、冲刺无敌均不带冰冻；只在真正掉血且存活时锁移动和冲刺。
  if (kind === "cold" && !run.noSlow && p.hp > 0 && p.hp < before && revival === run.revival)
    p.frostLock = spec.lock;
}

function sweepHazardLanes(run, prev, age) {
  const h = run.hazard, spec = HAZARDS.barrage;
  const t = W((age - prev) / Math.max(1e-8, spec.life - prev), 0, 1);
  for (const bolt of run.hazardBolts) {
    const last = h.previous;
    last.x = bolt.x; last.y = bolt.y;
    bolt.x += (bolt.to.x - bolt.x) * t;
    bolt.y += (bolt.to.y - bolt.y) * t;
    if (!h.hitPlayer && Nt(last, bolt, run.p, spec.radius)) {
      h.hitPlayer = true;
      run.hurt(spec.player, "地图异变", "环境弹幕");
    }
    // 穿透敌我。每道弹幕对同一生命只判一次，横跨两条弹道的大体型首领也不会重复扣血。
    for (const foe of foeCandidates(run, last, bolt, spec.radius, 3)) {
      if (!foeReady(foe) || foe.barrageStamp === h.sequence || !Nt(last, bolt, foe, spec.radius)) continue;
      foe.barrageStamp = h.sequence;
      hitByHazard(run, foe, "barrage");
    }
  }
}

function stepHazards(run, dt) {
  if (dt <= 0 || run.phase !== "fight" || run.p.hp <= 0 || run.finalDefeated ||
      run.wave < DANGER_RULES[run.danger ?? 0].hazard || run.closedWave === run.wave) return;
  const h = run.hazard;
  h.next -= dt;
  if (!h.kind) {
    if (h.next <= 1e-8 && run.left > 4.3) warnHazard(run);
    return;
  }
  const k = h.kind, spec = HAZARDS[k], prev = h.age - spec.lead;
  h.age += dt;
  const age = h.age - spec.lead;
  if (age < -1e-8) return;
  if (prev < -1e-8) {
    run.sound(spec.sound);
    if (k !== "barrage") {
      shake(run, k === "meteor" ? 3 : 1.6, h);
      pulseHazard(run, k);
    }
  }
  if (k === "meteor") {
    const { interval, ticks } = HAZARDS.scorch;
    while (h.ticks < ticks && (h.ticks + 1) * interval <= age + 1e-8) {
      h.ticks++;
      pulseHazard(run, "scorch");
    }
  } else if (k === "barrage" && age > 1e-8) sweepHazardLanes(run, Math.max(0, prev), age);
  if (age >= spec.life - 1e-8) {
    if (run.p.hp>0) run.events.emit("onHazardEnd",null,null,0,k);
    poolClear(run, "hazardBolts");
    h.kind = "";
  }
}

// 图像模型的预载精灵仅做缩放、旋转和透明度混合。地面层不挡角色，上层保留警示字与弹头。
function paintHazardGround(ctx, run, still, view) {
  const h = run.hazard;
  if (!h?.kind || run.phase !== "fight") return;
  const spec = HAZARDS[h.kind], age = h.age - spec.lead;
  if (h.kind === "barrage") {
    if (age >= -1e-8) return;
    for (const b of run.hazardBolts) {
      const distance = Math.sqrt(M(b, b.to));
      tideLine(ctx,b,h.angle,distance,12,.58,view);
      const fraction = still ? .13 : (h.age * 1.5 % 1) / 3;
      for (let k = 0; k < 3; k++) {
        const t = fraction + k / 3;
        drawHostileBolt(ctx,b.x+t*(b.to.x-b.x),b.y+t*(b.to.y-b.y),h.angle,18,.68);
      }
    }
    return;
  }
  const d = spec.radius * 2, { x, y } = h;
  if (age < -1e-8) {
    drawWeaponSprite(ctx, spec.mark, x, y, d * 1.09, d * 1.09, 0, still ? 1 : .91 + .09 * Math.cos(h.age * 14));
  } else if (h.kind === "meteor") {
    drawWeaponSprite(ctx, "v5_scorch", x, y, d, d, 0, Math.min(.93, (spec.life - age) * 4));
    if (age < .4) drawWeaponSprite(ctx, "rocket_sparks", x, y, d, d, 0, 1 - age / .4);
  } else {
    drawWeaponSprite(ctx, "v5_frost_burst", x, y, d, d, 0, Math.min(1, (spec.life - age) * 3));
  }
}
function paintHazardWarning(ctx, run, scale, still, view) {
  const h = run.hazard, p = run.p;
  if (!h?.kind || run.phase !== "fight") return;
  const spec = HAZARDS[h.kind], age = h.age - spec.lead;
  if (h.kind === "barrage" && age >= -1e-8) {
    for (const b of run.hazardBolts) {
      view?.dangerAreas.push(b.x,b.y,spec.radius);
      drawHostileBolt(ctx,b.x,b.y,h.angle,Math.max(24,9/scale));
    }
    return;
  }
  // 前摇交给顶层处理；爆炸与落地后的地面贴图仍在角色下方。
  if (age < -1e-8) paintHazardGround(ctx,run,still,view);
  if (h.kind !== "barrage" && (age < -1e-8 || h.kind === "meteor"))
    view?.dangerAreas.push(h.x,h.y,spec.radius);
  if (h.kind === "meteor" && age >= -1e-8 && h.ticks < HAZARDS.scorch.ticks)
    drawWeaponSprite(ctx,spec.mark,h.x,h.y,spec.radius*2.18,spec.radius*2.18,0,.58);
  if (h.kind === "meteor" && age > -.48 && age < -1e-8) {
    const lift = 30 + (still ? 47 : -age * 425);
    drawWeaponSprite(ctx, "v5_meteor", h.x + lift * .4, h.y - lift, 110, null, Math.atan2(1, -.4));
  }
  const frozen = p.frostLock > 0;
  if (frozen) drawWeaponSprite(ctx, "v4_frozen", p.x, p.y - 7, 82, 82, 0, .86);
  const warning = age < -1e-8;
  if (!warning && h.kind === "cold" && !frozen) return;
  const text = warning ? spec.name + " " + (Math.ceil(-age * 10 - 1e-8) / 10).toFixed(1)
    : frozen ? "冻住了" : HAZARDS.scorch.name;
  const at = frozen ? p : h;
  // 紧贴上下边缘时，把文字翻到另一侧。脱离画面的警戒区不钉在玩家身上。
  const sign = at.y > run.camera.y + run.viewH * .25 ? -1 : 1;
  const offset = at.x - run.camera.x;
  const x = at.x - Math.sign(offset) * W(Math.abs(offset) - run.viewW / 2 + 74, 0, 35);
  const y = at.y + sign * (h.kind === "barrage" ? 47 : spec.radius * .68);
  ctx.save();
  ctx.font = "bold " + W(13 / scale, 16, 32) + 'px "Microsoft YaHei",system-ui';
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.lineJoin = "round"; ctx.lineWidth = 5;
  ctx.strokeStyle = "#281c22"; ctx.fillStyle = spec.color;
  ctx.strokeText(text, x, y); ctx.fillText(text, x, y);
  ctx.restore();
}
