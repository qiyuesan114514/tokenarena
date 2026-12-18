"use strict";
// 新武器共用工坊发射、命中、绘制和清场路径。下列注册表只保存行为，数值见 data/。
// 每只火环、骰子、轮盘和魔典都是独立的 shots 池对象。特效丢帧不改变战斗结果。
function ringStep(run,s,dt,d) {
  Object.assign(s,qt(run.p));
  while (s.count<d.beats && s.age+1e-8>=s.next) {
    const half=s.reach/(2*d.beats), spread=Math.max(half,d.band*s.reach/d.range);
    s.ring=half*(2*s.count+1);
    // 圈心随玩家走。内、中、外三次各自采样，擦过两道火边可受两次伤害。
    for (const f of foeCandidates(run,s,s,s.ring+spread,2)) {
      if (!foeReady(f) || Math.abs(Math.sqrt(M(s,f))-s.ring)>spread+f.r) continue;
      J(run,f,s,12);
      markStatus(run,f,"burn",s.power,d.burn,true,s.id);
    }
    s.next=++s.count*s.span/d.beats;
  }
  if (s.age+1e-8>=s.span) s.left=0;
}
function startDice(run,s,wp,target,d) {
  // 同一个局内随机源，幸运只改变所掷点数的分布，不单独重掷伤害。
  const skew=1+W(run.stats.luck*.01,-.35,.8);
  const face=1+Math.min(5,Math.floor(6*Math.pow(run.rng(),1/skew)));
  const count=Math.max(1,face-3), angle=s.dir;
  for (let i=0;i<count;i++) {
    const offset=(i-(count-1)/2)*18;
    const p=A(wp,angle+Math.PI*.5,offset);
    const die=i ? spawnShot(run,s,p.x,p.y,O(p,target),d.speed,7,s.left) : s;
    die.x=p.x; die.y=p.y; die.dir=O(p,target);
    die.workshop="dice"; die.face=face;
    die.speed=d.speed; die.left=s.reach+100;
    die.pierce=face<=2 ? Infinity : run.stats.pierce;
  }
}
function diceStep(run,s,dt,d) {
  if (s.face!==3 && s.face!==4) return travelRound(run,s,dt,d);
  const prev=qt(s), distance=Math.min(s.speed*dt,s.left);
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || !Nt(prev,s,f,s.r)) continue;
    weaponFX(run,s,d.fx,72,.22,{angle:s.dir});
    weaponFX(run,s,"rocket_sparks",s.radius*2,.25);
    // 保留原弹的命中标记，整次爆破只能触发一次「折光」。
    workshopBlast(run,s,s.radius,112);
    s.left=0;
    break;
  }
}
function startRoulette(run,s,wp,target,d) {
  Object.assign(s,s.to);
  if (run.rouletteWave!==run.wave) {
    run.rouletteWave=run.wave;
    run.rouletteSpent=0;
  }
  // 幻影复制照常爆炸，但没有代替玩家扣钱的权利。
  wp.volleyIndex=(wp.volleyIndex||0)+1;
  s.ante=!wp.original && wp.volleyIndex%d.cycle===0 && run.balance>=1 && run.rouletteSpent<d.cap;
  s.span=Math.min(d.spin,s.span);
}
function rouletteStep(run,s,dt,d) {
  if (s.age+1e-8<s.span) return;
  // 只在落点结算时扣款，离场的弹体不扣；同一帧的多把武器共用限额。
  const paid=s.ante && run.balance>=1 && run.rouletteSpent<d.cap;
  if (paid) {
    run.balance--;
    run.rouletteSpent++;
    const won=run.rng()<d.jackpot;
    if (won) {
      s.power*=2;
      spawnDrop(run,"coin",s.x,s.y,d.prize,true);
      weaponFX(run,s,"v6_coin",58,.42,{lift:21});
      run.sound("chip");
    }
    spawnTick(run,s.x,s.y-38,won?"押 1 · 掉 "+d.prize:"押 1 · 未中",won?"#ffe08c":"#ffc9ae",.72);
  }
  workshopBlast(run,s,s.radius,136);
  weaponFX(run,s,d.fx,s.radius*2,.24,{angle:s.dir});
  weaponFX(run,s,"rocket_sparks",s.radius*1.76,.26);
  s.left=0;
}
// 试玩和正式局都只读本局的击败计数，读档后继续累计。
function startTome(run,s,wp,target,d) {
  s.target=target;
  Object.assign(s,qt(target));
  const souls=s.souls=W(run.progress.kills[s.id]||0,0,d.cap);
  s.power*=1+d.bonus*souls;
  s.bites=1+Math.floor(souls/10);
  s.next=.085;
}
function tomeStep(run,s,dt,d) {
  if (foeReady(s.target)) Object.assign(s,qt(s.target));
  while (s.count<s.bites && s.age+1e-8>=s.next) {
    // 追加吞咬只发生在最初的吞噬区附近，不无限往屏外跳。空咬不加层数。
    const f=s.count===0 && foeReady(s.target) ? s.target :
      Tt(foeCandidates(run,s,s,s.radius,2),s,s.radius,s.hits);
    if (!f) { s.left=0; return; }
    s.hits.add(f);
    const before=run.progress.kills[s.id]||0;
    const power=s.power;
    if (s.count) s.power*=.5;
    J(run,f,s,18);
    s.power=power;
    weaponFX(run,f,d.fx,s.count?54:84,.26,{angle:s.dir});
    const after=run.progress.kills[s.id]||0;
    if (after>before && after<=d.cap && after%10===0)
      spawnTick(run,f.x,f.y-33,"魔典伤害 +"+Math.round(100*d.bonus*after)+"%","#e4bcff",.72);
    s.target=null;
    s.count++;
    s.next+=.055;
  }
  if (s.count>=s.bites) s.left=0;
}
Object.assign(WORKSHOP_START,{dice:startDice, roulette:startRoulette, tome:startTome});
Object.assign(WORKSHOP_STEP,{ring:ringStep,dice:diceStep,roulette:rouletteStep,tome:tomeStep});
Object.assign(WORKSHOP_DRAW_EXT,{
  ring(ctx,s,d) {
    const wave=s.age*d.beats/s.span;
    drawWeaponSprite(ctx,d.fx,s.x,s.y,2.15*(s.ring||s.reach/(d.beats*2)),null,s.age*4,.72+.16*Math.cos(wave*$));
  },
  dice(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.face<3?39:s.face<5?48:32,null,s.dir+s.age*14);
  },
  roulette(ctx,s,d) {
    const t=W(s.age/s.span,0,1);
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*(1.14+t*.85),null,2.8*$*(2*t-t*t),s.ante ? .96 : .74);
    if (s.ante) drawWeaponSprite(ctx,"v6_coin",s.x,s.y,32,null,0,.91);
  },
  tome(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,53+26*s.souls/d.cap,null,-s.age*7,.91);
  }
});
