"use strict";
// 扩展武器只调度动作。伤害、暴击、反应、掉落统一经过 J 与事件总线。
function nearbyArc(run,point,reach,angle,halfArc,fn) {
  const cutoff=Math.cos(halfArc);
  for(const foe of foeCandidates(run,point,point,reach,2)) {
    if(foeReady(foe) && M(point,foe)<=(reach+foe.r)**2 &&
      Math.cos(O(point,foe)-angle)>=cutoff) fn(foe);
  }
}
function pierceRay(run,from,dir,range,width,hit,sprite) {
  const end=A(from,dir,range);
  weaponFX(run,from,sprite,width*3,.21,{to:end});
  for(const f of foeCandidates(run,from,end,width,2))
    if(foeReady(f) && Nt(from,end,f,width)) J(run,f,hit,42);
}
function castDeepArm(run,wp,target,range,hit) {
  const def=DEEP_ARMS[wp.id];
  if (!def) return false;
  hit.color=def.color;
  run.sound(def.cue);
  const dir=O(run.p,target);
  const action=DEEP_CASTS[def.action];
  if(action) action(run,wp,target,range,hit,def,dir);
  else {
    const s=spawnShot(run,hit,run.p.x,run.p.y,dir,def.speed||0,10,1);
    s.deep=def.action;
    s.sourceWeapon=wp;
    s.reach=range;
    s.count=0;
    s.next=0;
    s.interval=wp.cool;
    DEEP_STEPS[def.action].start?.(run,s,target,def);
  }
  return true;
}
const DEEP_CASTS = {
  execute(run,wp,target,reach,hit,def,dir) {
    weaponFX(run,A(run.p,dir,reach*.42),"v6_whirl",reach*1.63,.3,{angle:dir});
    nearbyArc(run,run.p,reach,dir,def.arc,f=>{
      const weak=f.hp<=f.max*def.threshold && !(f.shield>0);
      const execute=weak && !f.elite && !f.boss;
      const power=execute?Math.ceil(f.hp*2.1):weak?hit.power*def.bossScale:hit.power;
      J(run,f,{...hit,power},102);
      if(execute && f.hp<=0) spawnTick(run,f.x,f.y-f.r-12,"处决",def.color,.57);
    });
  },
  parry(run,wp,target,reach,hit,def,dir) {
    weaponFX(run,A(run.p,dir,reach*.46),weaponArtId(wp),73,.21,{angle:dir+1.57});
    nearbyArc(run,run.p,reach,dir,1.2,f=>J(run,f,hit,180));
  },
  bounty(run,wp,target,reach,hit) {
    weaponFX(run,wp,"v6_laser",13,.16,{to:qt(target)});
    weaponFX(run,target,"v6_coin",31,.23,{lift:10});
    J(run,target,hit,-108);
  },
  fury(run,wp,target,reach,hit,def,dir) {
    const ratio=W(run.p.hp/run.stats.hp,0,1);
    if(ratio<def.threshold) wp.cool*=.5;
    hit.power*=1+(1-ratio)*def.bonus;
    weaponFX(run,target,"rocket_sparks",78,.23,{angle:dir});
    weaponFX(run,target,weaponArtId(wp),67,.16,{angle:dir+.85});
    J(run,target,hit,67);
  },
};
function roundPart(power,count,index) {
  return Math.max(1,Math.round(power*(index+1)/count)-Math.round(power*index/count));
}
const DEEP_STEPS = {
  ricochet:{
    start(run,s,target) {s.target=target;s.left=s.reach+52;},
    step(run,s,dt,d) {
      if(foeReady(s.target)) s.dir=O(s,s.target);
      const prev=qt(s),dist=Math.min(s.left,dt*d.speed);
      Object.assign(s,A(s,s.dir,dist));
      s.left-=dist;
      for(const foe of foeCandidates(run,prev,s,s.r)) {
        if(!foeReady(foe) || s.hits.has(foe) || !Nt(prev,s,foe,s.r))continue;
        s.hits.add(foe);
        J(run,foe,s,47);
        s.target=s.count++<d.jumps ? Tt(run.foes,s,d.bounce,s.hits) : null;
        s.left=s.target ? d.bounce+54 : 0;
        if(s.target)weaponFX(run,s,"v4_hit",42,.15);
        break;
      }
    },
    paint(ctx,s){drawWeaponSprite(ctx,payloadArtId(s),s.x,s.y,37,null,s.age*21);}
  },
  satellite:{
    start(run,s,target,d){s.r=d.width;s.duration=s.interval*.97;},
    step(run,s,dt) {
      const t=W(s.age/s.duration,0,1), prev=qt(s);
      const radius=s.reach*Math.min(t*6,(1-t)*6,1);
      s.angle=s.dir+$*W((t-1/6)*1.5,0,1);
      Object.assign(s,A(run.p,s.angle,radius));
      for(const f of foeCandidates(run,prev,s,s.r))
        if(foeReady(f)&&!s.hits.has(f)&&Nt(prev,s,f,s.r)){s.hits.add(f);J(run,f,s,101);}
      if(run.hostile.length) poolFilter(run,"hostile",b=>!Nt(prev,s,b,s.r));
      if(t>=1) s.left=0;
    },
    paint(ctx,s){
      drawWeaponSprite(ctx,"v4_icebolt",s.x,s.y,83,21,s.angle+1.57,.87);
      drawWeaponSprite(ctx,payloadArtId(s),s.x,s.y,54,null,s.angle+.78);
    }
  },
  mirror:{
    start(run,s,target,d){
      Object.assign(s,Y(run,A(target,s.dir,d.offset),24));
      s.portrait=run.hero.id+"Idle";
      s.next=.085;
    },
    step(run,s,dt,d) {
      if(s.age<s.next) return;
      const target=Tt(run.foes,s,s.reach);
      if(target) {
        s.dir=O(s,target);
        pierceRay(run,s,s.dir,s.reach,6,{...s,power:roundPart(s.power,d.count,s.count),origin:qt(s)},"v5_evo_fx_1");
      }
      s.next+=Math.min(d.beat,s.interval*.3);
      if(++s.count===d.count) {
        s.left=0;
        weaponFX(run,s,"v6_whirl",75,.26);
      }
    },
    paint(ctx,s){
      drawWeaponSprite(ctx,"v6_whirl",s.x,s.y+20,76,27,s.age*.2,.84);
      drawWeaponSprite(ctx,s.portrait,s.x,s.y-6,71,null,0,.71);
    }
  },
  charge:{
    start(run,s,target,d){s.next=Math.min(d.windup,s.interval*.77);},
    step(run,s,dt,d) {
      Object.assign(s,qt(run.p));
      if(s.age<s.next) return;
      s.left=0;
      s.power*=1+Math.min(d.cap,Math.floor(run.balance/d.per))*.01;
      pierceRay(run,s,s.dir,s.reach,d.width,s,"v6_laser");
      shake(run,2.6,s);
      run.sound("laser");
    },
    paint(ctx,s){
      const t=W(s.age/s.next,0,1),pos=A(s,s.dir,38);
      beamSprite(ctx,s,A(s,s.dir,s.reach),"v6_laser",6,.55);
      drawWeaponSprite(ctx,"v6_crystal",pos.x,pos.y,15+30*t,null,s.age*12);
    }
  },
  torch:{
    step(run,s,dt,d) {
      Object.assign(s,qt(run.p));
      while(s.count<d.beats && s.age>=s.next) {
        const hit={...s,power:roundPart(s.power,d.beats,s.count)};
        nearbyArc(run,s,s.reach,s.dir,d.arc,f=>{
          J(run,f,hit,12);
          markStatus(run,f,"burn",s.power,d.burn,true,s.id);
        });
        s.next+=s.interval/d.beats;
        s.count++;
      }
      if(s.age>=s.interval*.91)s.left=0;
    },
    paint(ctx,s) {
      const pos=A(s,s.dir,s.reach*.51);
      drawWeaponSprite(ctx,"v6_plume",pos.x,pos.y,s.reach,s.reach*(.78+.1*Math.sin(s.age*56)),s.dir,.78);
    }
  }
};
function stepDeepArm(run,s,dt) {
  s.age+=dt;
  DEEP_STEPS[s.deep].step(run,s,dt,DEEP_ARMS[s.id]);
}
function drawDeepShot(ctx,s) {
  DEEP_STEPS[s.deep].paint?.(ctx,s);
}
function drawDeepArm(ctx,run,wp) {
  const def=DEEP_ARMS[wp.id];
  if (!def) return false;
  if(def.action==="satellite" && run.shots.some(s=>s.sourceWeapon===wp)) return true;
  const off=wp.recoil*8;
  let dir=0;
  if(def.action==="torch") dir=wp.aim+(wp.evolved?3.58:.44);
  if(def.action==="charge") dir=wp.aim+(wp.evolved?Math.PI:.37);
  if(def.action==="execute") dir=wp.aim+1.51+wp.recoil*2;
  if(def.action==="ricochet") dir=run.elapsed*4;
  if(def.action==="parry" && wp.guardAt<=run.elapsed)
    drawWeaponSprite(ctx,"v4_shield",wp.x,wp.y,60,60,0,.78);
  if(def.action==="fury" && run.p.hp<run.stats.hp*def.threshold)
    drawWeaponSprite(ctx,"v4_fire",wp.x,wp.y,55,null,0,.85);
  drawWeaponSprite(ctx,weaponArtId(wp),wp.x,wp.y-off*.5,43+off*.55,null,dir);
  return true;
}
function subscribeDeepArms(bus) {
  bus.on("onWaveStart",({run})=>{
    poolClear(run,"surges");
    for(const wp of run.kit) wp.guardAt=wp.surgeAt=0;
  });
  bus.on("onWaveEnd",({run})=>poolClear(run,"surges"));
  bus.on("onGuard",({run})=>{
    const wp=run.kit.find(k=>DEEP_ARMS[k.id]?.guard && run.elapsed>=k.guardAt);
    if(!wp)return;
    const d=w[wp.id], reach=vt(wp,run.stats);
    wp.guardAt=run.elapsed+d.guard;
    run.p.inv=.38;
    run.sound(d.cue);
    spawnTick(run,run.p.x,run.p.y-30,"反击",d.color,.53);
    weaponFX(run,run.p,"v4_shield",reach*1.67,.27);
    const hit={id:wp.id,tier:wp.tier,affix:wp.affix,core:wp.evolved?wp:null,color:d.color,power:bt(wp,run.stats)*d.multiplier};
    nearbyArc(run,run.p,reach,0,Math.PI,f=>J(run,f,hit,355));
  });
  bus.on("onKill",({run,foe,hit})=>{
    const amount=DEEP_ARMS[hit?.id]?.extra;
    if(amount) spawnDrop(run,"coin",foe.x+12,foe.y,amount,true);
  });
  bus.on("onHit",({run,foe,hit})=>{
    const wp=hit.core, recipe=wp && evolvedForm(wp);
    if(!recipe?.surge || wp.surgeAt>run.elapsed) return;
    wp.surgeAt=run.elapsed+recipe.cd;
    const pulse=poolTake(run,"surges");
    pulse.x=foe.x; pulse.y=foe.y; pulse.id=wp.id;
    pulse.power=bt(wp,run.stats)*recipe.surge.scale;
    run.surges.push(pulse);
  });
}
// 延后一帧，避免嵌套命中再次激活接线、吸血和进化。只存坐标与标量，不保留敌人引用。
function stepSurges(run) {
  if(!run.surges?.length) return;
  for(const pulse of run.surges) {
    const s=w[pulse.id].recipe.surge;
    weaponFX(run,pulse,s.sprite,s.radius*(s.coins || s.heal ? .7 : 2),.39,{opacity:.83});
    if(s.clear) poolFilter(run,"hostile",b=>M(b,pulse)>s.radius**2);
    if(s.coins) spawnDrop(run,"coin",pulse.x,pulse.y,s.coins,true);
    if(s.heal) run.heal(s.heal);
    for(const f of foeCandidates(run,pulse,pulse,s.radius,1)) {
      if(!foeReady(f)||M(f,pulse)>(f.r+s.radius)**2)continue;
      const scale=s.execute && f.hp<f.max*s.execute?3:1;
      const damage=foeDamage(run,f,pulse.power*scale,{direct:true});
      f.hp=Math.max(0,f.hp-damage);
      f.flash=.085;
      if(damage)spawnTick(run,f.x,f.y-16,damage,"#ffd69b",.48);
      if(!f.hp){run.kill(f,pulse);continue;}
      if(s.kind)markStatus(run,f,s.kind,pulse.power,s.seconds,false,pulse.id);
      if(s.pull && !f.staged) {
        const dir=O(f,pulse);
        f.kx+=Math.cos(dir)*s.pull; f.ky+=Math.sin(dir)*s.pull;
      }
    }
  }
  poolClear(run,"surges");
}
