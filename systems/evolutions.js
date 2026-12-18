"use strict";

// 一箱只进化一把。先结算开箱前已经凑齐的配方；若没有，收下箱中最后一件材料也算。
function evolvedForm(entry) {
  return entry.evolved === true && entry.tier === MAX_TIER ? EVOLUTION_RECIPES[entry.id] : null;
}
// 同一被动可供多把武器进化，背包内已有材料比本次新开出的优先。
function recipeReady(wp, items) {
  return !wp.evolved && wp.tier === MAX_TIER && items.includes(EVOLUTION_RECIPES[wp.id]?.passive);
}
function nextEvolution(run, extra = null) {
  const ready = run.kit.find(wp => recipeReady(wp, run.items));
  if (ready || extra == null) return ready || null;
  const ids = Array.isArray(extra) ? extra : [extra];
  return run.kit.find(wp => recipeReady(wp, ids)) || null;
}

// 只在结算阶段分配一次，UI 重绘、旋屏或勾选都不会重新抽奖。
function revealChest(run) {
  const box = run.chests[0];
  if (!box || box.loot) return box;
  // 旧断点没有晋阶标记，沿用原奖池；已翻牌的不再掷骰
  const odds = box.promoted && box.source === "elite" && box.kind === "gold_chest" &&
    run.wave >= FIELD_GOLD_COMBOS.from && run.wave < FIELD_GOLD_COMBOS.until ? FIELD_GOLD_COMBOS : CHEST_COMBOS[box.kind];
  const combo = box.source === "elite" || box.source === "boss";
  const ticket = combo && !nextEvolution(run) ? run.rng() : 1;
  const count = ticket < odds.five ? 5 : ticket < odds.five + odds.three ? 3 : 1;
  box.loot = [{id:box.id, recycle:box.recycle, keep:true}];
  box.serial = run.chestSerial = (run.chestSerial || 0) + 1;
  for (let i = 1; i < count; i++) {
    const draw = rollChest(run, box.kind, box.loot);
    if (draw) box.loot.push({id:draw.id, recycle:draw.recycle, keep:true});
  }
  run.sound(box.loot.length > 1 ? "chestCombo" : "chest");
  return box;
}

function chestPayout(run, box, recycleAll = false) {
  const kept = [];
  let refund = 0, total = 0;
  for (const draw of box.loot) {
    total += draw.recycle;
    if (recycleAll || !draw.keep) refund += draw.recycle;
    else kept.push(draw.id);
  }
  return {kept, refund, total, chosen:nextEvolution(run, kept)};
}

function settleChest(run, recycleAll) {
  if (run.phase !== "chest" || !run.chests.length || run.payingChest) return;
  run.payingChest = true;
  try {
    const box = revealChest(run);
    const {kept, refund, chosen} = chestPayout(run, box, recycleAll);
    run.chests.shift();
    run.forge.charges += forgeLoot(box.kind);
    run.balance += refund;
    run.items.push(...kept);
    if (chosen) {
      chosen.evolved = true;
      run.events.emit("onLoadout", null, chosen, 0, "evolve");
      run.sound("evolve");
    }
    run.nextReward();
  } finally {
    run.payingChest = false;
  }
}

// 每三波给一份同阶合成机会。优先最高阶、同阶取前槽。不会顶掉锁定或专属商品。
// Ⅴ 阶缺材料时，下次进店优先补一件；只是货架提示，仍然要花钱买，不因刷新重复保底。
function stockEvolution(run) {
  const { first, interval, markup } = EVOLUTION_STOCK;
  const factor = 1 + W(run.wave - 1, 0, 12) * markup;
  const held = run.kit.filter(k => !k.evolved && EVOLUTION_RECIPES[k.id] && canUseWeapon(k.id,run.hero,run)).sort((a, b) => b.tier - a.tier);
  function offer(type, id, tier, price) {
    const same = e => e?.type === type && e.id === id;
    if (run.shop.some(e => same(e) && e.locked)) return;
    const open = e => e?.type === type && !e.locked && qualityOf(e) !== EXCLUSIVE;
    let slot = run.shop.findIndex(e => same(e) && open(e));
    if (slot < 0) slot = run.shop.findIndex(open);
    if (slot < 0) return;
    const old = run.shop[slot];
    // 随机出现的同名高阶商品不能被降阶；原价较低也不涨价。
    if (same(old) && old.tier > tier) return;
    const ask = Math.floor(factor * price);
    const regularPrice = Math.floor(price * shopMarkup(run.wave));
    const entry = { type, id, tier, price: same(old) && old.tier === tier ? Math.min(ask, old.price) : ask, locked:false };
    if (entry.price < regularPrice) {
      entry.regularPrice = regularPrice;
      entry.issuedWave = run.wave;
      if (run.restockPrices?.wave === run.wave)
        run.restockPrices.coupons.push({type,id,tier,price:entry.price,regularPrice,issuedWave:run.wave});
    }
    run.shop[slot] = entry;
  }
  const needs = held.find(k => k.tier === MAX_TIER && !run.items.includes(EVOLUTION_RECIPES[k.id].passive));
  if (needs) {
    const item = itemsById.get(EVOLUTION_RECIPES[needs.id].passive);
    if (item.tier <= unlockedTier(run.wave)) offer("item", item.id, item.tier, item.price);
  }
  if (run.wave < first || (run.wave - first) % interval !== 0) return;
  const copy = held.find(k => !w[k.id].exclusiveFor && k.tier < MAX_TIER && k.tier <= unlockedTier(run.wave) &&
    !held.some(other => other !== k && ct(k, other)));
  if (copy) offer("weapon", copy.id, copy.tier, _(copy));
}

