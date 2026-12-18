"use strict";

// 持续范围绘在地面，敌人状态跟随精灵，短效只消费对象池中的快照。
function paintSignatureGround(ctx, run, reduced, preview) {
  if (preview && !run.tea) {
    const arm = run.kit.find(s => s.id === "v8_bun");
    if (arm) {
      const stage = BUN_STAGES[Math.min(arm.tier,w[arm.id].skillCap) - 1];
      const size = stage.radius * 2 * (1 + run.stats.range / 100);
      drawWeaponSprite(ctx,"v7_aim",preview.x,preview.y,size,size,0,.92);
      drawWeaponSprite(ctx,"v8_bun",preview.x,preview.y,38,null,0,.93);
    }
  } else if (run.bunAim) {
    const aim = run.bunAim;
    drawWeaponSprite(ctx, "v8_bun", aim.x, aim.y, 32, null, 0, .66);
  }
  for (const f of run.sauce || []) {
    const alpha = Math.min(.64, (f.life - f.age)*1.4);
    drawWeaponSprite(ctx, "v8_sauce", f.x, f.y, f.r*2, f.r*2, 0, alpha);
    if (f.stage.burn) drawWeaponSprite(ctx, "v8_quake", f.x, f.y, f.r*2, f.r*2, 0, alpha*.84);
    if (f.stage.regen && M(run.p, f) < f.r**2) drawWeaponSprite(ctx, "v8_guard", run.p.x, run.p.y+22, 74, 34, 0, .8);
  }
  if (!run.signature) return;
  const stage = signatureStage(run), p = run.p;
  if (stage?.sleep)
    drawWeaponSprite(ctx, "v8_mist", p.x, p.y, stage.radius*2, stage.radius*2, reduced ? 0 : run.elapsed*.3, .6);
  if (stage?.mods && stage.power && p.moving) {
    const dir = p.runDir*Math.PI/4, tail = A(p, dir, -46);
    drawWeaponSprite(ctx, "v8_jet", tail.x, tail.y+17, reduced ? 76 : 81+9*Math.sin(run.elapsed*40), 34, dir, .91);
  }
}
function paintSignatureMark(ctx, run, f, reduced) {
  if (f.arrival > 0) return;
  if (f.moveRate) {
    const max = f.moveRate === .01;
    const phase = reduced ? 0 : Math.floor(run.elapsed * (max ? 1 : 7));
    drawWeaponSprite(ctx, "v8_spinner", f.x, f.y-f.r-16, max ? 29 : 19, null, phase*Math.PI/4, max ? 1 : .77);
    if (max && (reduced || (Math.floor(run.elapsed*6)+f.lifeId)%3 === 0))
      drawWeaponSprite(ctx, "v8_glitch", f.x, f.y, f.r*3.8, null, 0, .73);
  }
  if (f.stunUntil > run.elapsed)
    drawWeaponSprite(ctx, f.asleep ? "v8_nap" : "v8_stun", f.x, f.y-f.r-15, 32, null, 0, .96);
}
function paintSignatureActor(ctx, run, reduced) {
  const p = run.p, state = run.signature;
  if (!state) return;
  if (state.dreamUntil > run.elapsed) drawWeaponSprite(ctx, "v8_dream", p.x, p.y, 102, null, 0, .73);
  const stage = signatureStage(run);
  if (stage?.guard) {
    const dt = run.elapsed - state.bounceAt;
    const wave = !reduced && dt < .32 ? Math.sin(dt*28)*(1-dt/.32)*.23 : 0;
    const size = stage.radius*2;
    drawWeaponSprite(ctx, "v8_elastic", p.x, p.y+4, size*(1+wave), size*(1-wave), 0,
      state.guardAt > run.elapsed ? .24 : .83);
  }
  for (const a of run.herd || []) {
    const lift = reduced ? 0 : 24 * Math.abs(Math.sin(a.age*10 + a.phase));
    ctx.save();
    ctx.translate(a.x, a.y-lift);
    if (a.vx < 0) ctx.scale(-1, 1);
    drawWeaponSprite(ctx, "v8_alpaca", 0, 0, a.dream ? 52 : 46, null, -.08, Math.min(.95, (a.life-a.age)*5));
    ctx.restore();
  }
}
function paintBellySlam(ctx, run) {
  const age = run.elapsed - run.signature.growAt;
  if (age >= SIGNATURE_TIMING.belly.grow) return;
  const k = Math.min(1, age/.24, (SIGNATURE_TIMING.belly.grow-age)*3);
  const lift = age < .31 ? Math.sin(Math.PI*age/.31)*54 : 0;
  const squash = age >= .31 ? Math.max(0, .26-(age-.31)*2.3) : 0;
  ctx.translate(0, 35-lift);
  ctx.scale(1+k*.72+squash, 1+k*.72-squash);
  ctx.translate(0, -35);
}
function drawSignatureProjectile(ctx, shot) {
  if (shot.signature === "bun") {
    if (shot.age < 0) return;
    const t = shot.age/shot.flight, size = shot.stage.regen ? 74 : 41;
    const x = shot.x+(shot.to.x-shot.x)*t, y = shot.y+(shot.to.y-shot.y)*t;
    St(ctx, x, y, size*.4);
    drawWeaponSprite(ctx, "v8_steam", x, y-Math.sin(t*Math.PI)*SIGNATURE_TIMING.bun.height-size*.58,
      size*.85, null, 0, .8);
    drawWeaponSprite(ctx, payloadArtId(shot), x, y-Math.sin(t*Math.PI)*SIGNATURE_TIMING.bun.height,
      size, null, 1.5*t-.75);
    return;
  }
  const spec = SIGNATURE_SHOTS[shot.signature];
  drawWeaponSprite(ctx, spec.sprite, shot.x, shot.y, spec.size, null,
    shot.dir + (shot.signature === "crumb" ? shot.age*10 : 0));
}
function drawBakery(ctx, run, arm) {
  const art = weaponArtId(arm);
  if (arm.id === "v8_bun") return drawWeaponSprite(ctx, art, arm.x, arm.y-6*arm.recoil, 41);
  const s = arm.swing, giant = arm.tier >= w[arm.id].skillCap;
  if (!s) return drawWeaponSprite(ctx, art, arm.x, arm.y, giant ? 77 : 49, null, arm.aim + Math.PI/4);
  const t = s.age/s.duration;
  const angle = s.dir + (s.heavy ? -.48*(1-t) : (2*t-1)*s.stage.arc);
  const reach = s.radius * (s.heavy ? .72+.28*Math.sin(t*Math.PI) : 1);
  const point = A(run.p, angle, reach*.53);
  drawWeaponSprite(ctx, art, point.x, point.y, reach*.76, null, angle + Math.PI/4);
}
function paintSignatureFX(ctx, fx) {
  const t = fx.age/fx.life, fade = 1-t*t;
  if (fx.kind === "prismFrame") {
    drawWeaponSprite(ctx, "v8_frame", fx.x, fx.y, fx.size, fx.size, 0, fade);
    drawWeaponSprite(ctx, "v8_laser", fx.x, fx.y+(t-.5)*fx.size, fx.size, 17, 0, fade);
  } else if (fx.kind === "echoWave") {
    drawWeaponSprite(ctx, "v8_echo", fx.x+(t-.5)*fx.width*1.6, fx.y, fx.width*.88, fx.height, 0, .59*fade);
  } else {
    // 吐息原图的尖端朝左。以嘴部为圆心，将三股火焰铺满实际扇角。
    const reach = fx.reach * Math.min(1, .5+t*2.3);
    for (let i=-1; i<=1; i++) {
      const dir = fx.dir + i*fx.arc*.6;
      const mid = A(fx, dir, reach*.52);
      drawWeaponSprite(ctx, "v8_breath", mid.x, mid.y, reach, reach*Math.sin(fx.arc)*.96, dir, .7*fade);
    }
  }
}
