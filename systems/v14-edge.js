"use strict";
// v14 重制：沿用原 ID、装备槽、伤害来源和超武。实体含蓄力器、弹片都由 shots 池托管。
// 范围击借用哈希槽 1，弹道扫描用槽 0，防止范围、法则等嵌套命中覆盖外层迭代。
Object.assign(WORKSHOP_CAST, {
  flail(run,wp,target,reach,hit,d,dir) {
    const c=d.edge, p=run.p;
    const s=spawnShot(run,hit,p.x,p.y,dir,0,c.width,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.from=qt(p);
    s.to=poolPoint(s,target);
    s.radius=c.radius*reach/d.range;
    s.span=Math.min(1,.94*wp.cool/(c.wind+c.flight+c.returnTime));
  },
  burst(run,wp,target,reach,hit,d) {
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),0,0,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.count=0;
    s.reach=reach;
    s.beat=Math.min(d.edge.beat,wp.cool*.84/d.edge.count);
  },
  pinball(run,wp,target,reach,hit,d) {
    const c=d.edge;
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),c.speed,9,1);
    s.workshop=d.style;
    s.count=0;
    s.basePower=s.power;
    // 首程必须够到锁定目标；小场地靠边无需等待，直接镜面反射。
    s.left=Math.max(c.wallRadius,Math.sqrt(M(wp,target))+32);
  },
  cluster(run,wp,target,reach,hit,d) {
    if (evolvedForm(wp)) return castEvolution(run,wp,target,reach,hit);
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),d.edge.speed,8,reach+92);
    s.workshop=d.style;
    s.reach=reach;
  },
  focus(run,wp,target,reach,hit,d,dir) {
    const c=d.edge,p=run.p;
    const s=spawnShot(run,hit,p.x,p.y,dir,0,0,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.reach=reach;
    s.count=0;
    s.span=Math.min(1,.94*wp.cool/(c.charge+c.beat*(c.pulses-1)));
    s.next=s.span*c.charge;
    s.to=poolPoint(s,A(p,dir,reach));
    run.sound("armWind");
  }
});