function stingPower(weapon, stats) {
  return Math.max(1, Math.round(bt(weapon, stats) * EVOLUTION_RECIPES.drone.scale));
}
// 把两座炮台当作同一槽位的两个发射口。未进化仍按原来的单塔位置和牵引半径部署。
function recallTurrets(run) {
  for (const arm of run.kit) {
    if (arm.station) poolGive(run,"towers",arm.station);
    if (arm.wing) poolGive(run,"towers",arm.wing);
    arm.station = arm.wing = null;
  }
}
function deployTurret(run, arm, angle) {
  const spec = EVOLUTION_RECIPES.turret;
  const twin = !!evolvedForm(arm);
  if (arm.station && M(arm.station,run.p) <= spec.tether**2 &&
      (twin ? arm.wing && M(arm.wing,run.p) <= spec.tether**2 : !arm.wing)) return;
  // 超出牵引距离就移动已有塔体，双塔只占两个池对象。
  Object.assign(arm.station ??= poolTake(run,"towers"),Y(run,A(run.p,angle,spec.offset),22));
  if (twin) Object.assign(arm.wing ??= poolTake(run,"towers"),Y(run,A(run.p,angle+Math.PI,spec.offset),22));
  else if (arm.wing) { poolGive(run,"towers",arm.wing); arm.wing=null; }
}
function crossfireTarget(run, arm, range) {
  let best = Infinity, target = null;
  for (const foe of run.foes) {
    if (!foeReady(foe) || foe.vanish > 0) continue;
    const a = M(foe,arm.station), b = M(foe,arm.wing), limit = (range + foe.r)**2;
    if (Math.min(a,b) > limit) continue;
    // 优先可夹击的敌人；单塔射程内的敌人按最近距离排序。
    const score = Math.max(a,b) <= limit ? Math.max(a,b) : 1e9 + Math.min(a,b);
    if (score < best) { best = score; target = foe; }
  }
  return target;
}

// 同轮五弹等速到达扇面末端。首枚开始回程时整轮的去程已全结束，分伤表可原地复用。
// 命中过的弹片依然飞到折返点；只有回程才能再次击中同一目标，折光次数不重置。
function advanceFoldedVolley(run, s, dt) {
  const spec = EVOLUTION_RECIPES.scatter, prev = poolPoint(s,s);
  s.age += dt;
  if (s.returning) {
    if (!s.volley.foldedBack) { s.volley.clear(); s.volley.foldedBack = true; }
    s.dir = O(s,run.p);
  }
  const reach = s.returning ? Math.sqrt(M(s,run.p)) : s.left;
  const step = Math.min(reach, s.left, dt*s.speed);
  s.x += Math.cos(s.dir)*step;
  s.y += Math.sin(s.dir)*step;
  s.left -= step;
  if (s.pierce >= 0) {
    for (const f of foeCandidates(run,prev,s,s.r)) {
      if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
      s.hits.add(f);
      J(run,f,s,s.returning ? -26 : 20);
      if (--s.pierce < 0) break;
    }
  }
  if (s.returning) {
    if (reach <= step+1e-8) s.left = 0;
  } else if (s.left <= 1e-8) {
    s.returning = true;
    s.speed = spec.recall;
    s.left = s.reach*2 + 140; // 冲刺或传送后追不上，也不会留下一颗永久弹。
    s.hits.clear();
    s.pierce = s.initialPierce;
    s.power *= spec.factor;
    weaponFX(run,s,"v8_reflect",30,.14);
  }
}

