"use strict";
// 每一拍都用当前坐标重新判定。只记录方向、落点和攻击快照，不持有可能已归池的目标。
function castStroke(run, weapon, target, reach, hit) {
  const stroke = w[weapon.id].stroke;
  hit.color = stroke.color;
  const swing = weapon.swing = {
    stroke, hit, reach, dir: O(run.p, target), age: 0, next: 0,
    duration: Math.min(stroke.duration, weapon.cool * 0.92),
  };
  if (stroke.kind === "crush") swing.landing = qt(target);
  advanceStroke(run, swing, 0);
}
function advanceStroke(run, swing, dt) {
  const spec = swing.stroke;
  const progress = (swing.age + dt) / swing.duration;
  while (swing.next < spec.beats.length && progress + 1e-8 >= spec.beats[swing.next]) {
    STROKE_HITS[spec.kind](run, swing, swing.next++);
  }
}
const STROKE_HITS = {
  thrust(run, {dir, reach, hit, stroke}) {
    const tip = A(run.p, dir, reach);
    run.sound("swish");
    weaponFX(run, run.p, "v4_trail", 21, 0.15, {to:tip});
    const strong = {...hit, power:hit.power * 2};
    for (const foe of foeCandidates(run, run.p, tip, stroke.width, 2)) {
      if (!foeReady(foe) || !Nt(run.p, tip, foe, stroke.width)) continue;
      const forward = (foe.x-run.p.x)*Math.cos(dir) + (foe.y-run.p.y)*Math.sin(dir);
      if (forward >= 0) J(run, foe, forward >= reach*2/3 ? strong : hit, 98);
    }
  },
  crush(run, {reach, landing, hit, stroke}) {
    const radius = stroke.radius * reach / w[hit.id].range;
    const strike = {...hit, origin:landing}, direct = {...strike, power:hit.power*2};
    run.sound("armorBreak");
    shake(run, 2.5, landing);
    weaponFX(run, landing, "rocket_sparks", 2.2*radius, 0.29);
    weaponFX(run, landing, "v4_splash", 1.8*radius, 0.23);
    for (const foe of foeCandidates(run, landing, landing, radius, 2)) {
      const dist2 = M(landing, foe);
      if (!foeReady(foe) || dist2 > (radius+foe.r) ** 2) continue;
      J(run, foe, dist2 <= (radius*0.46) ** 2 ? direct : strike, 410);
      if (foeReady(foe)) markStatus(run, foe, "break", 0, 2);
    }
  },
};

// 贴图的刀尖朝上、戟尖朝右上、锤头朝左上，转到握柄指向角色。
const STROKE_MOUNT = {thrust:Math.PI/4, crush:2.2};
// 只有已解码的模型贴图；动作与命中使用同一进度及锁定的方向/落点。
function paintStroke(ctx, run, weapon) {
  const {id, swing:s, x, y} = weapon;
  if (!s) {
    const mount = STROKE_MOUNT[w[id].stroke.kind];
    drawWeaponSprite(ctx, weaponArtId(weapon), x, y, 46, null, mount == null ? 0 : weapon.aim + mount);
    return;
  }
  const t = W(s.age / s.duration,0,1);
  const kind = s.stroke.kind;
  if (kind === "thrust") {
    const dist = s.reach*(0.22 + 0.52*(1-smooth01((t-0.16)/0.84)));
    const tip = A(run.p,s.dir,dist);
    drawWeaponSprite(ctx,weaponArtId(weapon),tip.x,tip.y,Math.min(130,s.reach*0.64),null,s.dir+STROKE_MOUNT.thrust);
  } else if (kind === "crush") {
    const down = smooth01(t/s.stroke.beats[0]);
    const lift = (1-down)*82;
    const angle = (down-1)*1.3;
    // 锤头中心在图像中心左上约 (9,16)；命中时让它落在实际伤害中心。
    drawWeaponSprite(ctx,weaponArtId(weapon),s.landing.x+9,s.landing.y-lift+16,82,null,angle);
  }
}
