"use strict";
// 一个游戏实例持有一条同步总线。订阅/退订时才复制数组；每帧的分发不分配监听器副本。
// 事件对象与池中的 foe / hit 只在回调内有效。日志请记录标量（例如 lifeId、damage），不要保存引用。
const COMBAT_SIGNALS = ["onSpawn", "onHit", "onStatusApply", "onStatusTick", "onKill", "onWaveEnd",
  "onWaveStart","onLoadout","onPickup","onHazardEnd","onDash","onUnlock","onGuard"];
function createCombatBus(run) {
  const listeners = Object.create(null), frames = [];
  let depth = 0, hitLock = false;
  for (const type of COMBAT_SIGNALS) listeners[type] = [];
  function off(type, fn) {
    const list = listeners[type];
    if (!list?.includes(fn)) return false;
    listeners[type] = list.filter(other => other !== fn);
    return true;
  }
  function on(type, fn) {
    const list = listeners[type];
    if (!list || typeof fn !== "function") throw new TypeError("无效的战斗监听器：" + type);
    if (!list.includes(fn)) listeners[type] = list.concat(fn);
    return () => off(type, fn);
  }
  function emit(type, foe = null, hit = null, damage = 0, kind = "", flag = false) {
    const list = listeners[type];
    if (!list) throw new TypeError("未知战斗事件：" + type);
    if (type === "onHit" && hitLock) return;
    if (type === "onHit") hitLock = true;
    const event = frames[depth] ||= {};
    depth++;
    event.type = type;
    event.run = run;
    event.wave = run.wave;
    event.elapsed = run.elapsed;
    event.foe = foe;
    event.lifeId = foe?.lifeId || 0;
    event.hit = hit;
    event.damage = damage;
    event.kind = kind;
    event.debut = type === "onSpawn" && flag;
    event.crit = type === "onHit" && flag;
    event.outcome = type === "onWaveEnd" ? kind : "";
    event.salvage = null;
    try {
      for (let i = 0; i < list.length; i++) list[i](event);
    } finally {
      depth--;
      event.run = event.foe = event.hit = event.salvage = null;
      if (type === "onHit") hitLock = false;
    }
  }
  return { on, off, emit, get source(){return frames[depth-1]?.hit?.id;}, get inHit() { return hitLock; } };
}
