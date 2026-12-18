"use strict";
// 只认游戏自己的键。备份是数据，不是键名列表，更不执行备份中的代码
const saveArchive = (() => {
  const maxBytes=8*1024*1024, plans=new WeakMap();
  const keys={
    main:"token-arena.checkpoint.v11.main",trial:"token-arena.checkpoint.v11.trial",
    archive:ARCHIVE_KEY,records:"token-arena.records.v4",tuning:"token-arena.enemy-tuning.v18",
    trialMode:TRIAL_KEY,muted:"token-rush.muted",clearFX:"token-arena.clearFX",
    shake:"token-arena.shake",openings:"token-arena.openings.v5"
  };
  const preferences=["trialMode","muted","clearFX","shake","tuning","openings"];
  const legacy=["token-arena.records.v3","token-rush.deep.v2"];
  const reject=message=>{throw new Error(message)};
  const check=(yes,message)=>{if(!yes)reject(message||"备份内容不完整或格式不对，没改本机存档")};
  const obj=value=>value!==null && typeof value==="object" && !Array.isArray(value);
  const shape=(o,names)=>obj(o) && Object.keys(o).every(k=>names.includes(k));
  const count=n=>Number.isSafeInteger(n) && n>=0;
  const tune=o=>shape(o,Object.keys(DEFAULT_ENEMY_TUNING)) &&
    ENEMY_TUNING_FIELDS.every(([k,,lo,hi])=>Number.isInteger(o[k])&&o[k]>=lo&&o[k]<=hi);
  const pack=JSON.stringify;
  const fits=text=>typeof text==="string" && text.length<=maxBytes &&
    (text.length<=Math.floor(maxBytes/3)||new TextEncoder().encode(text).length<=maxBytes);
  function inspect(node,depth=0){
    check(depth<=20);
    if (node && typeof node==="object") {
      for(const [k,v] of Object.entries(node)){
        check(k.length<=100 && !["__proto__","constructor","prototype"].includes(k) && !/[<>]/.test(k));
        inspect(v,depth+1);
      }
    } else if (typeof node==="number") check(Number.isFinite(node)&&Math.abs(node)<=Number.MAX_SAFE_INTEGER);
    else if (typeof node==="string") check(node.length<=1024 && !/[<>\u0000]/.test(node));
  }
  function book(archive,trial=false){
    return createCollection({getItem:k=>k===TRIAL_KEY?Number(trial).toString():pack(archive)});
  }
  function validateCollection(a){
    check(shape(a,["version","weapons","foes","best","credit","unlocked"]) && a.version===1);
    check(shape(a.weapons,Ft)&&shape(a.foes,Object.keys(_t))&&shape(a.best,Object.keys(PROGRESS_TRACKS)));
    for(const r of Object.values(a.weapons))check(shape(r,["runs","kills","tier","evolved"]) &&
      [r.runs,r.kills,r.tier].every(count) && r.tier<=MAX_TIER && typeof r.evolved==="boolean");
    for(const r of Object.values(a.foes))check(shape(r,["kills","seen"]) && count(r.kills)&&typeof r.seen==="boolean");
    check(Object.values(a.best).every(count));
    if ("unlocked" in a) check(Array.isArray(a.unlocked)&&a.unlocked.length<=Ft.length&&a.unlocked.every(id=>Ft.includes(id)));
    if ("credit" in a) {
      const c=a.credit;
      check(shape(c,["run","marks"]) && obj(c.marks) &&
        (c.run===undefined||typeof c.run==="string"&&/^[a-z0-9-]{1,40}:\d{1,16}$/.test(c.run)&&
          count(Number(c.run.slice(c.run.indexOf(":")+1)))));
      const valid=new Set(["elite",...Ft.map(id=>"weapon:"+id),...Object.keys(_t).map(id=>"foe:"+id)]);
      check(Object.entries(c.marks).every(([k,n])=>valid.has(k)&&count(n)));
    }
  }
  // 旧游戏的读档器会给部分缺失字段补零；跨设备导入不能把残缺进度当作完好的存档
  const slotFields=("v uid trial hero danger play enemyTuning seed first legacyWaves starter cursor phase "+
    "wave level kills bossKills lastSignatureWave lastSpecialWave rolls teaPoints upgradeRolls pendingLevelUps chestSerial "+
    "balance total xp survived godTime cloudClock waveStart harvest interest godUsed extraTea rocketAnnounced recovered finalDefeated "+
    "kit items tier bonus shop restockPrices shelfHistory forge progress wire learned casts arcana picked harvestKills choices chests ground card").split(" ");
  const stock=o=>shape(o,["id","type","tier","price","locked","regularPrice","issuedWave"]);
  function validSlot(d,archive,trial){
    return shape(d,slotFields) && pack(d).length<=2000000 &&
      ["wave","level","kills","bossKills","rolls","pendingLevelUps","upgradeRolls"].every(k=>count(d[k])) &&
      typeof d.godUsed==="boolean" && (d.enemyTuning===undefined||tune(d.enemyTuning)) &&
      checkpoints.valid(d,book(archive,trial)) &&
      d.kit.every(k=>shape(k,["id","tier","affix","evolved","cost","turn"]) && (k.turn==null||typeof k.turn==="number")) &&
      d.shop.every(o=>o===null||stock(o)) &&
      (d.restockPrices==null||shape(d.restockPrices,["wave","coupons"])&&d.restockPrices.coupons.every(stock)) &&
      shape(d.forge,["wave","charges","cards","used","event","lastEvent","deals"]) &&
      d.forge.deals.every(a=>Array.isArray(a)&&a.length===3) &&
      shape(d.progress,["values","kills","newArms","usage"]) &&
      [d.progress.values,d.progress.kills,d.casts].every(rows=>Object.values(rows).every(count)) &&
      (d.wire==null||Array.isArray(d.wire)&&d.wire.length===2) &&
      d.choices.every(c=>c.duo?shape(c,["key","duo"])&&c.key==="duo_"+c.duo:shape(c,["key","tier","value"])) &&
      d.chests.every(c=>shape(c,["kind","id","recycle","source","promoted","serial","loot"]) &&
        (c.source===undefined||["elite","boss","supply"].includes(c.source)) &&
        (c.loot==null||c.loot.every(draw=>shape(draw,["id","recycle","keep"])))) &&
      (d.ground==null||shape(d.ground,["left","lost","returned"])&&d.ground.left===d.ground.lost+d.ground.returned);
  }
  function validate(data){
    check(shape(data,Object.keys(keys)));
    inspect(data);
    if("archive" in data)validateCollection(data.archive);
    for(const mode of ["main","trial"])if(mode in data){
      const d=data[mode];
      check(validSlot(d,data.archive,mode==="trial"),mode==="trial"?"试玩局断点无效，没改本机存档":"正式局断点无效，没改本机存档");
    }
    if("records" in data){
      check(Array.isArray(data.records)||shape(data.records,["standard","custom"]));
      data.records=recordBoardsFrom(data.records,true);
    }
    for(const k of preferences.slice(0,4))if(k in data)check(data[k]===0||data[k]===1);
    if("tuning" in data)check(tune(data.tuning));
    if("openings" in data){
      const o=data.openings;
      check(shape(o,["size","opening","queue","last"])&&o.size===arenaIndices.length &&
        Array.isArray(o.queue)&&o.queue.length<=o.size&&o.queue.every(i=>arenaIndices.includes(i))&&
        new Set(o.queue).size===o.queue.length&&["opening","last"].every(k=>!(k in o)||arenaIndices.includes(o[k])));
    }
    return data;
  }
  function read(){
    try{
      const s=globalThis.localStorage;
      return new Map([...Object.values(keys),...legacy].map(k=>[k,s.getItem(k)]));
    }catch{reject("读不到本机存档，请确认浏览器允许本地存储")}
  }
  function local(raw){
    try{
      const data={};
      for(const [k,id] of Object.entries(keys)){
        const str=raw.get(id)??(k==="records"?raw.get(legacy[0])??raw.get(legacy[1]):null);
        if(str!==null)data[k]=JSON.parse(str);
      }
      return validate(data);
    }catch{reject("本机存档有异常，先保留原文件，检查进度后再试")}
  }
  // 计数不相加，避免重复导入同一文件刷成就。只保留对应正式断点的本波计数水位
  function mergeBooks(current,incoming,main){
    const a=book(current), b=book(incoming);
    const max=(x,y)=>{
      for(const [k,v] of Object.entries(y))x[k]=typeof v==="boolean"?x[k]||v:Math.max(x[k]||0,v);
    };
    for(const group of ["weapons","foes"])for(const id of Object.keys(a[group]))max(a[group][id],b[group][id]);
    max(a.best,b.best);
    const run=main&&main.uid+":"+(main.wave+Number(main.play));
    const imported=main && b.credit.run?.startsWith(main.uid+":");
    const credit=imported && (b.credit.run===run||a.credit.run!==run)?b.credit:a.credit;
    if(a.credit.run===b.credit.run)max(credit.marks,credit===a.credit?b.credit.marks:a.credit.marks);
    return {version:1,weapons:a.weapons,foes:a.foes,best:a.best,credit,unlocked:[...book({best:a.best}).unlocked]};
  }
  const boards=()=>typeof recordStore==="undefined"?null:recordStore;
  function exportText(){
    const verify=boards()?.prepareExport?.();
    let data;
    try { data=local(read()); }
    finally { verify?.(data); }
    check(Object.keys(data).length,"还没有存档，玩一局再来导出吧");
    const text=pack({game:"TokenArena",format:1,source:20,createdAt:new Date().toISOString(),data});
    check(fits(text),"存档太大了，暂时没法导出");
    return text;
  }
  function describe(d){
    if(!d)return "";
    const phase=d.play?"波初":({shop:"商店",upgrade:"选天赋",chest:"宝箱"})[d.phase];
    return gt.find(h=>h.id===d.hero).name+" · 危险 "+d.danger+" · 第 "+(d.wave+Number(d.play))+" 波 · "+phase;
  }
  function preview(text){
    check(fits(text));
    let file;
    try{file=JSON.parse(text.replace(/^\uFEFF/,""))}catch{reject("文件不是有效的 JSON，重新选一份游戏备份吧")}
    check(shape(file,["game","format","source","createdAt","data"]) &&
      file.game==="TokenArena" && file.format===1 && [19,20].includes(file.source),"只支持 Token 大作战 v19 或 v20 的 JSON 备份");
    check(typeof file.createdAt==="string"&&Number.isFinite(Date.parse(file.createdAt))&&new Date(file.createdAt).toISOString()===file.createdAt);
    const incoming=validate(file.data), raw=read(), current=local(raw);
    check(Object.keys(incoming).length,"备份里没有进度或设置");
    const slots=["main","trial"].map(id=>({id,title:id==="main"?"正式局":"试玩局",
      incoming:describe(incoming[id]),local:describe(current[id]),
      conflict:!!(current[id]&&incoming[id]&&pack(current[id])!==pack(incoming[id]))}));
    const summary=[], a=incoming.archive, r=incoming.records,settings=preferences.some(k=>k in incoming);
    if(a)summary.push("图鉴 · 见过 "+Object.values(a.foes).filter(f=>f.seen).length+" 种怪，计数取较高值");
    if(r)summary.push("战绩 · 标准 "+r.standard.length+" 局 / 自调 "+r.custom.length+" 局，合并后各留前五");
    const plan={slots,summary,settings,source:file.source,createdAt:file.createdAt,
      changes:Object.keys(incoming).some(k=>pack(incoming[k])!==pack(current[k]))};
    plans.set(plan,{raw,current,incoming});
    return plan;
  }
  function apply(plan,{replace=[],settings=false}={}){
    const ticket=plans.get(plan);
    check(ticket,"请重新选择备份文件");
    check(!boards()?.pendingScore,"新战绩还没存好，先别关页面，请先导出备份，再重新选择文件导入");
    const {raw,current,incoming}=ticket;
    check(Array.isArray(replace)&&replace.every(k=>k==="main"||k==="trial")&&typeof settings==="boolean");
    const before=read();
    check([...raw].every(([key,value])=>before.get(key)===value),"本机存档刚有变化，关掉其他游戏页面后重新选文件");
    const next={...current};
    let skipped=0;
    for(const k of ["main","trial"])if(incoming[k]){
      if(!current[k]||replace.includes(k))next[k]=incoming[k];
      else if(pack(current[k])!==pack(incoming[k]))skipped++;
    }
    if(incoming.archive)next.archive=mergeBooks(current.archive,incoming.archive,next.main);
    if(incoming.records)next.records=mergeRecordBoards(...[current.records,incoming.records].filter(Boolean));
    if(settings)for(const k of preferences)if(k in incoming)next[k]=incoming[k];
    validate(next);
    const updates=Object.entries(next).filter(([k,v])=>pack(v)!==pack(current[k])).map(([k,v])=>[keys[k],pack(v)]);
    // localStorage 不支持跨键事务。同步写入失败时按相反顺序撤回，绝不覆盖其他页面的新值
    const written=[];
    try{
      const storage=globalThis.localStorage;
      for(const [key,value] of updates){
        check(storage.getItem(key)===raw.get(key));
        storage.setItem(key,value);
        written.push([key,value]);
        check(storage.getItem(key)===value);
      }
    }catch{
      let ok=true;
      for(const [key,value] of written.reverse())try{
        const storage=globalThis.localStorage,old=raw.get(key);
        if(storage.getItem(key)===value)old===null?storage.removeItem(key):storage.setItem(key,old);
        if(storage.getItem(key)!==old)ok=false;
      }catch{ok=false}
      reject(ok?"没能写入，已撤回改动，检查存储空间或关掉其他游戏页再试":"导入中断，部分改动没能撤回，请保留备份并核对进度");
    }
    if(written.length)plans.delete(plan);
    return {written:written.length,skipped};
  }
  return Object.freeze({maxBytes,exportText,preview,apply});
})();
