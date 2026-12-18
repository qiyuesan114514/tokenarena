"use strict";

function checkpointActions() {
  const d=checkpoints.read();
  if(!d)return '<button class="primary start" data-action="start">'+u("play")+'开始游戏</button>';
  const hero=gt.find(h=>h.id===d.hero);
  const title=d.play?"第 "+(d.wave+1)+" 波":d.wave+" 波"+(d.phase==="shop"?"商店":d.phase==="upgrade"?"升级":"开箱");
  const line=hero.name+" · 危险 "+d.danger;
  return '<div class="resume-menu"><button class="primary start" data-action="continue">'+
    '<b>继续 · '+title+'</b><small>'+line+'</small></button>'+
    '<button class="sub" data-action="start">新开局</button></div>';
}
function refreshCheckpointActions() {
  const group=document.getElementById("checkpoint-actions");
  if(group)group.innerHTML=checkpointActions();
}
function resumeSavedGame() {
  if (!["home","opening"].includes(Dt()) || et) return;
  const saved=checkpoints.read();
  if(!saved){refreshCheckpointActions();fullNotice("没找到可续玩的进度");return;}
  const r=checkpoints.restore(saved,t=>x.sfx(t));
  const floor=mapIndex(r, r.wave+Number(saved.play));
  whenBoardReady(floor,()=>{
    // 开图等候时另一个标签页可能抢先进入，不能把旧快照写回去。
    if(JSON.stringify(checkpoints.read())!==JSON.stringify(saved)) {
      refreshCheckpointActions();fullNotice("存档进度刚变过，再点一次继续");return;
    }
    m=r;
    nextRunMap=undefined;
    openingBag.record(floor,false);
    stageResizePending=false;
    Lt=gt.indexOf(m.hero); StW=saved.starter; selectedDanger=m.danger;
    achievementToast(m);
    tt.resize(m);
    if(saved.play) {
      checkpoints.start(m,saved.card);
    } else {
      // 只恢复结算结果，不重新刷敌或触发开波。用已解码的原地图重建冻结底图。
      floors.prepare(m);
      const img=floors.cache.get(floor).img, {width,height}=tt.canvas;
      const scale=Math.max(width/img.width,height/img.height);
      tt.ctx.setTransform(1,0,0,1,0,0);
      tt.ctx.drawImage(img,(width-scale*img.width)/2,(height-scale*img.height)/2,img.width*scale,img.height*scale);
    }
    H();
  });
}
