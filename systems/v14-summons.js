"use strict";

// 新部署物和黄蜂都挂在 shots 上，使用原有的对象池、移除、暂停和旋屏坐标管线。
// 连线的端点只是同一组浮标的位置，不产生额外索敌、伤害或状态。
function towerPosition(run,s,wp,target) {
  s.x=target.x; s.y=target.y;
  Y(run,s,12);
  s.origin=poolPoint(s,s);
  s.dir=O(run.p,s);
}
function buoyPosition(s,d,pass,t) {
  const offset=d.offset*s.reach/d.range;
  const shift=(t*2-1)*(pass%2?-1:1)*offset*.6;
  const a=Math.cos(s.dir), b=Math.sin(s.dir);
  s.from.x=s.x+a*shift-b*offset;
  s.from.y=s.y+b*shift+a*offset;
  s.to.x=s.x+a*shift+b*offset;
  s.to.y=s.y+b*shift-a*offset;
}
Object.assign(WORKSHOP_START, {
  buoy(run,s,wp,target,d) {
    towerPosition(run,s,wp,target);
    s.origin=undefined;
    buoyPosition(s,d,0,0);
  },
  guard(run,s) {
    s.x=run.p.x; s.y=run.p.y;
    s.origin=poolPoint(s,s);
    s.blocks=0;
    workshopBlast(run,s,s.reach,80);
    weaponFX(run,s,w[s.id].fx,s.reach*2,.24,{opacity:.58});
  },
  frosttower:towerPosition,
  emptower(run,s,wp,target) {
    towerPosition(run,s,wp,target);
    s.ring=0;
  },
  beehive(run,s,wp,target) {
    const a=O(run.p,target);
    Object.assign(s,Y(run,A(run.p,a,Math.min(111,Math.sqrt(M(target,run.p))*.46)),16));
    s.target=target;
  }
});

