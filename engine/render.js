"use strict";
function xe(run) {
  const game = document.getElementById("game"),
    rect = game.getBoundingClientRect();
  const width = rect.width,
    height = rect.height;
  const style = getComputedStyle(game);
  const inset = (side) => parseFloat(style.getPropertyValue("padding-" + side)) || 0;
  const tall = height > width * 1.1,
    compact = height <= 540;
  const side = (compact ? 12 : 22) + Math.max(inset("left"), inset("right"));
  const top = (tall ? 93 : compact ? 46 : 78) + Math.max(inset("top"), inset("bottom"));
  const innerW = Math.max(120, width - 2 * side),
    innerH = Math.max(140, height - 2 * top);
  const scale = Math.sqrt((innerW * innerH) / (tall ? 537000 : compact ? 680000 : 645000));
  // 战场按整个画布扩展，刘海和 HUD 的留白只影响停靠和预警位置。
  const w = width / scale,
    h = height / scale;
  run?.resize(w * WORLD_SCALE, h * WORLD_SCALE, innerW / scale, innerH / scale);
  return { width, height, tall, side, top, scale, w, h, insetTop: inset("top") };
}

function drawWall(ctx, x, y, angle, length, color, clock, proximity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const count = Math.ceil(length / 78),
    len = length / count;
  const face = ctx.createLinearGradient(0, -24, 0, 6);
  for (const [at, tone] of [
    [0, "#101d2b"],
    [0.12, "#708397"],
    [0.25, "#3d5265"],
    [0.72, "#27394b"],
    [0.78, "#122335"],
    [1, "#070f1c"],
  ])
    face.addColorStop(at, tone);
  ctx.fillStyle = face;
  ctx.fillRect(-18, -24, length + 36, 30);
  for (let j = 0; j < count; j++) {
    const x0 = j * len,
      mid = x0 + len / 2;
    q(ctx, x0, -23, x0, 0, "#091a2c", 3);
    q(ctx, x0 + 3, -19, x0 + 3, -5, "#9baeb648", 1.6);
    q(ctx, x0 + 8, -16, x0 + len - 8, -16, "#ffffff19", 2);
    if (j % 3 === 1) {
      q(ctx, mid - 14, -14, mid, -7, color + "b5", 3);
      q(ctx, mid + 14, -14, mid, -7, color + "b5", 3);
      if (proximity < 140) {
        ctx.globalAlpha = (1 - proximity / 140) * (0.55 + 0.35 * Math.cos(clock * 5));
        q(ctx, mid - 12, 13, mid, 19, color, 2);
        q(ctx, mid + 12, 13, mid, 19, color, 2);
        ctx.globalAlpha = 1;
      }
    }
  }
  const light = ctx.createLinearGradient(0, 1, 0, 38);
  light.addColorStop(0, color + "48");
  light.addColorStop(1, color + "00");
  ctx.fillStyle = light;
  ctx.fillRect(0, 1, length, 37);
  q(ctx, 0, 3, length, 3, color, 2.5);
  q(ctx, 0, 7, length, 7, color + "6e", 1);
  ctx.restore();
}