// 两个端点同属一颗池化弹。命中检测与绘制共用坐标，旋屏时跟随世界缩放。
// 弹池原地复用敌人对象，因此命中记生命编号而非对象，新的敌人仍可触线。
function advanceFuseLine(run, line, dt) {
  const spec = EVOLUTION_RECIPES.v5_mine;
  line.age += dt;
  const t = W(dt / Math.max(1e-8,line.flight-line.age+dt),0,1);
  line.x += ((line.from.x+line.to.x)/2-line.x)*t;
  line.y += ((line.from.y+line.to.y)/2-line.y)*t;
  if (line.age+1e-8 < line.flight) return;
  for (const f of foeCandidates(run,line.from,line.to,spec.width,1)) {
    if (!foeReady(f) || !Nt(line.from,line.to,f,spec.width)) continue;
    const key = f.lifeId ?? f;
    if (line.hits.has(key)) continue;
    line.hits.add(key);
    J(run,f,line,16);
    markStatus(run,f,"slow",0,spec.slow,true,line.id);
    markStatus(run,f,"burn",line.power,spec.burn,true,line.id);
  }
  if (line.age+1e-8 < line.flight + spec.duration) return;
  const radius = w[line.id].trap.radius * (1 + run.stats.range/100);
  line.power *= spec.blast/spec.link;
  for (const end of [line.from,line.to]) {
    line.origin = end;
    for (const f of foeCandidates(run,end,end,radius,1)) {
      if (!foeReady(f) || M(end,f) > (radius + f.r)**2) continue;
      J(run,f,line,63);
      markStatus(run,f,"burn",line.power,spec.burn,true,line.id);
    }
    weaponFX(run,end,"rocket_sparks",radius*2,.28);
    weaponFX(run,end,"v4_fire",radius*1.36,.32);
  }
  run.sound("flame");
  line.left = 0;
}
function paintFuseLine(ctx, s, spec) {
  const t = Math.min(1,s.age/s.flight), lift = Math.sin(t*Math.PI)*48;
  if (t >= 1) {
    beamSprite(ctx,s.from,s.to,spec.fx,spec.width*2,.87);
    drawWeaponSprite(ctx,"v4_fire",s.x,s.y,36,38,0,.7);
  }
  for (const end of [s.from,s.to]) {
    const x = s.x + (end.x-(s.from.x+s.to.x)/2)*t;
    const y = s.y + (end.y-(s.from.y+s.to.y)/2)*t-lift;
    drawWeaponSprite(ctx,spec.art,x,y,39+3*Math.sin(s.age*18),null,0);
  }
}
const EVOLVED_CASTS = {
  scatter(run,wp,target,range,hit,spec) {
    run.sound("shot");
    const count = w.scatter.pellets, dir = O(wp,target);
    hit.volley = poolTake(run,"volley");
    hit.volley.users = 0;
    for (let k=0;k<count;k++) {
      const a = dir + (k-(count-1)/2)*spec.spread;
      const pellet = spawnShot(run,hit,wp.x,wp.y,a,spec.speed,5,range+64);
      pellet.pierce = pellet.initialPierce = run.stats.pierce;
      pellet.reach = pellet.left;
      pellet.evolved = pellet.folded = true;
    }
  },
  turret(run,wp,target,range,hit,spec) {
    // Seed 的分镜复制有自己的起点，不借用本体的部署坐标或冷却。
    const dir = O(wp,target)+Math.PI/2;
    const a = wp.station || Y(run,A(wp,dir,38),22);
    const b = wp.wing || Y(run,A(wp,dir,-38),22);
    const limit = (range+target.r)**2;
    const paired = wp.original || Math.max(M(a,target),M(b,target)) <= limit;
    for (const tower of [a,b]) {
      if (!paired && M(tower,target) > limit) continue;
      const shot = spawnShot(run,hit,tower.x,tower.y,O(tower,target),spec.speed,6,range+64);
      shot.pierce = 0;
      shot.evolved = true;
      if (paired) shot.power *= spec.factor;
      if (wp.original) weaponFX(run,tower,spec.art,37,.22);
    }
    run.sound("shot");
  },
  v5_mine(run,wp,target,range,hit,spec) {
    const a = O(run.p,target)+Math.PI/2;
    const line = spawnShot(run,hit,wp.x,wp.y,a,0,spec.width,1);
    line.evolved = line.fuseLine = true;
    line.flight = w[wp.id].trap.flight;
    line.power *= spec.link;
    line.from = Y(run,A(target,a,-spec.half),16);
    line.to = poolPoint(line,Y(run,A(target,a,spec.half),16));
    run.sound("shot");
  },
  // 贯穿狙击在 WORKSHOP_CAST.sniper 对主线与分光统一去重。
  beam(run,wp,target,range,hit) {
    WORKSHOP_CAST.sniper(run,wp,target,range,hit,w[wp.id],O(run.p,target));
  },
  v4_disc(run, wp, target, range, hit, spec) {
    const dir = O(run.p, target);
    run.sound("swish");
    const disc = spawnShot(run, hit, run.p.x, run.p.y, dir, 690, 14, range + 38);
    disc.arsenal = disc.evolved = true;
    disc.returning = false;
    disc.sourceWeapon = wp;
    const blade = spawnShot(run, hit, run.p.x, run.p.y, dir + Math.PI, 0, 19, 1);
    blade.evolved = blade.orbit = true;
    blade.duration = spec.duration;
    blade.radius = Math.min(spec.radius, range);
    blade.sourceWeapon = wp;
  },
  drone(run, wp, target, range, hit, spec) {
    run.sound("shot");
    // 每枚蜂刺独立寻敌与判暴；目标少于蜂刺时，再按距离轮一遍。
    const assigned = new Set();
    const sting = { ...hit, power: stingPower(wp, run.stats) };
    for (let i = 0; i < spec.count; ++i) {
      let victim = Tt(run.foes, run.p, range, assigned);
      if (!victim) { assigned.clear(); victim = target; }
      assigned.add(victim);
      const origin = A(wp, (i / spec.count) * $, 18);
      const bolt = spawnShot(run, sting, origin.x, origin.y, O(origin, victim), spec.speed, 6, range + 94);
      bolt.evolved = true;
      bolt.target = victim;
      bolt.pierce = run.stats.pierce;
    }
  },
};
function castEvolution(run, wp, target, range, hit) {
  const spec = evolvedForm(wp);
  if (!spec || spec.surge) return false;
  hit.color = spec.color;
  EVOLVED_CASTS[wp.id](run, wp, target, range, hit, spec);
  return true;
}

