"use strict";
// 中立地图异变。player 是护甲、闪避前的基础伤害；mob / elite / boss 为最大生命占比。
// 地上圈定的边缘就是判定线，按双方脚下中心计算，站在线外不吃伤害。
const HAZARDS = {
  meteor: { name: "陨石", lead: 1.55, radius: 94, life: 2.65, player: 8, mob: .55, elite: .14, boss: .025,
    mark: "v5_meteor_mark", color: "#ffad83", sound: "flame" },
  scorch: { name: "焦土", interval: .8, ticks: 3, player: 3, mob: .1, elite: .03, boss: .005, color: "#ffb568" },
  cold: { name: "寒潮", lead: 1.6, radius: 105, life: .6, player: 5, mob: .32, elite: .08, boss: .015,
    mark: "v5_frost_mark", color: "#a9edff", sound: "freeze", lock: .4, freeze: 1 },
  barrage: { name: "弹幕", lead: 1.5, radius: 10, life: 2.6, player: 6, mob: .4, elite: .1, boss: .02,
    color: "#ffd598", sound: "barrageWind", gap: 88, length: 630 },
};
const HAZARD_PLAN = {
  first: 5.8, barrageSlot: 2, doubleSlots: [1,4], // 从零编号；高危两道弹幕之间仍穿插陨石和寒潮。
};
