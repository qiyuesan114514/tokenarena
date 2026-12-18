"use strict";
// 一种模式一个本地槽。只存确定边界，不序列化弹幕、贴图、池对象或监听器。
// RNG 的初始种子重建地图袋和试炼表；另存当前游标，读档不会重抽商店或法则。
function runRandom(seed, cursor=seed) {
  let state = cursor >>> 0;
  const random = () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let x = Math.imul(state ^ state >>> 15, state | 1);
    x ^= x + Math.imul(x ^ x >>> 7, x | 61);
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
  random.cursor = () => state;
  return random;
}

const enemySettings = (() => {
  const key = "token-arena.enemy-tuning.v18";
  let current = DEFAULT_ENEMY_TUNING, temporary = false;
  try { current = normalizeEnemyTuning(JSON.parse(globalThis.localStorage?.getItem(key) || "null")); } catch {}
  return {
    get current() { return current; },
    get temporary() { return temporary; },
    set(next) {
      current = normalizeEnemyTuning(next);
      try {
        globalThis.localStorage.setItem(key, JSON.stringify(current));
        temporary = false;
      } catch { temporary = true; }
    }
  };
})();

const checkpoints = (() => {
  const version=1, key = trial => "token-arena.checkpoint.v11." + (trial?"trial":"main");
  const sessions = new WeakMap(), practiceOrigins = new WeakMap();
  const counters = ["wave","level","kills","bossKills","lastSignatureWave","lastSpecialWave","rolls",
    "teaPoints","upgradeRolls","pendingLevelUps","chestSerial"];
  const amounts = ["balance","total","xp","survived","godTime","cloudClock"];
  // 结算后可刷新强化或回收宝箱，余额已经不是本波收入，不能从余额倒推。
  const income = ["waveStart","harvest","interest"];
  const flags = ["godUsed","extraTea","rocketAnnounced","recovered","finalDefeated"];
  const copyFields = (obj, names) => Object.fromEntries(names.filter(name=>obj[name]!==undefined).map(name=>[name,obj[name]]));
  const idOf = name => V4_EVENTS.find(e=>e.name===name)?.id;
  const eventOf = id => V4_EVENTS.find(e=>e.id===id);
  const uid = () => Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12);
  const slot = () => {try{return globalThis.localStorage}catch{return null}};
  const mode = trial => key(!!trial);
  const numericMap = (obj, allowed) => obj && typeof obj==="object" && !Array.isArray(obj) &&
    Object.entries(obj).every(([k,v])=>Object.hasOwn(allowed,k) && Number.isFinite(v));
  const int = x => Number.isSafeInteger(x) && x>=0;
  const uint = x => int(x) && x<4294967296;
  const rank = x => int(x) && x>0 && x<=MAX_TIER;
  const list = (arr, test, max=50000) => Array.isArray(arr) && arr.length<=max && arr.every(test);
  const weapon = id => Ft.includes(id);
  const own = (table,id) => typeof id==="string" && Object.hasOwn(table,id);

  function snapshot(r, play) {
    const s = sessions.get(r), f = r.forge, y = r.synergy, p = r.progress;
    return {
      v:version, uid:r.saveId, trial:r.trial, hero:r.hero.id, danger:r.danger, play, enemyTuning:r.enemyTuning,
      seed:s.seed, first:s.first, legacyWaves:s.legacyWaves ?? 0, starter:s.starter, cursor:r.rng.cursor(),
      phase:r.phase, ...copyFields(r,[...counters,...amounts,...income,...flags]),
      kit:r.kit.map(k=>copyFields(k,["id","tier","affix","evolved","cost","turn"])),
      items:r.items, tier:specialTier(r), bonus:r.bonus, rolls:r.rolls||0, shop:r.shop, restockPrices:r.restockPrices, shelfHistory:r.shelfHistory,
      forge:{wave:f.wave, charges:f.charges, cards:f.cards, used:f.used, event:f.event?.id, lastEvent:f.lastEvent,
        deals:f.deals.map(d=>[d.wave,idOf(d.name),d.risky])},
      progress:{values:p.values,kills:p.kills,newArms:p.newArms,usage:[...p.usage]},
      wire:y.wire && [r.kit.indexOf(y.wire.weapon),y.wire.trigger], learned:[...y.learned], casts:y.casts,
      arcana:[...r.arcana.owned], picked:[...r.arcana.picked], harvestKills:r.arcana.kills,
      choices:r.choices, chests:r.chests||[], ground:r.groundSalvage
    };
  }
  // JSON 视为不可信输入：引用必须回到本版配置，数值、集合、阶段关系和模式一并检查。
  function valid(d, book=collection) {
    try { return !!d && validate(d,book); } catch { return false; }
  }
  function validate(d, book) {
    const hero=gt.find(h=>h.id===d.hero), f=d.forge, p=d.progress;
    const arm=id=>weapon(id) && canUseWeapon(id,hero,{book,trial:d.trial});
    const item=id=>itemsById.has(id) && canUse(itemsById.get(id),hero);
    const special=initialSpecial(hero);
    const offer=o => o && rank(o.tier) && int(o.price) &&
      (o.type==="weapon"?arm(o.id):o.type==="item"?item(o.id):o.type==="special" && special &&
        o.id===special.id && o.tier<=SPECIAL_MAX_TIER) &&
      (o.regularPrice==null || int(o.regularPrice)) && (o.issuedWave==null || int(o.issuedWave));
    const wire=d.wire, resumeWave=d.wave+Number(d.play);
    const legacyWaves=d.legacyWaves === undefined ? resumeWave : d.legacyWaves;
    if (d.v!==version || d.trial!==book.trial || !hero || !(typeof d.uid==="string" && /^[a-z0-9-]{1,40}$/.test(d.uid)) ||
        !int(d.danger) || !DANGER_RULES[d.danger] || !uint(d.seed) || !uint(d.cursor) || !arenaIndices.includes(d.first) ||
        !int(legacyWaves) || legacyWaves>V205_RESUME_WAVE || legacyWaves>resumeWave ||
        (legacyWaves!==0 && d.first>=V11_ARENA_COUNT) ||
        !arm(d.starter) || typeof d.play!=="boolean" || !["ready","shop","upgrade","chest"].includes(d.phase) ||
        // 保留后续波次与首领预告所需的精确整数空间，不按内容数量卡住续玩。
        !int(d.wave) || d.wave>Number.MAX_SAFE_INTEGER-16 || (d.wave===0)!==(d.phase==="ready") ||
        (d.play ? !["ready","shop"].includes(d.phase) : d.phase==="ready") ||
        !counters.every(k=>!(k in d)||int(d[k])) || !(d.level>=1) ||
        !amounts.every(k=>Number.isFinite(d[k]) && d[k]>=0) || !flags.every(k=>!(k in d)||typeof d[k]==="boolean") ||
        !income.every(k=>!(k in d)||int(d[k])) || d.waveStart>d.total ||
        !int(d.tier) || (special ? d.tier<1 || d.tier>SPECIAL_MAX_TIER : d.tier!==0) ||
        !list(d.kit,k=>arm(k.id)&&rank(k.tier)&&(k.evolved==null || typeof k.evolved==="boolean")&&(!k.evolved || k.tier===MAX_TIER) &&
          (k.cost==null||int(k.cost)) && (k.affix==null || own(V4_AFFIX,k.affix)) &&
          (k.turn==null || Math.abs(k.turn)===1),6) || !d.kit.length ||
        !list(d.items,item) || !numericMap(d.bonus,Z) ||
        !list(d.shop,o=>o===null || (offer(o) && typeof o.locked==="boolean"),4) ||
        (d.phase==="shop" && d.shop.length!==4) ||
        (d.shelfHistory!==undefined && (!list(d.shelfHistory,arm,Ft.length) || new Set(d.shelfHistory).size!==d.shelfHistory.length)) ||
        (d.restockPrices && (!int(d.restockPrices.wave)|| !list(d.restockPrices.coupons,offer,4))) ||
        !(f.wave===-1||int(f.wave)) || !int(f.charges)||!int(f.used)||!list(f.cards,c=>own(V4_AFFIX,c),3) ||
        (f.event!=null&&!eventOf(f.event)) || (f.lastEvent!=null&&!eventOf(f.lastEvent)) ||
        !list(f.deals,a=>int(a[0])&&eventOf(a[1])&&typeof a[2]==="boolean") ||
        !numericMap(p.values,PROGRESS_TRACKS) || !numericMap(p.kills,w) || !list(p.usage,weapon) ||
        !list(p.newArms,id=>own(UNLOCKS,id)) || !numericMap(d.casts,{...DUO_TABLE,wire:1}) ||
        (wire && (!int(wire[0])||!d.kit[wire[0]]||!own(WIRE_TRIGGERS,wire[1]))) ||
        !list(d.learned,x=>own(DUO_TABLE,x),Object.keys(DUO_TABLE).length) ||
        !list(d.arcana,x=>own(ARCANA,x),3) || !list(d.picked,i=>ARCANA_WAVES.includes(i),3) ||
        d.arcana.length!==d.picked.length || new Set(d.arcana).size!==d.arcana.length ||
        new Set(d.picked).size!==d.picked.length || d.picked.some(i=>i>d.wave) || !int(d.harvestKills) ||
        (d.card!=null && (!d.play || !ARCANA_WAVES.includes(d.wave+1) || !own(ARCANA,d.card) || d.arcana.includes(d.card))) ||
        !list(d.choices,c=>c.duo?own(DUO_TABLE,c.duo):own(Bt,c.key)&&rank(c.tier)&&Number.isFinite(c.value),4) ||
        !list(d.chests,b=>own(CHESTS,b.kind)&&item(b.id)&&int(b.recycle)&&
          (b.promoted===undefined || (b.promoted===true && b.source==="elite" && b.kind==="gold_chest")) &&
          (b.loot==null || (int(b.serial) && b.loot.length>0 && list(b.loot,o=>item(o.id)&&int(o.recycle)&&typeof o.keep==="boolean",5)))) ||
        (d.phase==="upgrade" && (!d.pendingLevelUps || !d.choices.length)) ||
        (d.phase==="chest" && !d.chests[0]?.loot) ||
        (d.play||d.phase==="shop") && (d.chests.length || d.pendingLevelUps) ||
        (d.ground && ![d.ground.left,d.ground.returned,d.ground.lost].every(int))) return false;
    return true;
  }

  function read(book=collection) {
    try {
      const raw=slot()?.getItem(mode(book.trial));
      if(!raw || raw.length>2000000)return null;
      const d=JSON.parse(raw);
      return valid(d,book)?d:null;
    } catch {return null;}
  }

  function alertOnce(s) {
    if (!s.warned && typeof fullNotice==="function") fullNotice(s.stale
      ? "断点已在别处改过，这一页不会覆盖它"
      : s.closed ? "没能清掉旧断点，先别关页面" : "断点还没存好，先别关页面");
    s.warned=true;
  }
  // raw 只记已读回的本局断点；pending 是最近一次安全边界的定格副本，null 表示删除
  // 写完却读不回来时，attempt 可能已经落盘，下次只认这份原文或此前确认过的值
  function sync(r,s,first=false) {
    if(s.stale) return "stale";
    try {
      const store=slot(), id=mode(r.trial), before=store.getItem(id);
      if(first && s.reviewed===undefined) s.reviewed=before;
      if(s.attempt!==undefined && before===s.attempt) {
        s.raw=before;
        s.reviewed=undefined;
      }
      s.attempt=undefined;
      const expected=s.raw===undefined ? s.reviewed??null : s.raw;
      const target=s.pending;
      // 开新局若一次也没写成功，结束时不能误删上一局
      if(before!==expected || (target===null && s.raw===undefined && before!==null)) {
        s.stale=true;
        return "stale";
      }
      if(target!==undefined) {
        if(target!==before) {
          s.attempt=target;
          if(target===null) store.removeItem(id);
          else store.setItem(id,target);
          const after=store.getItem(id);
          // 空读也可能是暂时读不到，下一次先核对原文，绝不直接重写
          if(after===null && target!==null) return "failed";
          s.attempt=undefined;
          if(after!==target) {
            s.stale=after!==before;
            return s.stale?"stale":"failed";
          }
        }
        s.raw=target;
        s.pending=s.reviewed=undefined;
      }
      s.warned=false;
      return "ok";
    } catch {return "unavailable";}
  }
  function write(r,data,{first=false,flush=false}={}) {
    const s=sessions.get(r);
    if(!s || s.stale) return false;
    try {
      s.pending=data===null ? null : JSON.stringify(data);
      if(sync(r,s,first)==="ok") {
        if(flush) r.book.flush();
        return true;
      }
    } catch {}
    alertOnce(s);
    return false;
  }
  function save(r,play=false) {
    const s=sessions.get(r);
    if(!s || s.stale || !(play?["ready","shop"]:["shop","upgrade","chest"]).includes(r.phase))return false;
    if(s.closed) {
      // 通关后主动进无尽是唯一允许重开本局断点的分支
      if(!s.endless || r.phase!=="shop" || r.wave!==CLEAR_WAVE || !r.finalDefeated)return false;
      s.closed=false;
    }
    try { return write(r,snapshot(r,play),{flush:true}); }
    catch { alertOnce(s);return false; }
  }
  function clear(r) {
    const s=sessions.get(r);
    if(!s || s.stale) return false;
    s.closed=true;
    s.endless=r.phase==="won";
    return write(r,null);
  }
  function retryClear(r) {
    return sessions.get(r)?.pending===null && (r.phase==="won" || r.phase==="lost") && clear(r);
  }
  function pin(r,changes) {
    const s=sessions.get(r);
    if(!s || s.closed || s.stale) return false;
    const raw=s.pending??s.raw;
    if(!raw) return false;
    const d=JSON.parse(raw);
    if(d.uid===r.saveId && d.play && d.wave+1===r.wave) return write(r,{...d,...changes});
    return false;
  }
  // 打开暂停页和确认返回时都重查，不把战斗中的背包、计时或随机游标写进波初
  function pause(r) {
    const fail=reason=>({ok:false,reason,saved:null}), s=sessions.get(r);
    if(!s) return fail(r?.practice?"practice":"unavailable");
    if(s.stale || s.closed) return fail(s.stale?"stale":"failed");
    try {
      const raw=s.pending??s.raw;
      if(!raw || raw.length>2000000) return fail("failed");
      const d=JSON.parse(raw);
      const matching=r.phase==="fight" ? d.play && d.wave+1===r.wave &&
        (!r.arcana.picked.has(r.wave) || r.arcana.owned.has(d.card)) && (!r.godUsed || d.godUsed)
        : !d.play && d.wave===r.wave && d.phase===r.phase;
      if(!matching || d.uid!==r.saveId || !valid(d,{trial:r.trial,allows:r.book.allows})) return fail("failed");
      const status=sync(r,s);
      if(status!=="ok") return fail(status);
      // 正式局若带着刚解锁的武器，重开后也得能认出它；试玩开关只影响下一局
      if(!r.trial && !valid(d,{trial:false,allows:createCollection(slot()).allows})) return fail("failed");
      if(slot().getItem(mode(r.trial))!==raw) {s.stale=true;return fail("stale");}
      return {ok:true,reason:"ok",saved:d};
    } catch {return fail("unavailable");}
  }
  function bind(r,s,id) {
    r.saveId=id;
    sessions.set(r,s);
    // 这一波中途重试不退还主动技；已跨波保留的神化时长只在正常过波时结算。
    r.onDivinitySpent=()=>pin(r,{godUsed:true,godTime:0});
  }
  function fresh(hero,sound,starter,first,danger,book=collection,reviewed) {
    const seed=Math.floor(Math.random()*4294967296);
    const r=new Ue(hero,sound,runRandom(seed),starter,first,danger,book);
    r.enemyTuning=enemySettings.current;
    const baseline=reviewed==null ? reviewed : JSON.stringify(reviewed);
    bind(r,{seed,first,starter:r.kit[0].id,reviewed:baseline},uid());
    write(r,snapshot(r,true),{first:true,flush:true});
    return r;
  }
  // 练习只拿开局参数，不碰断点游标、当前装备和正式局的地图袋
  function origin(run) {
    const s=sessions.get(run) || practiceOrigins.get(run);
    if(!s || !uint(s.seed) || !arenaIndices.includes(s.first) || !weapon(s.starter) ||
        !gt.includes(run.hero) || !canUseWeapon(s.starter,run.hero,run)) return null;
    return Object.freeze({seed:s.seed, first:s.first, starter:s.starter, legacyWaves:s.legacyWaves ?? 0});
  }
  function practice(previous,sound,starter) {
    const start=origin(previous);
    if (!start) return null;
    if (starter===undefined) starter=start.starter;
    if (!weapon(starter) || !canUseWeapon(starter,previous.hero,previous)) return null;
    const {seed,first,legacyWaves}=start;
    // 独立内存图鉴沿用上一局的试玩规则，不挂读写存档的 sessions
    const book=createCollection(null);
    for (const id of previous.book.unlocked) if (weapon(id)) book.unlocked.add(id);
    book.setTrial(previous.trial);
    book.practice=true;
    const r=new Ue(gt.indexOf(previous.hero),sound,runRandom(seed),starter,first,previous.danger,book);
    r.practice=true;
    r.enemyTuning=normalizeEnemyTuning(previous.enemyTuning);
    if (legacyWaves) r.arenaRoute=makeArenaRoute(first,runRandom(seed)(),legacyWaves);
    practiceOrigins.set(r,{seed,first,starter,legacyWaves});
    return r;
  }
  function restore(d,sound,book=collection) {
    if(!valid(d,book)) throw new Error("无法读取此断点");
    const {starter,seed,first}=d;
    const r=new Ue(gt.findIndex(h=>h.id===d.hero),sound,runRandom(seed),starter,first,d.danger,book);
    // v11 缺少 legacyWaves；第一次迁移固定旧版已翻过的牌数。后续回档不能移动分界。
    const legacyWaves=d.legacyWaves ?? d.wave+Number(d.play);
    if (legacyWaves) r.arenaRoute=makeArenaRoute(first,runRandom(seed)(),legacyWaves);
    bind(r,{starter,seed,first,legacyWaves,raw:JSON.stringify(d)},d.uid);
    r.rng=runRandom(seed,d.cursor);
    r.enemyTuning=normalizeEnemyTuning(d.enemyTuning);
    Object.assign(r,copyFields(d,[...counters,...amounts,...income,...flags,"phase","items","bonus","shop","restockPrices","shelfHistory","choices","chests"]));
    r.xpNext=xpForLevel(r.level);
    r.kit=d.kit.map(k=>Object.assign(it(k.id,k.tier),copyFields(k,["affix","cost","evolved","turn"])));
    if(r.special)r.special.tier=d.tier;
    // 兼容旧档遗留的已升阶报价；不能跳阶、重复扣款，也不丢掉整份有效进度。
    r.shop=r.shop.map(o=>o?.type==="special" && !canMergeSpecial(r,o) ? null : o);
    const f=d.forge;
    r.forge={wave:f.wave,charges:f.charges,cards:f.cards,used:f.used,event:eventOf(f.event)||null,lastEvent:f.lastEvent,
      deals:f.deals.map(([wave,id,risky])=>{
        const event=eventOf(id);
        return {wave,name:event.name,risky,choice:event.choices[Number(risky)]};
      })};
    Object.assign(r.progress,d.progress,{usage:new Set(d.progress.usage)});
    Object.assign(r.arcana,{owned:new Set(d.arcana),picked:new Set(d.picked),kills:d.harvestKills});
    Object.assign(r.synergy,{wire:d.wire?{weapon:r.kit[d.wire[0]],trigger:d.wire[1]}:null,
      learned:new Set(d.learned),casts:d.casts});
    if(r.wave) {
      r.paidWave=r.closedWave=r.wave;
      r.groundSalvage=d.ground;
      r.waveCfg=dangerWave(r);
      initField(r);
    }
    Mt(r);
    return r;
  }
  function start(r,card=null) {
    r.startWave();
    if (card) {
      // 先照常消耗抽牌随机数，再还原已确认的法则；不重新弹出三选一。
      offerArcana(r);
      r.arcana.picked.add(r.wave);
      r.arcana.owned.add(card);
      r.arcana.offer=null;
    }
    if(r.godTime>0) pin(r,{godUsed:true,godTime:0});
  }
  return {read,save,restore,fresh,start,valid,origin,practice,card:r=>pin(r,{card:[...r.arcana.owned].at(-1)}),clear,retryClear,pause};
})();
