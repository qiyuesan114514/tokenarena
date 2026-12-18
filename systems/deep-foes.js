"use strict";
const THREAT_LABELS = {
  lob:"抛射爆弹", frost:"冰地", ember:"余火", whirlpool:"漩涡",
  firePot:"燃烧弹", shellShock:"震地", sporePot:"毒液", iceSpike:"冰柱",
  bellCore:"内圈震击", bellRim:"外圈震击", springJet:"连环水柱", thunderFork:"落雷", seedFlame:"自爆火坑",
};
// 延迟攻击只记录快照，敌人死亡归池也不会串名
function placeThreat(run,source,kind,point) {
  const d=THREAT_ZONES[kind], z=poolTake(run,"zones");
  z.kind=kind;
  z.x=point.x; z.y=point.y;
  z.r=d.radius;
  z.time=d.lead+d.life;
  z.age=0; z.from=qt(source); z.next=d.lead;
  z.damage=source.damage*d.scale;
  z.hitSource=source.hitSource || source.name;
  run.zones.push(Y(run,z,z.r*.5));
  return z;
}
function updateThreat(run,z,dt) {
  const d=THREAT_ZONES[z.kind], p=run.p;
  z.age+=dt;
  z.time-=dt;
  if(z.age+1e-8<d.lead) return;
  const distance2=M(p,z);
  const inside=distance2<=(z.r+p.r*.25)**2 && (!d.inner || distance2>=d.inner**2);
  if(!z.landed) {
    z.landed=true;
    weaponFX(run,z,z.kind==="ember"?"v4_fire":d.fx,z.r*2,.33);
    shake(run,1.4,z);
  }
  if(inside && p.dash<=0) {
    if(d.pull) {
      const dist=Math.sqrt(M(p,z))||1, n=Math.min(1,d.pull*dt/dist);
      p.x+=(z.x-p.x)*n; p.y+=(z.y-p.y)*n; Y(run,p,36);
    }
    if(d.slow && !run.noSlow && p.inv<=0) {p.chillUntil=run.elapsed+.28;p.chill=d.slow;}
  }
  if(z.age+1e-8<z.next)return;
  z.next+=.96;
  if(inside) {
    const before=p.hp;
    run.hurt(z.damage,z.hitSource,THREAT_LABELS[z.kind]);
    if(d.ignite && p.hp<before && p.hp>0) {
      p.burning=d.ignite;
      p.burnSource=z.hitSource;
      p.burnAt=run.elapsed+.86;
    }
  }
}
function drawThreat(ctx,z) {
  const d=THREAT_ZONES[z.kind], t=Math.min(1,z.age/d.lead),size=z.r*2.13;
  if(t<1) {
    if(d.missile) {
      const x=z.from.x+(z.x-z.from.x)*t, y=z.from.y+(z.y-z.from.y)*t-145*Math.sin(Math.PI*t);
      drawWeaponSprite(ctx,d.missile,x,y,58,35,O(z.from,z)+t*1.7);
    }
    drawWeaponSprite(ctx,d.fx,z.x,z.y,32+20*t,null,t*3,.78);
  } else {
    drawWeaponSprite(ctx,d.fx,z.x,z.y,size,size,z.age*1.72,Math.min(.85,z.time*2));
    if(z.kind==="sporePot")drawWeaponSprite(ctx,"poison_bubble",z.x,z.y-10,91,null,z.age*.54,.81);
  }
}
function subscribeDeepFoes(bus) {
  subscribeTideFoes(bus);
  bus.on("onSpawn",({foe})=>{
    if(!foe.move)return;
    foe.side=foe.lifeId%2?1:-1;
    foe.attack=.88;
    foe.skill=2.05;
  });
  bus.on("onKill",({run,foe})=>{
    if(foe.move==="ember" && run.phase==="fight") placeThreat(run,foe,foe.zone,foe);
  });
}
// 同帧击杀的尸体尚未归池。先扣除全部预告，再按活体总数与该种上限同时留位。
function reinforcementRoom(run,id) {
  let room=run.waveCfg.cap-run.warnings.length;
  let own=FOE_DEBUT.get(id)?.[2] ?? Infinity;
  for (const f of run.foes) if (f.hp>0) {
    room--;
    if (f.id===id) own--;
  }
  if (own!==Infinity) for (const w of run.warnings) if (w.id===id) own--;
  return Math.max(0,Math.min(room,own));
}
function hatchShoal(run,f,id,n) {
  const room=reinforcementRoom(run,id);
  for(let i=0;i<Math.min(room,n);i++)B(run,id,A(f,f.age+i*$ / n,78));
  if(room>0) weaponFX(run,f,"v4_splash",f.r*4,.42);
}
function shoalVolley(run,f,heading,count,gap,speed) {
  ot(run,f,heading,count,gap,speed);
  for(let j=run.hostile.length-count;j<run.hostile.length;j++) run.hostile[j].deep=true;
}
const TRENCH_MOVES={
  feint(run,f,dir,dist,dt) {
    if(f.attack<=0 && dist<120) { f.attack=f.interval;f.cut=.72;f.heading=dir;f.side*=-1; }
    if(f.cut>0) {f.cut-=dt;return [f.heading+f.side*.27,f.speed*1.52];}
    if(f.attack>1.2)return [dir+f.side*2.35,f.speed];
    return [dir+Math.sin(f.age*5)*.65,f.speed];
  },
  artillery(run,f,dir,dist) {
    if(dist<470 && f.attack<=0) {
      placeThreat(run,f,f.zone,run.p);
      f.attack=f.interval;
      run.sound("mortarWind");
    }
    return [dir,dist<170 ? -f.speed*.68 : dist>330 ? f.speed : 0];
  },
  blink(run,f,dir,dist,dt) {
    if(f.vanish>0) {
      f.vanish-=dt;
      if(f.vanish<=0) {
        f.x=f.blinkTo.x;
        f.y=f.blinkTo.y;
        f.blinkTo=null;
        f.attack=f.interval;
        f.reveal=.28;
        weaponFX(run,f,"v6_whirl",97,.27);
      }
      return [dir,0];
    }
    if(f.reveal>0){ f.reveal-=dt; return [dir,0]; }
    if(f.attack<=0 && dist<355) {
      f.vanish=f.windup;
      // 与螳螂虾一致，在预告时就结算位移减益，现身时直接使用锁定点。
      const p=Y(run,A(run.p,dir+f.side*.66,50),30), rate=f.moveRate??1;
      f.blinkTo={x:f.x+(p.x-f.x)*rate, y:f.y+(p.y-f.y)*rate};
      run.sound("chargeWind");
      return [dir,0];
    }
    return [dir,f.speed];
  },
  incubate(run,f,dir,dist) {
    if(f.attack<=0){hatchShoal(run,f,f.spawn,f.count);f.attack=f.interval;}
    return [dir, dist<150?-f.speed*.7:dist<245?0:f.speed];
  },
  ember(run,f,dir,dist) {
    if(f.attack<=0 && dist<210) {placeThreat(run,f,f.zone,run.p);f.attack=f.interval;}
    return [dir+Math.sin(f.age*2)*.36,f.speed];
  },
  overdrive(run,f,dir,dist) {
    if(f.skill<=0) {
      for(const g of run.foes)if(foeReady(g) && !g.boss && !g.elite && g.move!=="overdrive" && M(f,g)<f.reach**2)
        g.boostUntil=run.elapsed+.36;
      f.skill=.24;
    }
    if(f.attack<=0 && dist<425) {
      f.side*=-1;
      shoalVolley(run,f,dir+.25*f.side,4,.32,166);
      f.attack=f.interval;
    }
    return [dir+(dist<220?1.73:.32)*f.side, f.speed];
  },
  typhoon(run,f,dir,dist) {
    if(f.attack<=0 && dist<550) {
      placeThreat(run,f,f.zone,run.p);
      if(f.hp<f.max*.5)placeThreat(run,f,f.zone,A(run.p,dir,174));
      f.attack=f.interval;
    }
    if(f.skill<=0) {shoalVolley(run,f,dir,5,.31,154);f.skill=2.97;}
    return [dir+f.side*(dist<242?1.54:.12), f.speed];
  },
  devour(run,f,dir) {
    const phase=phaseForHealth(f);
    if(phase!==f.phase) {
      f.phase=phase;f.skill=.61;
      run.talk.say("enrage",run.elapsed);
      run.sound("warn");
      hatchShoal(run,f,"swift",phase+1);
    }
    if(f.attack<=0) {
      shoalVolley(run,f,dir,3+phase*2,.245,144+phase*10);
      f.attack=2.38-phase*.28;
    }
    if(f.skill<=0) {
      placeThreat(run,f,"ember",run.p);
      if(phase>1)placeThreat(run,f,"frost",A(run.p,dir+1.48,143));
      if(phase>2)placeThreat(run,f,"whirlpool",A(run.p,dir-1.48,143));
      f.skill=f.interval-phase*.39;
    }
    return [dir,f.speed*(.78+phase*.21)];
  }
};
function drawTrenchSignal(ctx,run,f) {
  if(f.move==="tideMend" && f.freeze<=0 && !(f.stunUntil>run.elapsed))
    drawWeaponSprite(ctx,"v4_heal",f.x,f.y,2*f.reach,2*f.reach,f.age*.35,.21);
  if(f.rushLeft>0)tideLine(ctx,f,f.heading+Math.PI,92,25,.84,null,"v4_trail");
  if(f.blinkTo)drawWeaponSprite(ctx,"v6_whirl",f.blinkTo.x,f.blinkTo.y,96,96,f.age*5,.9);
  if(f.boostUntil>run.elapsed)drawWeaponSprite(ctx,"v4_shock",f.x+f.r,f.y-f.r,24,null,f.age*2,.91);
  if(f.move==="overdrive")drawWeaponSprite(ctx,"v4_shock",f.x,f.y,f.reach*2,null,f.age*.9,.22);
}
