"use strict";
// 事件按注册顺序执行。数值由模拟层结算，演出和词条在这里订阅；不另开定时器、不另掷掉落。
function subscribeCombat(run) {
  const bus = createCombatBus(run);
  bus.on("onSpawn", announceEnemy);
  bus.on("onHit", ({ run, foe, hit, damage }) => onArsenalHit(run, foe, hit, damage));
  bus.on("onHit", ({ run, foe, hit }) => buildHit(run, foe, hit));
  bus.on("onStatusTick", event => STATUS_PRESENTERS[event.kind]?.(event));
  bus.on("onKill", ({ run, foe }) => run.dropEliteChest(foe));
  bus.on("onWaveEnd", closeHazards);
  bus.on("onWaveEnd", event => {
    event.salvage = event.run.settleGroundTokens(event.outcome === "cleared");
    // 保底箱走正常拾取流程，低危险也能开箱进化。死亡、放弃不触发。
    const r = event.run;
    if (event.outcome === "cleared" && r.waveCfg.supply)
      spawnDrop(r, r.waveCfg.supply, r.p.x, r.p.y - 95, 0, false, 23);
  });
  subscribeSynergy(bus);
  subscribeDeepArms(bus);
  subscribeDeepFoes(bus);
  subscribeShoal(bus);
  subscribeSignatures(run, bus);
  subscribeCollection(run,bus);
  return bus;
}
function announceEnemy({ run, foe, elapsed, debut }) {
  // 对象池里同一引用再次出生代表另一只敌人。
  run.defeated.delete(foe);
  if (foe.staged) {
    run.sound("boss");
    run.talk.say("appear", elapsed);
    run.talk.say("bossAppear", elapsed);
  }
  if (!debut || !FOE_DEBUT.has(foe.id)) return;
  const text = foe.name + " · " + FOE_DEBUT.get(foe.id)[3];
  run.effect("text", {
    x: W(foe.x, run.camera.x - run.viewW / 2 + 130, run.camera.x + run.viewW / 2 - 130),
    y: Math.max(foe.y - foe.r, run.camera.y - run.viewH / 2 + 95),
  }, { text, color: "#ffdf9a", life: 1.65 });
}
function showPulse({ run, foe, damage, kind }) {
  const fire = kind === "burn";
  spawnTick(run, foe.x + (fire ? 13 : -13), foe.y - (fire ? 13 : 3),
    Math.round(damage * 10) / 10, fire ? "#ff9e56" : "#a9fd65", 0.55);
  weaponFX(run, foe, fire ? "rocket_sparks" : "poison_bubble", foe.r * 1.85, 0.27,
    { shards: fire ? 3 : 2, lift: 12 });
}
const STATUS_PRESENTERS = {
  burn: showPulse,
  venom: showPulse,
  lava({ run, foe }) {
    foe.flash = 0.06;
    run.effect("spark", foe, { color: "#ffb450", life: 0.2 });
  },
  poisonField({ run, foe, damage }) {
    // 毒场可逐帧、逐层入账；飘字每只敌人每半秒合计一次。
    foe.poisonTotal = (foe.poisonTotal || 0) + damage;
    if (foe.hp === 0 || run.elapsed >= (foe.poisonTextAt ?? 0)) {
      if (foe.poisonTotal >= 0.05) {
        const text = Number(foe.poisonTotal.toFixed(foe.poisonTotal < 10 ? 1 : 0));
        spawnTick(run, foe.x - 10, foe.y - 7, text, "#a9fd65", 0.48);
        foe.poisonTotal = 0;
      }
      foe.poisonTextAt = run.elapsed + 0.5;
    }
  },
};
