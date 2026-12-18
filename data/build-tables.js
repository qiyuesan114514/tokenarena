"use strict";
// 专属技能、改造词条、奇遇、同系增益及跨系联动。
const V4_SIGNATURES = {
  tide: {
    id: "white_rice", name: "开饭", skill: "每轮撒出 5 粒白米饭，打中减速 1.5 秒",
    evolution: "干饭续命", evolved: "倒下时直接满血复活、清弹震退并无敌 1.5 秒，只掉一阶还能接着续",
  },
  claude: {
    id: "ban_seal", name: "盖章", skill: "盖中就破甲 2 秒，Ⅳ阶起优先砸血最厚的怪且必暴击",
    evolution: "永久封禁", evolved: "先压到 1% 血再直接处决，周围破甲感电 2 秒（危险 5 起每印封一阶段，换阶段后 2.1 秒改打暴击）",
  },
  dragon_girl: {
    id: "astar_power", name: "云雷", skill: "冲刺顺手给近敌挂 1.5 秒感电，前期神力会自觉压属性",
    evolution: "化身为神", evolved: "按 E 或点「神力」开启五秒真神，战斗属性全拉满、每秒落雷清敌弹，每局一次",
  },
  jiqi_cat: {
    id: "chemical_cat", name: "分子式", skill: "氦基米每 3 击冻 0.6 秒，氖基米感电 1 秒，碳基米破甲 1.5 秒",
    evolution: "三体反应", evolved: "氦、氖、碳基米全家桶一起上，分别继承 10%、50%、150% 属性，碳基米还会烧 2 秒",
  },
  grok: {
    id: "grok_axe", name: "熔刃", skill: "大斧横扫 240°，砍中点燃 1.5 秒",
    evolution: "火箭冲撞", evolved: "直接弃斧扛火箭撞飞一路怪并点燃 3 秒，手动冲刺可随时刹车中断",
  },
  glm: {
    id: "glm_poison_egg", name: "凝胶", skill: "毒蛋碎壳破甲 1.5 秒，毒场按最大生命扣血且多片可叠加",
    evolution: "绿雾连锁", evolved: "碎壳顺带冻住 0.8 秒，毒场持续 5 秒、每秒狂扣 10% 最大生命",
  },
  qwen: {
    id: "milk_tea", name: "珍珠飞溅", skill: "鼠标瞄准按 E，触屏点「抛掷」顺摇杆扔（松杆自动找怪），拖瞄松手扔、拖回取消，茶渍减速、珍珠乱弹",
    evolution: "满杯加料", evolved: "花 1 Token 狂砸奶茶，冷却 0.72 秒，炸出 16 颗高速弹射珍珠直接清屏",
  },
  kimi: {
    id: "piano", name: "月下独奏", skill: "自动弹奏追踪，Ⅱ阶三连穿透每 3 轮提速，Ⅲ阶叠满共鸣震晕一片",
    evolution: "钢琴砸脸", evolved: "直接破防！自动瞄准首领、精英或怪堆搬整架三角钢琴砸脸，击飞眩晕再炸一圈音浪",
  },
};

