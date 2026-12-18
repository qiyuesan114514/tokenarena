"use strict";
// 复用出场信号、分桶弹幕、落区和角色受伤入口。计时器位于池化怪物上，退场即停止蓄力。
// 炮弹一旦抛出，落地由 zones 独立结算，不再持有施法者。
function subscribeTideFoes(bus) {
  bus.on("onSpawn",({foe:f})=>{
    if (f.barrier) f.shield=Math.ceil(f.max*f.barrier);
    if (f.move==="tideBurst") f.touchAt=Infinity;
  });
  bus.on("onKill",({run,foe:f})=>{
    if(f.move==="tideBurst" && run.phase==="fight")
      tideHatch(run,f,"mini",2,46);
  });
}
function tideHatch(run,f,id,count,radius) {
  const room=reinforcementRoom(run,id);
  for(let i=0;i<Math.min(room,count);i++)
    B(run,id,A(f,f.age+i*$ / count,radius));
}
function tideVisible(run,f,distance) {
  return distance <= f.reach && Math.abs(f.x-run.camera.x)<run.viewW/2-7 &&
    Math.abs(f.y-run.camera.y)<run.viewH/2-7;
}
function tideCast(run,f,dir,delay,sound="chargeWind") {
  f.heading=dir;
  f.cast=f.castSpan=delay;
  run.sound(sound);
}
function tideDone(f,dt) {
  f.cast=f.cast<=dt+1e-8?0:f.cast-dt;
  return !f.cast;
}
function tideKeep(run,f,dir,dist,range) {
  return [dir,dist>range || !tideVisible(run,f,dist) ? f.speed : dist<range*.48 ? -f.speed*.64 : 0];
}
// 起点、方向和角速度与预警共用。使用到有限射段的最近距离，不会击中延长线上的玩家。
function tideLaserContact(run,f) {
  if(f.laserHit || run.p.inv>0 || run.p.dash>0) return;
  const dx=run.p.x-f.x,dy=run.p.y-f.y;
  for(let j=0;j<f.beams;j++) {
    const angle=f.heading+j*$/f.beams;
    const c=Math.cos(angle),s=Math.sin(angle),proj=W(dx*c+dy*s,0,f.reach);
    if((dx-c*proj)**2+(dy-s*proj)**2>(run.p.r+6)**2)continue;
    f.laserHit=true;
    run.hurt(f.damage*(f.boss?.84:1),f.hitSource || f.name,f.turn===0?"十字激光":"激光扫射");
    weaponFX(run,run.p,"v8_impact",65,.22);
    return;
  }
}
function tideSweep(run,f,dir,dist,dt) {
  if(f.cast>0) {
    if(tideDone(f,dt)){
      f.laser=f.sweep;
      f.laserHit=false;
      run.sound("warn");
    }
    return [f.heading,0];
  }
  if(f.laser>0) {
    f.heading+=f.turn*Math.min(f.laser,dt)/f.sweep;
    f.laser=Math.max(0,f.laser-dt);
    tideLaserContact(run,f);
    if(!f.laser) f.skill=f.interval;
    return [f.heading,0];
  }
  if(f.skill<=0 && tideVisible(run,f,dist)) {
    f.side*=-1;
    f.beams=f.boss?4:run.danger>=7?2:1;
    f.turn=f.boss && f.phase===2 ? 0 : f.arc*f.side;
    tideCast(run,f,dir-f.turn*.5,f.windup,"sweepWind");
    return [f.heading,0];
  }
  return tideKeep(run,f,dir,dist,f.boss?265:248);
}
function tideRush(run,f,dir,dist,dt) {
  if(f.cast>0) {
    if(tideDone(f,dt)){
      f.rushLeft=f.rushTime;
      if(f.move==="tideBlink")f.touchAt=run.elapsed+1e-6;
    }
    return [f.heading,0];
  }
  if(f.rushLeft>0) {
    // 移速、攻速减益分开计。不能因为攻速减半而让冲刺距离翻倍。
    const realDt=dt/(f.attackRate||1);
    const speed=f.rushSpeed*(f.moveRate??1)*Math.min(1,f.rushLeft/realDt);
    f.rushLeft=Math.max(0,f.rushLeft-realDt);
    if(!f.rushLeft)f.attack=f.returnRush?.10:f.interval;
    return [f.heading,speed];
  }
  const blink=f.move==="tideBlink";
  if(blink && f.vanish>0) {
    f.vanish=Math.max(0,f.vanish-dt);
    if(!f.vanish) {
      f.x=f.blinkTo.x; f.y=f.blinkTo.y; f.blinkTo=null;
      f.touchAt=Infinity;
      weaponFX(run,f,"v6_whirl",99,.3);
      tideCast(run,f,O(f,run.p),.45);
    }
    return [dir,0];
  }
  if(f.attack<=0) {
    if(!tideVisible(run,f,dist)) {
      if(f.returnRush){ f.returnRush=false; f.attack=f.interval; }
      return [dir,f.speed];
    }
    if(blink) {
      f.vanish=f.windup;
      const pos=Y(run,A(run.p,dir+f.side*.86,130),f.r+15);
      const rate=f.moveRate??1;
      f.blinkTo={x:f.x+(pos.x-f.x)*rate,y:f.y+(pos.y-f.y)*rate};
      f.side*=-1;
      run.sound("chargeWind");
    } else {
      tideCast(run,f,dir,f.returnRush?.60:f.windup);
      f.returnRush=run.danger>=7 && !f.returnRush;
    }
    return [dir,0];
  }
  return [dir,f.returnRush ? 0 : f.speed];
}
Object.assign(TRENCH_MOVES,{
  tideFan(run,f,dir,dist,dt){
    if(f.cast>0) {
      if(tideDone(f,dt)){
        const count=f.burst+(run.danger>=6?2:0);
        shoalVolley(run,f,f.heading,count,f.gap,155);
        f.followUp=.32;
      }
      return [f.heading,0];
    }
    if(f.followUp>0) {
      f.followUp=Math.max(0,f.followUp-dt);
      if(!f.followUp) {
        shoalVolley(run,f,f.heading,f.burst-1+(run.danger>=6?2:0),f.gap,172);
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,265);
  },
  tideSight(run,f,dir,dist,dt){
    if(f.cast>0) {
      if(tideDone(f,dt)) {
        const n=run.danger>=6?3:1;
        ot(run,f,f.heading,n,f.gap,546);
        for(let i=run.hostile.length-n;i<run.hostile.length;i++) {
          const shot=run.hostile[i];
          shot.sniper=true;shot.r=7.5;shot.life=(f.reach-f.r*.8)/(546*(f.attackRate||1));
        }
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      tideCast(run,f,dir,f.windup,"snipeWind");
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,388);
  },
  tideLob(run,f,dir,dist,dt){
    if(f.followUp>0) {
      f.followUp=Math.max(0,f.followUp-dt);
      if(!f.followUp)placeThreat(run,f,f.zone,A(run.p,dir+f.side*Math.PI*.5,100));
    } else if(f.attack<=0 && tideVisible(run,f,dist)) {
      placeThreat(run,f,f.zone,run.p);
      if(run.danger>=6)f.followUp=.36;
      f.side*=-1; f.attack=f.interval;
      run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,319);
  },
  tideSweep,
  tidePlate(run,f,dir,dist,dt) {
    if(f.cast>0){tideDone(f,dt);return [dir,0];}
    if(f.attack<=0 && dist<f.reach) {
      tideCast(run,f,dir,f.windup);
      placeThreat(run,f,"shellShock",f);
      f.attack=f.interval;
      return [dir,0];
    }
    return [dir,f.speed];
  },
  tideRush,
  tideBlink:tideRush,
  tideMend(run,f,dir,dist) {
    if(f.attack<=0) {
      let n=0;
      for(const other of run.foes){
        if(!foeReady(other) || other.boss || other.elite || other.move===f.move || M(f,other)>f.reach**2)continue;
        other.hp=Math.min(other.max,other.hp+Math.ceil(other.max*f.healRate));
        other.shield=Math.max(other.shield||0,Math.ceil(other.max*f.giftRate));
        other.rushUntil=Math.max(other.rushUntil||0,run.elapsed+1.8);
        run.effect("foeMend",other,{radius:other.r,life:.56});
        n++;
      }
      if(n)weaponFX(run,f,"v4_heal",f.reach*1.6,.37);
      f.attack=n?f.interval:.6;
    }
    return tideKeep(run,f,dir,dist,194);
  },
  tideBurst(run,f,dir,dist,dt) {
    if(f.fuse>0){
      f.fuse=Math.max(0,f.fuse-dt);
      if(!f.fuse){
        f.hp=0;
        run.effect("pop",f,{id:f.id,dir,grade:1,radius:f.r,life:.34});
        weaponFX(run,f,"v8_burst",196,.35);
        shoalVolley(run,f,dir+Math.PI/6,6,$/6,137);
        if(dist<95+run.p.r)run.hurt(f.damage,f.hitSource || f.name,"自爆");
      }
      return [dir,0];
    }
    if(dist<=f.reach) {f.fuse=f.windup;run.sound("chargeWind");return [dir,0];}
    return [dir,f.speed];
  },
  tideNest(run,f,dir,dist,dt) {
    if(f.cast>0) {
      if(tideDone(f,dt)){
        tideHatch(run,f,"swift",1,76);
        tideHatch(run,f,"mini",1,-76);
        if(run.danger>=7)tideHatch(run,f,"v9_fan",1,142);
        weaponFX(run,f,"v4_splash",110,.44);
        f.attack=f.interval;
      }
      return [dir,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,246);
  },
  tideKing(run,f,dir,dist,dt) {
    const phase=phaseForHealth(f);
    if(phase>f.phase) {
      f.phase=phase; f.skill=.58;
      f.cast=f.laser=0;
      run.talk.say("enrage",run.elapsed);run.sound("warn");
      spawnTick(run,f.x,f.y-f.r-16,phase===2?"十字封锁":"护卫集结","#ffe59c",1.15);
      if(phase===3)f.guardIn=0;
    }
    if(phase===3 && (f.guardIn-=dt)<=0) {
      tideHatch(run,f,"v9_bulwark",run.danger>=9?3:2,127);
      f.guardIn=9.6;
    }
    if(f.attack<=0) {
      const burst=8+phase*2+(run.danger>=9?3:0);
      shoalVolley(run,f,f.age*.66,burst,$/burst,107+phase*13);
      f.attack=2.62-phase*.32;
    }
    return phase===1 ? [dir,f.speed*.88] : tideSweep(run,f,dir,dist,dt);
  }
});
function tideLine(ctx,f,angle,reach,height,opacity,view,sprite="v4_aim"){
  // 高度按 CSS 像素兜底，长轴始终为游戏内实际射程。HUD 沿相同向量避让。
  const dx = Math.cos(angle)*reach, dy = Math.sin(angle)*reach;
  if (view) {
    const min = sprite === "v8_laser" ? 9 : opacity < .5 ? 4 : 6;
    height = Math.max(height, min/view.frame.scale);
    // 实弹激光的两层贴图共用同一直线，HUD 只需采样一次。
    const lines = view.dangerLines, i = lines.length - 4;
    if (i < 0 || lines[i]!==f.x || lines[i+1]!==f.y || lines[i+2]!==dx || lines[i+3]!==dy)
      lines.push(f.x, f.y, dx, dy);
  }
  drawWeaponSprite(ctx,sprite,f.x+dx*.5,f.y+dy*.5,reach,height,angle,opacity);
}
// 警告和攻击均用同一组向量。危险线与粒子只合成项目现有透明素材。
function drawTideFoe(ctx,run,f,view) {
  if(!(f.laser>0 || f.cast>0))return;
  const t=1-f.cast/f.castSpan;
  switch(f.move) {
    case "clockBeam":
    case "solarWheel":
    case "tideKing":
    case "tideSweep":
      for(let j=0;j<f.beams;j++) {
        const angle=f.heading+j*$/f.beams;
        if(f.cast>0){
          tideLine(ctx,f,angle,f.reach,10,.7+.28*t,view);
          if(f.turn) {
            tideLine(ctx,f,angle+f.turn,f.reach,7,.35,view);
            tideLine(ctx,f,angle+f.turn*t,f.reach,5,.49,view);
          }
        } else {
          const on=f.freeze<=0 && !(f.stunUntil>run.elapsed);
          tideLine(ctx,f,angle,f.reach,17,on?.94:.3,view);
          tideLine(ctx,f,angle,f.reach,25,on?.94:.22,view,"v8_laser");
        }
      }
      break;
    case "tideSight":
    case "tideFan":{
      const count=f.move==="tideSight"?(run.danger>=6?3:1):f.burst+(run.danger>=6?2:0);
      for(let i=0;i<count;i++)
        tideLine(ctx,f,f.heading+(i-(count-1)*.5)*f.gap,f.move==="tideFan"?153:f.reach,7,.68+.3*t,view);
      break;
    }
    case "tideRush":
    case "tideBlink":
      tideLine(ctx,f,f.heading,f.rushTime*f.rushSpeed*(f.moveRate??1),15,.62+.36*t,view);break;
    case "tideNest":
      drawWeaponSprite(ctx,"v6_whirl",f.x,f.y,98+38*t,null,f.age*3,.78);break;
  }
}