function paintFloor(ctx, run, bounds, visible) {
  const {
    w,
    h,
    field: { spec },
    elapsed,
    p,
  } = run;
  const item = floors.cache.get(spec.index);
  if (item?.ready) {
    const img = item.img;
    // 等比铺满地图，在极宽屏与竖屏都保持石刻圆盘的比例。
    const turn = h > w;
    const width = turn ? h : w,
      height = turn ? w : h;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const sw = width / scale,
      sh = height / scale;
    ctx.save();
    if (turn) {
      ctx.translate(w, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, width, height);
    ctx.restore();
    // 只压低背景饱和度。场地预警、敌弹与角色在此之后绘制。
    ctx.fillStyle = spec.id === "skyway" ? "#20272f70" : spec.id === "firewall" ? "#271f214a"
      : spec.id === "cache" ? "#25252d59" : "#20262937";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  paintField(ctx, run);
  if (spec.id === "cache") paintReflections(ctx, run, visible);
  ctx.restore();
  if (bounds.top < 32) drawWall(ctx, 0, 0, 0, w, spec.color, elapsed, p.y);
  if (bounds.right > w - 32) drawWall(ctx, w, 0, Math.PI / 2, h, spec.color, elapsed, w - p.x);
  if (bounds.bottom > h - 32) drawWall(ctx, w, h, Math.PI, w, spec.color, elapsed, h - p.y);
  if (bounds.left < 32) drawWall(ctx, 0, h, -Math.PI / 2, h, spec.color, elapsed, p.x);
}

function bossPointer(ctx, run) {
  for (const e of run.foes) if (e.hp > 0 && (e.elite || e.boss)) pointToBoss(ctx, run, e);
  for (const w of run.warnings) if (_t[w.id].elite || _t[w.id].boss) pointToBoss(ctx, run, w);
}
function pointToBoss(ctx, run, boss) {
  const c = run.camera,
    dx = boss.x - c.x,
    dy = boss.y - c.y;
  const k = Math.max(Math.abs(dx) / (run.viewW / 2 - 23), Math.abs(dy) / (run.viewH / 2 - 26));
  if (k <= 1.08) return;
  ctx.save();
  ctx.translate(c.x + dx / k, c.y + dy / k);
  ctx.rotate(Math.atan2(dy, dx));
  g(ctx, 0, 0, 15, "#361e33ee", "#ffbf83", 1.7);
  q(ctx, -4, -7, 5, 0, "#ffc89b", 4);
  q(ctx, -4, 7, 5, 0, "#ffc89b", 4);
  ctx.restore();
}
function drawGoldDust(ctx, { w, h, elapsed }) {
  ctx.save();
  ctx.fillStyle = "#ffdf98";
  for (let i = 0; i < 32; i++) {
    const y = ((i * 0.618 * h + elapsed * (6 + (i % 10))) % (h + 48)) - 24;
    const x = (((i * 0.273 * w + w - y * 0.47 + Math.cos(i + elapsed * 0.5) * 7) % w) + w) % w;
    const glow = 0.5 + 0.5 * Math.sin(i * 7 + elapsed * 1.3);
    ctx.globalAlpha = 0.04 + 0.18 * glow;
    if (i % 7) g(ctx, x, y, 0.65 + (i % 3) * 0.38, "#ffdfa3");
    else {
      const r = 1.8 + glow * 2.4;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const angle = (k * $) / 8,
          d = k % 2 ? r * 0.25 : r;
        ctx.lineTo(x + Math.cos(angle) * d * 0.72, y + Math.sin(angle) * d);
      }
      ctx.fill();
    }
  }
  ctx.restore();
}
function Se(t, e) {
  const i = e.elapsed;
  t.save();
  for (let s = 0; s < 7; s++) {
    const a = e.w * ((0.718 * s) % 1) + Math.sin(s * 3 + i * 0.36) * 38,
      n = e.h * ((0.381 * s) % 1) + Math.cos(s + i * 0.43) * 26;
    t.beginPath(),
      t.moveTo(a - 110, n + 20),
      t.bezierCurveTo(a - 38, n - 26 + 19 * Math.sin(i + s), a - 55, n + 26, a + 48, n - 6),
      t.quadraticCurveTo(a + 72, n - 8, a + 115, n + 24 + 7 * Math.cos(i * 0.8));
    const o = t.createLinearGradient(a - 110, 0, a + 115, 0);
    o.addColorStop(0, "#b3faff00"),
      o.addColorStop(0.55, "#b3faff10"),
      o.addColorStop(1, "#b3faff00"),
      (t.strokeStyle = o),
      (t.lineWidth = 2.7 + Math.sin(i + s)),
      t.stroke();
  }
  for (let s = 0; s < 35; s++)
    (t.fillStyle = `rgba(200,226,228,${0.14 + 0.11 * Math.sin(s * 44 + i * 1.5)})`),
      t.beginPath(),
      t.arc(
        ((e.w * 1.251 * s) % e.w) + Math.cos(s + i * 0.45) * 10,
        e.h - ((e.h * 2.39 * s + i * (5 + (s % 10))) % e.h),
        0.9 + (s % 3) * 0.5,
        0,
        $,
      ),
      t.fill();
  t.restore();
}
function g(t, e, i, s, a, n, o = 1) {
  t.beginPath(),
    t.arc(e, i, s, 0, $),
    a && ((t.fillStyle = a), t.fill()),
    n && ((t.lineWidth = o), (t.strokeStyle = n), t.stroke());
}
function q(t, e, i, s, a, n, o) {
  (t.strokeStyle = n), (t.lineWidth = o), t.beginPath(), t.moveTo(e, i), t.lineTo(s, a), t.stroke();
}
function L(ctx, id, x, y, size) {
  const art = v[id];
  // 召唤物按原图比例放进同一尺寸的画框，换图不影响中心点和碰撞范围。
  const scale = size / Math.max(art.width, art.height);
  const width = art.width * scale, height = art.height * scale;
  ctx.drawImage(art, x - width / 2, y - height / 2, width, height);
}
function St(t, e, i, s) {
  (t.fillStyle = "#05172960"), t.beginPath(), t.ellipse(e, i, s, s * 0.35, 0, 0, $), t.fill();
}
// 出场、护盾、警戒线与消散只合成预载的透明素材，不在战斗里建图或读像素。
function Ae(ctx, warning) {
  const { x, y, r, wait } = warning;
  const size = (Math.max(18, r) + 10) * (2.03 + 0.65 * wait);
  drawWeaponSprite(ctx, "v4_spawn", x, y, size, size, 0, 0.97 - 0.18 * Math.sin(wait * 15));
}
function enemyAuras(ctx, run) {
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    const { x, y, id, heading, age } = foe;
    if(foe.move || foe.boostUntil>run.elapsed)drawTrenchSignal(ctx,run,foe);
    if (id === "warden" && !(foe.freeze > 0)) {
      const size = HASTE_RADIUS * 2;
      drawWeaponSprite(ctx, "v4_haste", x, y, size, size, 0, 0.18 + 0.05 * Math.sin(age * 6));
    }
    if (foe.rushUntil > run.elapsed)
      drawWeaponSprite(ctx, "v4_haste", x, y + foe.r * 0.72, foe.r * 3, foe.r * 1.1, 0, 0.72);
    if (foe.lungeTime > 0) {
      const back = A(foe, heading, -36);
      drawWeaponSprite(ctx, "v4_aim", back.x, back.y, 80, 11, heading, 0.8);
    }
  }
}
// 贴图包含长尾焰；弹头中心在图宽约 80% 处，不能把整张图的中心当碰撞点。
function drawHostileBolt(ctx, x, y, angle, height, opacity = 1) {
  const width = 2 * height, back = width * .30;
  drawWeaponSprite(ctx,"v5_hazard_bolt",x - back*Math.cos(angle),y - back*Math.sin(angle),
    width,height,angle,opacity);
}
const firewallReach = foe => FIREWALL_TIME * FIREWALL_SPEED * chargeRate(foe);
// 战场底层保留火、冰、毒和炮弹等图像，只把实际落区轮廓及瞄准线放到飘字之上。
function enemySignals(ctx, run, view) {
  const terrain = run.field.spec.terrain;
  if (terrain.lead && (terrain.pulse?.hurt || terrain.buff?.speed < 0)) {
    const mark = terrain.frost ? "v5_frost_mark" : "v5_meteor_mark";
    for (const z of run.field.zones) {
      // 单次落雷、喷泉等打完不再伪装成待爆区。持续伤害只亮到最后一跳。
      if (z.age >= z.warm && terrain.pulse?.hurt && !(z.tick < z.life)) continue;
      view.dangerAreas.push(z.x,z.y,z.r);
      drawWeaponSprite(ctx,mark,z.x,z.y,z.r*2.16,z.r*2.16,0,z.age < z.warm ? .84 : .54);
    }
  }
  for (const z of run.zones) {
    const d = THREAT_ZONES[z.kind];
    const t = d ? z.age / d.lead : 1 - z.time / 1.2;
    const size = z.r * 2.13;
    if(d?.inner)drawWeaponSprite(ctx,"v5_frost_mark",z.x,z.y,d.inner*2.13,null,0,.82);
    drawWeaponSprite(ctx, d?.mark || "v5_meteor_mark", z.x, z.y, size, size, 0, t < 1 ? .7 + .26*t : .6);
  }
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    const {id, heading} = foe;
    if (V9_FOES[id]) drawTideFoe(ctx,run,foe,view);
    else if(V12_FOES[id]) drawShoalSignal(ctx,run,foe,view);
    if (foe.fuse > 0) {
      view.dangerAreas.push(foe.x,foe.y,95);
      drawWeaponSprite(ctx,"v5_meteor_mark",foe.x,foe.y,202,202,0,.8);
    }
    if (foe.charge > FIREWALL_TIME) tideLine(ctx, foe, heading, firewallReach(foe), 14, .9, view);
    if (!(foe.aimTime > 0)) continue;
    const reach = id === "lancer" ? LUNGE_SPEED * LUNGE_TIME * chargeRate(foe) : SNIPE_REACH;
    const lock = 1 - foe.aimTime / foe.aimDuration;
    tideLine(ctx,foe,heading,reach,id === "lancer" ? 14 : 7,.68 + .3*lock,view);
    if (lock > 0.65) {
      const point = A(foe, heading, reach * lock);
      drawWeaponSprite(ctx, "v4_hit", point.x, point.y, 22, 22, heading, 0.66);
    }
  }
}
function Gt(t, e, i, s, a) {
  g(t, e, i, s, "#e9424837", "#ff846b", 2), g(t, e, i, s * Math.max(0, a), "#ff4f4938");
}
function foeSpriteSize(id, radius) {
  return radius * (id === "lancer" ? 4.05 : id === "crawler" ? 3.03 : FOE_DEBUT.has(id) ? 2.88 : 2.52);
}
function qe(ctx, foe, elapsed, still = false) {
  const { x, y, r, id } = foe;
  const age = foe.moveRate === .01 ? Math.floor(foe.age) : foe.age;
  const bob = Math.sin(age * 9 + x * 0.019);
  const arriving = foe.arrival > 0;
  const landing = arriving ? foe.arrival / FOE_ARRIVAL : 0;
  const rise = y - 3 + bob * 2.3 - 12 * landing * landing;
  const held = !still && foe.impactUntil > elapsed;
  const strength = held ? 1 : W((foe.flash || 0) / 0.096, 0, 1);
  const inflate = foe.inflateTime > 0 ? 1.2 + .46 * (1 - foe.inflateTime / foe.windup) : 1;
  const size = foeSpriteSize(id, r) * inflate * (1 - 0.23 * landing + 0.13 * Math.sin(landing * Math.PI));
  St(ctx, x, y + r * 0.91, r);
  if (foe.rank && !(foe.vanish > 0)) {
    // 只复用原有透明光环贴图，贴地收扁，别让它看起来像范围攻击
    const ring = FOE_RANKS[foe.rank].ring;
    drawWeaponSprite(ctx,ring,x,y+r*.85,r*3.6,r*1.28,0,.94);
  }
  if (arriving) {
    const width = Math.max(48, r * 3.8);
    drawWeaponSprite(ctx, "v4_spawn", x, y + r * 0.52, width, width * 0.66, 0, 0.86 * landing);
  }
  ctx.save();
  const kick = still ? 0 : strength * 3;
  ctx.translate(x + Math.cos(foe.hitDir || 0) * kick, rise + Math.sin(foe.hitDir || 0) * kick);
  if (!still) ctx.rotate(0.063 * bob + (foe.aimTime > 0 ? 0.035 * Math.sin(age * 55) : 0));
  const face = foe.move || id === "lancer" || id === "sniper" ? foe.face || 1 : 1;
  if(foe.vanish>0)ctx.globalAlpha=.21;
  if (still) ctx.scale(face,1);
  else ctx.scale(face * (1 + (held ? .2 : .1) * strength), 1 - (held ? .21 : .12) * strength);
  if (elapsed - foe.crushedAt < 0.44) {
    const t = (elapsed - foe.crushedAt) / 0.44;
    const squash = Math.max(0, 1 - t * 3);
    ctx.translate(0, squash * r * 0.67 - Math.sin(Math.PI * t) * (foe.staged ? 5 : 30));
    ctx.scale(1 + 0.45 * squash, 1 - 0.66 * squash);
  }
  L(ctx, id, 0, 0, size);
  if (strength > 0) {
    ctx.globalAlpha *= Math.min(still ? .48 : .96, strength * 1.55);
    L(ctx, id + "Flash", 0, 0, size);
  }
  ctx.restore();
  if (foe.shield > 0) {
    const width = r * (3.72 + 0.08 * bob);
    drawWeaponSprite(ctx, "v4_shield", x, rise, width, width, 0, 0.76 + 0.2 * strength);
  }
  if (!foe.staged && (foe.rank || foe.hp < foe.max)) {
    q(ctx, x - r, y - r - 9, x + r, y - r - 9, "#172539", 5);
    q(ctx, x - r, y - r - 9, x - r + (2 * r * Math.max(0, foe.hp)) / foe.max, y - r - 9,
      foe.rank ? FOE_RANKS[foe.rank].color : "#ff8576", 3);
  }
}
// 固定在血条上，不占战斗飘字预算。隐身不暴露位置，最后一层仍留给敌弹和预警
function paintRankBadge(ctx, foe, scale) {
  if (!foe.rankBadge || foe.vanish > 0) return;
  const spec = FOE_RANKS[foe.rank];
  const font = Math.max(14,10/scale);
  const y = foe.y - foe.r - 10 - font*.28;
  ctx.save();
  ctx.font = "900 " + font + "px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.lineWidth = font*.27;
  ctx.lineJoin = "round";
  ctx.strokeStyle = foe.enraged ? "#9d1122" : "#101522";
  ctx.fillStyle = spec.color;
  const label = foe.boss ? foe.rankBadge + foe.phase : foe.rankBadge;
  ctx.strokeText(label,foe.x,y);
  ctx.fillText(label,foe.x,y);
  ctx.restore();
}
function Ee(ctx, drop, library) {
  const big = drop.large || drop.amount > 5,
    age = drop.age;
  const pulse = 0.5 + 0.5 * Math.sin(age * 5 + drop.x * 0.47);
  const size = (big ? 35 : drop.amount > 1 ? 24 : 21) * (1 + 0.09 * pulse);
  const hop = age < 0.55 ? Math.abs(Math.sin((age * Math.PI) / 0.26)) * 15 * (1 - age / 0.55) : 0;
  const y = drop.y - hop - 2 * pulse,
    x = drop.x;
  St(ctx, x, drop.y + size * 0.38, size * 0.44);
  // 常规掉落只留一层暖光；图书馆仍有更宽、更亮的拾取提示。
  glow(ctx, x, y, "#efc471", size * (library ? 1.32 : 0.88), (library ? 0.7 : 0.35) + 0.12 * pulse);
  if (big) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(age * 2);
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, size * (0.6 + i * 0.13), 0, Math.PI * 1.24);
      ctx.strokeStyle = i ? "#f0d094" : "#fff2cc";
      ctx.lineWidth = i ? 1.7 : 2;
      ctx.stroke();
      ctx.rotate(Math.PI - age * 3.8);
    }
    ctx.restore();
  }
  L(ctx, "token", x, y, size);
}
function Ce(t, e, library) {
  const i = e.x,
    s = e.y + Math.cos(e.age * 4 + e.x) * 2;
  if (e.kind === "coin") return Ee(t, e, library);
  if (e.kind === "v8_snack") return L(t, "v8_snack", i, s, 35);
  if (CHESTS[e.kind]) {
    const rare = e.kind === "rare_chest";
    g(t, i, s, rare ? 24 : 21, CHESTS[e.kind].color + "33", CHESTS[e.kind].color, 1.4);
    return L(t, e.kind, i, s, rare ? 49 : 43);
  }
  g(t, i, s, 15, "#68fbbc4a", "#99ffd5", 1);
  L(t, "supply37", i, s, 25);
}
function heroFrame(id, { frame, clip }) {
  return frame < 0 ? v[id + "Idle"] : v[id + clip][frame];
}
function heroPose(run) {
  const { p, hero } = run;
  // 松键先落脚约三帧，再缓入呼吸。只选择显示帧，短暂停顿不改步态时钟。
  const landing = !p.moving && p.stride > 0.55 && p.hurt <= 0;
  const step = Math.floor(p.walk);
  const frame = p.moving ? step : landing ? step | 1 : -1;
  const view = frame >= 0 && p.hurt <= 0 ? RUN_VIEWS[p.runDir] : null;
  const face = view ? view.face : p.face;
  const clock = (run.elapsed + (run.phase === "collect" ? run.sweepTime : 0)) * (hero.id === "tide" ? 2.64 : 2.38);
  const breath = 0.68 * Math.sin(clock);
  const restAngle = 0.012 * Math.sin(clock - 0.75);
  const dash = Math.sin(Math.PI * W(p.dash / 0.16, 0, 1));
  // 所有跑姿共用贴图基线。普通跑步不额外抬高或倾斜角色。
  if (p.hurt <= 0 || (hero.id !== "qwen" && hero.id !== "kimi")) {
    const blend = frame < 0 && p.hurt <= 0 ? 1 - p.stride * p.stride * (3 - 2 * p.stride) : 0;
    return {
      frame, face, clip: view ? view.clip : "Walk",
      lift: breath * blend + 1.2 * dash,
      tilt: restAngle * blend + 0.14 * dash,
      shift: 31 * restAngle * blend + 1.6 * dash,
    };
  }
  // 保留千问和 Kimi 原有的受击姿态。
  const phase = ((p.walk - 0.5) * Math.PI) / 2;
  const rise = Math.sin(phase) ** 2;
  const sway = Math.cos(phase - 0.21);
  const weight = p.stride * p.stride * (3 - 2 * p.stride);
  const lift = breath * (1 - weight) + weight * (4 * rise - 0.6) + 1.2 * dash;
  const tilt = restAngle * (1 - weight) + weight * (0.035 + 0.055 * sway) + 0.14 * dash;
  const shift = 31 * restAngle * (1 - weight) + weight * (0.65 + 1.55 * sway) + 1.6 * dash;
  return { lift, tilt, shift, frame, face, clip: "Walk" };
}
function Ie(t, e) {
  const { p: i, hero: s } = e;
  const pose = heroPose(e);
  const { lift, tilt, shift, frame, face } = pose;
  const hurt = i.hurt > 0 && v[s.id + "_hurt"];
  const art = hurt || heroFrame(s.id, pose);
  const drawX = i.x;
  St(t, drawX, i.y + 28, 25 - lift * 0.46);
  drawRocketRide(t, e);
  t.save();
  t.translate(drawX, i.y - 5);
  if (e.signature?.growAt != null) paintBellySlam(t, e);
  if (i.inv > 0) g(t, 0, 0, 39, "#a4f5ff27", i.hurt > 0 ? "#ff9b96" : "#a3fffd", 2);
  t.scale(face, 1);
  t.translate(shift, -lift);
  t.rotate(tilt);
  t.imageSmoothingQuality = "high";
  t.drawImage(art, -37, -37, 74, 74);
  if (!hurt && i.hurt > 0.15) {
    const flash = frame < 0 ? v[s.id + "IdleFlash"] : v[s.id + "WalkFlash"][frame];
    t.globalAlpha = 0.9;
    t.drawImage(flash, -37, -37, 74, 74);
  }
  t.restore();
  for (const o of e.kit) {
    if (o.id === "v8_bread" || o.id === "v8_bun") { drawBakery(t, e, o); continue; }
    if (w[o.id].style) { drawWorkshopArm(t,e,o); continue; }
    if (drawDeepArm(t,e,o) || drawTidalArm(t, e, o)) continue;
    if (drawEvolvedWeapon(t, e, o)) continue;
    if (drawArsenalWeapon(t, e, o) || drawSignatureWeapon(t, e, o)) continue;
    if (w[o.id].stroke) { paintStroke(t, e, o); continue; }
    if (o.swing) {
      paintMelee(t, e, o);
      continue;
    }
    if (o.station) {
      const { x: c, y: l, aim: h } = o.station;
      St(t, c, l + 14, 19),
        t.save(),
        t.translate(c, l),
        t.scale(Math.cos(h) < 0 ? -1 : 1, 1),
        L(t, weaponArtId(o), 0, o.recoil * 3, 42),
        o.recoil > 0.55 && g(t, 18, -3, 7, "#fff9bf"),
        t.restore();
    }
    t.save(), t.translate(o.x, o.y);
    if (M(o, i) < 42 ** 2) t.globalAlpha = 0.76;
    if (o.id === "white_rice") {
      const ready = o.tier === MAX_TIER;
      t.translate(0, -5 * o.recoil);
      t.rotate(0.07 * Math.sin(e.elapsed * 3));
      g(t, 0, 1, 20, ready ? "#ffc67332" : null, ready ? "#ffe598" : "#ff8c8598", 1.5);
      L(t, weaponArtId(o), 0, -2, 42);
      t.restore();
      continue;
    }
    if (o.id === "ban_seal") {
      t.translate(0, -6 * o.recoil);
      t.rotate(-0.13 + 0.09 * Math.sin(e.elapsed * 3));
      g(t, 0, 0, 19, null, "#ff8c8598", 1.2);
      L(t, weaponArtId(o), 0, 0, 41);
      t.restore();
      continue;
    }
    const r = o.aim;
    if (
      (t.rotate(r),
      Math.cos(r) < 0 && t.scale(1, -1),
      t.translate(-7 * Math.sin(o.recoil * Math.PI * 0.69), 0),
      qualityOf(o) > 1 && g(t, 0, 0, 19, null, toneOf(o) + "88", 1.2),
      L(t, weaponArtId(o), 0, 0, 41),
      o.recoil > 0.58)
    ) {
      t.translate(21, 0);
      const c = (o.recoil - 0.58) * 32;
      g(t, 0, 0, c, "#ffdf905d"),
        q(t, -4, 0, c * 1.3, 0, "#ffe594", 5),
        q(t, 2, -c * 0.5, 2, c * 0.5, "#ffffe0", 3);
    }
    t.restore();
  }
}
function ze(t, e) {
  if (e.id === "arcana_bounce") return drawWeaponSprite(t, "v4_icebolt", e.x, e.y, 37, 15, e.dir, .94);
  if (e.signature) return drawSignatureProjectile(t, e);
  if (e.id === TEA.id || e.id === PIANO.id) return paintSpecialShot(t, e);
  if (e.workshop) return drawWorkshopShot(t,e);
  if (e.deep) return drawDeepShot(t,e);
  if (e.tidal) return TIDAL_ACTIONS[e.id].paint(t, e, TIDAL_ARMS[e.id]);
  if (e.evolved) return drawEvolvedShot(t, e);
  if (drawPayload(t, e)) return;
  t.save(), t.translate(e.x, e.y), t.rotate(e.dir);
  paintTrail(t, e);
  if (e.id === "white_rice") {
    // 圆润的米粒、冷色暗部与两层半透明尾迹。
    q(t, -28, 0, -5, 0, "#f1ffff46", 4);
    q(t, -17, 0, -3, 0, "#f6ffff89", 6);
    t.rotate(0.28 * Math.sin(e.age * 17 + e.dir));
    t.beginPath();
    t.ellipse(0, 0, 8, 4.9, 0, 0, $);
    t.fillStyle = "#ffeedd";
    t.fill();
    t.strokeStyle = "#82d6ed";
    t.lineWidth = 1.2;
    t.stroke();
    t.fillStyle = "#fff";
    t.beginPath();
    t.ellipse(0.6, -1, 6.7, 3.7, -0.06, 0, $);
    t.fill();
  } else {
    q(t, -e.r * 3, 0, 0, 0, e.color + "72", e.r * 1.28),
      g(t, 0, 0, e.r, e.color, "#ffffffca", 1.4),
      g(t, 1, -1, e.r * 0.52, "#fff");
  }
  t.restore();
}
function drawSealLock(ctx, { target, age }) {
  const k = Math.min(1, age / SEAL_LOCK);
  const r = (target.r + 16) * (1 + 0.38 * (1 - k) ** 2);
  ctx.save();
  ctx.translate(target.x, target.y + target.r * 0.7);
  ctx.scale(1, 0.73);
  ctx.fillStyle = "#e5264233";
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.strokeStyle = "#ff6268";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(-r, -r, r * 2, r * 2);
  g(ctx, 0, 0, r * 0.88, null, "#ffae73c0", 1.5);
  for (let i = 0; i < 4; i++) {
    ctx.rotate($ / 4);
    ctx.beginPath();
    ctx.moveTo(r * 0.48, -r);
    ctx.lineTo(r, -r);
    ctx.lineTo(r, -r * 0.48);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#c4112b";
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#ffe5a1";
    ctx.stroke();
    q(ctx, 0, -r - 5, 0, -r * 0.77, "#ffca76", 2);
  }
  ctx.restore();
}
function drawFallingSeal(ctx, { target, age, tier }) {
  if (age < SEAL_LOCK) return;
  const k = Math.min(1, (age - SEAL_LOCK) / SEAL_DROP);
  const size = sealSize(target.r, tier === MAX_TIER);
  const bottom = target.y + target.r * 0.7;
  // 靠近上沿时缩短下落距离，保持印面与锁定框对齐。
  const height = Math.max(64, Math.min(185, bottom - size * 0.45));
  const y = bottom - height * (1 - k * (0.42 + k * 0.58)) - 0.36 * size;
  ctx.save();
  ctx.translate(target.x, y);
  ctx.globalAlpha *= Math.min(1, 0.5 + k * 3);
  const trail = ctx.createLinearGradient(0, -size * 1.45, 0, size * 0.28);
  trail.addColorStop(0, "#ff984000");
  trail.addColorStop(0.65, "#ff492372");
  trail.addColorStop(1, "#ffdf89ce");
  ctx.fillStyle = trail;
  ctx.fillRect(-size * 0.24, -size * 1.45, size * 0.48, size * 1.7);
  for (let i = -3; i <= 3; i++) {
    const x = i * size * 0.11;
    q(ctx, x, -size * (1.25 - (i % 2) * 0.16), x, size * 0.24, trail, i % 2 ? 2 : 4);
  }
  ctx.shadowColor = "#ff381e";
  ctx.shadowBlur = 7;
  L(ctx, "ban_seal", 0, 0, size);
  ctx.restore();
}
function sealSize(r, permanent) {
  return (permanent ? 109 : 88) + r * 0.96;
}
// 火漆留在地板层，Token、预警和敌弹始终在它上面。
function drawSealWax(ctx, fx) {
  const k = fx.age / fx.life,
    r = fx.radius;
  ctx.save();
  ctx.translate(fx.x, fx.y);
  ctx.rotate(-0.18);
  ctx.scale(1, 0.82);
  ctx.globalAlpha *= (1 - k * k) * 0.87;
  const wax = ctx.createRadialGradient(-r * 0.2, -r * 0.35, 0, 0, 0, r * 1.14);
  wax.addColorStop(0, "#fa4440");
  wax.addColorStop(0.74, "#a70e28");
  wax.addColorStop(0.88, "#f93739");
  wax.addColorStop(1, "#710f26");
  ctx.beginPath();
  for (let i = 0; i < 72; i++) {
    const a = ($ * i) / 72,
      d = r * (1.06 + 0.047 * Math.sin(8 * a) + 0.035 * Math.cos(13 * a));
    ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fillStyle = wax;
  ctx.fill();
  ctx.strokeStyle = "#721022";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  g(ctx, 0, 0, r * 0.88, null, "#ffb37c", 1.8);
  g(ctx, 0, 0, r * 0.8, null, "#ff9d67", 0.9);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffe3a3";
  ctx.font = "900 " + r * 0.98 + 'px "Microsoft YaHei","PingFang SC",sans-serif';
  ctx.fillText("封", 0, -r * 0.16);
  ctx.font = "900 " + r * 0.36 + "px Arial,sans-serif";
  ctx.fillText("BAN", 0, r * 0.52);
  ctx.restore();
}
function drawSealBurst(ctx, fx) {
  const alpha = ctx.globalAlpha;
  const k = fx.age / fx.life,
    r = fx.radius,
    power = fx.permanent ? 1.35 : 1;
  const reach = (1 - (1 - k) ** 3) * (r + 54) * power;
  ctx.save();
  ctx.translate(fx.x, fx.y);
  if (fx.age < 0.15) {
    const size = sealSize(fx.foeRadius, fx.permanent);
    const rebound = Math.max(0, (fx.age - 0.045) / 0.105);
    ctx.globalAlpha = alpha * (1 - rebound);
    L(ctx, "ban_seal", 0, -size * (0.36 + rebound * 0.35), size);
  }
  ctx.globalAlpha = alpha * (1 - k) ** 1.25;
  ctx.scale(1, 0.79);
  g(ctx, 0, 0, reach + 4, "#ff39201a", "#f4332f", 6 * power);
  g(ctx, 0, 0, reach, null, "#ffec9b", 3 * power);
  if (fx.permanent) g(ctx, 0, 0, reach * 0.69, null, "#ff9950", 3.5);
  const rays = fx.permanent ? 24 : 12;
  for (let i = 0; i < rays; i++) {
    ctx.rotate($ / rays);
    const d = reach * (0.8 + 0.4 * Math.sin(i * 8) ** 2);
    q(ctx, d, 0, d + (1 - k) * (i % 2 ? 10 : 25), 0, i % 2 ? "#ff6642" : "#ffdb78", 3 * power);
  }
  ctx.restore();
}
function drawVerdict(ctx, fx) {
  const k = fx.age / fx.life,
    size = 1 + Math.max(0, 1 - k * 5) * 0.23;
  ctx.save();
  ctx.translate(fx.x, fx.y - 15 - k * 39);
  ctx.scale(size, size);
  ctx.globalAlpha = Math.min(1, (1 - k) * 3);
  ctx.textAlign = "center";
  ctx.font = '900 29px Arial,"Microsoft YaHei","PingFang SC",sans-serif';
  const gradient = ctx.createLinearGradient(0, -25, 0, 3);
  gradient.addColorStop(0, "#fff9d6");
  gradient.addColorStop(0.55, "#ffdf72");
  gradient.addColorStop(1, "#ff8643");
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#4c0718";
  ctx.strokeText(fx.text, 0, 0);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#d72129";
  ctx.strokeText(fx.text, 0, 0);
  ctx.fillStyle = gradient;
  ctx.fillText(fx.text, 0, 0);
  ctx.restore();
}
function drawRiceRevival(ctx, run, scale) {
  const { x, y, age } = run.revival;
  const k = Math.min(1, age / 0.72),
    radius = 28 + 162 * (1 - (1 - k) ** 3);
  ctx.save();
  if (k < 1) {
    ctx.globalAlpha = 1 - k;
    g(ctx, x, y, radius, "#7eefff22", "#92fff4", 5);
    g(ctx, x, y, radius * 0.83, null, "#ffde84", 2.5);
    for (let i = 0; i < 16; i++) {
      const a = ($ * i) / 16 + k * 0.25;
      const point = A(run.revival, a, radius * (i % 2 ? 0.92 : 0.78));
      ctx.beginPath();
      ctx.ellipse(point.x, point.y - 34 * k, 8, 4, a + k, 0, $);
      ctx.fillStyle = i % 2 ? "#fff" : "#ffe593";
      ctx.fill();
    }
  }
  // 飘字始终留在战场内，最后绘制，不受普通命中特效数量上限影响。
  ctx.globalAlpha = Math.min(1, (1.5 - age) * 3.5);
  const zoom = W(0.76 / scale, 1, Math.min(1.8, run.viewW / 305));
  const left = run.camera.x - run.viewW / 2,
    upper = run.camera.y - run.viewH / 2;
  const center = W(x, left + 150 * zoom, left + run.viewW - 150 * zoom);
  const offset = 51 + 38 * zoom;
  const top = y < upper + offset + 70 * zoom ? y + offset + 17 : y - offset;
  ctx.translate(center, W(top - 17 * k, upper + 62 * zoom, upper + run.viewH - 55 * zoom));
  const pop = zoom * (1 + Math.sin(Math.min(1, age / 0.29) * Math.PI) * 0.08);
  ctx.scale(pop, pop);
  ctx.fillStyle = "#10243df5";
  ctx.strokeStyle = "#ffe392";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-134, -36, 268, 72, 18);
  ctx.fill();
  ctx.stroke();
  L(ctx, "white_rice", -94, -1, 58);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffe785";
  ctx.font = '900 27px "Microsoft YaHei",sans-serif';
  ctx.fillText("干饭续命！", 30, -5);
  ctx.fillStyle = "#b1fff0";
  ctx.font = 'bold 16px "Microsoft YaHei",sans-serif';
  ctx.fillText("满血复活 · 白米饭 −1 阶", 30, 20);
  ctx.restore();
}
function paintEnemyFeedback(ctx, e, still) {
  const k = W(e.age / e.life, 0, 1), ease = 1 - (1 - k) ** 3;
  const { x, y, radius: r, grade = 0, dir = 0 } = e;
  if (e.kind === "foeMend") {
    const width = r * (1.3 + 1.6 * ease);
    drawWeaponSprite(ctx, "v4_heal", x, y - r * (0.6 + k), width, width, 0, 1 - k * k);
  } else if (e.kind === "wardBreak") {
    const width = r * (3.5 + 2.9 * ease);
    drawWeaponSprite(ctx, "v4_shield", x, y, width, width, k, (1 - k) ** 2);
    drawWeaponSprite(ctx, "v4_splash", x, y, width, width, -k, 0.85 * (1 - k));
  } else if (e.kind === "spark") {
    const width = (e.crit ? 55 : 34) * (0.58 + 0.54 * ease);
    drawWeaponSprite(ctx, "v4_hit", x, y, width, width, dir + 0.3 * k, 1 - k);
  } else {
    // 死亡只占用一个特效槽；沿末次攻击方向弹开，随后用同一张碎片图扩散。
    const distance = (grade >= 2 ? 20 : 35) * ease;
    const rise = Math.sin(k * Math.PI) * 18;
    const size = foeSpriteSize(e.id, r) * (1 - k * k);
    const width = r * (1.68 + (4.3 + grade * 0.47) * ease);
    if (!still && e.id && k < 0.82) {
      const face = _t[e.id]?.move || e.id === "lancer" || e.id === "sniper" ? e.face || 1 : 1;
      ctx.save();
      ctx.translate(x + Math.cos(dir) * distance, y + Math.sin(dir) * distance - rise);
      ctx.rotate(k * Math.sign(Math.cos(dir)) * 1.8);
      ctx.scale(face, 1);
      ctx.globalAlpha *= Math.max(0, 0.92 - 1.12 * k);
      L(ctx, e.id, 0, 0, size);
      ctx.restore();
    }
    drawWeaponSprite(ctx, "v4_splash", x, y, width, width, dir + 0.32 * k, 1 - k * k);
    if (grade >= 2) drawWeaponSprite(ctx, "v4_hit", x, y, width * 0.64, width * 0.64, -k, 1 - k);
  }
}
function Ut(t, e, still = false) {
  if (e.kind === "pop" || e.kind === "spark" || e.kind === "wardBreak" || e.kind === "foeMend")
    return paintEnemyFeedback(t, e, still);
  if (e.kind === "prismFrame" || e.kind === "echoWave" || e.kind === "goldBreath") return paintSignatureFX(t, e);
  if (e.kind === "weaponVFX") return drawArsenalFX(t, e);
  if (e.kind === "rocketImpact") return drawRocketImpact(t, e);
  if (e.verdict) return drawVerdict(t, e);
  const i = e.age / e.life;
  t.save(), t.translate(e.x, e.y), (t.globalAlpha *= 1 - i * i);
  const s = e.color;
  if (e.damage) {
    const drift = 1 - (1 - i) ** 3;
    t.translate((Math.cos(e.dir) * 17 + (e.lane - 1) * 23) * drift,
      -9 * Math.sin(i * Math.PI) - 7 * e.lane);
  }
  if (!still && e.kind === "text" && e.crit) {
    const pop = 1 + 0.5 * Math.exp(-5 * i) * Math.sin(i * 17) - 0.21 * Math.exp(-44 * i);
    t.translate(0, -17 - i * 39);
    t.scale(pop, pop);
    t.translate(0, 17 + i * 39);
  }
  if (e.kind === "text")
    (t.textAlign = "center"),
      (t.font = `900 ${e.damage ? (e.crit ? 29 : 20) : e.crit ? 24 : 17}px ${e.damage ? 'ui-monospace,Consolas,"Liberation Mono",monospace' : 'Arial,"Microsoft YaHei",sans-serif'}`),
      (t.lineWidth = e.damage ? (e.crit ? 5.6 : 4.5) : 4),
      (t.strokeStyle = e.damage && e.crit ? "#632f24" : "#14253c"),
      (t.fillStyle = s),
      t.strokeText(e.text, 0, -17 - i * 39),
      t.fillText(e.text, 0, -17 - i * 39);
  else if (e.kind === "beam" || e.kind === "arc") {
    beamSprite(t, {x:0, y:0}, {x:e.to.x-e.x, y:e.to.y-e.y}, e.kind === "beam" ? "v4_trail" : "v4_icebolt", e.kind === "beam" ? 20 : 15, 0.82);
    const { x: a, y: n } = e.to,
      o = a - e.x,
      r = n - e.y;
    if ((t.beginPath(), t.moveTo(0, 0), e.kind === "arc"))
      for (let c = 1; c < 8; c++) t.lineTo((c * o) / 8 + Math.sin(c * 4) * 9, (c * r) / 8 + Math.cos(c * 5) * 10);
    t.lineTo(o, r),
      (t.strokeStyle = s + "77"),
      (t.lineWidth = 10),
      t.stroke(),
      (t.lineWidth = 3),
      (t.strokeStyle = "#fffbdd"),
      t.stroke();
  } else if (e.kind === "blast") g(t, 0, 0, e.radius * (1 - (1 - i) ** 3), s + "25", s, 3.8 * (1 - i));
  else if (e.kind === "wind") paintWind(t, e, i);
  else paintBurst(t, e, i);
  t.restore();
}
// 密集时只在显示层筛数字：同一小格优先保留最新暴击，绝不更改效果池与实际伤害。
// 格子固定在世界坐标，镜头跟随时不会反复重选。玩家受伤、治疗等文字不参与抽稀。
function paintBattleText(ctx, run, view, visible) {
  const effects = run.effects, cells = view.damageCells, still = view.motion.matches;
  const compact = effects.length > (view.clearFX ? 12 : 48);
  const step = Math.max(1, .63/view.frame.scale);
  cells.clear();
  if (view.clearFX) ctx.globalAlpha = .72;
  for (let pass=compact ? 1 : 0; pass>=0; --pass) {
    for (let j=effects.length-1; j>=0; --j) {
      const fx=effects[j];
      if (fx.kind!=="text" || typeof fx.text!=="number" || !visible(fx,157)) continue;
      if (compact) {
        if (+!!fx.crit !== pass) continue;
        const key = Math.floor(fx.x/(44*step)) + 65536*Math.floor(fx.y/(26*step));
        if (cells.has(key)) continue;
        cells.add(key);
      }
      Ut(ctx,fx,still);
    }
  }
  ctx.globalAlpha=1;
  for (const fx of effects)
    if (fx.kind==="text" && typeof fx.text!=="number" && visible(fx,157)) Ut(ctx,fx,still);
}
class De {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.motion = matchMedia("(prefers-reduced-motion: reduce)");
    this.shakeOn = true;
    this.clearFX = false;
    this.dangerLines = [];
    this.dangerAreas = [];
    this.damageCells = new Set();
  }
  resize(run) {
    const f = (this.frame = xe(run));
    // 仅高清角色提高画布上限，避免 1080p @2x 等屏幕先缩小再由 CSS 放大。
    const maxPixels = HD_HERO_CROPS[run?.hero?.id] ? 4096 * 4096 : 4300000;
    this.dpr = Math.min(devicePixelRatio || 1, 3, Math.sqrt(maxPixels / (f.width * f.height)));
    this.canvas.width = Math.round(f.width * this.dpr);
    this.canvas.height = Math.round(f.height * this.dpr);
    this.dx = this.canvas.width / f.width;
    this.dy = this.canvas.height / f.height;
    this.vignette = null;
    this.offset = null;
  }
  screenToWorld(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect(),
      f = this.frame;
    return {
      x: (((clientX - r.left) * f.width) / r.width - this.offset.x) / f.scale,
      y: (((clientY - r.top) * f.height) / r.height - this.offset.y) / f.scale,
    };
  }
  paint(e) {
    const i = this.ctx,
      { width, height, scale: a } = this.frame;
    const amp = this.shakeOn && !this.motion.matches ? e.shake * Math.min(1, a) : 0;
    const t = e.elapsed + (e.phase === "collect" ? e.sweepTime : 0);
    const ox = width / 2 - e.camera.x * a + amp * Math.sin(t * 118),
      oy = height / 2 - e.camera.y * a + amp * 0.73 * Math.sin(t * 135 + 0.7);
    this.offset = { x: ox, y: oy };
    const bounds = { left: -ox / a, top: -oy / a, right: (width - ox) / a, bottom: (height - oy) / a };
    const visible = (obj, pad) =>
      obj.x >= bounds.left - pad &&
      obj.x <= bounds.right + pad &&
      obj.y >= bounds.top - pad &&
      obj.y <= bounds.bottom + pad;
    const spec = e.field.spec;
    i.setTransform(this.dx, 0, 0, this.dy, 0, 0);
    i.fillStyle = "#081322";
    i.fillRect(0, 0, width, height);
    i.setTransform(this.dx * a, 0, 0, this.dy * a, this.dx * ox, this.dy * oy);
    i.lineJoin = i.lineCap = "round";
    paintFloor(i, e, bounds, visible);
    i.save();
    i.setTransform(this.dx, 0, 0, this.dy, 0, 0);
    if (!this.vignette || this.map !== spec.id) {
      this.map = spec.id;
      this.vignette = i.createRadialGradient(
        width / 2,
        height / 2,
        height * 0.28,
        width / 2,
        height / 2,
        Math.hypot(width, height) / 2,
      );
      this.vignette.addColorStop(0, "#07152600");
      this.vignette.addColorStop(0.65, "#04101b13");
      this.vignette.addColorStop(1, "#11191e66");
    }
    i.fillStyle = this.vignette;
    i.fillRect(0, 0, width, height);
    if (spec.id === "firewall") {
      const pulse = this.motion.matches ? 0.13 : 0.16 + 0.12 * Math.cos(t * 3.8);
      for (const side of [0, width]) {
        const alarm = i.createLinearGradient(side, 0, side ? width * 0.82 : width * 0.18, 0);
        alarm.addColorStop(0, "#ff4e27");
        alarm.addColorStop(1, "#ff410000");
        i.globalAlpha = pulse;
        i.fillStyle = alarm;
        i.fillRect(side ? width * 0.82 : 0, 0, width * 0.18, height);
      }
    }
    i.restore();
    const reduced = this.motion.matches;
    if (this.clearFX) i.globalAlpha = .53;
    for (const field of e.poisonFields) if (visible(field, field.r * 1.2)) drawPoisonField(i, field);
    for (const r of e.effects) if (r.kind === "sealWax") drawSealWax(i, r);
    if (this.clearFX) i.globalAlpha = 1;
    paintPerformanceGround(i, e, this.motion.matches, this.touchAim);
    paintSignatureGround(i, e, this.motion.matches, this.touchAim);
    if (e.hazard?.kind && e.hazard.age >= HAZARDS[e.hazard.kind].lead - 1e-8)
      paintHazardGround(i, e, reduced);
    for (const seal of e.seals) drawSealLock(i, seal);
    for (const r of e.zones) r.kind ? drawThreat(i,r) : Gt(i, r.x, r.y, r.r, 1 - r.time / 1.2);
    for (const r of e.foes)
      if ((r.fuse && Gt(i, r.x, r.y, 95, 1 - r.fuse / (r.windup || .72)), r.charge > FIREWALL_TIME)) {
        const c = Math.cos(r.heading) * firewallReach(r),
          l = Math.sin(r.heading) * firewallReach(r);
        q(i, r.x, r.y, r.x + c, r.y + l, "#ff5d5246", r.r * 1.86), q(i, r.x, r.y, r.x + c, r.y + l, "#ff7868", 3);
      }
    enemyAuras(i, e);
    for (const r of e.drops) if (visible(r, 40)) Ce(i, r, spec.id === "library");
    for (const r of e.foes) if (visible(r, 88)) {
      qe(i, r, e.elapsed, reduced);
      drawAilments(i, e, r, this.motion.matches, this.clearFX);
      if (e.piano) paintMusicMarks(i, e, r);
      if (e.signature || r.stunUntil > e.elapsed) paintSignatureMark(i, e, r, this.motion.matches);
    }
    for (const r of e.foes)
      if (r.rank && visible(r, 88)) paintRankBadge(i, r, a);
    if (this.clearFX) i.globalAlpha = .55;
    for (const r of e.shots) if (visible(r, 68) || r.signature === "bun") ze(i, r);
    paintPerformance(i, e, this.motion.matches);
    for (const seal of e.seals) drawFallingSeal(i, seal);
    for (const lob of e.eggLobs) drawEggLob(i, lob);
    for (const r of e.effects) if (r.kind === "sealBurst") drawSealBurst(i, r);
    if (this.clearFX) i.globalAlpha = 1;
    paintSpecialHeroes(i, e, this.motion.matches);
    if (!reduced && !this.clearFX) paintGhosts(i, e);
    Ie(i, e);
    paintSignatureActor(i, e, this.motion.matches);
    if(e.p.chillUntil>e.elapsed)drawWeaponSprite(i,"v4_snow",e.p.x,e.p.y+21,74,32,0,.88);
    if(e.p.burning>0)drawWeaponSprite(i,"v4_fire",e.p.x-24,e.p.y,45,57,0,.9);
    if (this.clearFX) i.globalAlpha = .40;
    for (const r of e.effects) if (r.kind !== "text" && r.kind !== "sealWax" && r.kind !== "sealBurst") {
      if ((r.kind==="spark" || r.kind==="pop") && !visible(r, Math.max(70, (r.radius || 0)*5))) continue;
      Ut(i, r, reduced);
    }
    paintBattleText(i, e, this, visible);
    paintHeatLabels(i, e, a);
    if (e.revival) drawRiceRevival(i, e, a);
    // 危险信息最后绘制，不会被高亮的扫击、数字和掉落物吞没。
    for (const r of e.warnings) if (visible(r, 65)) Ae(i, r);
    this.dangerLines.length = this.dangerAreas.length = 0;
    enemySignals(i, e, this);
    paintHazardWarning(i, e, a, reduced, this);
    bossPointer(i, e);
    for (const r of e.hostile) {
      if (!visible(r, 30)) continue;
      if (r.deep) {
        drawHostileBolt(i,r.x,r.y,Math.atan2(r.vy,r.vx),Math.max(r.r * 2 + 5,8/a));
        continue;
      }
      if (r.sniper) {
        const dir = Math.atan2(r.vy, r.vx), tail = A(r, dir, -17);
        drawWeaponSprite(i, "v4_aim", tail.x, tail.y, 42, 13, dir, 0.95);
      }
      const size = Math.max(r.r, 3/a);
      if (!this.clearFX) glow(i, r.x, r.y, "#ff423c", size*3.6, .56);
      g(i,r.x,r.y,size + Math.max(3,1.65/a),"#541027ed");
      g(i,r.x,r.y,size,"#e22e29","#ffe6b2",Math.max(1.8,1/a));
      g(i,r.x-1,r.y-1,Math.max(2.1,1/a),"#fff5cf");
    }
  }
}
