"use strict";
// 稀有度、合成倍率、属性名与封顶值、升级奖励及波末经济。
// 武器 tier 只记录合成阶数。专属是独立的展示品质，不作为第六阶参与数值运算。
const Rt = ["普通", "精良", "稀有", "史诗", "传说", "角色专属"],
  U = ["#e2ebf5", "#5ee68a", "#5eb8ff", "#c58aff", "#ffcf56", "#ff5768"],
  mt = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ"],
  MAX_TIER = mt.length;
// 高难分阶段首领每印最多进入下一阶段，普通伤害不受限。
// 标准首领和吞星按低于判定；利维坦按不高于判定。AI 与裁决共用阈值。
const SEAL_PHASE_DANGER = 5, SEAL_PHASE_PAUSE = 2.1;
const BOSS_PHASES = {
  standard: {second:.67, third:.30},
  devour: {second:.68, third:.34},
  tideKing: {second:2/3, third:1/3, inclusive:true},
};
const SEAL_REVIEW_TIER = MAX_TIER - 1,
  SEAL_LOCK = 0.12,
  SEAL_DROP = 0.15,
  EXCLUSIVE = 6,
  EXCLUSIVE_CHANCE = 0.04,
  DAMAGE_SCALE = [1, 1.22, 1.48, 1.78, 2.12],
  PRICE_SCALE = [1, 1.55, 2.4, 3.75, 5.6],
  STAT_SCALE = [1, 1.15, 1.32, 1.52, 1.75],
  ITEM_PRICE = [16, 22, 30, 43, 62, 46];

const Z = {
    hp: ["最大生命", "heart"],
    regen: ["生命再生", "plus", "/秒"],
    leech: ["生命窃取", "drop", "%"],
    damage: ["伤害", "burst", "%"],
    melee: ["近战伤害", "sword"],
    ranged: ["远程伤害", "target"],
    engineering: ["工程伤害", "bot"],
    haste: ["攻击速度", "fast", "%"],
    crit: ["暴击率", "star", "%"],
    range: ["攻击范围", "scope", "%"],
    armor: ["护甲", "shield"],
    dodge: ["闪避", "wind", "%"],
    speed: ["移速", "boot", "%"],
    luck: ["幸运", "clover"],
    harvest: ["收获", "leaf"],
    pickup: ["拾取范围", "magnet", "%"],
    xpGain: ["经验获取", "book", "%"],
    dashReduction: ["冲刺冷却缩减", "bolt", "%"],
    interest: ["波末利息", "coin", "%"],
    discount: ["刷新减费", "refresh", "%"],
    pierce: ["穿透", "arrow"],
    drone: ["召唤攻速", "bot", "%"],
    swing: ["横扫攻速", "sword", "%"],
    knock: ["击退", "signal", "%"],
    slow: ["减速", "ice", "%"],
    freeze: ["冰冻概率", "ice", "%"],
  };

const BASE_STATS = { hp: 42, regen: 0.4, crit: 6, harvest: 4 };
const STAT_LIMITS = [
  ["hp", 1, 1 / 0],
  ["regen", 0, 1 / 0],
  ["leech", 0, 75],
  ["crit", 0, 100],
  ["speed", -50, 100],
  ["range", -45, 150],
  ["haste", -70, 300],
  ["dodge", 0, 60],
  ["pickup", -70, 350],
  ["discount", 0, 90],
  ["damage", -40, 1 / 0],
  ["interest", 0, 45],
  ["xpGain", 0, 200],
  ["dashReduction", 0, 60],
];

const Bt = {
  hp: 5,
  regen: 0.3,
  leech: 2,
  damage: 5,
  melee: 3,
  ranged: 2,
  engineering: 3,
  haste: 6,
  crit: 4,
  range: 7,
  armor: 1,
  dodge: 3,
  speed: 5,
  luck: 6,
  harvest: 4,
  pickup: 16,
};

// 关键波次与各档相对权重。先截断未开放档位，再计算幸运增益；无尽延用第 20 波。
const RARITY_CURVE = [
  [1, 88, 12, 0, 0, 0],
  [2, 82, 18, 0, 0, 0],
  [3, 72, 22, 6, 0, 0],
  [5, 60, 28, 12, 0, 0],
  [6, 52, 30, 14, 4, 0],
  [9, 37, 33, 21, 9, 0],
  [10, 33.5, 32, 23, 10, 1.5],
  [20, 17, 22, 30, 21, 10],
];

// 整波未拾取 Token 先合计后向下取整，不补经验。
const GROUND_TOKEN_RATE = 0.5;

// 存储和显示都用整数百分比，进局后单独冻结一份，设置不会改到续玩的旧局
const ENEMY_TUNING_FIELDS = Object.freeze([
  ["hp", "敌人血量", 25, 200],
  ["damage", "敌人伤害", 25, 200],
  ["speed", "敌人移速", 50, 150],
  ["frequency", "精英 / 变异频率", 50, 200],
]);
function normalizeEnemyTuning(raw) {
  const result = {};
  for (const [key,,min,max] of ENEMY_TUNING_FIELDS) {
    const n = raw?.[key];
    result[key] = Number.isInteger(n) && n >= min && n <= max ? n : 100;
  }
  return Object.freeze(result);
}
const DEFAULT_ENEMY_TUNING = normalizeEnemyTuning();
const customEnemies = value => ENEMY_TUNING_FIELDS.some(([key]) => (value?.[key] ?? 100) !== 100);
