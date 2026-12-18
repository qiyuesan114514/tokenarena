"use strict";
// 一局只建一次，法则本身跨波保留。事件总线于本局结束随 Ue 回收。
function createArcana(bus) {
  const a = { owned:new Set(), picked:new Set(), offer:null, kills:0, contacts:new Set() };
  bus.on("onWaveStart", () => {
    a.offer = null;
    a.pending = a.trail = false;
    a.distance = a.still = a.excess = a.nextBurst = a.nextHeal = a.wardAt = 0;
    a.fire = true;
    a.contacts.clear();
  });
  bus.on("onWaveEnd", () => { a.offer = null; a.contacts.clear(); });
  bus.on("onHit", arcanaHit);
  bus.on("onKill", arcanaKill);
  // 末次跳伤可能恰好把时长耗尽。死亡同帧也要让传火识别这次异常。
  bus.on("onStatusTick", ({foe, kind}) => {
    if (!a.owned.has("fever") || !(foe?.hp <= 1e-8)) return;
    if (kind === "burn") foe.burnDeath = true;
    if (kind === "venom" || kind === "poisonField") foe.venomDeath = true;
  });
  bus.on("onDash", ({run}) => {
    if (!a.owned.has("flare") || run.phase !== "fight") return;
    a.trail = true;
    arcanaPulse(run, run.p, ARCANA.flare, "burn", ARCANA.flare.burn, "v4_fire");
  });
  bus.on("onGuard", ({run}) => {
    if (!a.owned.has("ward") || run.p.inv > 0 || run.elapsed + 1e-8 < a.wardAt) return;
    const d = ARCANA.ward;
    a.wardAt = run.elapsed + d.cooldown;
    run.p.inv = d.grace;
    weaponFX(run, run.p, d.art, 115, .44);
    spawnTick(run, run.p.x, run.p.y - 43, "格挡", d.color, .65);
    run.sound("shieldBlock");
  });
  return a;
}

// 完整场地绘制好后才抽牌；重绘、旋转和暂停不会重新洗牌或加一张。
function offerArcana(run) {
  const a = run.arcana;
  if (run.phase !== "fight" || !ARCANA_WAVES.includes(run.wave) || a.picked.has(run.wave)) return null;
  if (a.offer) return a.offer;
  const pool = Object.keys(ARCANA).filter(id => !a.owned.has(id));
  // 三张里至少有一张不挑武器与属性的通用牌。
  const guaranteed = pool.filter(id => ["charge","flare","ward","anchor","harvest"].includes(id));
  const first = guaranteed[Math.min(guaranteed.length-1, Math.floor(run.rng()*guaranteed.length))];
  pool.splice(pool.indexOf(first),1);
  const hand = [first];
  for (let i=1; i<3; i++) {
    const ix = Math.min(pool.length - 1, Math.floor(run.rng()*pool.length));
    const [id] = pool.splice(ix,1);
    // 向随机槽位插入，使通用卡并非固定在左侧。
    hand.splice(Math.floor(run.rng() * (i+1)), 0, id);
  }
  a.offerWave = run.wave;
  return a.offer = Object.freeze(hand);
}
function chooseArcana(run, index) {
  const a = run.arcana, wave = run.wave;
  if (run.phase !== "fight" || !Number.isInteger(index) || !a.offer || a.offerWave !== wave ||
      a.picked.has(wave) || !a.offer[index] || a.owned.has(a.offer[index])) return false;
  const id = a.offer[index], d = ARCANA[id];
  a.picked.add(wave);
  a.owned.add(id);
  a.offer = null;
  weaponFX(run, run.p, d.art, 116, .48);
  run.sound("chip");
  return true;
}