// 在两个逻辑帧之间也检查横扫的完整矩形；越过折返点时更换命中集，避免攻速太高漏扫。
function sweepBuoys(run,s,dt,d) {
  const at=W(s.age/s.span,0,1)*d.pulses;
  const width=d.width, offset=d.offset*s.reach/d.range;
  const cos=Math.cos(s.dir), sin=Math.sin(s.dir);
  while (s.count<d.pulses && s.count<at) {
    const end=Math.min(1,at-s.count);
    const low=Math.min(s.next,end), high=Math.max(s.next,end);
    const sign=s.count%2?-1:1;
    const mid=(low+high-1)*sign*offset*.6, half=(high-low)*offset*.6;
    buoyPosition(s,d,s.count,end);
    for (const f of foeCandidates(run,s,s,offset+width,2)) {
      if (!foeReady(f) || s.hits.has(f)) continue;
      const dx=f.x-s.x, dy=f.y-s.y;
      const side=Math.max(0,Math.abs(dx*sin-dy*cos)-offset);
      const along=Math.max(0,Math.abs(dx*cos+dy*sin-mid)-half);
      if (side*side+along*along>(f.r+width)**2) continue;
      s.hits.add(f);
      const power=s.power;
      s.power=roundPart(power*2,d.pulses,s.count);
      J(run,f,s,9);
      s.power=power;
    }
    if (end<1) {s.next=end; break;}
    s.next=0;
    s.count++;
    s.hits.clear();
  }
  if (s.count>=d.pulses) s.left=0;
}
function shieldPulse(run,s,dt,d) {
  // 盾不跟随角色；破掉两发就提前收束，剩下的敌弹按原规则推进。
  if (run.hostile.length) poolFilter(run,"hostile",b=>{
    if (s.blocks>=d.blocks || b.life<=0) return true;
    const x=s.x-b.x, y=s.y-b.y, vx=(b.vx||0)*dt, vy=(b.vy||0)*dt;
    const u=W((x*vx+y*vy)/(vx*vx+vy*vy||1),0,1);
    if ((x-u*vx)**2+(y-u*vy)**2>(s.radius+(b.r||0))**2) return true;
    ++s.blocks;
    weaponFX(run,b,d.fx,58,.2);
    run.sound("shieldBlock");
    return false;
  });
  if (s.blocks<d.blocks && s.age<s.span) return;
  workshopBlast(run,s,s.reach,136,1+d.bonus*s.blocks);
  weaponFX(run,s,d.fx,s.reach*2,.32);
  s.left=0;
}
function chillPulse(run,s,dt,d) {
  while (s.count<d.pulses && s.age+1e-8>=s.next) {
    const final=++s.count===d.pulses;
    const power=s.power;
    s.power=roundPart(2*power,d.pulses,s.count-1);
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      if (!foeReady(f) || M(s,f)>(s.radius+f.r)**2) continue;
      J(run,f,s,final?154:0);
      markStatus(run,f,"slow",0,d.chill,true,s.id);
    }
    s.power=power;
    weaponFX(run,s,d.fx,s.radius*2,.29,{opacity:.76});
    s.next=s.span*s.count/d.pulses;
  }
  if (s.age>=s.span) s.left=0;
}
function sweepEMP(run,s,dt,d) {
  const phase=W(s.age/s.span,0,1)*2;
  // 同一只怪可在外放、回收时各命中一次，回收时重新检查实际感电状态。
  while (s.count<2 && s.count<phase) {
    const returning=s.count===1, t=Math.min(1,phase-s.count);
    const ring=(returning?1-t:t)*s.radius;
    const min=Math.min(s.ring,ring), max=Math.max(s.ring,ring);
    for (const f of foeCandidates(run,s,s,max,1)) {
      if (!foeReady(f) || s.hits.has(f)) continue;
      const dist=Math.sqrt(M(s,f));
      if (dist>max+f.r || dist<min-f.r) continue;
      s.hits.add(f);
      const power=s.power;
      if (returning && f.shockTime>0) s.power*=1+d.bonus;
      J(run,f,s,returning?45:12);
      s.power=power;
      if (!returning) markStatus(run,f,"shock",0,d.shock,true,s.id);
    }
    s.ring=ring;
    if (t<1) break;
    s.count++;
    s.hits.clear();
  }
  if (s.count===2) s.left=0;
}
function launchBees(run,s,dt,d) {
  while (s.count<d.count && s.age+1e-8>=s.next) {
    const target=foeReady(s.target) && !(s.target.vanish>0)?s.target:Tt(run.foes,s,s.reach);
    if (target) {
      const bee=spawnShot(run,s,s.x,s.y,O(s,target),d.speed,6,s.reach*2.3);
      bee.workshop="warbee";
      bee.target=target;
      bee.reach=s.reach;
      bee.count=0; bee.index=s.count;
      bee.offset=s.count*$/d.count;
      bee.recover=0;
    }
    s.next=(++s.count)*s.span*.33/d.count;
  }
  if (s.age>=s.span) s.left=0;
}
function stingBee(run,s,dt,d) {
  s.left-=s.speed*dt;
  if (s.left<=0) return;
  if (!foeReady(s.target) || s.target.vanish>0) s.target=Tt(run.foes,s,s.reach);
  if (!s.target) {s.left=0;return;}
  // 先扑向目标。命中后绕到不同方位，稍作停顿，再各自二次突刺。
  s.recover=Math.max(0,s.recover-dt);
  const t=s.target, a=s.offset+s.age*5;
  const dist=s.recover>0?d.hover+t.r:0;
  const x=t.x+Math.cos(a)*dist, y=t.y+Math.sin(a)*dist;
  const dx=x-s.x, dy=y-s.y;
  s.dir=Math.atan2(dy,dx);
  const step=Math.min(1,dt*s.speed/(Math.hypot(dx,dy)||1));
  s.x+=dx*step; s.y+=dy*step;
  if (s.recover>0 || M(t,s)>(t.r+s.r)**2) return;
  const power=s.power;
  s.power=roundPart(power*3,d.count*d.stings,s.index+s.count*d.count);
  J(run,t,s,12);
  s.power=power;
  if (++s.count>=d.stings) s.left=0;
  else s.recover=.165;
}
Object.assign(WORKSHOP_STEP, {
  buoy:sweepBuoys,guard:shieldPulse,frosttower:chillPulse,emptower:sweepEMP,
  beehive:launchBees,warbee:stingBee,
});

// 仅使用已加载的独立原画；FX 和图标均按游戏世界坐标换算。
function drawDevice14(ctx,s,d) {
  drawWeaponSprite(ctx,d.art,s.x,s.y-8,50,null,0,.97);
}
Object.assign(WORKSHOP_DRAW_EXT, {
  buoy(ctx,s,d) {
    beamSprite(ctx,s.from,s.to,d.fx,d.width*2.2,.94);
    for (const p of [s.from,s.to]) drawWeaponSprite(ctx,d.art,p.x,p.y-5,46,null,0);
  },
  guard(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*2,s.radius*2,0,s.blocks ? .58 : .81);
    drawWeaponSprite(ctx,d.art,s.x,s.y+36,40,null,0,.9);
  },
  frosttower(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*2,s.radius*2,s.age*.3,.42);
    drawDevice14(ctx,s,d);
  },
  emptower(ctx,s,d) {
    const diam=Math.max(12,s.ring*2);
    drawWeaponSprite(ctx,d.fx,s.x,s.y,diam,diam,s.age*1.75,.89);
    drawDevice14(ctx,s,d);
  },
  beehive:drawDevice14,
  warbee(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,32,null,s.dir,.95);
  }
});

