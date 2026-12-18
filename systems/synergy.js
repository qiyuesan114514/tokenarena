"use strict";
// 接线和融合卡属于本局。只保存武器本体（不会进对象池），不保存敌人、事件帧或弹体引用。
function createSynergy() {
  return { wire:null, cores:{}, learned:new Set(), active:{}, pending:[], resolving:false, casts:{} };
}
// 预览和实战都从相同来源判断核心；新武器只需在配置里声明 elements。
function hasElement(spec, id) {
  return !!(spec.weapons?.includes(id) || w[id].elements?.some(el=>spec.elements?.includes(el)));
}
function isCoreWeapon(spec, item) {
  return hasElement(spec,item.id) || (spec.affix && item.affix === spec.affix);
}
function hasCore(run, spec, kit, counts, crit) {
  return !!((spec.crit && crit >= spec.crit) ||
    (spec.tag && counts[spec.tag] >= (spec.count || 2)) ||
    (spec.special && run.special?.id === spec.special) ||
    kit.some(k => isCoreWeapon(spec, k)));
}
function refreshSynergy(run, counts, crit) {
  const syn = run.synergy;
  if (!syn) return;
  syn.rawCrit = crit;
  if (syn.wire && !run.kit.includes(syn.wire.weapon)) syn.wire = null;
  for (const [name, spec] of Object.entries(DUO_CORES))
    syn.cores[name] = hasCore(run,spec,run.kit,counts,crit);
  for (const id of Object.keys(DUO_TABLE))
    syn.active[id] = syn.learned.has(id) && duoReady(run, id);
}
function duoReady(run, id) {
  return !!DUO_TABLE[id]?.cores.every(name => run.synergy.cores[name]);
}
function duoReward(run, choices, previous) {
  if (!run.synergy) return choices;
  // 达标后四选一中有一个融合位。花钱重抽不再出现刚丢掉的那张，下一次升级仍有机会。
  const options = Object.keys(DUO_TABLE).filter(id => duoReady(run,id) && !run.synergy.learned.has(id) &&
    !previous.some(card => card.duo === id));
  if (options.length) {
    const duo = wt(options, run.rng);
    choices[3] = { key: "duo_" + duo, duo };
  }
  return choices;
}
function connectWire(run, index, trigger) {
  if (run.phase !== "shop") return false;
  if (trigger === null) { run.synergy.wire = null; return true; }
  if (!Object.hasOwn(WIRE_TRIGGERS, trigger) || !Number.isInteger(index) || !run.kit[index]) return false;
  run.synergy.wire = { weapon:run.kit[index], trigger };
  return true;
}
function wirePower(run, weapon, trigger) {
  return Math.max(1, Math.round(bt(weapon, run.stats) * WIRE_TRIGGERS[trigger].rate));
}
function duoPower(run, id, wave=run.wave) {
  const entry = DUO_TABLE[id];
  const bonus = id === "crit" ? run.stats.engineering : 0;
  return Math.max(1, Math.round((entry.base + entry.growth * wave + bonus) * (1 + run.stats.damage / 100)));
}
function subscribeSynergy(bus) {
  bus.on("onHit", ({run, foe, hit, crit}) => {
    if (!w[hit.id] && !hit.id?.startsWith("kimi_")) return;
    triggerLink(run, foe, "hit");
    if (crit) triggerLink(run, foe, "crit", "crit");
  });
  bus.on("onKill", ({run, foe}) => triggerLink(run, foe, "kill"));
  bus.on("onStatusApply", ({run, foe, kind}) =>
    triggerLink(run, foe, "status", kind === "shock" || kind === "freeze" ? "ice" : null));
  bus.on("onStatusTick", ({run, foe, kind, damage}) => {
    if (damage > 0 && (kind === "venom" || kind === "poisonField" || kind === "burn"))
      triggerLink(run, foe, null, "fire");
  });
  bus.on("onWaveEnd", ({run}) => { run.synergy.pending.length = 0; });
}
// 仅截取回调当下的坐标与数值，下一逻辑帧执行。一次接线、三组祝福各有自己的锁。
// 锁在排队前写入；同帧多个弹片、重复续毒及多只怪物同时死亡都不会绕过冷却。
function triggerLink(run, foe, condition, duo) {
  const syn = run.synergy;
  if (syn.resolving || run.phase !== "fight" || !foe || !(run.p?.hp > 0)) return;
  if (condition && syn.wire?.trigger === condition && !(run.procAt.wire > run.elapsed + 1e-8)) {
    const {weapon, trigger} = syn.wire;
    const tag = w[weapon.id].tag;
    run.procAt.wire = run.elapsed + WIRE_CD;
    syn.pending.push({ id:"wire", source:weapon, x:foe.x, y:foe.y, tag, power:wirePower(run, weapon, trigger), at:run.elapsed });
  }
  if (duo && syn.active[duo] && !(run.procAt[duo] > run.elapsed + 1e-8)) {
    run.procAt[duo] = run.elapsed + DUO_TABLE[duo].cooldown;
    syn.pending.push({id:duo, x:foe.x, y:foe.y, power:duoPower(run,duo), at:run.elapsed, index:0});
  }
}
function resolveLinks(run) {
  const syn = run.synergy;
  if (!syn.pending.length || syn.resolving || run.phase !== "fight") return;
  syn.resolving = true;
  try {
    let keep = 0;
    for (const rec of syn.pending) {
      if (rec.at <= run.elapsed + 1e-8) {
        const spec = rec.tag ? WIRE_SKILLS[rec.tag] : DUO_TABLE[rec.id];
        executeLink(run, rec, spec);
        if (!rec.index) syn.casts[rec.id] = (syn.casts[rec.id] || 0) + 1;
        if (!spec.bursts || ++rec.index >= spec.bursts) continue;
        rec.at += 0.11;
      }
      syn.pending[keep++] = rec;
    }
    syn.pending.length = keep;
  } finally { syn.resolving = false; }
}
function executeLink(run, rec, spec) {
  const color = spec.color || We[rec.tag];
  const apply = foe => {
    // 继承出场保护、护盾、破甲、感电和死亡奖励；不重进 J、暴击、吸血或二级触发。
    const power = foeDamage(run, foe, rec.power, {direct:true});
    if (power > 0) {
      foe.hp = Math.max(0,foe.hp-power);
      foe.flash = 0.096;
      spawnTick(run, foe.x+8, foe.y-12, power, color, .54);
    }
    if (foe.hp <= 0) return run.kill(foe,rec.source);
    if (spec.kind) markStatus(run,foe,spec.kind,0,spec.life || (spec.kind === "slow" ? 1 : 2),false);
    if (spec.knock) {
      const angle = O(run.p, foe), impulse = spec.knock * (foe.staged ? .04 : 1);
      foe.kx += impulse * Math.cos(angle);
      foe.ky += impulse * Math.sin(angle);
    }
  };
  if (spec.radius) {
    let shown = false;
    for (const foe of run.foes) {
      if (!foeReady(foe) || M(rec,foe) > (spec.radius + foe.r) ** 2) continue;
      if (!shown) {
        weaponFX(run,rec,spec.knock ? "v8_wave" : spec.sprite,spec.radius * 2.05,.31,{opacity:.74});
        run.sound(spec.sound);
        shown = true;
      }
      apply(foe);
    }
    return;
  }
  let source = rec;
  const struck = spec.jumps > 1 ? new Set() : null;
  for (let i=0; i < (spec.jumps || 1); i++) {
    const foe = Tt(run.foes,source,i === 0 ? 285 : 175,struck);
    if (!foe) break;
    if (!i && !rec.index) run.sound(spec.sound);
    struck?.add(foe);
    if (spec.jumps > 1 && i) weaponFX(run,source,"v4_trail",17,.22,{to:qt(foe)});
    weaponFX(run,foe,spec.sprite,Math.max(64,foe.r*4),.24);
    if (spec.bursts) { rec.x=foe.x; rec.y=foe.y; }
    apply(foe);
    source = foe;
  }
}
