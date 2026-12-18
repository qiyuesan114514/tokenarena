"use strict";
// 出招和命中都使用游戏时钟。即时结算的光束不伪造弹体；有实体的动作共用原 shots 池、
// 空间哈希和回收路径，命中交给 J，词条、法则、羁绊和开箱后的效果仍按原槽位结算。
function castWorkshop(run, wp, target, reach, hit) {
  const def = w[wp.id], kind = def.style, p = run.p;
  const dir = O(p, target);
  run.sound(ARM_FX[wp.id]?.[1] || (def.tag==="近战" ? "swish" :
    kind==="ice" || kind==="sniper" ? "laser" : kind==="venom" ? "poison" : "shot"));
  const cast = WORKSHOP_CAST[kind];
  if (cast) return cast(run,wp,target,reach,hit,def,dir);

  // 每个槽位各自保存弹仓、预热计数和上次开火时间；复制的幻影也有独立的状态。
  const origin = def.tag==="近战" ? p : wp;
  const s = spawnShot(run, hit, origin.x, origin.y, O(origin,target), 0, 7, 1);
  s.workshop = kind;
  s.sourceWeapon = wp;
  s.reach = reach;
  s.span = Math.min(def.time || wp.cool, wp.cool * .98);
  s.count = s.next = 0;
  s.from = qt(origin);
  s.to = poolPoint(s,target);
  s.radius = def.radius && def.radius * reach / def.range;
  WORKSHOP_START[kind]?.(run,s,wp,target,def);
}
function stepWorkshop(run,s,dt) {
  s.age += dt;
  WORKSHOP_STEP[s.workshop](run,s,dt,w[s.id]);
}
function workshopLine(run,from,to,width,hit,ignore=null,knock=30) {
  for (const f of foeCandidates(run,from,to,width,2)) {
    if (!foeReady(f) || ignore?.has(f) || !Nt(from,to,f,width)) continue;
    ignore?.add(f);
    J(run,f,hit,knock);
  }
}
function workshopBlast(run,s,radius,knock,scale=1) {
  const power = s.power;
  s.origin = qt(s);
  s.power = power * scale;
  for (const f of foeCandidates(run,s,s,radius,1))
    if (foeReady(f) && M(s,f)<=(radius+f.r)**2) J(run,f,s,knock);
  s.power = power;
}
const WORKSHOP_CAST = {
  sniper(run,wp,target,reach,hit,d,dir) {
    // 贯穿与分光使用一张去重表，射线已经穿过的后排不会再额外挨一次折射。
    const spec = evolvedForm(wp);
    const end = A(run.p,dir,reach), used = spec ? new Set() : null;
    weaponFX(run,run.p,d.fx,18,.16,{to:end});
    workshopLine(run,run.p,end,d.width,hit,used);
    if (!spec) return;
    const center = qt(target);
    weaponFX(run,run.p,spec.fx,25,.21,{to:end});
    const split = {...hit,power:hit.power*spec.scale,origin:center};
    for (let n=0;n<spec.branches;n++) {
      const next = Tt(run.foes,center,spec.radius,used);
      if (!next) break;
      used.add(next);
      weaponFX(run,center,spec.fx,15,.28,{to:qt(next)});
      J(run,next,split);
    }
  },
  ice(run,wp,target,reach,hit,d,dir) {
    const start = qt(target), used = new Set([target]);
    weaponFX(run,run.p,d.fx,25,.21,{to:start});
    J(run,target,hit);
    // 两束分别瞄准未受击的目标，并沿该方向继续穿行。只有一只时也能看见折射。
    const radius = d.refract * reach / d.range;
    for (let i=0;i<d.split;i++) {
      const next = Tt(run.foes,start,radius,used);
      const end = A(start,next ? O(start,next) : dir+(i?1:-1)*.58,radius);
      weaponFX(run,start,d.fx,18,.24,{to:end});
      workshopLine(run,start,end,6,hit,used);
    }
  },
  blood(run,wp,target,reach,hit,d,dir) {
    const before = target.hp;
    weaponFX(run, target, d.art, 71, .16, {angle:dir+d.mount});
    J(run,target,hit,52);
    if (target.hp >= before) return; // 打在盾上不能偷血。
    const drop = spawnShot(run,hit,target.x,target.y,dir+Math.PI,0,9,1);
    drop.workshop="drain";
    weaponFX(run,drop,d.fx,33,.18,{angle:dir+Math.PI});
  }
};
function startRound(run,s,wp,target,d) {
  s.pierce = run.stats.pierce;
  s.speed = d.speed;
  s.left = s.reach + 75;
  if (d.style==="revolver") {
    wp.volleyIndex=(wp.volleyIndex||0)+1;
    s.critBonus=d.bonus;
    s.guaranteedCrit=wp.volleyIndex%d.chamber===0;
    weaponFX(run,target,d.fx,s.guaranteedCrit?88:47,.26,{opacity:s.guaranteedCrit?1:.68});
  } else {
    const firing = run.elapsed-wp.lastFire < Math.max(d.reset,wp.cool+.04);
    wp.heat = firing ? Math.min(d.ramp,(wp.heat||0)+1) : 0;
    wp.lastFire = run.elapsed;
    wp.cool /= 1+wp.heat/d.ramp;
    s.hot = wp.heat/d.ramp;
    weaponFX(run,wp,d.fx,8+7*s.hot,.1,{to:A(wp,s.dir,62)});
  }
}
function startSwing(run,s,wp) {
  s.turn = wp.turn = -(wp.turn || -1);
  s.angle = s.dir;
}
const WORKSHOP_START = {
  greatsword:startSwing, whirlaxe:startSwing, whip:startSwing,
  sickle(run,s,wp) {
    startSwing(run,s,wp);
    s.r=21; s.speed=2*s.reach/s.span;
  },
  revolver:startRound, gatling:startRound,
  meteor(run,s) { Object.assign(s,s.to); },
  hive(run,s,wp,target,d) {
    // 先定巢位，虫子各自移动。换目标时巢不跟着玩家或武器图标漂移。
    Object.assign(s,Y(run,A(run.p,O(run.p,target),Math.min(112,Math.sqrt(M(target,run.p))*.43)),16));
    s.span = Math.min(.77,wp.cool*.88);
  },
  missile(run,s,wp,target,d) {
    s.target=target;
    s.dir+=.42;
    s.speed=d.speed;
    s.left=s.reach*1.48+116;
    s.r=12;
  },
  blackhole(run,s) { s.flight=W(Math.sqrt(M(s,s.to))/895,.1,.34); },
  saw(run,s) { s.span=Math.max(.05,s.sourceWeapon.cool*.99); }
};
function workshopSweep(run,s,dt,d) {
  const axe = s.workshop==="whirlaxe", arc = axe ? $ : d.arc;
  const prev=W((s.age-dt)/s.span,0,1), next=W(s.age/s.span,0,1);
  const from = smooth01(prev), to = smooth01(next);
  const base = s.dir - (axe ? .12 : .5)*arc*s.turn;
  s.angle=base+arc*to*s.turn;
  Object.assign(s,qt(run.p));
  // 对片段扫过的整个扇区判定，防止高攻速跳过小怪。
  const mid=base+arc*(from+to)*.5*s.turn, half=arc*(to-from)*.5;
  const swept = f => {
    const r=f.r||0, dist=Math.sqrt(M(s,f));
    return dist<=r || dist<=s.reach+r &&
      Math.cos(O(s,f)-mid)>=Math.cos(Math.min(Math.PI,half+Math.asin(r/dist)));
  };
  for (const f of foeCandidates(run,s,s,s.reach,2)) {
    if (!foeReady(f) || s.hits.has(f) || !swept(f)) continue;
    s.hits.add(f);
    J(run,f,s,axe?154:310);
  }
  if (axe && run.hostile.length) poolFilter(run,"hostile",b=>!swept(b));
  if (next===1) s.left=0;
}
function stepReach(run,s,dt,d) {
  const whip=s.workshop==="whip";
  const t=W(s.age/s.span,0,1);
  // 高攻速时单步可能跨过折返点。先走到尖端，再清去重集，最后走剩余回程。
  function travel(u) {
    const prev=qt(s), along=s.reach*Math.sin(Math.PI*u);
    Object.assign(s,A(run.p,s.dir,along));
    if (!whip) Object.assign(s,A(s,s.dir+Math.PI/2,s.turn*s.reach*.14*Math.sin($*u)));
    Object.assign(s.from,qt(run.p));
    if (whip) workshopLine(run,prev,s,d.width,s,s.hits,s.returning?-208:8);
    else workshopLine(run,prev,s,s.r,s,s.hits,30);
  }
  if (!s.returning && t>=.5) {
    travel(.5);
    s.returning=true;
    s.hits.clear();
  }
  travel(t);
  if (t>=1) s.left=0;
}
function travelRound(run,s,dt,d) {
  const prev=qt(s),distance=Math.min(s.speed*dt,s.left);
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
    s.hits.add(f);
    J(run,f,s,s.guaranteedCrit?112:15);
    if (s.pierce--<=0) { s.left=0; break; }
  }
}
function workshopFall(run,s,dt,d) {
  const t=W(s.age/d.flight,0,1);
  if (s.workshop!=="meteor") {
    s.x=s.from.x+(s.to.x-s.from.x)*t;
    s.y=s.from.y+(s.to.y-s.from.y)*t;
  }
  if (t<1) return;
  if (s.workshop==="venom") {
    // 毒液沿投掷方向泼出，落点内圈必吃，背后不算扇区。
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      if (!foeReady(f) || M(s,f)>(s.radius+f.r)**2) continue;
      if (M(s,f)<=(29+f.r)**2 || Math.cos(O(s,f)-s.dir)>=Math.cos(d.arc)) J(run,f,s,27);
    }
    weaponFX(run,A(s,s.dir,s.radius*.36),d.fx,s.radius*1.65,.4,{angle:s.dir});
    s.left=0;
  } else if (!s.count) {
    workshopBlast(run,s,s.radius,d.second?88:202);
    weaponFX(run,s,"rocket_sparks",s.radius*2,.22);
    weaponFX(run,s,d.second?"v4_splash":"v4_fire",s.radius*2.17,.37);
    shake(run,2.3,s);
    s.count++;
    if (!d.second) s.left=0;
  } else if (s.age>=d.flight+d.second) {
    workshopBlast(run,s,s.radius*.55,180);
    weaponFX(run,s,"rocket_sparks",s.radius*1.2,.23);
    s.left=0;
  }
}
function stepHunter(run,s,dt,d) {
  const isBug=s.workshop==="bug";
  if (!foeReady(s.target) || s.target.vanish>0) s.target=Tt(run.foes,s,s.left);
  const prev=qt(s), distance=Math.min(s.left,dt*s.speed);
  if (s.target) {
    const diff=O(s,s.target)-s.dir, turn=isBug?Math.PI:dt*10;
    s.dir+=W(Math.atan2(Math.sin(diff),Math.cos(diff)),-turn,turn);
  }
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  // 机械虫优先分头找敌人，不会全被挡在前排同一只怪身上。
  let detonate=s.left<=0 || s.target && Nt(prev,s,s.target,s.r);
  if (!isBug && !detonate) for (const f of foeCandidates(run,prev,s,s.r)) {
    if (foeReady(f) && Nt(prev,s,f,s.r)) { detonate=true; break; }
  }
  if (!detonate) return;
  workshopBlast(run,s,s.radius,isBug?49:134);
  weaponFX(run,s,"rocket_sparks",s.radius*2,.24);
  weaponFX(run,s,d.fx,isBug?41:54,.15,{angle:s.dir+(isBug?-2.8:0)});
  s.left=0;
}
const WORKSHOP_STEP = {
  greatsword:workshopSweep, whirlaxe:workshopSweep,
  sickle:stepReach, whip:stepReach,
  revolver:travelRound, gatling:travelRound,
  venom:workshopFall, meteor:workshopFall, mortar:workshopFall,
  missile:stepHunter, bug:stepHunter,
  saw(run,s,dt,d) {
    Object.assign(s,qt(run.p));
    while (s.count<d.ticks && s.age+1e-8>=s.next) {
      const f = Tt(run.foes,s,s.reach);
      if (f) {
        s.streak=s.target===f ? s.streak+1 : 0;
        s.target=f;
        s.dir=O(s,f);
        const power=Math.max(1, s.power/d.ticks*(1+s.streak*.25));
        J(run,f,{...s,power},5);
        weaponFX(run,f,d.fx,55+9*s.streak,.14,{angle:s.dir});
      } else s.target=null;
      s.next=++s.count*s.span/d.ticks;
    }
    if (s.age>=s.span) s.left=0;
  },
  drain(run,s,dt,d) {
    s.dir=O(s,run.p);
    const dist=dt*d.speed;
    if (M(s,run.p)<=(dist+11)**2) {
      run.heal(1); s.left=0;
      weaponFX(run,run.p,d.fx,43,.17,{angle:s.dir});
    } else if (s.age>2) s.left=0;
    else Object.assign(s,A(s,s.dir,dist));
  },
  hive(run,s,dt,d) {
    while (s.count<d.count && s.age+1e-8>=s.next) {
      const target=Tt(run.foes,s,s.reach+125,s.hits) || Tt(run.foes,s,s.reach+125);
      if (target) {
        s.hits.add(target);
        const bug=spawnShot(run,s,s.x,s.y,O(s,target),d.speed,9,s.reach+180);
        bug.power=roundPart(s.power*2,d.count,s.count);
        bug.workshop="bug"; bug.target=target; bug.radius=s.radius;
      }
      s.next=++s.count*s.span/d.count;
    }
    if (s.age>=s.span) s.left=0;
  },
  blackhole(run,s,dt,d) {
    const t=W(s.age/s.flight,0,1);
    s.x=s.from.x+(s.to.x-s.from.x)*t;
    s.y=s.from.y+(s.to.y-s.from.y)*t;
    if (t<1) return;
    if (!s.count) {
      s.count=1;
      s.origin=qt(s);
      for (const f of foeCandidates(run,s,s,s.radius,1))
        if (foeReady(f) && M(s,f)<=(s.radius+f.r)**2)
          J(run,f,s,-Math.min(615,Math.sqrt(M(s,f))*7));
    }
    // 只施加速度，不直接改坐标；首领受 4% 吸力，拉力随距离收敛。
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      const dist=M(s,f);
      if (!foeReady(f) || dist>(s.radius+f.r)**2 || dist<4) continue;
      const kick=dt*(f.staged ? .04 : 1)*Math.min(1600/Math.sqrt(dist),27);
      f.kx+=(s.x-f.x)*kick; f.ky+=(s.y-f.y)*kick;
    }
    if (s.age>=s.flight+d.life) {
      workshopBlast(run,s,s.radius*.65,72,.7);
      weaponFX(run,s,d.fx,s.radius*1.4,.2);
      s.left=0;
    }
  }
};

