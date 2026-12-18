"use strict";

function shake(run, amplitude, origin) {
  if (
    origin &&
    run.camera &&
    (Math.abs(origin.x - run.camera.x) > run.viewW * 0.58 || Math.abs(origin.y - run.camera.y) > run.viewH * 0.58)
  )
    return;
  // 连续暴击只触发一个短脉冲，重击可覆盖残余轻震，振幅不叠加。
  if (run.shakeGate > 0 && amplitude < 2.4) return;
  run.shake = Math.min(3.1, Math.max(run.shake, amplitude));
  run.shakeGate = 0.18;
}

// 预烘焙软光斑，避免每发子弹和每枚晶体都重复创建径向渐变。
const glows = new Map();
function glow(ctx, x, y, color, radius, opacity = 1, height = radius) {
  let sprite = glows.get(color);
  if (!sprite) {
    sprite = document.createElement("canvas");
    sprite.width = sprite.height = 96;
    const c = sprite.getContext("2d"),
      gradient = c.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [offset, a] of [
      [0, "e0"],
      [0.22, "92"],
      [0.5, "39"],
      [1, "00"],
    ])
      gradient.addColorStop(offset, color + a);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 96, 96);
    glows.set(color, sprite);
  }
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * opacity;
  ctx.drawImage(sprite, x - radius, y - height, 2 * radius, 2 * height);
  ctx.globalAlpha = alpha;
}

function beginSwing(weapon, dir, radius, distance) {
  const maxTime = weapon.id === "knife" ? 0.23 : weapon.id === "ram" ? 0.34 : 0.33;
  const turn = (weapon.turn = -(weapon.turn || -1));
  weapon.swing = {
    dir,
    radius,
    distance,
    turn,
    age: 0,
    duration: Math.min(maxTime, Math.max(0.09, weapon.cool * 0.96)),
  };
}

const smooth01 = (n) => ((n = W(n, 0, 1)), n * n * (3 - 2 * n));

// 返回真实的武器中心与刃向，轨迹与精灵在相同角度、半径和时间轴上采样。
function swingPose(run, weapon) {
  const s = weapon.swing,
    p = run.p,
    knife = weapon.id === "knife",
    ram = weapon.id === "ram";
  const t = W(s.age / s.duration, 0, 1),
    a = smooth01(t / 0.12),
    b = smooth01((t - 0.74) / 0.26);
  const progress = smooth01((t + 0.02) / 0.82);
  const span = ram ? $ : 3.84;
  const angle = s.dir + (ram ? progress * $ : (progress - 0.5) * span) * s.turn;
  const thrust =
    1 - (1 - W(t / 0.24, 0, 1)) ** 3 - 0.46 * smooth01((t - 0.26) / 0.17) + 0.5 * smooth01((t - 0.43) / 0.16);
  const dir = knife ? s.dir : angle;
  const reach = knife
    ? 32 + (W(s.distance + 6, 65, s.radius) - 32) * thrust
    : (s.radius - 12) * (0.78 + 0.22 * Math.sin(progress * Math.PI));
  const mix = (0.16 + 0.84 * a) * (1 - b);
  const point = A(p, dir, reach);
  const x = weapon.x + (point.x - weapon.x) * mix,
    y = weapon.y + (point.y - weapon.y) * mix;
  const facing = knife ? dir : dir + (ram ? 1.32 : 0.48) * s.turn;
  const delta = Math.atan2(Math.sin(facing - weapon.aim), Math.cos(facing - weapon.aim));
  return { x, y, angle: weapon.aim + delta * mix, dir, reach, progress, t, mix };
}

