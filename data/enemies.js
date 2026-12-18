"use strict";
// 敌人基础面板、入场保护、首次出现波次和行为参数。
const _t = {
  crawler: { name: "吞包甲虫", hp: 14, speed: 55, r: 14, damage: 5, value: 1 },
  block: { name: "429 弹幕块", hp: 29, speed: 39, r: 18, damage: 6, value: 2 },
  bomb: { name: "OOM 自爆球", hp: 24, speed: 91, r: 15, damage: 12, value: 2 },
  slime: { name: "分裂史莱姆", hp: 42, speed: 42, r: 20, damage: 7, value: 2 },
  mini: { name: "缓存碎片", hp: 8, speed: 82, r: 10, damage: 4, value: 1 },
  guard: { name: "泡盾水母", hp: 21, speed: 48, r: 17, damage: 5, value: 2 },
  shell: { name: "铁壳寄居蟹", hp: 29, speed: 33, r: 20, damage: 7, value: 3 },
  lancer: { name: "冲浪剑鱼", hp: 28, speed: 58, r: 17, damage: 8, value: 2 },
  sniper: { name: "墨镜乌贼", hp: 23, speed: 43, r: 17, damage: 8, value: 2 },
  bloom: { name: "急救海葵", hp: 26, speed: 41, r: 17, damage: 4, value: 2 },
  warden: { name: "领航鳐", hp: 37, speed: 49, r: 20, damage: 6, value: 3 },
  sting: { name: "爆刺河豚", hp: 34, speed: 48, r: 19, damage: 6, value: 3, minDanger: 1,
    art: "v5_sting", windup: 0.72, burst: 8, interval: 3.7, reach: 295 },
  elite: {
    name: "宝库守卫",
    hp: 300,
    speed: 53,
    r: 29,
    damage: 9,
    value: 15,
    elite: "small",
    chest: "gold_chest",
  },
  firewall: {
    name: "限流领主 429",
    hp: 2350,
    speed: 38,
    r: 43,
    damage: 13,
    value: 48,
    elite: "large",
    staged: true,
    chest: "rare_chest",
  },
  abyss: {
    name: "超载核心",
    hp: 15000,
    speed: 42,
    r: 50,
    damage: 17,
    value: 74,
    boss: true,
    chest: "rare_chest",
    staged: true,
  },
};

const FOE_ARRIVAL = 0.45;
const FOE_DEBUT = new Map([
  // 首见波次、抽取占比、同场上限（含预告）、首次登场提示。
  ["guard",  [3, 0.075, 10, "先砸碎蓝盾再打肉"]],
  ["shell",  [4, 0.075,  9, "硬壳怪，先破甲再打"]],
  ["lancer", [5, 0.065,  4, "看红线快往旁边闪"]],
  ["sniper", [6, 0.055,  3, "别傻站红线上吃狙"]],
  ["bloom",  [7, 0.045,  2, "奶妈怪，先秒别让它回血"]],
  ["sting",  [8, 0.060,  3, "一鼓气就要炸八向尖刺"]],
  ["warden", [9, 0.040,  2, "加速光环怪，优先点掉"]],
]);
const LUNGE_TIME = 0.39, LUNGE_SPEED = 585, SNIPE_SPEED = 465, SNIPE_REACH = 670;
// 防火墙冲锋的实距与预警线共用；攻击速度只延长蓄力，不延长位移段。
const FIREWALL_TIME = .42, FIREWALL_SPEED = 535;
const HASTE_RADIUS = 166;

// 阶位叠在物种上，不额外挤占生态名额。具名敌人已经有专属体型、血量和掉落。
const FOE_RANKS = [
  {name:"普通",color:"#d6dfec",mark:"",size:1,hp:1,damage:1,loot:1,
    description:"没有额外词条，按自己的套路来"},
  {name:"强化头目",color:"#89d9ff",mark:"Ⅱ",ring:"v6_vortex",size:1.2,hp:1.45,damage:1.06,loot:2,
    description:"第 2 波起，带护盾或急速，掉双倍 Token"},
  {name:"精英",color:"#ffda66",mark:"Ⅲ",ring:"divinity_aura",size:1.4,hp:3.25,damage:1.15,loot:3,
    description:"第 4 波起有机会碰到，随机 1 个词条，干掉必掉宝箱"},
  {name:"变异诅咒",color:"#ff83cf",mark:"Ⅳ",ring:"v6_whirl",size:1.6,hp:4.1,damage:1.2,loot:6,
    description:"第 7 波起，狂暴再加 1 个词条，掉 6 倍 Token"},
  {name:"领主 Boss",color:"#ff766e",mark:"Ⅴ",ring:"v14_ring_fx",size:1,hp:1,damage:1,loot:1,
    description:"掉血会换招，击败后别忘了捡箱子"},
];
const FOE_AFFIXES = {
  shield:{name:"护盾",mark:"盾",description:"出场多一层盾，能挡相当于 35% 血量的伤害",shield:.35},
  haste:{name:"急速",mark:"速",description:"平时跑得快 25%，冲锋不加速",speed:1.25},
  rage:{name:"狂暴",mark:"怒",description:"血量掉到一半后，移速和伤害各加 25%",threshold:.5,speed:1.25,damage:1.25},
  phases:{name:"换招",mark:"王",description:"领主分 3 个阶段，头上的数字跟着阶段走"},
  split:{name:"分裂",mark:"裂",description:"倒下后分出 2 只小怪，场上挤满了就不再分",count:2},
};
// 按整波给额外精英和变异排时刻，难度越高越密；不碰原有的试炼、双王及无尽预告。
const RANK_SCHEDULE = [
  {rank:2,from:4,perWave:.40,perDanger:.024},
  {rank:3,from:7,perWave:.90,perDanger:.048},
];