function arcanaPower(run, d) {
  return Math.max(1, Math.round((d.power + run.wave*d.growth) * (1 + run.stats.damage/100)));
}
// 法则的二次伤害经过常规护盾、护甲和死亡流程，不再递归暴击、吸血或弹射。
function arcanaDamage(run, foe, power, d) {
  const damage = foeDamage(run, foe, power, {direct:true});
  if (damage <= 0) return;
  foe.hp = Math.max(0, foe.hp - damage);
  foe.flash = .096;
  spawnTick(run, foe.x+5, foe.y-12, Math.round(damage), d.color, .48);
  if (foe.hp <= 0) run.kill(foe);
}
function arcanaPulse(run, point, d, kind, seconds, sprite, cleared=false) {
  const power = arcanaPower(run,d);
  // 同一次命中用一张实效贴图，不再叠扩散光圈和卡名，没打到也没清弹就不播
  let shown = false;
  for (const foe of foeCandidates(run,point,point,d.radius,3)) {
    if (!foeReady(foe) || M(foe,point) > (foe.r+d.radius)**2) continue;
    if (!shown) {
      weaponFX(run, point, sprite, d.radius*2.05, .32, {opacity:.71});
      if (d.knock) shake(run,1.8,point);
      run.sound("shock");
      shown = true;
    }
    arcanaDamage(run, foe, power, d);
    if (!foeReady(foe)) continue;
    if (kind) markStatus(run,foe,kind,power,seconds,false,null);
    if (d.knock) {
      const dir = O(point,foe), k = d.knock * (foe.staged ? .04 : 1);
      foe.kx += k*Math.cos(dir); foe.ky += k*Math.sin(dir);
    }
  }
  if (cleared && !shown) weaponFX(run,point,sprite,d.radius*2,.25,{opacity:.5});
}
function arcanaHit({run, foe, hit, damage, crit}) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0) || !(damage > 0)) return;
  if (crit && a.owned.has("tides") && run.elapsed + 1e-8 >= a.nextBurst) {
    // onHit 正在遍历弹道与敌人；仅存归一化坐标，下一逻辑步再爆发。
    a.pending = true;
    a.cx = foe.x/run.w; a.cy = foe.y/run.h;
    a.nextBurst = run.elapsed + ARCANA.tides.cooldown;
  }
  if (!a.owned.has("bounce") || !(hit?.speed > 0) || hit.ricocheted ||
      hit[POOL_OWNER] !== run.pools.shots || !hit.hits) return;
  hit.ricocheted = true;
  const d = ARCANA.bounce;
  a.contacts.add(foe);
  const next = Tt(run.foes, foe, d.range, a.contacts);
  a.contacts.clear();
  if (!next) return;
  // 不挪用原弹的穿透次数与散射分伤表。池化追弹只弹一次，不重新走 onHit。
  const shot = spawnShot(run, {id:"arcana_bounce", color:d.color, power:damage*d.factor},
    foe.x, foe.y, O(foe,next), 780, 6, d.range+60);
  shot.target = next;
  shot.targetLife = next.lifeId;
  shot.hits.add(foe);
  weaponFX(run, foe, "v8_reflect", 54, .22);
}
function advanceArcanaBounce(run, shot, dt) {
  const from = poolPoint(shot, shot);
  shot.age += dt;
  if (foeReady(shot.target) && shot.target.lifeId === shot.targetLife)
    shot.dir = O(shot, shot.target);
  const distance = Math.min(shot.left, shot.speed*dt);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir)*distance; shot.y += Math.sin(shot.dir)*distance;
  for (const foe of foeCandidates(run, from, shot, shot.r)) {
    if (shot.hits.has(foe) || !foeReady(foe) || !Nt(from, shot, foe, shot.r)) continue;
    arcanaDamage(run, foe, shot.power, ARCANA.bounce);
    weaponFX(run, foe, "v8_impact", 51, .24);
    shot.left = 0;
    break;
  }
}
function arcanaKill({run, foe}) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0)) return;
  if (a.owned.has("harvest") && ++a.kills >= ARCANA.harvest.amount) {
    const d = ARCANA.harvest;
    a.kills -= d.amount;
    run.heal(d.healing);
    run.p.cd = Math.max(0,run.p.cd-d.dash);
  }
  if (!a.owned.has("fever")) return;
  const poison = foe.venomTime > 0 || foe.venomDeath || foe.mistUntil > run.elapsed;
  const fire = foe.burnTime > 0 || foe.burnDeath;
  const ice = foe.freeze > 0;
  const slow = foe.slowTime > 0 || foe.chillTime > 0 || foe.riceTime > 0 || foe.sealTime > 0 ||
    foe.poisonSlowUntil > run.elapsed || foe.auraUntil > run.elapsed || foe.teaUntil > run.elapsed;
  const shock = foe.shockTime > 0, armor = foe.breakTime > 0;
  if (!poison && !fire && !ice && !slow && !shock && !armor) return;
  const d = ARCANA.fever, power = arcanaPower(run,d);
  // 死亡可由弹道、区域技或传染跳伤触发；独用第 5 个缓冲，不覆盖外层遍历。
  const nearby = run.foes.length > 36 ? foeCandidates(run,foe,foe,d.radius,4) : run.foes;
  for (const f of nearby) {
    if (!foeReady(f) || M(foe,f) > (d.radius+f.r)**2) continue;
    if (poison) markStatus(run,f,"venom",power,d.seconds,false,null);
    if (fire) markStatus(run,f,"burn",power,d.seconds,false,null);
    if (ice) markStatus(run,f,"freeze",0,d.freeze,false,null);
    if (slow) markStatus(run,f,"slow",0,d.seconds,false,null);
    if (shock) markStatus(run,f,"shock",0,d.seconds,false,null);
    if (armor) markStatus(run,f,"break",0,d.seconds,false,null);
  }
}

