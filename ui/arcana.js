"use strict";
// 三张牌在同一块冻结的实景上选择。回看使用原数据，但不给再次领取的入口。
function presentArcana(run) {
  const hand = offerArcana(run);
  if (!hand) return;
  ht.reset();
  dt("arcana", arcanaPanel(run, hand));
}
function arcanaHint(run,id) {
  const hint = arcanaSource(run,id);
  const title = hint.names.length ? "可触发："+hint.names.join("、") : hint.note;
  const label = hint.names.length>3 && hint.note!=="适配" ? "适配" : hint.note;
  return `<span class="arcana-fit${hint.missing ? " arcana-need" : ""}" title="${title}" aria-label="${title}">
    <span>${label}</span>${hint.art.map(key=>D(key,"arcana-gear")).join("")}
  </span>`;
}
function arcanaPanel(run, ids, log = false) {
  const next = ARCANA_WAVES.find(n => n > run.wave);
  const caption = log ? "本局法则" : "第 " + run.wave + " 波 · 核心法则";
  const tag = log ? "article" : "button";
  const cards = ids.map((id, index) => {
    const d = ARCANA[id];
    const action = log ? "" : 'data-action="arcana" data-i="'+index+'"';
    return `<${tag} ${action} class="arcana-card" data-id="${id}" style="--ink:${d.color};--leaf:${index}">
      <span class="arcana-label"><span>${d.tag}</span><span class="arcana-mark" aria-hidden="true">${["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ"][Object.keys(ARCANA).indexOf(id)]}</span>${log ? "" : "<kbd>"+(index+1)+"</kbd>"}</span>
      ${D(d.art,"arcana-icon",true)}
      <strong>${d.name}</strong><span class="arcana-copy">${d.text(d)}</span>
      ${arcanaHint(run,id)}
    </${tag}>`;
  }).join("");
  const names = Array.from(run.arcana.owned, id => ARCANA[id].name);
  return `<section class="arcana-sheet v15-panel" data-reading="${log}" role="dialog" aria-modal="true" aria-labelledby="arcana-title">
    <div class="arcana-heading"><h2 id="arcana-title">${caption}</h2>
    ${log ? '<button data-action="close">返回</button>' : "<span>选 1 张，本局生效</span>"}</div>
    <div class="arcana-deck" style="--columns:${ids.length}">${cards}</div>
    <div class="arcana-foot"><span>${log ? "已选 "+names.length+" / "+ARCANA_WAVES.length+" 张" : names.length ? "已选："+names.join("、") : "法则不占武器位"}</span>
      <span>${next ? "下次选牌：第 "+next+" 波" : log ? "本局选牌已结束" : "最后一次选牌"}</span></div>
  </section>`;
}
function arcanaKeys(event) {
  if (et !== "arcana" || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
  const key = event.code;
  if (/^(?:Digit|Numpad)[1-3]$/.test(key)) {
    event.preventDefault();
    if (!event.repeat) st("arcana", Number(key.slice(-1))-1);
  } else if (key === "Tab" || key.startsWith("Arrow")) {
    event.preventDefault();
    const cards = [...T.querySelectorAll("[data-action=arcana]")];
    const dir = key==="ArrowLeft" || key==="ArrowUp" || event.shiftKey ? -1 : 1;
    const i = cards.indexOf(document.activeElement);
    cards[(i+dir+cards.length)%cards.length].focus();
  } else if (event.repeat && (key==="Enter" || key==="Space")) event.preventDefault();
}