function stepOrbit(run, blade, dt) {
  const prev = qt(blade);
  blade.age += dt;
  const t = W(blade.age / blade.duration, 0, 1);
  // 甩出 → 跟身公转一周 → 收回。只砍扫过的敌弹，不会抹掉环境灾害。
  const reach = blade.radius * Math.min(1, t * 10, (1 - t) * 10);
  Object.assign(blade, A(run.p, blade.dir + $ * W((t - 0.1) / 0.8, 0, 1), reach));
  for (const foe of foeCandidates(run, prev, blade, blade.r)) {
    if (!foeReady(foe) || blade.hits.has(foe) || !Nt(prev, blade, foe, blade.r)) continue;
    blade.hits.add(foe);
    J(run, foe, blade, 80);
  }
  if (run.hostile.length) poolFilter(run, "hostile", bullet => {
    if (!Nt(prev, blade, bullet, blade.r)) return true;
    weaponFX(run, bullet, "v5_evo_fx_2", 39, 0.15);
    return false;
  });
  if (t >= 1) blade.left = 0;
}

function drawEvolvedWeapon(ctx, run, wp) {
  const spec = evolvedForm(wp);
  if (!spec || spec.surge) return false;
  if (wp.id === "turret" && wp.wing) {
    for (const tower of [wp.station,wp.wing])
      drawWeaponSprite(ctx,spec.art,tower.x,tower.y-4*wp.recoil,49,null,0);
    return true;
  }
  if (wp.id === "v4_disc" && run.shots.some(s => s.sourceWeapon === wp)) return true;
  drawWeaponSprite(ctx, spec.art, wp.x, wp.y - wp.recoil * 4, 48 + wp.recoil * 3, null,
    wp.id === "v4_disc" ? run.elapsed * 4 : wp.id === "beam" || wp.id === "scatter" ? wp.aim : 0);
  return true;
}
function drawEvolvedShot(ctx, shot) {
  const { x, y, dir, age } = shot;
  const spec = EVOLUTION_RECIPES[shot.id];
  if (shot.fuseLine) return paintFuseLine(ctx,shot,spec);
  if (shot.folded || shot.id === "turret") {
    drawWeaponSprite(ctx,shot.returning ? "v4_icebolt" : spec.fx,x,y,shot.folded ? 38 : 46,
      shot.folded ? 13 : 16,dir,shot.pierce < 0 ? .45 : 1);
    return;
  }
  if (shot.id === "drone") {
    const tail = A(shot, dir, -13);
    drawWeaponSprite(ctx, spec.fx, tail.x, tail.y, 46, 14, dir);
  } else {
    drawWeaponSprite(ctx, spec.fx, x, y, 67, 67, age * 19);
    drawWeaponSprite(ctx, spec.art, x, y, 45, 45, age * 19);
  }
}
