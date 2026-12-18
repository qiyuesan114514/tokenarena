"use strict";
// 图鉴只读运行表和正式档。选中、筛选和翻页只更新发生变化的节点。
const archiveView={tab:"arms", family:"all", tag:"all", quality:"all", shelf:"all", recipe:"sets", world:"heroes", area:"all", foeClass:"all", foeSeen:"all", foeArea:"all", rankGuide:false, picked:{}};
const codexEntry = (suffix="") => `<button class="sub book-entry ${suffix}" data-action="codex">${D("v6_book")}图鉴</button>`;
function collectionRate() {
  const seen=Object.values(collection.foes).filter(f=>f.seen).length;
  const known=collection.unlocked.size, found=known+seen, total=Ft.length+Object.keys(_t).length;
  return {seen,known,found,total,percent:Math.round(100*found/total)};
}
function archiveOptions(key,caption,entries) {
  return `<select aria-label="${caption}" data-cfilter="${key}">${entries.map(([value,text])=>
    `<option value="${value}" ${String(value)===archiveView[key]?"selected":""}>${text}</option>`).join("")}</select>`;
}
function archiveChoice(key,value,label) {
  return `<button data-action="archive-${key}" data-v="${value}" aria-pressed="${archiveView[key]===value}">${label}</button>`;
}
// 书签只重排阅读入口。收藏分母仍为武器解锁和怪物遭遇，不凭空给地图或角色加进度。
function archiveBookmarks() {
  const sections=[
    ["world","角色",gt.length,"dragon_girl"], ["arms","武器",Ft.length,"v13_greatsword_icon"],
    ["foes","怪物",Object.keys(_t).length,"v5_sting"], ["maps","地图",maps.length,"v6_pearl"],
    ["recipes","羁绊与配方",null,"v6_crystal"]
  ];
  return sections.map(([id,title,count,art])=>
    archiveChoice("tab",id,D(art)+'<span>'+title+'</span>'+(count==null?"":'<small>'+count+'</small>'))).join("");
}
function archivePanel() {
  const {found,total,percent}=collectionRate(), trial=collection.trial;
  const notice=m?.practice?"练习局不记图鉴，开关下局生效":!collection.persistent?"进度暂存本次会话" :
    m && m.trial!==trial ? "下局生效 · 本局仍为"+(m.trial?"试玩":"正式") : trial?"试玩不影响正式进度":"";
  return `<section class="codex v15-panel" aria-label="冒险手账">
    <header class="archive-head">
      <div class="archive-brand">${D("v6_book")}<div><h2>冒险手账</h2></div></div>
      <div class="archive-score" title="已解锁武器与已遭遇怪物的总收集度">
        <div><b>总收集度 <strong>${percent}%</strong></b><span>${found} / ${total}</span></div>
        <progress aria-label="已收集武器与怪物" max="${total}" value="${found}"></progress>
      </div>
      <div class="trial-control"><button data-action="trial" aria-pressed="${trial}" aria-label="试玩模式" title="试玩可预览全部武器和怪物，不影响正式进度">${trial?"关闭试玩":"开启试玩"}</button><small>${notice}</small></div>
      <button class="archive-close" aria-label="关闭图鉴" data-action="close">×</button>
    </header>
    <nav class="archive-tabs" aria-label="图鉴分类">${archiveBookmarks()}</nav>
    <div class="archive-body">${archiveView.tab==="recipes"?recipePage():["world","maps"].includes(archiveView.tab)?worldPage():indexPage()}</div>
  </section>`;
}
function archiveQuality(id) {
  return w[id].exclusiveFor?EXCLUSIVE:Math.max(1,collection.weapons[id].tier);
}
function archiveKnown(id,isWeapon) {
  return isWeapon ? collection.allows(id) : collection.trial || collection.foes[id].seen;
}
function archivePortrait(id,isWeapon) {
  return D(isWeapon?id:_t[id].archive.art, archiveKnown(id,isWeapon)?"":"silhouette");
}
function milestoneLine(row) {
  const now=Math.min(row.goal,collection.best[row.key]||0),done=now>=row.goal;
  const active=m && !m.trial && !m.practice && !done && row.scope==="run" && !["danger","dragon"].includes(row.key);
  const live=active ? " · 本局 "+(m.progress.values[row.key]||0)+"/"+row.goal : "";
  return `<div class="goal-info"><b>${row.title}${row.secret ? " · 解锁"+w[row.id].name : ""}</b><span>${done?"已达成 · ":""}${row.text}${live}</span></div><strong>${now}/${row.goal}</strong>`;
}
// 窄屏标签沿用二字简称，页内标题明确完整分类；羁绊由武器定义的 tag 单独计算。
const ARM_SECTION_TITLES = {近战:"近战", ranged:"远程 / 弹道", 元素:"元素 / 异常", 召唤:"召唤 / 阵地", 特殊:"特殊 / 经济"};
function armCategoryName(id) {
  return ARM_SECTION_TITLES[armFamily(id)];
}
function armOnShelf(id, shelf) {
  if (shelf==="equipped") return !!m?.kit.some(k=>k.id===id);
  if (shelf==="common") return !w[id].exclusiveFor && INITIAL_ARMS.includes(id);
  if (shelf==="exclusive") return !!w[id].exclusiveFor;
  if (shelf==="secret") return !!UNLOCKS[id]?.secret;
  return shelf==="all" || (shelf==="owned")===collection.unlocked.has(id);
}
// 图鉴只查与实战相同的生态池，不参与抽怪，也不改玩家遭遇记录
function archiveHabitat(id) {
  const {native,common,special}=ecologyForEnemy(id);
  if(native.length) {
    const best=maps.find(d=>LOCAL_FAVORITES[d.id]===id);
    return native.join("、")+(best?" · "+best.name+"更常见":"");
  }
  if(special) return special;
  return common.length===new Set(maps.map(d=>d.group)).size?"各地都能碰到":"跨区 · "+common.join("、");
}
function archiveRankGuide() {
  const ranks=FOE_RANKS.map(({name,color,description,mark})=>
    `<div class="archive-rank-row"><dt style="color:${color}">${mark||"无标"} · ${name}</dt><dd>${description}</dd></div>`).join("");
  const traits=Object.values(FOE_AFFIXES).map(({name,description,mark})=>
    `<div class="archive-affix-row"><dt>${mark} · ${name}</dt><dd>${description}</dd></div>`).join("");
  return `<section class="archive-rank-guide"><h3>阶位与词条</h3>
    <p>同一种怪也能升阶，看头顶的数字和词条</p>
    <dl>${ranks}</dl><h4>词条看这里</h4><dl>${traits}</dl></section>`;
}
function archiveMapRoster(id,compact) {
  const {native,common}=ecologyForMap(id);
  const favorite=LOCAL_FAVORITES[id];
  const names=ids=>ids.map(k=>k===favorite?`<strong>${_t[k].name}</strong>`:_t[k].name).join("、");
  if(compact) {
    const end=native.length>4?"等 "+native.length+" 种":"";
    return `<p class="archive-native" data-native="${native.join(" ")}"><b>专属怪物</b> ${names(native.slice(0,4))}${end}</p>`;
  }
  return `<b>专属怪物</b>　${names(native)}<br>金字是这张图更常刷的怪`+(common.length?`<br><b>通用怪物</b>　${names(common)}`:"");
}
function indexPage() {
  const a=archiveView,isWeapon=a.tab==="arms",tasks=isWeapon && a.shelf==="tasks";
  // 本局筛选只在持有武器时可选。回到标题页后不留下无法清空的空列表。
  if (!m && a.shelf==="equipped") a.shelf="all";
  let ids=isWeapon?Ft.slice():Object.keys(_t).sort((a,b)=>parseInt(_t[a].archive.wave)-parseInt(_t[b].archive.wave));
  let filters, familyBar="", groups=[];
  if(isWeapon) {
    if(tasks) ids=MILESTONES.map(row=>row.id);
    else ids=ids.filter(id=>
      (a.tag==="all" || w[id].tag===a.tag || w[id].traits.includes(a.tag) ||
        (a.tag==="元素" && ["中毒","毒场","灼烧","减速","冻结","感电"].some(k=>w[id].traits.includes(k)))) &&
      (a.quality==="all" || String(archiveQuality(id))===a.quality) &&
      armOnShelf(id,a.shelf));
    if(!tasks) {
      groups=ARM_FAMILIES.map(([cat,name])=>({cat,name,list:ids.filter(id=>armFamily(id)===cat)}));
      familyBar=`<nav class="archive-families" aria-label="攻击方式">${[{cat:"all",name:"全部",list:ids},...groups].map(({cat,name,list})=>
        archiveChoice("family",cat,name+'<small>'+list.length+'</small>')).join("")}</nav>`;
      groups=groups.filter(g=>g.list.length && (a.family==="all"||g.cat===a.family));
      ids=groups.flatMap(g=>g.list);
    }
    filters=archiveOptions("shelf","收集状态",[["all","全部武器"],...(m?[["equipped","本局装备"]]:[]),["common","初始通用"],["exclusive","角色专武"],["secret","成就武器"],["owned","已解锁"],["locked","待解锁"],["tasks","成就进度"]])+
      (tasks?`<span>单局目标保留最佳记录</span>`:archiveOptions("tag","羁绊和效果",[["all","全部标签"],...Object.keys(yt).map(k=>[k,k+"羁绊"]),["元素","元素效果"],["经济","经济"]])+
      archiveOptions("quality","个人最高品质",[["all","全部品质"],...Rt.map((q,i)=>[i+1,q])]));
  } else {
    const family=f=>f.boss?"boss":f.elite?"elite":"common";
    const areas=[...new Set(maps.map(d=>d.group))];
    const inArea=id=>{
      if(a.foeArea==="all")return true;
      const eco=ecologyForEnemy(id);
      if(a.foeArea==="common")return !!eco.common.length;
      if(a.foeArea==="special")return !!eco.special;
      return eco.native.includes(a.foeArea);
    };
    ids=ids.filter(id=>inArea(id) && (a.foeClass==="all" || family(_t[id])===a.foeClass) &&
      (a.foeSeen==="all" || (a.foeSeen==="seen")===collection.foes[id].seen));
    filters=archiveOptions("foeClass","怪物类型",[["all","全部怪物"],["common","普通"],["elite","精英"],["boss","首领"]])+
      archiveOptions("foeSeen","怪物遭遇情况",[["all","全部记录"],["seen","已遭遇"],["unknown","未遭遇"]])+
      archiveOptions("foeArea","出没生态",[["all","全部生态"],...areas.map(k=>[k,k]),["common","通用怪"],["special","特殊登场"]])+
      `<button data-action="archive-rank" aria-controls="foe-info" aria-pressed="${a.rankGuide}" aria-label="阶位与词条">${a.rankGuide?"返回":"阶位表"}</button>`;
  }
  if(!ids.includes(a.picked[a.tab]))a.picked[a.tab]=ids[0];
  const current=a.picked[a.tab], guide=!isWeapon && a.rankGuide;
  if(isWeapon) filters+=archiveChoice("shelf",tasks?"all":"tasks",tasks?"返回武器":D("v6_medal")+"成就");
  const cell=id=>{
    const known=archiveKnown(id,isWeapon), def=isWeapon?w[id]:_t[id];
    const tone=isWeapon?U[archiveQuality(id)-1]:def.boss?"#ff957a":def.elite?"#ffce7d":"#82ded7";
    const name=known||isWeapon?def.name:"未遭遇";
    const badge=isWeapon?(known?(def.exclusiveFor?"专属":mt[archiveQuality(id)-1]):"未解锁") :
      (def.boss?"首领":def.elite?"精英":"");
    return `<button class="archive-cell ${known?"":"locked"}" data-action="archive-pick" ${isWeapon?`data-family="${armFamily(id)}"`:`data-foe="${id}"`} data-v="${id}"
      style="--ink:${tone}" aria-pressed="${!guide && id===current}" title="${name}">
      ${archivePortrait(id,isWeapon)}
      ${tasks?milestoneLine(UNLOCKS[id]):`<span>${name}</span><small>${badge}</small>`}
    </button>`;
  };
  const cells=isWeapon&&!tasks ? groups.map(({cat,name,list})=>
    `<h3 class="archive-group" data-arm-group="${cat}">${ARM_SECTION_TITLES[cat]} <small>${list.length} 把</small></h3>`+
    list.map(cell).join("")).join("") : ids.map(cell).join("");
  return `<div class="archive-index"><div><div class="archive-filters">${filters}<em>${ids.length} ${tasks?"项":isWeapon?"把":"种"}</em></div>${familyBar}</div>
    <div class="archive-grid ${tasks?"task-list":""}">${cells || `<div class="archive-empty"><p role="status">没筛到符合条件的${isWeapon?"武器":"怪物"}</p><button class="clear-arm-filters" data-action="archive-clear">清除筛选</button></div>`}</div>
    <div class="archive-foot">${isWeapon?(tasks?"带「解锁」标的目标达成后，对应武器永久加入开局和商店":"按攻击方式分组，卡片标的是拿过的最高阶数，没摸过按普通算"):collection.trial?"试玩模式能偷看全图鉴随便玩，不写进正式存档":"局内遇见过就会点亮剪影，开试玩模式能直接看全图鉴"}</div></div>
    <article class="archive-detail" ${isWeapon?"":'id="foe-info" tabindex="0"'} ${current||guide?"":"inert aria-hidden=\"true\""}>${guide?archiveRankGuide():current?(isWeapon?armProfile(current):enemyProfile(current)):""}</article>`;
}
function archiveStats(rows) {
  return `<div class="archive-stats">${rows.map(([key,v])=>`<div><span>${key}</span><b>${v}</b></div>`).join("")}</div>`;
}
function portraitHeader(id,arms,tags) {
  const ids=arms?Ft:Object.keys(_t),def=arms?w[id]:_t[id];
  const art=archivePortrait(id,arms), open=archiveKnown(id,arms);
  const visual=open ? `<button class="archive-loupe" data-action="archive-zoom" data-v="${id}" aria-label="鉴赏${def.name}">${art}<span>鉴赏</span></button>`:art;
  return `<div class="archive-hero">${visual}<div><small>图录 ${String(ids.indexOf(id)+1).padStart(2,"0")}</small>
    <h3>${arms||archiveKnown(id,false)?def.name:"未知生物"}</h3><div class="archive-tags">${tags.map(t=>`<span>${t}</span>`).join("")}</div></div></div>`;
}
function armProfile(id) {
  const def=w[id],stat=collection.weapons[id],row=def.milestone,recipe=def.recipe, info=recipeInfo(m,id);
  const visible=collection.allows(id),earned=collection.unlocked.has(id);
  const traits=[armCategoryName(id),def.tag+"羁绊",...def.traits];
  const ranks=m?.kit.filter(k=>k.id===id).map(k=>k.evolved?"已进化":mt[k.tier-1]);
  if (ranks?.length) traits.unshift("本局 "+ranks.join(" / "));
  if(def.exclusiveLabel)traits.push(def.exclusiveLabel);
  else if(earned)traits.push(row?.secret?"成就解锁":"初始开放");
  const header=portraitHeader(id,true,visible?traits:[armCategoryName(id),def.tag+"羁绊","尚未解锁"]);
  const goal=row?`<div class="archive-goal">${D("v6_medal")}${milestoneLine(row)}</div>`:"";
  if(!visible) return header+goal+`<p>做完「${row.title}」就能解锁${def.name}进开局和商店，${row.scope==="total"?"进度多局累计":"单局条件按个人最佳记录算"}</p>`;
  return header+`<p>${def.desc}</p>
    ${archiveStats([["出战局数",stat.runs],["单局最高击杀",stat.kills],["基础范围",def.range]])}
    <div class="archive-ranks"><span>阶数</span>${mt.map((n,i)=>`<b style="color:${U[i]}">${n}</b>`).join("")}
      <span>基础伤害</span>${def.tiers.map(v=>`<b>${v.power}</b>`).join("")}
      <span>间隔 / 秒</span>${def.tiers.map(v=>`<b>${v.delay.toFixed(2)}</b>`).join("")}</div>
    <div class="archive-recipe" data-recipe="${info.state}">${D(recipe.art)}<div>
      <b>${recipe.name} ${stat.evolved?"· 曾进化":""}</b> ${info.label?`<span class="recipe-label">${info.label}</span>`:""}
      <p>${def.name} Ⅴ ＋ ${itemsById.get(recipe.passive).name} ＋ 开箱</p>
      <span>${recipe.desc}</span></div></div>
    ${(def.unlocks||[]).map(u=>`<p>${mt[u.tier-1]} · ${u.name}　${u.desc}</p>`).join("")}
    <p class="archive-hint">接线 · ${def.wire.name}　${def.wire.text}（支持命中、击杀、暴击或挂异常触发）</p>
    ${!earned?"<p>试玩预览 · 正式档尚未解锁</p>":""}${goal}`;
}
// 展开鉴赏与侧栏共用出场资料。特殊首领的难度条件不能回退为危险 0。
function archiveEncounter(id) {
  const f=_t[id],a=f.archive;
  const tier=id==="firewall"?"精英 / 双王局第二首领":f.boss?"首领":f.elite?"精英":"普通";
  const label=String(a.wave).includes("无尽") ? "波次 · "+a.wave :
    `第 ${a.wave} 波${typeof a.wave==="number" && !f.wave && !f.boss?"起":""}`;
  const hint=id==="firewall"?"危险 3 起试炼有概率撞见，危险 5 起第 20 波必出，无尽逢尾数 5 的波次都会来堵门":
    id==="abyss"?"危险 0–7 的第 20 波最终 Boss，再高难度就换别的狠角色坐镇了":
    "危险 "+(f.minDanger||0)+" 起"+(a.hint?" · "+a.hint:"");
  return {tier,label,hint};
}
function enemyProfile(id) {
  const f=_t[id],stat=collection.foes[id],a=f.archive;
  const {tier,label,hint}=archiveEncounter(id);
  return portraitHeader(id,false,[tier,label])+`<p class="archive-habitat"><b>出没生态</b>　${archiveHabitat(id)}</p>
    <p class="archive-hint">${hint}</p>`+
    (!archiveKnown(id,false)?`<p>还没见过这家伙，等它在局内亮完出场预警就会自动收录</p>`:
    archiveStats([["基础生命",f.hp],["护甲减伤",Math.round((f.armor||0)*100)+"%"],["累计击杀",stat.kills]])+
    `<h4>行动观察</h4><p>${a.note}</p>${archiveStats([["基础速度",f.speed],["接触伤害",f.damage],["掉落 Token",f.value]])}
    <p class="archive-hint">出场预警 1 秒 · 亮相保护 ${FOE_ARRIVAL} 秒</p>`);
}
function recipePage() {
  const key=archiveView.recipe;
  const nav=[["sets","套装与联动"],["duos","双重祝福"],["evo","超武配方 · "+Ft.length]];
  let content;
  if(key==="sets"){
    content=Object.entries(yt).map(([tag,d])=>`<section class="archive-tile">
      <h3>${D(Ft.find(id=>w[id].tag===tag))}${tag} · ${V4_TAGS[tag].name}</h3><p>${V4_TAGS[tag].text}</p>
      ${[1,2,3].map(i=>`<p><b>${i*2} 件</b>　${d.text(i)} · 冷却 ${V4_COOLDOWNS[i]} 秒</p>`).join("")}
      <p>接线 · ${WIRE_SKILLS[tag].name}　${WIRE_SKILLS[tag].text}</p></section>`).join("")+
    `<section class="archive-tile spanning"><h3>双系联动 · 各装备两件</h3>
    ${V4_LINKS.map(([a,b,name,tip])=>`<p><b>${a} ＋ ${b} · ${name}</b>　${tip}</p>`).join("")}
    <h3>商店接线 · 冷却 ${WIRE_CD} 秒</h3><p>挑个触发条件绑把武器就能免费白嫖追击，面板倍率：${Object.values(WIRE_TRIGGERS).map(d=>d.name+" "+Math.round(100*d.rate)+"%").join("、")}</p></section>`;
  } else if(key==="duos") {
    content=`<p class="spanning">两边核心各凑齐一个来源，下次升级就能刷出祝福，拆掉核心先暂停、凑回来马上恢复</p>`+
      Object.values(DUO_TABLE).map(d=>`<section class="archive-tile"><h3>${D(d.icon)}${d.name} · ${d.cores.join(" ＋ ")}</h3>
        ${d.cores.map(name=>`<p><b>${name}</b>　${coreText(DUO_CORES[name])}</p>`).join("")}
        <p>${d.trigger}直接${d.effect}（冷却 ${d.cooldown} 秒）</p></section>`).join("");
  } else {
    content=`<p class="spanning">满阶武器配对应道具，开箱按槽位顺序必进化一把（不吃道具），配方没齐时精英和首领宝箱有机会爆三连或五连大奖 · 已进化 ${Ft.filter(id=>collection.weapons[id].evolved).length} / ${Ft.length}</p>`+
      Ft.map(id=>({id,...recipeInfo(m,id)})).sort((a,b)=>a.order-b.order).map(({id,state,label})=>{
        const d=w[id],e=d.recipe,item=itemsById.get(e.passive);
        return `<section class="archive-tile" data-recipe="${state}" data-arm="${id}"><h3>${archivePortrait(id,true)}${d.name} Ⅴ ＋ ${D(item.icon)}${item.name}</h3>
        ${label?`<div class="recipe-label">${label}</div>`:""}
        <p class="recipe-target">${D(e.art)}<b>${e.name}</b>　${e.desc}</p></section>`;
      }).join("");
  }
  return archiveList("recipe",nav,content);
}
function coreText(spec) {
  const options=[];
  if(spec.tag) options.push((spec.count||2)+" 把"+spec.tag+"武器");
  if(spec.crit) options.push("常驻暴击率达到 "+spec.crit+"%");
  if(spec.special) options.push(specialItems.get(spec.special).name);
  if(spec.affix) options.push("改造「"+V4_AFFIX[spec.affix].name+"」");
  options.push(...Ft.filter(id=>hasElement(spec,id)).map(id=>w[id].name));
  return options.join(" / ");
}
function archiveList(key,nav,content,filter="") {
  return `<div class="archive-pages"><nav>${nav.map(([id,text])=>archiveChoice(key,id,text)).join("")}${filter}</nav>
    <div class="archive-cards">${content}</div></div>`;
}
function worldPage() {
  const nav=archiveView.tab==="maps" ? [["maps","生态 · "+maps.length],["hazards","地图异变"]] :
    [["heroes","角色 · "+gt.length],["specials","专属道具 · "+specialItems.size]];
  let content,filter="";
  if(archiveView.world==="heroes") content=gt.map(h=>{
    const sig=V4_SIGNATURES[h.id],def=w[sig.id]||specialItems.get(sig.id);
    return `<section class="archive-tile archive-character" data-character="${h.id}"><h3>${D(h.id)}${h.name} · ${h.type}</h3>
      ${galleryLink(h.id,h.name)}
      <div class="effects">${lt(h.mods)}</div>
      <p><b>${h.trait.name}</b>　${h.trait.desc}</p>
      <p><b>${w[sig.id]?"专武":"专属道具"} · ${def.name}</b>　${sig.skill}</p>
      ${def.skillCap ? def.unlocks.map(u=>`<p><b>${mt[u.tier-1]} · ${u.name}</b>　${u.desc}</p>`).join("") :
        `<p><b>${sig.evolution}</b>　${sig.evolved}</p>`}</section>`;
  }).join("");
  else if(archiveView.world==="specials") {
    content = `<p class="spanning">自带出场、不占 6 个武器格，去商店买同名卡一路升阶，最高升到 Ⅳ 阶</p>` +
      Array.from(specialItems.values(), def => {
        const owner = gt.find(h => h.id === def.exclusiveFor);
        return `<section class="archive-tile archive-special" data-special="${def.id}">
          <h3>${D(def.icon)}${def.name} · ${owner.name}${def.evolvedIcon ? D(def.evolvedIcon) : ""}</h3>
          ${galleryLink(def.id,def.name)}
          ${def.levels.map((row, i) => `<p><b>${mt[i]}</b><span>${row[1]}</span></p>`).join("")}
        </section>`;
      }).join("");
  }
  else if(archiveView.world==="maps") {
    const groups=new Map();
    for(const spec of maps) {
      const tag=spec.group||"海域与据点";
      if(!groups.has(tag))groups.set(tag,[]);
      groups.get(tag).push(spec);
    }
    filter=`<div class="archive-map-filter">${archiveOptions("area","地图生态",[["all","全部生态"],...[...groups].map(([k,b])=>[k,k+" · "+b.length])])}</div>`;
    content=[...groups].filter(([k])=>archiveView.area==="all"||archiveView.area===k).map(([group,rows])=>
      `<h3 class="spanning archive-area" data-area="${group}">${group} <small>${rows.length} 张</small></h3>`+
      rows.map(spec=>`<section class="archive-tile archive-map" data-map="${spec.id}">
      <img src="assets/maps/${spec.id}.webp" alt="${spec.name}" width="160" height="92" loading="lazy" decoding="async">
      <div><h3>${spec.name}</h3><p>${spec.tip}</p>${archiveMapRoster(spec.id,true)}</div>
      ${galleryLink(spec.id,spec.name)}
      <button class="archive-find-foes" data-action="archive-area-foes" data-v="${group}" aria-label="查${group}专属怪物">查${group}怪</button></section>`).join("")).join("");
  }
  else content=`<p class="spanning">全地图异变都不分敌我照打不误，危险 0 无尽起出现，危险 1 第 14 波、危险 2 第 9 波、危险 3 起第 3 波就来，每波首轮预警在 ${HAZARD_PLAN.first} 秒，之后每 8–11.5 秒一波</p>`+
    Object.entries(HAZARD_NOTES).map(([id,[art,tip]])=>`<section class="archive-tile"><h3>${D(art)}${HAZARDS[id].name}</h3><p>${tip}</p></section>`).join("");
  return archiveList("world",nav,content,filter);
}
function patchArchive(reset=false) {
  const node=T.querySelector(".codex");
  if(!node)return;
  const temp=document.createElement("template");
  temp.innerHTML=archivePanel();
  patchStageNode(node,temp.content.firstElementChild);
  for(const s of node.querySelectorAll("[data-cfilter]")) s.value=archiveView[s.dataset.cfilter];
  if(reset)for(const el of node.querySelectorAll(".archive-grid,.archive-cards"))el.scrollTop=0;
  const detail=node.querySelector(".archive-detail");
  if(detail)detail.scrollTop=0;
}
function archiveAction(action,value) {
  if(et!=="codex")return;
  if(action==="archive-dismiss") return closeArchiveGallery();
  if(action==="archive-next") return showArchiveGallery(null,Number(value));
  if(action==="archive-zoom") return showArchiveGallery(value);
  if(action==="archive-rank") {
    archiveView.rankGuide=!archiveView.rankGuide;
    patchArchive();
    if(archiveView.rankGuide)T.querySelector("#foe-info")?.focus({preventScroll:true});
    return;
  }
  archiveView.rankGuide=false;
  if(action==="archive-area-foes") {
    Object.assign(archiveView,{tab:"foes",foeArea:value,foeSeen:"all",foeClass:"all"});
  } else if(action==="archive-tab") {
    archiveView.tab=value;
    if(value==="world")archiveView.world="heroes";
    if(value==="maps")archiveView.world="maps";
  } else if(action==="trial") {
    collection.setTrial(!collection.trial);
    const badge=K.querySelector(".trial-flag");
    if(badge)badge.hidden=!collection.trial;
    refreshCheckpointActions();
  } else if(action==="archive-clear") {
    if(archiveView.tab==="foes") Object.assign(archiveView,{foeClass:"all",foeSeen:"all",foeArea:"all"});
    else Object.assign(archiveView,{family:"all",tag:"all",quality:"all",shelf:"all"});
  } else if(action==="archive-pick") {
    archiveView.picked[archiveView.tab]=value;
  } else archiveView[action.slice(8)]=value;
  patchArchive(action!=="trial" && action!=="archive-pick");
  if(action==="archive-area-foes") {
    T.querySelector('[data-cfilter="foeArea"]')?.focus({preventScroll:true});
  } else if(action==="archive-clear") {
    T.querySelector(archiveView.tab==="foes"?'[data-cfilter="foeSeen"]':'[data-cfilter="shelf"]')?.focus({preventScroll:true});
  }
}
function galleryLink(id,name) {
  return `<button class="gallery-link" data-action="archive-zoom" data-v="${id}" aria-label="鉴赏${name}"><span>鉴赏</span></button>`;
}
// 鉴赏不生成缩略图，不把原图重采样到画布。以当前筛选后的顺序翻页；剪影不进入列表。
function galleryItems() {
  const key=archiveView.tab;
  if(key==="arms" || key==="foes") {
    const arm=key==="arms";
    return [...T.querySelectorAll(".archive-cell:not(.locked)")].map(el=>{
      const id=el.dataset.v, def=arm?w[id]:_t[id];
      const base={id,name:def.name,art:archivePortrait(id,arm)};
      if(arm)return {...base,hint:armCategoryName(id),text:def.desc,more:def.recipe.name+" · "+def.recipe.desc};
      const {tier,label,hint}=archiveEncounter(id);
      return {...base,hint:tier+" · "+label,text:def.archive.note,more:"出没生态 · "+archiveHabitat(id)+"<br>"+hint};
    });
  }
  if(key==="maps")return maps.filter(d=>archiveView.area==="all"||(d.group||"海域与据点")===archiveView.area).map(d=>({
    id:d.id,name:d.name,art:`<img alt="${d.name}" src="assets/maps/${d.id}.webp">`,hint:d.group||"海域与据点",text:d.tip,more:archiveMapRoster(d.id,false)
  }));
  if(archiveView.world==="specials")return [...specialItems.values()].map(d=>({
    id:d.id,name:d.name,art:D(d.icon),hint:gt.find(h=>h.id===d.exclusiveFor).name+" · 专属道具",text:d.levels[0][1],more:"满阶 · "+d.levels.at(-1)[1]
  }));
  return gt.map(h=>({
    id:h.id,name:h.name,art:D(h.id),hint:h.type,text:h.trait.name+" · "+h.trait.desc,
    more:V4_SIGNATURES[h.id].skill
  }));
}
function closeArchiveGallery() {
  const sheet=T.querySelector(".archive-gallery");
  if(!sheet)return false;
  const anchor=sheet.opener;
  sheet.remove();
  const codex=T.querySelector(".codex");
  codex?.removeAttribute("inert");
  (anchor?.isConnected?anchor:codex?.querySelector(".archive-close"))?.focus({preventScroll:true});
  return true;
}
function showArchiveGallery(id,direction=0) {
  let sheet=T.querySelector(".archive-gallery");
  const pages=sheet?.pages||galleryItems();
  if(!pages.length)return;
  const i=sheet ? (sheet.cursor+direction+pages.length)%pages.length : pages.findIndex(page=>page.id===id);
  if(i<0)return;
  if(!sheet) {
    sheet=document.createElement("section");
    sheet.setAttribute("role","dialog");
    sheet.setAttribute("aria-modal","true");
    sheet.setAttribute("aria-label","原画鉴赏");
    sheet.className="archive-gallery";
    sheet.pages=pages;
    sheet.opener=[...T.querySelectorAll('[data-action="archive-zoom"]')].find(el=>el.dataset.v===id);
    sheet.innerHTML=`<article class="gallery-sheet v15-panel">
      <div class="gallery-image"></div>
      <div class="gallery-copy" aria-live="polite"></div>
      <nav aria-label="翻页"><button data-action="archive-next" data-v="-1" aria-label="上一张">‹</button>
      <span class="gallery-page"></span><button data-action="archive-next" data-v="1" aria-label="下一张">›</button></nav>
      <button class="gallery-close" aria-label="收起鉴赏" data-action="archive-dismiss">×</button>
    </article>`;
    T.querySelector(".codex").setAttribute("inert","");
    T.append(sheet);
    sheet.addEventListener("click",ev=>{if(ev.target===sheet)closeArchiveGallery();});
    sheet.addEventListener("keydown",ev=>{
      if(ev.key==="ArrowRight"||ev.key==="ArrowLeft") {
        ev.preventDefault();
        if(pages.length>1)showArchiveGallery(null,ev.key==="ArrowLeft"?-1:1);
      } else if(ev.key==="Tab") {
        const controls=[...sheet.querySelectorAll("button:enabled,.gallery-copy[tabindex='0']")];
        const n=controls.indexOf(document.activeElement);
        controls[(n+(ev.shiftKey?-1:1)+controls.length)%controls.length].focus();
        ev.preventDefault();
      }
    });
    for(const btn of sheet.querySelectorAll("nav button"))btn.disabled=pages.length===1;
    sheet.querySelector(".gallery-close").focus({preventScroll:true});
  }
  const page=pages[i];
  sheet.cursor=i;
  sheet.querySelector(".gallery-image").innerHTML=page.art;
  sheet.querySelector(".gallery-page").textContent=(i+1)+" / "+pages.length;
  const copy=sheet.querySelector(".gallery-copy");
  copy.innerHTML=`<small>${page.hint}</small><h2>${page.name}</h2><p>${page.text}</p>${page.more?`<p>${page.more}</p>`:""}`;
  copy.scrollTop=0;
  copy.tabIndex=copy.scrollHeight>copy.clientHeight?0:-1;
}
function bindArchive() {
  T.addEventListener("change",ev=>{
    const key=ev.target.dataset.cfilter;
    if(et!=="codex" || !key)return;
    archiveView.rankGuide=false;
    archiveView[key]=ev.target.value;
    if(key==="shelf" && archiveView.shelf==="equipped")
      Object.assign(archiveView,{family:"all",tag:"all",quality:"all"});
    patchArchive(true);
  });
  window.addEventListener("pagehide",collection.flush);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)collection.flush();});
}
function achievementToast(run) {
  const line=S("milestone"),queue=[];
  clearTimeout(achievementToast.timer);
  line.hidden=true;
  function next() {
    if(m!==run || !queue.length || Dt()==="result") { line.hidden=true;return; }
    const row=UNLOCKS[queue.shift()];
    line.innerHTML=`${D("v6_medal")}<span><small>达成 · ${row.title}</small><b>解锁 ${w[row.id].name}</b></span>${D(row.id)}`;
    line.hidden=false;
    achievementToast.timer=setTimeout(next,2600);
  }
  run.events.on("onUnlock",({kind})=>{queue.push(kind);if(line.hidden)next();});
}
function unlockReport(t) {
  if(t.practice)return "";
  if(t.trial)return "<p>试玩局 · 未写入正式进度</p>";
  if(!t.newArms?.length)return "";
  return `<div class="archive-rewards"><b>本局新解锁 · ${t.newArms.length}</b><div>${t.newArms.map(id=>
    `<span title="${UNLOCKS[id].title}">${D(id)}${w[id].name}</span>`).join("")}</div></div>`;
}