// 仅旋转、缩放已解码的透明原画，不用几何图形代替武器或特效。
const WORKSHOP_DRAW_EXT = Object.create(null);
function drawWorkshopArm(ctx,run,wp) {
  const d=w[wp.id], k=d.style;
  if (["greatsword","whirlaxe","sickle","whip","saw","hive","flail"].includes(k) &&
      run.shots.some(s=>s.sourceWeapon===wp)) return;
  const offset=wp.recoil*5;
  const aim=wp.aim || 0, dir=d.mount==null ? 0 : aim+d.mount;
  const pos=A(wp,aim,-offset);
  drawWeaponSprite(ctx,weaponArtId(wp),pos.x,pos.y,(k==="sniper"?61:46)+offset,null,dir);
}
function drawWorkshopShot(ctx,s) {
  const d=w[s.id], k=s.workshop;
  if (WORKSHOP_DRAW_EXT[k]) return WORKSHOP_DRAW_EXT[k](ctx,s,d);
  const icon=payloadArtId(s), fx=d.fx;
  if (k==="greatsword" || k==="whirlaxe") {
    const t=W(s.age/s.span,0,1), tip=A(s,s.angle,s.reach*.68);
    if (k==="greatsword") {
      const mid=A(s,s.dir,s.reach*.31);
      drawWeaponSprite(ctx,fx,mid.x,mid.y,1.6*s.reach,null,s.dir,.76*Math.sin(Math.PI*t));
    } else drawWeaponSprite(ctx,fx,s.x,s.y,s.reach*2.15,null,s.angle,.7*Math.sin(Math.PI*t));
    drawWeaponSprite(ctx,icon,tip.x,tip.y,Math.min(99,s.reach*.7),null,s.angle+d.mount);
  } else if (k==="whip") {
    beamSprite(ctx,s.from,s,fx,33,.98);
    const grip=A(s.from,s.dir,25);
    drawWeaponSprite(ctx,icon,grip.x,grip.y,37,null,s.dir);
  } else if (k==="sickle") {
    drawWeaponSprite(ctx,fx,s.x,s.y,77,null,s.dir+s.age*19,.88);
    drawWeaponSprite(ctx,icon,s.x,s.y,54,null,s.dir+s.age*19+d.mount);
  } else if (k==="saw") {
    const tip=A(s,s.dir,Math.min(s.reach*.64,s.target ? Math.sqrt(M(s,s.target))*.68 : 51));
    drawWeaponSprite(ctx,icon,tip.x,tip.y,75+2*Math.sin(s.age*130),null,s.dir+d.mount+Math.sin(s.age*89)*.05);
  } else if (k==="meteor") {
    const t=W(s.age/d.flight,0,1);
    drawWeaponSprite(ctx,"v4_fire",s.x,s.y,s.radius*(.5+.8*t),s.radius*.55,0,.52);
    drawWeaponSprite(ctx,fx,s.x,s.y-295*(1-t*t)-29,138,null,-Math.PI/2);
  } else if (k==="venom" || k==="mortar") {
    const t=W(s.age/d.flight,0,1);
    if (t>=1) return;
    const lift=(k==="mortar"?99:70)*4*t*(1-t);
    const angle=k==="venom" ? t*$ : Math.atan2(s.to.y-s.from.y+396*(2*t-1),s.to.x-s.from.x);
    drawWeaponSprite(ctx,k==="venom"?icon:fx,s.x,s.y-lift,k==="venom"?35:54,null,angle);
  } else if (k==="blackhole") {
    const active=s.age>=s.flight;
    const diameter=active ? s.radius*(1.91+.18*Math.sin(s.age*14)) : 55;
    drawWeaponSprite(ctx,fx,s.x,s.y,diameter,null,s.age*7,active ? .72 : 1);
  } else if (k==="hive") {
    drawWeaponSprite(ctx,icon,s.x,s.y,55+4*Math.sin(s.age*30),null,0);
  } else if (k==="revolver") {
    drawWeaponSprite(ctx,"v6_bolt",s.x,s.y,s.guaranteedCrit?69:45,null,s.dir);
  } else {
    const size=k==="missile"?65:k==="drain"?34:k==="bug"?39:47+24*s.hot;
    drawWeaponSprite(ctx,fx,s.x,s.y,size,null,k==="bug" ? s.dir-2.8 : s.dir);
  }
}