function ribbon(ctx, angle, span, r, width, color, alpha) {
  if (Math.abs(span) < 0.02 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const start = angle - span;
  const grad = ctx.createLinearGradient(
    Math.cos(start) * r,
    Math.sin(start) * r,
    Math.cos(angle) * r,
    Math.sin(angle) * r,
  );
  grad.addColorStop(0, color + "00");
  grad.addColorStop(0.52, color + "a2");
  grad.addColorStop(1, color);
  ctx.fillStyle = grad;
  ctx.beginPath();
  const n = 26;
  for (let side = 0; side < 2; side++)
    for (let i = 0; i <= n; i++) {
      const u = side ? 1 - i / n : i / n,
        d = start + u * span;
      const radius = r + (side ? -0.78 : 0.22) * width * (0.05 + Math.sin(u * 2.55) * 0.96);
      ctx.lineTo(Math.cos(d) * radius, Math.sin(d) * radius);
    }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function paintMelee(ctx, run, weapon) {
  const s = weapon.swing,
    pose = swingPose(run, weapon);
  const { x, y, angle, dir, reach, progress, t, mix } = pose;
  const ram = weapon.id === "ram",
    knife = weapon.id === "knife";
  const color = knife ? "#99dcd3" : ram ? "#9ebdd9" : "#efb663";
  const power = smooth01(t * 7) * (1 - smooth01((t - 0.7) / 0.3));
  ctx.save();
  ctx.translate(run.p.x, run.p.y);
  ctx.globalAlpha = power;
  if (knife) {
    ctx.rotate(dir);
    const tip = reach + 30,
      streak = ctx.createLinearGradient(14, 0, tip, 0);
    streak.addColorStop(0, "#83ccc300");
    streak.addColorStop(0.67, "#a3dfd3b0");
    streak.addColorStop(1, "#fcffff");
    glow(ctx, reach, 0, color, 46, 0.34, 12);
    for (const off of [-1, 0, 1]) {
      ctx.beginPath();
      ctx.moveTo(10, off * 11);
      ctx.lineTo(tip - Math.abs(off) * 18, off * 5);
      ctx.lineTo(reach * 0.6, off * 10 + 3.3);
      ctx.fillStyle = streak;
      ctx.fill();
    }
    for (let j = 3; j > 0; j--) {
      ctx.globalAlpha = 0.09 * power * (4 - j);
      L(ctx, weaponArtId(weapon), reach - j * 13, 0, 53);
    }
  } else {
    const end = dir,
      span = s.turn * Math.min(progress * (ram ? $ : 3.84) + 0.24, ram ? 2.98 : 2.5);
    const r = reach + 15;
    ribbon(ctx, end, span * 0.95, r, 20, color, 0.62);
    ribbon(ctx, end, span * 0.97, r + 1, 5, "#fff7d1", 0.97);
    if (ram) {
      g(ctx, 0, 0, s.radius * (0.8 + 0.18 * progress), null, "#8edfffa8", 2.3);
      ribbon(ctx, end + Math.PI, span, r - 5, 17, color, 0.63);
      ribbon(ctx, end + Math.PI, span, r - 4, 4, "#eaffff", 0.92);
    }
    for (let j = 0; j < 7; j++) {
      const u = (j * 0.618 + t * 2) % 1,
        theta = end - u * span;
      const d = r + ((j % 4) - 1) * 12 * u;
      const p1 = A({ x: 0, y: 0 }, theta, d),
        p2 = A(p1, theta + s.turn * 0.77, 3 + 12 * u);
      ctx.globalAlpha = power * (1 - u);
      q(ctx, p1.x, p1.y, p2.x, p2.y, j % 2 ? color : "#fffac8", 1.2 + (j % 3));
    }
  }
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  glow(ctx, 0, 0, color, 38, 0.32 * power);
  L(ctx, weaponArtId(weapon), 0, 0, 43 + mix * (knife ? 15 : 26));
  ctx.restore();
}

function paintGhosts(ctx, run) {
  if (!run.ghosts.length) return;
  for (const ghost of run.ghosts) {
    const { tilt, lift, shift, face } = ghost.pose;
    const art = heroFrame(run.hero.id, ghost.pose);
    ctx.save();
    ctx.globalAlpha = 0.35 * (1 - ghost.age / 0.28);
    ctx.translate(ghost.x, ghost.y - 5);
    ctx.scale(face, 1);
    ctx.translate(shift, -lift);
    ctx.rotate(tilt);
    ctx.drawImage(art, -37, -37, 74, 74);
    ctx.restore();
  }
}

function paintWind(ctx, fx, k) {
  ctx.rotate(fx.dir);
  ctx.globalAlpha *= 1 - k;
  const r = 24 + 88 * Math.sqrt(k);
  ctx.scale(0.55, 1);
  for (const side of [-1, 1]) {
    ribbon(ctx, side * 2.35, side * 2.45, r, 10, "#90c5c6", 0.52);
    ribbon(ctx, side * 2.2, side * 2.25, r + 5, 3, "#effbf4", 0.82);
    q(ctx, -28 - 108 * k, side * 20, 24, side * (15 + k * 31), "#99d5cb84", 3.5);
  }
}

function paintBurst(ctx, e, k) {
  const kill = e.kind === "pop",
    grade = e.grade || 0,
    crit = e.crit;
  const count = kill ? 7 + grade * 4 : crit ? 6 : 4;
  const size = kill ? e.radius * (2.2 + 0.34 * grade) : crit ? 35 : 22;
  const arc = 1 - (1 - k) ** 2;
  if (kill || crit) glow(ctx, 0, 0, e.color, size * 1.15, (1 - k) ** 2 * 0.45);
  if (kill && grade > 0) g(ctx, 0, 0, size * arc, null, e.color + "88", 3 * (1 - k));
  ctx.rotate(e.dir || e.x % $);
  for (let j = 0; j < count; j++) {
    const d = size * arc * (0.48 + 0.53 * ((j * 0.618) % 1)),
      len = (1 - k) * (kill ? 13 + grade * 3 : 9);
    ctx.rotate(2.4);
    ctx.beginPath();
    ctx.moveTo(d + len, 0);
    ctx.lineTo(d, (2.5 + grade) * (1 - k));
    ctx.lineTo(d - len * 0.46, 0);
    ctx.lineTo(d, -(1.7 + grade) * (1 - k));
    ctx.fillStyle = j % 3 ? e.color : "#ffffe7";
    ctx.fill();
  }
}

function paintTrail(ctx, shot) {
  const d = Math.min(58, shot.speed * shot.age),
    r = shot.r;
  if (d < 3) return;
  const color = shot.color;
  glow(ctx, -d * 0.32, 0, color, d * 0.76, 0.3, r * 2);
  const trail = ctx.createLinearGradient(-d, 0, 0, 0);
  trail.addColorStop(0, color + "00");
  trail.addColorStop(0.74, color + "98");
  trail.addColorStop(1, "#fbffff");
  ctx.fillStyle = trail;
  ctx.beginPath();
  ctx.moveTo(-d, 0);
  ctx.lineTo(0, -r * 0.8);
  ctx.lineTo(0, r * 0.8);
  ctx.fill();
}
function paintReflections(ctx, run, visible) {
  // 只画能落入镜头的倒影，保留原弹道、方向和敌弹预警。
  for (const shot of run.shots)
    if (visible(shot, 40)) glow(ctx, shot.x, shot.y + 12, shot.color, 14, 0.25, 28);
  for (const b of run.hostile)
    if (visible(b, 31)) glow(ctx, b.x, b.y + 11, "#ec8d73", 14, 0.26, 20);
  for (const f of run.effects)
    if (f.crit && f.kind === "spark" && visible(f, 44))
      glow(ctx, f.x, f.y + 20, "#eaba85", 39, 0.28 * (1 - f.age / f.life), 24);
}
