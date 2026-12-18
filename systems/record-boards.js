"use strict";

// 每档各留五局；保留 v3、v2 原键。通关和无尽沿用同一 runId，取高分，同分取更远波次
const RECORD_BOARDS_KEY = "token-arena.records.v4";
const RECORD_KINDS = ["standard","custom"];
function rankRecords(rows) {
  const seen=new Set();
  return [...rows].sort((a,b)=>b.tokens-a.tokens || b.wave-a.wave)
    .filter(row=>!row.runId || (!seen.has(row.runId) && seen.add(row.runId))).slice(0,5);
}
function cleanRecord(row,legacy) {
  if (!row || typeof row!=="object" || Array.isArray(row) || row.trial || row.practice ||
      !Number.isSafeInteger(row.tokens) || row.tokens<0 || !Number.isSafeInteger(row.wave) || row.wave<1) return null;
  const name=row.hero==="潮汐鲸"?"鲸鱼娘":row.hero;
  const hero=gt.find(h=>row.heroId==null ? h.name===name : h.id===row.heroId);
  if (!hero) return null;
  const danger=legacy && row.danger==null ? 0 : row.danger;
  if (!Number.isInteger(danger) || !DANGER_RULES[danger]) return null;
  const runId=row.runId;
  if (runId!=null && (typeof runId!=="string" || !/^[a-z0-9-]{1,40}$/.test(runId))) return null;
  // 老版本没有滑块才补默认；带了倍率却残缺的记录，不准当作标准成绩
  const raw=legacy && !Object.hasOwn(row,"enemyTuning") ? DEFAULT_ENEMY_TUNING : row.enemyTuning;
  const enemyTuning=normalizeEnemyTuning(raw);
  if (!raw || !ENEMY_TUNING_FIELDS.every(([k])=>raw[k]===enemyTuning[k])) return null;
  const result={tokens:row.tokens,wave:row.wave,danger,hero:hero.name,heroId:hero.id,enemyTuning};
  if (runId) result.runId=runId;
  // 记录只取已知字段。备份中的角色、武器和展示名回查本版配置，不直接插入 HTML
  for (const k of ["level","kills","bosses","surviveSeconds"])
    if (Number.isSafeInteger(row[k]) && row[k]>=0) result[k]=row[k];
  for (const k of ["won","killedBoss","trial"])
    if (typeof row[k]==="boolean") result[k]=row[k];
  if (Array.isArray(row.kit)) result.kit=row.kit.slice(0,6)
    .filter(a=>a && Ft.includes(a.id) && canUse(w[a.id],hero) && Number.isInteger(a.tier) && a.tier>0 && a.tier<=MAX_TIER)
    .map(a=>({id:a.id,tier:a.tier,...(a.evolved===true&&a.tier===MAX_TIER?{evolved:true}:{})}));
  if (Array.isArray(row.newArms)) result.newArms=row.newArms.filter(id=>Ft.includes(id)).slice(0,Ft.length);
  const sp=row.special;
  if (sp===null) result.special=null;
  else if (sp && specialItems.has(sp.id) && Number.isInteger(sp.tier) && sp.tier>=1 && sp.tier<=SPECIAL_MAX_TIER)
    result.special={id:sp.id,tier:sp.tier};
  const safeText=t=>typeof t==="string" && t.length<=256 && !/[<>\x00-\x1f]/.test(t);
  for (const k of ["rankTitle","rankComment","emotion"]) if (safeText(row[k])) result[k]=row[k];
  const hit=row.deathCause;
  if (hit===null) result.deathCause=null;
  else if (hit && hit.wave===row.wave && Number.isFinite(hit.amount) && hit.amount>0 && safeText(hit.source) && safeText(hit.attack))
    result.deathCause={wave:hit.wave,amount:hit.amount,source:hit.source,attack:hit.attack};
  if (row.groundSalvage===null) result.groundSalvage=null;
  else if (row.groundSalvage) {
    const {left,returned,lost}=row.groundSalvage;
    if ([left,returned,lost].every(n=>Number.isSafeInteger(n)&&n>=0) && returned+lost===left)
      result.groundSalvage={left,returned,lost};
  }
  return result;
}