function edgeFlail(run,s,dt,d) {
  const c=d.edge,t=s.age/s.span;
  Object.assign(s.from,qt(run.p));
  if (t<c.wind) {
    Object.assign(s,A(s.from,s.dir-(1-t/c.wind)*4.9,41));
    return;
  }
  if (t<c.wind+c.flight) {
    const f=smooth01((t-c.wind)/c.flight);
    const p=A(s.from,s.dir,41);
    s.x=p.x+(s.to.x-p.x)*f;
    s.y=p.y+(s.to.y-p.y)*f;
    return;
  }
  if (!s.returning) {
    s.returning=true;
    Object.assign(s,s.to);
    workshopBlast(run,s,s.radius,155);
    weaponFX(run,s,"rocket_sparks",s.radius*1.9,.26);
    run.sound("armorBreak");
    s.power*=c.returnFactor;
  }
  // 飞出去时只按落点破甲，绞回时整段扫掠，按实体去重。
  const u=smooth01((t-c.wind-c.flight)/c.returnTime), prev=qt(s);
  s.x=s.to.x+(s.from.x-s.to.x)*u;
  s.y=s.to.y+(s.from.y-s.to.y)*u;
  s.origin=s.from;
  workshopLine(run,prev,s,c.width,s,s.hits,65);
  if (u>=1) s.left=0;
}
function edgeBurst(run,s,dt,d) {
  const c=d.edge, wp=s.sourceWeapon;
  while (s.count<c.count && s.age+1e-8>=s.count*s.beat) {
    const f=Tt(run.foes,run.p,s.reach);
    if (!f) { s.left=0;break; }
    const b=spawnShot(run,s,wp.x,wp.y,O(wp,f),c.speed,6,s.reach+96);
    b.workshop="pulseRound";
    b.power=roundPart(s.power,c.count,s.count++);
    b.last=s.count===c.count;
    b.pierce=b.last ? Infinity : run.stats.pierce;
    b.radius=c.blast*s.reach/d.range;
    wp.recoil=1;
    if (s.count>1) run.sound("shot");
    if (b.last) s.left=0;
  }
}
function edgeRound(run,s,dt,d) {
  const prev=poolPoint(s,s), u=Math.min(s.left,dt*s.speed);
  Object.assign(s,A(s,s.dir,u));
  s.left-=u;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
    s.hits.add(f);
    J(run,f,s,s.last?58:14);
    if (s.last) {
      markStatus(run,f,"break",0,d.edge.armor,true,s.id);
      if (!s.pulsed) {
        s.pulsed=true;
        // 每轮只震一次；后排在贯穿线上吃尾弹全伤，不重复吃溅射。
        const origin=qt(f), end=A(s,s.dir,s.left);
        const wave={id:s.id,tier:s.tier,affix:s.affix,core:s.core,color:s.color,power:s.power*d.edge.splash,origin};
        weaponFX(run,f,"v8_wave",2*s.radius,.24);
        for (const g of foeCandidates(run,f,f,s.radius,1)) {
          if (!foeReady(g)||s.hits.has(g)||M(f,g)>(s.radius+g.r)**2||Nt(prev,end,g,s.r)) continue;
          J(run,g,wave,44);
          s.hits.add(g);
        }
      }
    }
    if (s.pierce--<=0) { s.left=0; break; }
  }
}
function edgeMarble(run,s,dt,d) {
  const c=d.edge;
  // 弹珠没有锁敌和自动转弯。撞到世界边缘按法线反射；空旷地走满行程则原路反弹。
  // 在每个折点分段扫掠，保留这一帧剩余路程，避免墙边穿透和高攻速漏段。
  let remaining=dt*c.speed;
  while (remaining>1e-8) {
    const x=Math.cos(s.dir),y=Math.sin(s.dir);
    s.x=W(s.x,s.r,run.w-s.r);
    s.y=W(s.y,s.r,run.h-s.r);
    const dx=Math.abs(x)<1e-9?Infinity:((x>0?run.w-s.r:s.r)-s.x)/x;
    const dy=Math.abs(y)<1e-9?Infinity:((y>0?run.h-s.r:s.r)-s.y)/y;
    const contact=Math.min(dx,dy,s.left);
    const u=Math.min(remaining,contact), prev=poolPoint(s,s);
    s.x+=x*u;
    s.y+=y*u;
    s.left-=u;
    remaining-=u;
    for (const f of foeCandidates(run,prev,s,s.r)) {
      if (!foeReady(f)||s.hits.has(f)||!Nt(prev,s,f,s.r)) continue;
      s.hits.add(f);
      J(run,f,s,26);
    }
    if (u+1e-8<contact) break;
    if (s.count>=c.bounces) { s.left=0;break; }
    const reflectX=dx<=contact+1e-8, reflectY=dy<=contact+1e-8;
    s.dir=reflectX||reflectY ? Math.atan2(reflectY?-y:y,reflectX?-x:x) : s.dir+Math.PI;
    s.hits.clear();
    s.resolved.clear();
    s.left=c.wallRadius;
    s.power=s.basePower*(1+c.bonus*++s.count);
    weaponFX(run,s,d.fx,54,.16);
  }
}
function edgeCluster(run,s,dt,d) {
  const prev=poolPoint(s,s), u=Math.min(s.left,dt*s.speed);
  Object.assign(s,A(s,s.dir,u));
  s.left-=u;
  let closest=null, min=Infinity;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f)||!Nt(prev,s,f,s.r)) continue;
    const dist=M(prev,f);
    if (dist<min) { closest=f; min=dist; }
  }
  if (!closest) return;
  J(run,closest,s,37);
  s.hits.add(closest);
  const c=d.edge, spread=c.reach*s.reach/d.range;
  // 锁定发生在箭体分裂时。每根小箭走直线，能被走位躲开，也能穿过新进场的目标。
  for (let i=0;i<c.split;i++) {
    const victim=Tt(run.foes,closest,spread,s.hits);
    if (victim) s.hits.add(victim);
    const dir=victim?O(closest,victim):s.dir+(i-(c.split-1)*.5)*c.fan;
    const b=spawnShot(run,s,closest.x,closest.y,dir,c.speed*.85,5,spread);
    b.workshop="clusterShard";
    b.power*=c.power;
    b.hits.add(closest);
    b.pierce=Infinity;
  }
  weaponFX(run,closest,"rocket_sparks",61,.18);
  s.left=0;
}
function edgeFocus(run,s,dt,d) {
  const c=d.edge;
  Object.assign(s,qt(run.p));
  Object.assign(s.to,A(s,s.dir,s.reach));
  while (s.count<c.pulses && s.age+1e-8>=s.next) {
    const width=c.width+c.widthStep*s.count;
    const beam={...s,power:s.power*(s.count+1)/2,origin:qt(s)};
    workshopLine(run,s,s.to,width,beam,null,8);
    weaponFX(run,s,d.fx,width*2.35,.135,{to:qt(s.to)});
    if (!s.count) run.sound("laser");
    if (++s.count===c.pulses) s.left=0;
    s.next+=s.span*c.beat;
  }
}
Object.assign(WORKSHOP_STEP,{
  flail:edgeFlail, burst:edgeBurst, pulseRound:edgeRound, pinball:edgeMarble,
  cluster:edgeCluster, clusterShard:edgeRound, focus:edgeFocus
});
Object.assign(WORKSHOP_DRAW_EXT,{
  flail(ctx,s,d) {
    // 原画是横向一条链和一只铁球。链节只按长度拉伸，球心与命中点对齐；
    // 两段都从同一张透明 PNG 采样，不把近身的球头挤扁或远端的球头拉长。
    const img=v[d.fx];
    if (!img) return;
    const h=49, split=img.width*.62, head=(img.width-split)*h/img.height;
    const length=Math.sqrt(M(s.from,s)), chain=length-head*.42;
    ctx.save();
    ctx.translate(s.from.x,s.from.y);
    ctx.rotate(O(s.from,s));
    if (chain>0) ctx.drawImage(img,0,0,split,img.height,0,-h*.55,chain,h);
    ctx.drawImage(img,split,0,img.width-split,img.height,length-head*.5,-h*.55,head,h);
    ctx.restore();
  },
  burst() {}, // 三连发计时器；每枚实体子弹单独绘制。
  pulseRound(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.last?64:41,null,s.dir);
  },
  pinball(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,26+4*s.count,null,s.age*12);
  },
  cluster(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,57,null,s.dir);
  },
  clusterShard(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,36,null,s.dir);
  },
  focus(ctx,s,d) {
    if (!s.count) {
      const t=W(s.age/s.next,0,1);
      beamSprite(ctx,s,s.to,d.fx,4+5*t,.4+.35*t);
      const muzzle=A(s,s.dir,35);
      drawWeaponSprite(ctx,d.fx,muzzle.x,muzzle.y,21+39*t,null,s.dir,.5+t*.5);
    }
  }
});