const V4_AFFIX = {
  cinder: { name: "火种", kind: "burn", text: "打中点燃 2 秒" },
  brine:  { name: "冷萃", kind: "slow", text: "打中减速 40%，持续 2 秒" },
  spore:  { name: "毒囊", kind: "venom", text: "打中施毒 2 秒" },
  crack:  { name: "裂纹", kind: "break", text: "打中破甲 2 秒" },
  haste:  { name: "红线", curse: true, delay: 0.74, mods: { armor: -2 }, text: "攻击间隔 −26%，护甲 −2" },
  reach:  { name: "越界", curse: true, reach: 1.4, kind: "shock", mods: { hp: -6 }, text: "射程 +40%、命中感电 2 秒，生命上限 −6" },
};
const V4_EVENTS = [
  { id: "motor", name: "旧引擎", text: "修船师傅直呼把散热板拆了能超频更快", choices: [
    { name: "抹点机油", mods: { haste: 6 } }, { name: "狠心拆散热板", mods: { haste: 20, armor: -2 } },
  ] },
  { id: "tidepool", name: "退潮", text: "退潮后的礁石缝里露出一整排宝箱", choices: [
    { name: "拿走最顺手的", mods: { harvest: 5 } }, { name: "我全都要", mods: { harvest: 15, speed: -8 } },
  ] },
  { id: "ferry", name: "最后一班船", text: "船底开始进水了，要不要扔点护板减重？", choices: [
    { name: "咬牙划回去", mods: { speed: 5 } }, { name: "甩掉护板轻装跑", mods: { speed: 16, hp: -5 } },
  ] },
  { id: "forge", name: "码头铁匠", text: "铁匠眼睛直勾勾盯着你那身护甲", choices: [
    { name: "小换一点零件", charges: 1 }, { name: "拆甲多换改装次数", charges: 2, mods: { armor: -2 } },
  ] },
  { id: "bet", name: "漂流瓶", text: "里面有张皱巴巴的纸条：敢不敢赌一把暴击？", choices: [
    { name: "算了留个纪念", mods: { crit: 4 } }, { name: "梭哈赌一把", mods: { crit: 16, dodge: -6, speed: -4 } },
  ] },
  { id: "wake", name: "暗流", text: "水底藏着一条刺激的近道", choices: [
    { name: "老实沿岸走", mods: { damage: 5 } }, { name: "猛扎进去拼一把", mods: { damage: 19, hp: -6 } },
  ] },
];

const yt = {
  脉冲: {
    icon: "signal",
    text: (t) => `范围 +${10 * t}% · 减速 ${15 * t}% · ${6 * t}% 冰冻`,
    bonus: (t) => ({ range: t * 10, slow: t * 15, freeze: t * 6 }),
  },
  算力: {
    icon: "chip",
    text: (t) => `穿透 +${t} · 暴击 +${t * 6}%`,
    bonus: (t) => ({ pierce: t, crit: t * 6 }),
  },
  召唤: {
    icon: "bot",
    text: (t) => `工程 +${t * 2} · 召唤攻速 +${t * 10}%`,
    bonus: (t) => ({ engineering: t * 2, drone: t * 10 }),
  },
  近战: {
    icon: "sword",
    text: (t) => `横扫攻速 +${10 * t}% · 击退 +${20 * t}% · 吸血 +${2 * t}%`,
    bonus: (t) => ({ swing: t * 10, knock: t * 20, leech: t * 2 }),
  },
};

const We = { 脉冲: "#68ecff", 算力: "#ffe486", 召唤: "#99f7cc", 近战: "#ffca98" };

// 同类攻击先触发本系，再接通双系回路。走同一套状态时钟，既不绕过登场保护，也不再次进入命中链。
const V4_TAGS = {
  "脉冲": { name: "凝霜", text: "把落点周围的怪冻住 0.5 秒", kind: "freeze", time: 0.5 },
  "算力": { name: "过载", text: "让落点周围全员感电 1.5 秒", kind: "shock", time: 1.5 },
  "召唤": { name: "换班", text: "其他系武器冷却减 0.3 秒，顺带让附近怪中毒 2 秒", kind: "venom", time: 2 },
  "近战": { name: "开路", text: "冲刺冷却减 0.4 秒，顺带给落点周围破甲 1.5 秒", kind: "break", time: 1.5 },
};
const V4_LINKS = [
  ["脉冲","算力","雷云","双系齐发时额外点燃 2 秒","burn"],
  ["脉冲","近战","冰锤","双系齐发时额外感电 1.5 秒","shock"],
  ["脉冲","召唤","酸雨","双系齐发时额外破甲 1.5 秒","break"],
  ["算力","近战","弹返","双系齐发时直接清掉落点周围敌弹","clear"],
  ["算力","召唤","急救","双系齐发时顺手回血 1 点","heal"],
  ["召唤","近战","牵制","双系齐发时额外冻住 0.5 秒","freeze"],
];
const V4_COOLDOWNS = [Infinity, 3, 2, 1];
