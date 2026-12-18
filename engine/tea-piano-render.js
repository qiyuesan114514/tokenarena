"use strict";

// 预览和实投共用同一条轨迹。所有点、落点和碎片均复用预解码的透明贴图。
function teaArcY(from, to, t) {
  const apex = Math.min(112, 46 + Math.sqrt(M(from, to)) * 0.15);
  return from.y + (to.y - from.y) * t - 16 * (1 - t) - 4 * apex * t * (1 - t);
}

function paintPerformanceGround(ctx, run, reduced, preview) {
  if (run.tea) {
    for (const stain of run.stains)
      drawWeaponSprite(ctx, "v7_stain", stain.x, stain.y, stain.r * 2.12, stain.r * 1.85,
        0, Math.min(0.64, stain.time * 1.8));
    const stage = TEA.stages[run.special.tier - 1], aim = preview || run.tea.aim, p = run.p;
    if (!preview && run.tea.cool > 0.3) return;
    const alpha = run.balance < stage.cost ? 0.39 : 0.94;
    const size = stage.radius * 2;
    drawWeaponSprite(ctx, "v7_aim", aim.x, aim.y, size, size, reduced ? 0 : run.elapsed * 0.6, alpha);
    const steps = Math.min(22, 5 + Math.floor(Math.sqrt(M(p, aim)) / 23));
    for (let i = 0; i < steps; i++) {
      const t = (i + (reduced ? 0.5 : (run.elapsed * 3) % 1)) / steps;
      drawWeaponSprite(ctx, "v7_drop", p.x + (aim.x - p.x) * t, teaArcY(p, aim, t),
        6 + t * 2, 8 + t * 2, 0, alpha);
    }
  } else if (run.piano?.age >= 0) {
    const { x, y, age, wave } = run.piano, s = PIANO.slam;
    const descent = age / (s.warning + s.fall);
    if (descent < 1) {
      const size = s.radius * (1.3 + descent * 0.62);
      drawWeaponSprite(ctx, "pianoShadow", x, y, size, size * 0.69, 0, 0.36 + 0.5 * descent);
      drawWeaponSprite(ctx, "v7_wave", x, y, s.radius * 2.7, s.radius * 2.7,
        reduced ? 0 : descent, 0.52 + 0.4 * descent);
    } else {
      const size = wave * s.waveRadius * 2.7;
      drawWeaponSprite(ctx, "v7_wave", x, y, size, size, 0, Math.min(1, (1 - wave) * 3));
    }
  }
}

function paintPerformance(ctx, run, reduced) {
  if (run.tea) {
    for (const cup of run.cups) {
      const t = cup.age / cup.flight, dst = cup.to, full = cup.tier === SPECIAL_MAX_TIER;
      const size = TEA.stages[cup.tier - 1].radius * 2;
      drawWeaponSprite(ctx, "v7_aim", dst.x, dst.y, size, size, 0, 0.56 + 0.4 * t);
      const x = cup.x + (dst.x - cup.x) * t;
      drawWeaponSprite(ctx, full ? "v7_royal" : "v7_cup", x, teaArcY(cup, dst, t),
        full ? 50 : 35, null, reduced ? 0 : (dst.x < cup.x ? -1 : 1) * (t * $ - 0.3));
    }
  } else if (run.piano) {
    const { age, x, y, glow, tempoUntil } = run.piano, s = PIANO.slam;
    const beat = reduced ? 0 : glow / 0.24;
    if (tempoUntil > run.elapsed)
      drawWeaponSprite(ctx, "v7_wave", run.p.x, run.p.y + 24, 118, 50, 0, 0.72);
    drawWeaponSprite(ctx, "v7_keys", run.p.x, run.p.y + 28 - beat * 6, 60 + 15 * beat, null,
      0, 0.72 + beat * 0.28);
    if (age >= s.warning) {
      const t = (age - s.warning) / s.fall, landed = t >= 1;
      const flight = landed ? 0 : 1 - t * t;
      const alpha = landed ? W(1 - (age - s.warning - s.fall - 0.12) / 0.24, 0, 1) : 1;
      const width = 212 + 23 * flight, height = width * (landed && t < 1.28 ? 0.82 : 1.03);
      drawWeaponSprite(ctx, "v7_grand", x, y - height * 0.31 - flight * (reduced ? 65 : 284),
        width, height, reduced ? 0 : -flight * 0.21, alpha);
    }
  } else return;
  for (const f of run.fragments) {
    const art = v[f.sprite];
    const size = f.size * Math.min(1, 1.4 - f.age / f.life);
    drawWeaponSprite(ctx, f.sprite, f.x, f.y - f.z, size * art.width / art.height, size,
      reduced ? 0 : f.angle, 1 - (f.age / f.life) ** 3);
  }
}

function paintMusicMarks(ctx, run, foe) {
  const y = foe.y - foe.r - 24;
  if (foe.stunUntil > run.elapsed) L(ctx, "v7_moon", foe.x, y, 29);
  else if (foe.markUntil > run.elapsed && foe.marks)
    for (let i = 0; i < foe.marks; i++)
      L(ctx, "v7_note", foe.x + (i - (foe.marks - 1) * 0.5) * 14, y, 18);
}

function paintSpecialShot(ctx, shot) {
  if (shot.id === TEA.id) {
    const hot = shot.tier === SPECIAL_MAX_TIER, size = hot ? 26 : 14 + shot.tier;
    drawWeaponSprite(ctx, hot ? "v7_burst" : "v7_pearl", shot.x, shot.y, size, null,
      hot ? shot.dir - 2.08 : shot.age * 4);
  } else {
    if (shot.tier > 1)
      drawWeaponSprite(ctx, "v7_wave", shot.x, shot.y, 16, 46, shot.dir, 0.68);
    L(ctx, shot.tone === 1 ? "v7_chord" : "v7_note", shot.x, shot.y, shot.tier > 1 ? 32 : 26);
  }
}
