"use strict";
// 正式进度和试玩开关分键。快照属于本局，任何时候切换开关都不会把试玩局写回正式档。
const ARCHIVE_KEY = "token-arena.collection.v6";
const TRIAL_KEY = "token-arena.trial.v6";
function createCollection(storage) {
  let saved = {}, dirty = false, timer = 0, persistent = !!storage, trial = false;
  const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
  try {
    trial = storage?.getItem(TRIAL_KEY) === "1";
    saved = JSON.parse(storage?.getItem(ARCHIVE_KEY) || "null") || {};
  } catch { saved = {}; }
  const best = {}, weapons = {}, foes = {};
  for (const key of Object.keys(PROGRESS_TRACKS)) best[key] = count(saved.best?.[key]);
  for (const id of Ft) {
    const row = saved.weapons?.[id];
    weapons[id] = {runs:count(row?.runs), kills:count(row?.kills), tier:Math.min(MAX_TIER,count(row?.tier)), evolved:!!row?.evolved};
  }
  for (const id of Object.keys(_t)) {
    const row = saved.foes?.[id];
    foes[id] = {seen:!!row?.seen, kills:count(row?.kills)};
  }
  const unlocked = new Set(INITIAL_ARMS);
  for (const row of MILESTONES) if (row.secret && best[row.key] >= row.goal) unlocked.add(row.id);
  // 同一波被系统中断后重打时，跨局累计记录只补记超过先前进度的部分。
  // 水位和图鉴在同一个 JSON 落盘，不单独保存每只怪。
  const credit = {run:saved.credit?.run, marks:Object.create(null)};
  for (const [k,n] of Object.entries(saved.credit?.marks||{})) if(count(n)) credit.marks[k]=n;
  const state = {version:1, weapons, foes, best, credit};
  function persist(key,value) {
    if (!storage) return;
    try { storage.setItem(key,value); persistent=true; }
    catch { persistent=false; }
  }
  function flush() {
    if (timer) clearTimeout(timer);
    timer=0;
    if (!dirty) return;
    persist(ARCHIVE_KEY,JSON.stringify({...state,unlocked:[...unlocked]}));
    dirty=!persistent;
  }
  function change(now=false) {
    dirty=true;
    if (now) flush();
    else if (storage && !timer && typeof setTimeout === "function") timer=setTimeout(flush,900);
  }
  return { ...state, unlocked, flush, change,
    get trial(){return trial;}, get persistent(){return persistent;},
    setTrial(active){ trial=!!active; persist(TRIAL_KEY,trial?"1":"0"); },
    allows(id,preview=trial){return !!w[id] && (preview || unlocked.has(id));}
  };
}
const collection = createCollection((()=>{try{return globalThis.localStorage;}catch{return null;}})());
function subscribeCollection(run, bus) {
  const book = run.book;
  const progress = run.progress = {newArms:[], values:{}, usage:new Set(), kills:{}};
  // 复盘与吞噬魔典共用本局最后一击归属。试玩只保存本局计数，不触碰正式图鉴。
  bus.on("onKill",({hit})=>{
    const id=hit?.id;
    if (Object.hasOwn(w,id)) progress.kills[id]=(progress.kills[id]||0)+1;
  });
  if (run.trial || book.practice) return;
  // 只访问本事件涉及的记录。里程碑立即落盘，击杀计数合并写入。
  function advance(key,amount=1,absolute=false) {
    const rows=PROGRESS_TRACKS[key];
    if (!rows || amount<=0) return;
    const total=rows[0].scope==="total";
    const now=absolute ? amount : (total ? book.best[key] : progress.values[key]||0)+amount;
    progress.values[key]=now;
    if (now<=book.best[key]) return;
    const before=book.best[key];
    book.best[key]=now;
    let achieved=false;
    for(const row of rows) if (before<row.goal && now>=row.goal) {
      achieved=true;
      if (!row.secret || book.unlocked.has(row.id)) continue;
      book.unlocked.add(row.id);
      progress.newArms.push(row.id);
      bus.emit("onUnlock",null,null,now,row.id);
    }
    // 普通成就跨过门槛时也立即落盘，但不能冒充新武器发奖。
    book.change(achieved);
  }
  let local=Object.create(null);
  function earned(key) {
    if (!run.saveId || !book.credit) return true;
    const k=run.saveId+":"+run.wave, c=book.credit;
    if(c.run!==k) { c.run=k; c.marks=Object.create(null); }
    local[key]=(local[key]||0)+1;
    if(local[key]<=(c.marks[key]||0)) return false;
    c.marks[key]=local[key]; return true;
  }
  function kit(inBattle) {
    for (const entry of run.kit) {
      const stat=book.weapons[entry.id];
      if (!stat) continue;
      if (inBattle && !progress.usage.has(entry.id)) {
        if(earned("weapon:"+entry.id)) stat.runs++;
        progress.usage.add(entry.id);
      }
      stat.tier=Math.max(stat.tier,entry.tier);
      if (entry.evolved) stat.evolved=true;
    }
    advance("bond",Math.max(...Object.values(run.counts)),true);
    book.change();
  }
  bus.on("onWaveStart",()=>{local=Object.create(null);kit(true);});
  bus.on("onLoadout",({kind})=>{
    if (kind==="merge") advance("merges");
    if (kind==="evolve") advance("evolutions");
    if (kind==="duo") advance("duos");
    kit(false);
  });
  bus.on("onSpawn",({foe})=>{
    const stat=book.foes[foe.id];
    if (stat && !stat.seen) { stat.seen=true; book.change(); }
  });
  bus.on("onKill",({foe,hit})=>{
    const enemy=book.foes[foe.id];
    if (enemy) {enemy.seen=true;if(earned("foe:"+foe.id))enemy.kills++;}
    const id=hit?.id, stat=book.weapons[id];
    if (stat) stat.kills=Math.max(stat.kills,progress.kills[id]);
    advance("kills");
    if (foe.elite && earned("elite")) advance("elites");
    book.change();
  });
  bus.on("onStatusApply",({kind})=>{
    if(kind==="break") advance("breaks");
    if(kind==="slow" || kind==="freeze") advance("chill");
  });
  bus.on("onStatusTick",({kind,damage})=>{
    if(damage>0 && (kind==="venom" || kind==="burn")) advance(kind);
  });
  bus.on("onPickup",({kind,damage})=>advance(kind,damage));
  bus.on("onDash",()=>advance("dashes"));
  bus.on("onHazardEnd",()=>advance("hazards"));
  bus.on("onWaveEnd",({outcome,wave})=>{
    if(outcome==="cleared") {
      if(run.p.hp<=run.stats.hp*.25) advance("clutch");
      if(wave===CLEAR_WAVE && run.finalDefeated) {
        advance("danger",run.danger,true);
        if(run.hero.id==="dragon_girl") advance("dragon");
      }
    }
    book.flush();
  });
}