function recordBoardsFrom(source,strict=false) {
  const legacy=Array.isArray(source), out={standard:[],custom:[]}, runKinds=new Map();
  const invalid=()=>{if(strict)throw new Error("战绩格式不对，原榜没动")};
  for (const kind of legacy?[null]:RECORD_KINDS) {
    const rows=legacy?source:source?.[kind];
    if (!Array.isArray(rows) || rows.length>5) {invalid();if(!Array.isArray(rows))continue;}
    for (const row of rows.slice(0,5)) {
      const entry=cleanRecord(row,legacy);
      if (!entry) {invalid();continue;}
      const group=customEnemies(entry.enemyTuning)?"custom":"standard";
      if ((kind && kind!==group) || (entry.runId && runKinds.has(entry.runId) && runKinds.get(entry.runId)!==group)) {
        invalid();continue;
      }
      if (entry.runId) runKinds.set(entry.runId,group);
      out[group].push(entry);
    }
  }
  for (const k of RECORD_KINDS) out[k]=rankRecords(out[k]);
  return out;
}
function mergeRecordBoards(...boards) {
  const out={standard:[],custom:[]}, owners=new Map();
  // 同一局不应在两种规则下同时上榜，冲突时优先保留已存的分类
  for (const board of boards) for (const k of RECORD_KINDS) for (const row of board[k])
    if (row.runId && !owners.has(row.runId)) owners.set(row.runId,k);
  for (const k of RECORD_KINDS) {
    // 老榜没有 runId，保留同一份榜中一模一样的两局；重复导入同一个备份则不再占位
    const counts=new Map();
    for (const board of boards) {
      const here=new Map();
      for (const row of board[k]) {
        if (row.runId && owners.get(row.runId)!==k) continue;
        if (!row.runId) {
          const key=JSON.stringify(row);
          const n=(here.get(key)||0)+1;
          here.set(key,n);
          if (n<=(counts.get(key)||0)) continue;
          counts.set(key,n);
        }
        out[k].push(row);
      }
    }
    out[k]=rankRecords(out[k]);
  }
  return out;
}
function createRecordStore(storage) {
  let view={standard:[],custom:[]}, temporary=!storage, pending=false, pendingScore=false;
  let legacyReadable=false;
  function read(newRow=null) {
    let next=view, raw=null, salvage=null, legacy=false, ok=!!storage;
    if (ok) try {
      raw=storage.getItem(RECORD_BOARDS_KEY);
      const previous=raw??storage.getItem("token-arena.records.v3")??storage.getItem("token-rush.deep.v2");
      if (previous!==null) {
        const parsed=JSON.parse(previous);
        legacy=raw===null;
        try {
          if (legacy!==Array.isArray(parsed) || (!legacy && Object.keys(parsed).some(k=>!RECORD_KINDS.includes(k))))
            throw new Error("战绩版本不匹配");
          next=recordBoardsFrom(parsed,true);
        } catch {
          // 坏榜里能辨认的成绩只展示，不能挤掉待存成绩或写回修复后的榜
          salvage=recordBoardsFrom(parsed);ok=false;
        }
        // 另一个窗口刚提交的成绩也要保留；无 ID 的旧局由记录合并器按份数去重
        if (ok) next=mergeRecordBoards(next,view);
      }
    } catch {ok=false;}
    if (newRow) next=mergeRecordBoards(next,recordBoardsFrom([newRow]));
    view=next;
    // 能读不代表能写。未存下的成绩随下次查榜或结算合并重试，坏档只读
    legacyReadable=ok && legacy;
    if (newRow) pendingScore=true;
    if (newRow || (ok && legacy)) pending=true;
    if (ok && pending) try {
      const value=JSON.stringify(view);
      // 如果别的窗口刚改了原榜，留到下次重新合并，不拿旧快照覆盖
      if (raw!==value && storage.getItem(RECORD_BOARDS_KEY)===raw)
        storage.setItem(RECORD_BOARDS_KEY,value);
      pending=storage.getItem(RECORD_BOARDS_KEY)!==value;
      if (!pending) pendingScore=false;
    } catch {ok=false;}
    temporary=!ok || pending;
    return salvage ? mergeRecordBoards(salvage,view) : view;
  }
  // 旧榜只差格式迁移时，原数据照常能备份，不强求浏览器可写
  function prepareExport() {
    if (!pendingScore) return;
    read();
    const message="新战绩还没存好，未导出备份，先别关页面，检查存储权限和剩余空间后再点导出";
    if (pendingScore && !legacyReadable) throw new Error(message);
    // 写后回读和生成备份之间，其他页面仍可能改榜；允许新的高分正常挤出旧分
    const expected=view;
    return snapshot=>{
      const saved=snapshot?.records;
      if (saved && JSON.stringify(mergeRecordBoards(saved,expected))===JSON.stringify(saved)) {
        // 只读旧榜已有排在前五的全部战绩时，格式迁移失败不拦导出
        pendingScore=false;
        return;
      }
      pendingScore=pending=temporary=true;
      if (snapshot) throw new Error(message);
    };
  }
  return {
    read:()=>read(),get temporary(){return temporary;},
    prepareExport, get pendingScore(){return pendingScore;},
    add:row=>row.trial || row.practice ? read() : read(row)
  };
}