function captureExcess(run, value) {
  if (run.phase !== "fight" || !run.arcana.owned.has("overflow") || value <= 0 || run.p.hp <= 0) return;
  run.arcana.excess += Math.max(0, value - Math.max(0, run.stats.hp-run.p.hp));
}
function arcanaStep(run, dt, distance) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0)) return;
  if (a.pending) {
    const d = ARCANA.tides;
    a.pending = false;
    arcanaPulse(run, {x:a.cx*run.w, y:a.cy*run.h}, d, a.fire?"burn":"freeze",
      a.fire?d.burn:d.freeze,a.fire?"v4_fire":"v5_frost_burst");
    a.fire = !a.fire;
  }
  if (a.trail && run.p.dash <= 0) {
    a.trail = false;
    arcanaPulse(run,run.p,ARCANA.flare,"burn",ARCANA.flare.burn,"v4_fire");
  }
  const heal = ARCANA.overflow;
  if (a.excess + 1e-8 >= heal.amount && run.elapsed + 1e-8 >= a.nextHeal) {
    a.excess = Math.max(0, a.excess-heal.amount);
    a.nextHeal = run.elapsed + heal.cooldown;
    arcanaPulse(run,run.p,heal,null,0,"v8_wave");
  }
  if (a.owned.has("anchor")) {
    const d = ARCANA.anchor;
    a.still = distance > .001 ? 0 : a.still + dt;
    if (a.still + 1e-8 >= d.cooldown) {
      a.still -= d.cooldown;
      const before = run.hostile.length;
      poolFilter(run,"hostile", b=>M(run.p,b) > (d.radius+b.r)**2);
      arcanaPulse(run,run.p,d,"break",d.seconds,"v8_quake",run.hostile.length<before);
    }
  }
  if (a.owned.has("charge")) {
    const d = ARCANA.charge;
    a.distance = Math.min(d.distance,a.distance+distance);
    if (a.distance + 1e-8 < d.distance) return;
    let from = run.p;
    for (let i=0; i<d.jumps; i++) {
      const foe = Tt(run.foes,from,i===0?d.reach:d.hop,a.contacts);
      if (!foe) break;
      if (i===0) { a.distance = 0; run.sound("shock"); }
      a.contacts.add(foe);
      run.effect("arc",from,{to:qt(foe), color:d.color,life:.22});
      weaponFX(run,foe,"v4_shock",58,.26);
      arcanaDamage(run,foe,arcanaPower(run,d),d);
      if (foeReady(foe)) markStatus(run,foe,"shock",0,d.seconds,false,null);
      from = foe;
    }
    a.contacts.clear();
  }
}


function arcanaSource(run,id) {
  const names = [], slotIds = [], art = [];
  const add = (name,sprite) => { names.push(name); art.push(sprite); };
  const hero = run.hero.id, tier = specialTier(run), s = run.stats;
  const universal = {
    ward:"通用 · 自动格挡", anchor:"通用 · 站定生效", charge:"通用 · 走位蓄电",
    flare:"通用 · 冲刺生效", harvest:"通用 · 击杀累计",
  };
  if (universal[id]) return {names,slotIds,art,note:universal[id]};
  const special = {
    bounce: {qwen:"奶茶珍珠",kimi:"钢琴音符",naibao:tier===4 && "肚皮火球"},
    fever: {qwen:"茶渍",kimi:tier>=3 && "共鸣",dragon_girl:"冲刺",jiqi_cat:"基米",
      naibao:"金焰",muse:"云雾",minimax:tier===4 && "拍板"},
    overflow: {tide:"冲刺",claude:"裁决",muse:tier===4 && "梦游"},
  }[id]?.[hero];
  if (special) add(special,specialItems.get(run.special?.id)?.icon || hero);
  run.kit.forEach((wp,index)=>{
    const d = w[wp.id], evo = evolvedForm(wp);
    const ok = id === "bounce" ? ARCANA_SHOT_IDS.has(wp.id) || wp.id==="v8_bread" && wp.tier>=4
      : id === "tides" ? s.crit > 0 || wp.id==="v13_revolver" || wp.id==="knife" || wp.id==="ban_seal" && wp.tier>=SEAL_REVIEW_TIER
      : id === "overflow" ? s.leech>0 || wp.id==="v13_blood" || wp.id==="v8_bun" || evo?.surge?.heal ||
          V4_LINKS.some(pair=>pair[4]==="heal" && pair.slice(0,2).includes(d.tag) && linkActive(run,pair))
      : id === "fever" && (s.slow>0 || run.counts[d.tag]>=2 || V4_AFFIX[wp.affix]?.kind ||
          evo?.surge?.kind || wp.id==="v8_bread" && wp.tier>=4 ||
          wp.id!=="v8_bread" && d.traits.some(k=>["中毒","灼烧","感电","减速","冻结","破甲"].includes(k)));
    if (ok) {
      slotIds.push(index);
      add(weaponDisplayName(wp),weaponArtId(wp));
    }
  });
  let note = names.length ? names.length===1 ? names[0] : "适配" : "";
  if (id==="tides" && s.crit>0) note = "暴击 "+Math.round(s.crit)+"%";
  if (id==="overflow" && s.regen>0 && !names.length) note = "再生 "+Number(s.regen.toFixed(1))+"/秒";
  if (id==="overflow" && !note && run.arcana.owned.has("harvest")) note="潮生回血";
  if (id==="fever" && !note && ["tides","charge","flare","anchor"].some(k=>run.arcana.owned.has(k)))
    note = "已选法则可挂异常";
  const missing = !note;
  note ||= {bounce:"缺飞弹 · 可补无人机",fever:"可补冰霜折射镜",tides:"需暴击率",overflow:"可补生命再生"}[id];
  return {names,slotIds,art,note,missing};
}
