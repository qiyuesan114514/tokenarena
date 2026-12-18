"use strict";
// 试炼窗口只有一轮，具名对手使用空出来的另一轮。预告和实战查同一张表，
// 不掷新随机数，不改变第 20 波胜负条件或无尽原有的整五、整十波遭遇。
function shoalEncounter(danger,wave,trials) {
  if(wave>CLEAR_WAVE) {
    if((wave-CLEAR_WAVE)%5!==3)return null;
    const pool=V12_NAMED.filter(id=>_t[id].minDanger<=danger);
    return pool.length ? pool[Math.floor((wave-CLEAR_WAVE)/5)%pool.length] : null;
  }
  for(const id of V12_NAMED){
    const d=_t[id];
    if(d.minDanger<=danger && d.windows.includes(wave) &&
      wave===d.windows.find(n=>!trials.some(t=>t.wave===n)))return id;
  }
  return null;
}
function subscribeShoal(bus) {
  bus.on("onHit",({run,foe:f,damage,hit})=>{
    // 仅实伤直击可触发，不再调玩家攻击函数。先给锁定线，击杀/破甲/控制可避免反击。
    if(!f.reflect || !foeReady(f) || damage<=0 || !hit || hit.replay || f.breakTime>0 ||
      f.cast>0 || f.freeze>0 || f.stunUntil>run.elapsed || f.reflectAt>run.elapsed ||
      !tideVisible(run,f,Math.sqrt(M(f,run.p))))return;
    f.reflectPower=Math.min(f.damage,damage*f.reflect*((run.enemyTuning?.damage ?? 100)/100));
    f.reflectAt=run.elapsed+f.interval;
    aimVolley(run,f,O(f,run.p),1,0,f.windup,f.reach);
    weaponFX(run,f,"v8_reflect",f.r*4,.32);
  });
  bus.on("onKill",({run,foe:f})=>{
    if(run.phase!=="fight")return;
    if(f.deathZone)placeThreat(run,f,f.deathZone,f);
    if(f.deathSpawn)tideHatch(run,f,f.deathSpawn,1,40);
  });
}
// 预告与实弹调用同一组射线。左右钳会从独立发射点向锁定的交点收束。
function aimVolley(run,f,dir,n,gap,delay,length=143,focus=null){
  f.lines=n; f.spacing=gap; f.lineLength=length; f.focus=focus;
  tideCast(run,f,dir,delay);
}
function volleyRays(f,fn) {
  for(let i=0;i<f.lines;i++){
    const src=f.focus?A(f,f.heading+Math.PI/2,i?f.span:-f.span):f;
    const a=f.focus?O(src,f.focus):f.heading+(i-(f.lines-1)/2)*f.spacing;
    fn(src,a);
  }
}
function fireVolley(run,f,speed,multiplier=1){
  volleyRays(f,(src,a)=>{
    ot(run,f,a,1,0,speed);
    const bullet=run.hostile.at(-1);
    bullet.x+=src.x-f.x; bullet.y+=src.y-f.y; bullet.deep=true;
    bullet.damage*=multiplier;
  });
  f.lines=0;f.focus=null;
}
function shoalRush(run,f,dir,dist,dt){
  if(f.cast>0){
    if(tideDone(f,dt)){
      f.rushLeft=f.rushTime;
      f.spines=0;
    }
    return [f.heading,0];
  }
  if(f.rushLeft>0){
    const delta=dt/(f.attackRate||1);
    const speed=f.rushSpeed*(f.moveRate??1)*Math.min(1,f.rushLeft/delta);
    f.rushLeft=Math.max(0,f.rushLeft-delta);
    if(f.move==="wheelRush" && f.rushTime-f.rushLeft >= (f.spines+.5)*f.rushTime/3 && f.spines<3) {
      f.spines++;
      shoalVolley(run,f,f.heading,2,Math.PI,154);
    }
    return [f.heading,speed];
  }
  if(f.charging) {
    f.charging=false;
    if(f.move==="stingDash")placeThreat(run,f,"sporePot",f);
    if(f.move==="knightLeap" && !f.turned){
      f.turned=f.charging=true;
      const cross=(run.p.y-f.y)*Math.cos(f.heading)-(run.p.x-f.x)*Math.sin(f.heading);
      tideCast(run,f,f.heading+(cross>=0?1:-1)*Math.PI/2,.59);
      return [f.heading,0];
    }
    f.attack=f.interval;
  }
  if(f.attack<=0 && tideVisible(run,f,dist)) {
    f.side*=-1;f.turned=false;f.charging=true;
    tideCast(run,f,dir+f.side*(f.angle??0),f.windup);
    return [f.heading,0];
  }
  if(f.move==="skateCut" && f.attack>f.interval-.49)return [dir+f.side*1.98,f.speed];
  return [dir,f.speed];
}
function shoalBlink(run,f,dir,dist,dt){
  if(f.cast>0){
    if(tideDone(f,dt))fireVolley(run,f,179);
    return [f.heading,0];
  }
  if(f.vanish>0){
    f.vanish=Math.max(0,f.vanish-dt);
    if(!f.vanish){
      f.x=f.blinkTo.x;f.y=f.blinkTo.y;f.blinkTo=null;
      f.touchAt=run.elapsed+.42;f.attack=f.interval;
      weaponFX(run,f,"v6_whirl",101,.26);
      if(f.move==="cloakFan")aimVolley(run,f,O(f,run.p),5,f.gap,.58,176);
    }
    return [dir,0];
  }
  if(f.attack<=0 && tideVisible(run,f,dist)){
    if(f.move==="ghostWell")placeThreat(run,f,"whirlpool",f);
    f.vanish=f.windup;
    const p=Y(run,A(run.p,dir+f.side*.96,127),f.r+12),rate=f.moveRate??1;
    f.blinkTo={x:f.x+(p.x-f.x)*rate,y:f.y+(p.y-f.y)*rate};
    f.side*=-1;run.sound("chargeWind");
    return [dir,0];
  }
  return [dir,f.speed];
}
function shoalFriends(run,f){
  // 只在实际光环脉冲时查邻域。队友可能在本帧前半段移动/瞬移，不能复用上一脉冲的桶。
  invalidateFoeGrid(run);
  let weakest=null,buffed=0;
  for(const other of foeCandidates(run,f,f,f.reach,3)){
    if(!foeReady(other)||other===f||other.elite||other.boss||other.id===f.id||M(f,other)>f.reach**2)continue;
    if(f.giftRate){
      if(!other.shield && (!weakest||other.hp/other.max<weakest.hp/weakest.max))weakest=other;
      continue;
    }
    if(f.healRate){
      if(other.hp>=other.max && !(other.venomTime>0||other.burnTime>0))continue;
      other.venomTime=other.burnTime=0;
      other.hp=Math.min(other.max,other.hp+Math.ceil(other.max*f.healRate));
      run.effect("foeMend",other,{radius:other.r,life:.53});
    } else {
      other.rushUntil=Math.max(other.rushUntil||0,run.elapsed+2);
      other.boostUntil=Math.max(other.boostUntil||0,run.elapsed+2);
    }
    buffed++;
  }
  if(weakest){
    weakest.shield=Math.ceil(weakest.max*f.giftRate);
    weaponFX(run,weakest,"v4_shield",weakest.r*4,.34);buffed++;
  }
  if(buffed)weaponFX(run,f,f.healRate?"v4_heal":f.giftRate?"v4_shield":"v4_haste",f.reach*1.9,.4);
  return buffed;
}
function shoalSupport(run,f,dir,dist){
  if(f.attack<=0)f.attack=shoalFriends(run,f)?f.interval:.58;
  return tideKeep(run,f,dir,dist,186);
}
// 先快照锁定点，再依次投放；各段都有独立的完整落点提示，不会跟踪玩家。
function shoalGround(run,f,dir,dist,dt){
  if(f.chain>0){
    f.delay-=dt;
    if(f.delay<=0){
      if(f.move==="forkStorm"){
        for(const side of [-1,1])placeThreat(run,f,"thunderFork",A(f.ground,f.heading+side*.94,126));
      } else placeThreat(run,f,"springJet",A(f.ground,f.heading,(f.burst-f.chain)*103));
      f.delay=.4; f.chain--;
      if(!f.chain)f.ground=null;
    }
  }else if(f.attack<=0 && tideVisible(run,f,dist)){
    f.attack=f.interval;f.heading=dir;run.sound("mortarWind");
    if(f.move==="iceWall"){
      for(let i=-1;i<=1;i++)placeThreat(run,f,"iceSpike",A(run.p,dir+Math.PI/2,i*113));
    }else{
      f.ground=qt(run.p);
      const storm=f.move==="forkStorm";
      placeThreat(run,f,storm?"thunderFork":"springJet",f.ground);
      f.chain=storm?1:f.burst-1;f.delay=storm?.65:.4;
    }
  }
  return tideKeep(run,f,dir,dist,263);
}
function shoalBeam(run,f,dir,dist,dt) {
  if(f.cast>0){
    if(tideDone(f,dt)){f.laser=f.sweep;f.laserHit=false;run.sound("warn");}
    return [f.heading,0];
  }
  if(f.laser>0){
    f.laser=Math.max(0,f.laser-dt);
    const t=1-f.laser/f.sweep;
    const progress=f.boss?t:Math.min(1,t/.42,(1-t)/.42);
    f.heading=f.startAngle+f.turn*progress;
    tideLaserContact(run,f);
    if(!f.laser)f.skill=f.interval;
    return [f.heading,0];
  }
  if(f.skill<=0 && tideVisible(run,f,dist)) {
    f.beams=f.boss?f.phase+1:3;
    f.turn=f.arc*f.side;
    if(!f.boss)f.side*=-1;
    f.startAngle=dir-f.turn*.5;
    tideCast(run,f,f.startAngle,f.windup,"sweepWind");
    return [f.heading,0];
  }
  return tideKeep(run,f,dir,dist,229);
}
function shoalStage(run,f) {
  const stage=phaseForHealth(f);
  if(stage<=f.phase)return;
  f.phase=stage;f.skill=.68;f.attack=.51;f.cast=f.laser=0;
  f.side*=-1;
  run.talk.say("enrage",run.elapsed);run.sound("warn");
  weaponFX(run,f,"v8_clang",f.r*3.4,.39);
  if(f.move==="sandFort"){
    tideHatch(run,f,"shell",stage,115);
    if(stage===3)f.shield=Math.ceil(f.max*f.barrier);
  }
}
Object.assign(TRENCH_MOVES,{
  skateCut:shoalRush,stingDash:shoalRush,wheelRush:shoalRush,knightLeap:shoalRush,
  ghostWell:shoalBlink,cloakFan:shoalBlink,wardGift:shoalSupport,saltMend:shoalSupport,
  iceWall:shoalGround,geyserTrain:shoalGround,forkStorm:shoalGround,clockBeam:shoalBeam,
  foldFan(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        fireVolley(run,f,f.center?304:157);
        if(f.center){f.attack=f.interval;f.center=false;}
        else {f.center=true;aimVolley(run,f,f.heading,1,0,.5,218);}
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,4,f.gap,f.windup);
    return tideKeep(run,f,dir,dist,275);
  },
  doubleSpiral(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        fireVolley(run,f,132);
        if(--f.rounds>0)aimVolley(run,f,f.heading+f.side*f.gap,2,Math.PI,.22,89);
        else f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      f.rounds=f.burst; f.side*=-1;
      aimVolley(run,f,dir+Math.PI/2,2,Math.PI,f.windup);
    }
    return tideKeep(run,f,dir,dist,239);
  },
  toxicArc(run,f,dir,dist){
    if(f.attack<=0 && tideVisible(run,f,dist)){
      placeThreat(run,f,f.zone,run.p);
      f.attack=f.interval;run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,309);
  },
  mirrorShell(run,f,dir,dist,dt){
    if(f.cast>0){
      if(f.breakTime>0){f.cast=f.lines=0;}
      else if(tideDone(f,dt))fireVolley(run,f,242,f.reflectPower/f.damage);
      return [f.heading,0];
    }
    return [dir,f.speed];
  },
  toll(run,f,dir,dist){
    if(f.attack<=0 && dist<f.reach){
      placeThreat(run,f,"bellCore",f);placeThreat(run,f,"bellRim",f);
      f.attack=f.interval;run.sound("chargeWind");
    }
    return [dir,f.attack>f.interval-2?0:f.speed];
  },
  sporeNest(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        tideHatch(run,f,f.spawn,f.count,82);
        weaponFX(run,f,"v4_splash",111,.36);
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))tideCast(run,f,dir,f.windup);
    return tideKeep(run,f,dir,dist,264);
  },
  gateLock(run,f,dir,dist,dt){
    if(f.cast>0){
      if(!f.shield){f.cast=f.lines=0;f.attack=f.interval;}
      else if(tideDone(f,dt)){fireVolley(run,f,212);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      if(f.firstRaise)f.shield=Math.max(f.shield,Math.ceil(f.max*f.barrier));
      f.firstRaise=true;
      if(f.shield)aimVolley(run,f,dir,4,f.gap,f.windup,170);
      else f.attack=f.interval;
    }
    return [dir,f.speed];
  },
  crossClaws(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){fireVolley(run,f,339);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,2,0,f.windup,f.reach,qt(run.p));
    return tideKeep(run,f,dir,dist,290);
  },
  seedMine(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        f.hp=0;weaponFX(run,f,"v8_burst",195,.32);
        const z=placeThreat(run,f,"seedFlame",f);
        // 扎根时的红圈就是预告；自爆后仅留下独立的池化余火，抢先击败则不爆。
        z.age=z.next=THREAT_ZONES[z.kind].lead;z.time=THREAT_ZONES[z.kind].life;
      }
      return [f.heading,0];
    }
    if(dist<f.reach){
      f.touchAt=Infinity;
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return [dir,f.speed];
  },
  drumRoll(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){shoalFriends(run,f);fireVolley(run,f,143);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,8,$/8,f.windup,103);
    return [dir,f.speed];
  },
  hydraHeads(run,f,dir,dist){
    shoalStage(run,f);
    if(f.attack<=0 && tideVisible(run,f,dist)){
      shoalVolley(run,f,dir,1+f.phase*2,.26,138+f.phase*10);
      f.attack=3.2-f.phase*.39;
    }
    if(f.skill<=0 && tideVisible(run,f,dist)){
      f.hot=!f.hot;
      placeThreat(run,f,f.hot?"ember":"sporePot",run.p);
      if(f.phase>=2)placeThreat(run,f,"iceSpike",A(run.p,dir+1.56,124));
      if(f.phase>=3)placeThreat(run,f,f.hot?"sporePot":"ember",A(run.p,dir-1.56,124));
      f.skill=f.interval;run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,230);
  },
  sandFort(run,f,dir,dist){
    shoalStage(run,f);
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      f.lob=!f.lob;
      if(f.lob)for(let j=0;j<f.phase;j++)placeThreat(run,f,"lob",A(run.p,dir+1.57,(j-(f.phase-1)/2)*129));
      else {
        const n=6+2*f.phase;
        shoalVolley(run,f,f.age,n,$/n,137);
        if(f.phase===3)placeThreat(run,f,"bellRim",f);
      }
      f.attack=f.interval*.49;
    }
    return tideKeep(run,f,dir,dist,172);
  },
  solarWheel(run,f,dir,dist,dt){
    shoalStage(run,f);
    if(f.phase===3 && f.attack<=0 && tideVisible(run,f,dist)){
      placeThreat(run,f,"whirlpool",run.p);
      shoalVolley(run,f,f.age,9,$/9,131);
      f.attack=5.9;
    }
    return shoalBeam(run,f,dir,dist,dt);
  }
});
function drawShoalSignal(ctx,run,f,view){
  if(f.cast>0 && f.lines) {
    const alpha=.58+.4*(1-f.cast/f.castSpan);
    volleyRays(f,(src,a)=>tideLine(ctx,src,a,f.lineLength,8,alpha,view));
  }else if(f.cast>0 && f.rushSpeed){
    tideLine(ctx,f,f.heading,f.rushSpeed*f.rushTime*(f.moveRate??1),14,.86,view);
  }else if(f.cast>0 && f.move==="sporeNest"){
    drawWeaponSprite(ctx,"v6_whirl",f.x,f.y,112,null,f.age*3,.85);
  }else if(f.cast>0 && f.move==="seedMine"){
    const d=THREAT_ZONES.seedFlame;
    drawWeaponSprite(ctx,d.mark,f.x,f.y,d.radius*2.13,null,0,.73+.24*(1-f.cast/f.castSpan));
  }else if(f.sweep){
    drawTideFoe(ctx,run,f,view);
  }
}
