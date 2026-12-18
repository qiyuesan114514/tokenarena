"use strict";
// 只在当前地图的原生池里抽，不向其他生态借怪补位
// 通用怪最多占随机槽位的 23%，其余由本地基础种、未满员的专家怪分摊
function localSpawnTable(run) {
  const eco=ecologyForMap(run.field.spec.id), cfg=run.waveCfg;
  const specialists=eco.specialists.filter(d=>d.first<=run.wave && d.min<=run.danger);
  const candidates=[];
  let total=0;
  for(const id of eco.common) {
    const weight=id==="crawler"?.095:cfg[id];
    if(weight>0)candidates.push({id,end:total+=weight});
  }
  return {basic:eco.basic,specialists,candidates,total,share:Math.min(.23,total)};
}
function waveFoe(run, debutSlot, counts=activeFoeCounts(run)) {
  const table=run.field.spawns??=localSpawnTable(run);
  let available=0;
  for(const d of table.specialists) {
    if(counts.get(d.id)>=d.cap)continue;
    if(debutSlot && d.first===run.wave && !counts.has(d.id))return d.id;
    available+=d.weight;
  }
  let roll=run.rng();
  if(roll<table.share) {
    const target=roll*table.total/table.share;
    for(const item of table.candidates)if(target<item.end)return item.id;
    return "crawler";
  }
  roll-=table.share;
  const experts=Math.min(.54,available*3.2);
  if(roll<experts) {
    let pick=roll*available/experts;
    for(const d of table.specialists) {
      if(counts.get(d.id)>=d.cap)continue;
      if((pick-=d.weight)<0)return d.id;
    }
  }
  const index=Math.floor((roll-experts)*table.basic.length/(1-table.share-experts));
  return table.basic[index]||table.basic[0];
}

// 近身小怪各走各的路，不另起攻击或碰撞计时器，也不消耗随机流
// 弧线、变速只修正当前移动，护盾、急速、减速和自定义倍率仍由公共管线结算
const ECO_STEPS={
  v18_hermit:(f,d,t,s)=>[d+.67*s*Math.sign(Math.sin(f.age*3)),f.speed],
  v18_magma:(f,d)=>[d,f.speed*(f.hp*2<=f.max?1.32:1)],
  v18_fox:(f,d,t,s)=>[d+.81*s*W((t-50)/200,0,1),f.speed],
  v18_chip:(f,d,t,s,dt)=>{
    if(!(f.gridStep>0)){ f.gridStep=.44; f.gridHeading=d; }
    f.gridStep-=dt;
    return [f.gridHeading,f.speed];
  },
  v18_cap:(f,d)=>[d,f.age%1.48<1.11?f.speed*1.25:0],
  v18_helm:(f,d,t)=>[d,f.speed*(t<154?1.19:1)],
  v18_planet:(f,d,t,s)=>[d+s*.91*W((200-t)/92,0,1),f.speed],
  v18_lizard:(f,d)=>[d,f.speed*(.83+Math.min(.35,f.age*.06))],
  v18_panda:(f,d,t,s)=>[d+s*Math.sin(f.age*4.1)*.64,f.speed],
  v18_clown:(f,d)=>[d,f.speed*(1+.64*Math.sin(f.age*7.3))],
  v18_cloud:(f,d,t,s)=>[d+s*(f.hp<f.max?-.42:.42),f.speed],
  v18_scarab:(f,d,t,s)=>[d+(t<139?-.6*s:0),f.speed]
};
TRENCH_MOVES.nativePursuit=(run,f,d,t,dt)=>
  ECO_STEPS[f.id](f,d,t,(f.side||1)*W((t-36)/48,0,1),dt);
