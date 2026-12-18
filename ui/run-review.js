"use strict";

// 只认本波真正扣到零的那一下，不从身边的怪或上一波记录猜死因
function fatalHit(run) {
  const hit=run.deathCause;
  return run.phase==="lost" && run.finishReason==="lost" && hit?.wave===run.wave &&
    hit.source && hit.attack && Number.isFinite(hit.amount) && hit.amount>0 ? hit : null;
}
function hpLostText(amount) {
  return amount<.01 ? "掉血不足 0.01" : "扣血 "+amount.toLocaleString("zh-CN",{maximumFractionDigits:2});
}
function deathCauseHTML(hit) {
  if (!hit) return "";
  return `<div class="death-cause">
    <b>最后一击</b><strong class="death-amount">${hpLostText(hit.amount)}</strong>
    <div><span class="death-source">${hit.source}</span> · <span class="death-attack">${hit.attack}</span></div>
  </div>`;
}

// 只读结算时的战局。击败归属按武器原型合计，不把无来源的地形、持续伤害猜成主武器输出。
function creditedArms(run) {
  return Object.entries(run.progress.kills)
    .filter(([id,n])=>Ft.includes(id) && Number.isSafeInteger(n) && n>0)
    .sort((a,b)=>b[1]-a[1]);
}
function reviewRecipe(run) {
  // 已备齐时按开箱的真实优先级；否则先看阶数高、已有配件的武器。
  const pending=run.kit.filter(k=>!k.evolved && EVOLUTION_RECIPES[k.id]);
  if (!pending.length) return "";
  const has=k=>run.items.includes(EVOLUTION_RECIPES[k.id].passive);
  const wp=nextEvolution(run) || pending.sort((a,b)=>b.tier-a.tier || Number(has(b))-Number(has(a)))[0];
  const evo=EVOLUTION_RECIPES[wp.id], item=itemsById.get(evo.passive);
  const step=wp.tier<MAX_TIER ? "还要升到 "+mt[MAX_TIER-1]+" 阶" : "已满阶";
  return `<div class="review-recipe">${D(evo.art)}<div><b>${w[wp.id].name} → ${evo.name}</b>
    <span>${step} · ${has(wp)?"已有":"缺"}「${item.name}」 · ${recipeReady(wp,run.items)?"已就绪，下箱优先进化":"凑齐后开箱进化"}</span></div></div>`;
}
function runReview(run) {
  const won=run.phase==="won", exit=run.finishReason==="abandoned";
  const state=won?"通关":exit?"主动结束":"倒下";
  const field=run.field.spec, credits=creditedArms(run);
  const casts=run.synergy.casts, cards=[...run.arcana.owned];
  const links=[];
  if (casts.wire) links.push("接线 "+re(casts.wire)+" 次");
  for (const [key,card] of Object.entries(DUO_TABLE))
    if (casts[key]) links.push(card.name+" "+re(casts[key])+" 次");
  const time=!won && run.wave!==CLEAR_WAVE && run.left>0 ? " · 还剩 "+Math.ceil(run.left)+" 秒" : "";
  const swap=!won && run.trial===collection.trial;
  const pick=credits[0]?.[0];
  const preview=pick && pick!==StW && canUseWeapon(pick,run.hero) ? pick : "";
  return `<section class="dialog run-review" role="dialog" aria-modal="true" aria-labelledby="review-head">
    ${P("close","返回战报","x")}
    <header><h2 id="review-head">${run.hero.name} · ${state}</h2>
      <span>${run.wave>CLEAR_WAVE?"无尽 · ":""}第 ${run.wave} 波 · ${field.name}${time}</span></header>
    <div class="review-body" tabindex="0" role="region" aria-label="本局战斗记录">
      ${deathCauseHTML(fatalHit(run))}
      <div class="review-score"><b>武器击败数</b><span>只计有武器归属的最后一击</span></div>
      ${credits.length ? `<div class="review-leaders">${credits.slice(0,3).map(([id,n])=>
        `<div>${D(id)}<span>${w[id].name}</span><strong>${re(n)}</strong></div>`).join("")}</div>` :
        `<div class="review-empty">${run.kills?"这局击杀都没算在具体武器名下":"这局一只怪都还没干掉呢"}</div>`}
      ${links.length?`<div class="review-line"><b>联动</b>${links.join(" · ")}</div>`:""}
      ${cards.length?`<div class="review-line"><b>法则</b>${cards.map(id=>`<span>${D(ARCANA[id].art)}${ARCANA[id].name}</span>`).join("")}</div>`:""}
      ${customEnemies(run.enemyTuning)?`<div class="review-line"><b>怪物自调</b>${ENEMY_TUNING_FIELDS.map(([key,label])=>label+" "+run.enemyTuning[key]+"%").join(" · ")}</div>`:""}
      ${reviewRecipe(run)}
    </div>
    <footer><button class="${swap?"sub":"primary"}" data-action="close">返回战报</button>
      ${swap?`<button class="primary" data-action="review-setup" data-v="${preview}">${preview?"试试"+w[preview].name+"起手":"换开局武器"}</button>`:""}
    </footer>
  </section>`;
}

// 练习在原战报上确认，不经创建正式断点的开局页面
function practicePanel(run) {
  const {seed,first,starter}=checkpoints.origin(run);
  const groups=ARM_FAMILIES.map(([family,name])=>{
    const ids=ARM_GROUPS[family].filter(id=>canUseWeapon(id,run.hero,run));
    if (!ids.length) return "";
    return `<optgroup label="${name}">${ids.map(id=>
      `<option value="${id}" ${id===starter?"selected":""}>${w[id].name}${id===starter?" · 上局起手":""}</option>`).join("")}</optgroup>`;
  });
  return `<section class="dialog run-review practice-panel" role="dialog" aria-modal="true" aria-labelledby="practice-heading">
    ${P("close","返回战报","x")}
    <header><h2 id="practice-heading">同种子练习</h2>
      <span>${run.hero.name} · 危险 ${run.danger} · 首图 ${maps[first].name}</span></header>
    <div class="review-body" tabindex="0">
      <div class="practice-key">种子 #${seed.toString(16).padStart(8,"0").toUpperCase()} · ${run.trial?"试玩武器池":"正式武器池"}</div>
      ${customEnemies(run.enemyTuning)?`<div>沿用上局自调：${ENEMY_TUNING_FIELDS.map(([key,label])=>label+" "+run.enemyTuning[key]+"%").join(" · ")}</div>`:""}
      <div>从第 1 波重来，地图顺序和试炼不变，换武器或走位会改变战局</div>
      <b>不存档，不上榜，不记图鉴</b>
    </div>
    <footer>
      <label for="practice-starter">开局武器</label>
      <select id="practice-starter">${groups.join("")}</select>
      <button class="primary" data-action="practice-launch">开始练习</button>
    </footer>
  </section>`;
}
function launchPractice(previous) {
  const start=checkpoints.origin(previous), starter=S("practice-starter")?.value;
  if (!start || !starter) return;
  whenBoardReady(start.first,()=>{
    if (m!==previous || et!=="practice" || S("practice-starter")?.value!==starter) return;
    const run=checkpoints.practice(previous,t=>x.sfx(t),starter);
    if (!run) return fullNotice("这把不能起手，换一把试试");
    holdPreviousFloor();
    m=run;
    Lt=gt.indexOf(m.hero);
    StW=starter;
    selectedDanger=m.danger;
    stageResizePending=false;
    tt.resize(m);
    checkpoints.start(m);
    H();
  });
}
