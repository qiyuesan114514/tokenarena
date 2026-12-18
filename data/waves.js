"use strict";
// 主线波次参数；第 CLEAR_WAVE 波之后由 getWaveCfg 按末波档位递增。
const CLEAR_WAVE = 20;
// 增援秒数是落点预警开始，第 20 波主线表不受影响。保留场上上限，给增援预留位置。
const ENDLESS_CAP = 128;
const ENDLESS_REINFORCEMENTS = [
  {from:70, slots:[[15,3],[31,3],[46,3]]},
  {from:45, slots:[[19,3],[41,2]]},
  {from:31, slots:[[28,2]]},
];
// 每行依次为时长、初始数量、每批上下限、生成间隔上下限、同场上限、生命倍率、
// 速度倍率、三种特殊敌人占比以及基础首领。第 20 波允许超时决战。
const WAVE_CFG = [
  [22, 2, 1, 2, 1.55, 2.15, 14, 0.48, 0.88, 0.0, 0.0, 0.0],
  [25, 3, 1, 2, 1.34, 1.82, 18, 0.55, 0.91, 0.1, 0.0, 0.0],
  [27, 3, 1, 3, 1.21, 1.64, 24, 0.63, 0.94, 0.13, 0.07, 0.0],
  [29, 3, 2, 3, 1.13, 1.53, 28, 0.7, 0.97, 0.15, 0.09, 0.06],
  [32, 3, 2, 3, 1.06, 1.45, 34, 0.79, 1.0, 0.16, 0.1, 0.07],
  [34, 4, 2, 3, 1.0, 1.37, 40, 0.89, 1.02, 0.17, 0.1, 0.09],
  [36, 4, 2, 4, 0.95, 1.31, 46, 1, 1.05, 0.17, 0.11, 0.1],
  [38, 4, 2, 4, 0.9, 1.25, 50, 1.12, 1.08, 0.18, 0.11, 0.11],
  [40, 4, 2, 4, 0.86, 1.19, 56, 1.3, 1.11, 0.18, 0.12, 0.11],
  [42, 4, 2, 4, 0.83, 1.15, 60, 1.5, 1.14, 0.18, 0.12, 0.12],
  [44, 4, 3, 4, 0.8, 1.11, 66, 1.73, 1.17, 0.19, 0.13, 0.12],
  [46, 4, 3, 4, 0.77, 1.07, 70, 1.99, 1.2, 0.19, 0.13, 0.13],
  [48, 5, 3, 5, 0.74, 1.04, 76, 2.28, 1.23, 0.2, 0.13, 0.13],
  [50, 5, 3, 5, 0.71, 1.01, 82, 2.6, 1.26, 0.2, 0.14, 0.13],
  [52, 5, 3, 5, 0.68, 0.98, 88, 2.95, 1.29, 0.2, 0.14, 0.14],
  [54, 5, 3, 5, 0.65, 0.95, 94, 3.34, 1.32, 0.21, 0.14, 0.14],
  [56, 5, 4, 5, 0.62, 0.92, 100, 3.77, 1.35, 0.21, 0.15, 0.14],
  [58, 5, 4, 6, 0.6, 0.89, 106, 4.23, 1.38, 0.21, 0.15, 0.15],
  [59, 5, 4, 6, 0.58, 0.86, 112, 4.73, 1.41, 0.22, 0.16, 0.15],
  [60, 5, 4, 6, 0.56, 0.84, 116, 5.26, 1.44, 0.22, 0.16, 0.15, "abyss"],
].map(([dur, init, bMin, bMax, spMin, spMax, cap, hp, spd, block, bomb, slime, encounter = null]) => ({
  dur,
  init,
  bMin,
  bMax,
  spMin,
  spMax,
  cap,
  hp,
  spd,
  block,
  bomb,
  slime,
  encounter,
}));

// 危险档：生命/伤害与移速是相对基础值的一次性修正，不逐档累乘。
// 异变和弹幕给出首波，间隔按战斗秒计；每个异变都有原样的完整预警。
const DANGER_RULES = [
  {label:"见习", bonus: 0, speed: 0, trials:0, hazard:21, barrage:21, note:"新手热身局，各地图地形照常生效，先摸清老怪套路", art:"crawler"},
  {label:"幼潮", bonus: 4, speed: 2, trials:0, hazard:14, barrage:21, note:"新怪入场：金扇虾、铁壁海龟、裂变河豚", art:"v9_fan"},
  {label:"伏击", bonus: 8, speed: 4, trials:1, hazard: 9, barrage:21, note:"加入狙击、炮击和冲锋怪，还会刷出精英或怪潮", art:"v9_scope"},
  {label:"暗流", bonus:12, speed: 6, trials:2, hazard: 3, barrage:10, note:"荧疗水母给怪加血套盾，第 10 波起小心黄线环境弹幕", art:"v9_coral"},
  {label:"扫荡", bonus:26, speed: 8, trials:3, hazard: 3, barrage:10, note:"新增旋转激光和闪现突脸，末轮试炼必刷精英", art:"v9_rotor"},
  {label:"双王", bonus:40, speed:10, trials:3, hazard: 3, barrage: 7, note:"孵化章鱼疯狂摇人，第 20 波双首领联手堵门", art:"v9_nest"},
  {label:"齐射", bonus:52, speed:12, trials:4, hazard: 3, barrage: 6, interval:10.25, note:"火力升级：7 发扇弹、三线狙击、双发燃烧炮", art:"v9_mortar"},
  {label:"回击", bonus:64, speed:14, trials:5, hazard: 3, barrage: 6, interval:10, note:"双向旋转激光、二段折返冲锋，章鱼还会摇金扇虾", art:"v9_rush"},
  {label:"王冠", bonus:76, speed:16, trials:5, hazard: 3, barrage: 5, interval:9, double:true, king:"v9_king", note:"王冠利维坦三阶段狂暴：环弹、十字激光加召盾卫", art:"v9_king"},
  {label:"深渊", bonus:90, speed:18, trials:6, hazard: 3, barrage: 5, interval:8, double:true, king:"v9_king", note:"最高坐牢难度！利维坦环弹加密，再多摇一名护卫", art:"v9_king"},
].map((row,index)=>Object.freeze({interval:11.5, twin:index>=5 ? "firewall" : null, ...row}));
// 各窗口独立，在两波中二选一。高档额外窗口倒排，避开 16、19、20 波具名遭遇。
const TRIAL_WINDOWS = [
  { first:11, horde:.40 }, { first:14, horde:.40 }, { first:17, horde:0 },
  { first: 8, horde:1 }, { first: 6, horde:0 }, { first: 4, horde:1 },
];
const HORDE_RULES = { extraBatch: 2, extraCap: 36, interval: .82, tokenPercent: 65 };
const WAVE_SUPPLIES = { 5: "gold_chest", 10: "rare_chest", 15: "rare_chest", 18: "rare_chest" };
