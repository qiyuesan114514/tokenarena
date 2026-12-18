"use strict";
// 通用道具 V、按品质分组的池、独立专属栏和宝箱。
// 武器与道具都可以用 exclusiveFor 指定单个角色 ID 或角色 ID 数组。

const V = [
  {
    name: "轻型涡轮",
    icon: "supply0",
    tier: 3,
    mods: { haste: 14, armor: -1 },
    quote: "没装外壳，千万别手贱摸",
  },
  {
    name: "聚能方块",
    icon: "supply1",
    tier: 3,
    mods: { damage: 11, pickup: -12 },
    quote: "小小一块怎么这么压手！",
  },
  {
    name: "复利钱袋",
    icon: "supply2",
    tier: 4,
    mods: { interest: 6, speed: -4 },
    quote: "留点本金滚利息，理财从我做起",
  },
  {
    name: "折价券",
    icon: "supply3",
    tier: 2,
    mods: { discount: 21, luck: -5 },
    quote: "仅限商店刷新，概不找零",
  },
  {
    name: "凝霜晶核",
    icon: "supply4",
    tier: 2,
    mods: { crit: 7, haste: -5 },
    quote: "好冰，差点把手套粘上面",
  },
  {
    name: "应急口粮",
    icon: "supply5",
    tier: 1,
    mods: { hp: 6, speed: -2 },
    quote: "看着像板砖，啃起来真是压缩饼干",
  },
  {
    name: "丰收篮",
    icon: "supply6",
    tier: 1,
    mods: { harvest: 5, hp: -2 },
    quote: "使劲按按还能再塞两斤！",
  },
  {
    name: "强力磁铁",
    icon: "supply7",
    tier: 1,
    mods: { pickup: 30, crit: -2 },
    quote: "喂喂，把我兜里钥匙吸走了！",
  },
  {
    name: "重型胸甲",
    icon: "supply8",
    tier: 2,
    mods: { armor: 2, speed: -4 },
    quote: "穿这身爬楼梯得加钱",
  },
  { name: "短跑鞋", icon: "supply9", tier: 1, mods: { speed: 8, range: -4 }, quote: "鞋带系死，准备跑路" },
  {
    name: "维修助手",
    icon: "supply10",
    tier: 2,
    mods: { engineering: 4, ranged: -2 },
    quote: "别找了，螺丝被它含嘴里了",
  },
  {
    name: "伸缩望远镜",
    icon: "supply11",
    tier: 2,
    mods: { range: 12, melee: -2 },
    quote: "远处看清了，脚下撞树了",
  },
  {
    name: "赤露吊坠",
    icon: "supply12",
    tier: 3,
    mods: { leech: 3, regen: -0.2 },
    quote: "贴近听，这吊坠居然在扑通跳",
  },
  {
    name: "幸运草",
    icon: "supply13",
    tier: 1,
    mods: { luck: 9, armor: -1 },
    quote: "嘘，第四片叶子是拿针缝上去的",
  },
  {
    name: "安眠月石",
    icon: "supply14",
    tier: 1,
    mods: { regen: 0.5, haste: -4 },
    quote: "就再眯五分钟，真不赖床",
  },
  {
    name: "重击键帽",
    icon: "supply15",
    tier: 2,
    mods: { melee: 4, ranged: -2 },
    quote: "回车键特别耐敲，专治红温",
  },
  {
    name: "校准靶",
    icon: "supply16",
    tier: 1,
    mods: { ranged: 3, melee: -2 },
    quote: "好家伙，又穿进同一个弹孔里了",
  },
  {
    name: "幻影面具",
    icon: "supply17",
    tier: 2,
    mods: { dodge: 6, damage: -4 },
    quote: "你猜我下一秒闪哪去了？",
  },
  { name: "破阵锥", icon: "supply18", tier: 4, mods: { pierce: 1, haste: -6 }, quote: "两只怪排一起，一锥全打穿" },
  {
    name: "协同芯片",
    icon: "supply19",
    tier: 3,
    mods: { drone: 17, armor: -1 },
    quote: "插槽不够了？先拆一块护甲顶上",
  },
  {
    name: "全能勋章",
    icon: "supply20",
    tier: 4,
    mods: { melee: 3, ranged: 3, engineering: 3, hp: -6 },
    quote: "连考三场才混来的全能证",
  },
  {
    name: "反推螺旋桨",
    icon: "supply21",
    tier: 1,
    mods: { knock: 32, damage: -3 },
    quote: "喷气口开大了，千万别站我后面",
  },
  {
    name: "回收箱",
    icon: "supply22",
    tier: 3,
    mods: { harvest: 8, luck: -5 },
    quote: "什么破烂都收，瓶盖也不嫌弃",
  },
  {
    name: "活力药剂",
    icon: "supply23",
    tier: 5,
    mods: { hp: 12, regen: 0.8, speed: -6 },
    quote: "喝起来一股浓郁止咳糖浆味",
  },
  {
    name: "烈阳核心",
    icon: "supply24",
    tier: 5,
    mods: { damage: 21, haste: -8 },
    quote: "好烫！差点把手套烧穿洞",
  },
  {
    name: "夜行斗篷",
    icon: "supply25",
    tier: 4,
    mods: { dodge: 9, hp: -5 },
    quote: "奇怪，我影子怎么跑丢了？",
  },
  {
    name: "疾风飞靴",
    icon: "supply26",
    tier: 4,
    mods: { speed: 10, haste: 10, armor: -2 },
    quote: "跑得贼快，唯一缺点是没装刹车",
  },
  {
    name: "特训拳套",
    icon: "supply27",
    tier: 2,
    mods: { swing: 16, engineering: -3 },
    quote: "戴上后拳头贼快，就是拧不了螺丝",
  },
  {
    name: "勘探手记",
    icon: "supply28",
    tier: 1,
    mods: { xpGain: 13, luck: -2 },
    quote: "翻到最后一页藏着条刷级近道",
  },
  {
    name: "寻迹雷达",
    icon: "supply29",
    tier: 1,
    mods: { pickup: 18, xpGain: 5 },
    quote: "嘀嘀嘀，沙发底下滚了一枚！",
  },
  {
    name: "微型助推器",
    icon: "supply30",
    tier: 3,
    mods: { speed: 8, dashReduction: 4, armor: -1 },
    quote: "噗的一下，喷完就没了",
  },
  {
    name: "星辉指环",
    icon: "supply31",
    tier: 3,
    mods: { crit: 5, damage: 3, hp: -2 },
    quote: "哇靠，太亮了差点闪瞎眼！",
  },
  {
    name: "壁垒盾牌",
    icon: "supply32",
    tier: 4,
    mods: { armor: 3, hp: 4, dodge: -3 },
    quote: "拆了块实木门板直接改的",
  },
  {
    name: "轻羽",
    icon: "supply33",
    tier: 1,
    mods: { dodge: 3, speed: 3, hp: -2 },
    quote: "轻得离谱，谁打喷嚏差点吹跑了？",
  },
  {
    name: "回旋沙漏",
    icon: "supply34",
    tier: 3,
    mods: { dashReduction: 11, range: -3 },
    quote: "沙漏翻个面，接着冲刺跑路",
  },
  {
    name: "常青幼苗",
    icon: "supply35",
    tier: 1,
    mods: { harvest: 4, regen: 0.2 },
    quote: "昨天刚冒头的小嫩芽，看着就喜庆",
  },
  {
    name: "联票册",
    icon: "supply36",
    tier: 2,
    mods: { discount: 13, harvest: 3 },
    quote: "攒了十张优惠券换的大礼包",
  },
  {
    name: "复苏模块",
    icon: "supply37",
    tier: 5,
    mods: { regen: 1, hp: 8, speed: -3 },
    quote: "电池盖拿胶布缠着，但奶量贼稳",
  },
  {
    name: "折光透镜",
    icon: "supply38",
    tier: 2,
    mods: { range: 9, crit: 3, haste: -3 },
    quote: "用之前先把镜片上的指纹擦了",
  },
  {
    name: "算力基金",
    icon: "supply39",
    tier: 5,
    mods: { interest: 4, harvest: 9, xpGain: 10 },
    quote: "每波躺赚利息，全拿去商店扫货",
  },
].map((def, index) => {
  const tier = def.exclusiveFor ? EXCLUSIVE : def.tier;
  const id = def.id ?? index;
  return {
    ...def,
    id,
    icon: def.icon || "item_" + id,
    type: "item",
    tier,
    price: def.price ?? ITEM_PRICE[tier - 1],
  };
}),
itemsById = new Map(V.map((item) => [item.id, item])),
itemPools = Array.from({ length: MAX_TIER }, (_, i) =>
  V.filter((item) => !item.exclusiveFor && item.tier === i + 1),
);

// 红色是展示品质，Ⅰ～Ⅳ 是专属道具的培养进度。不要放入武器表、通用道具池或宝箱。
const SPECIAL_MAX_TIER = 4;
const specialItems = new Map(
  [
    {
      id: "astar_power",
      name: "astar神力",
      icon: "astar_divinity",
      exclusiveFor: "dragon_girl",
      levels: [
        ["伤−15% 攻速−10% 甲−2", "前期压实力，伤害 −15%、攻速 −10%、护甲 −2"],
        ["伤−10% 攻速−6% 甲−1", "枷锁松一点，伤害 −10%、攻速 −6%、护甲 −1"],
        ["伤害−5% 攻速−3%", "快熬出头了，只剩伤害 −5%、攻速 −3%"],
        ["化身为神 · 5 秒", "彻底解除封印！按 E 或点「神力」化身五秒真神，战斗属性全拉满，没用完的时长能带到下一波（每局一次）"],
      ],
    },
    {
      id: "chemical_cat",
      name: "化学猫猫？！",
      icon: "chemical_cats",
      exclusiveFor: "jiqi_cat",
      levels: [
        ["氦基米 · 10%", "召唤氦基米上阵，继承你 10% 属性，发射光束给怪减速"],
        ["氖基米 · 50%", "换氖基米接班，继承你 50% 属性，电弧一次连劈 3 只怪"],
        ["碳基米 · 150%", "换碳基米压轴，继承你 150% 属性，猛扑落地直接震飞一片"],
        ["氦、氖、碳齐上", "化学猫猫全家桶全员出动！氦 10%、氖 50%、碳 150% 属性一起上阵围殴"],
      ],
    },
    {
      id: "milk_tea", name: "奶茶", icon: "v7_cup", evolvedIcon: "v7_royal", exclusiveFor: "qwen",
      reach: 460, stickReach: 235, stainTime: 1.65, slow: 0.18,
      stages: [
        { count: 6,  delay: 3.2,  cost: 0, speed: 330, travel: 175, radius: 62,  impact: 12, power: 7,  pierce: 0, bounce: 0 },
        { count: 9,  delay: 2.8,  cost: 0, speed: 360, travel: 235, radius: 78,  impact: 17, power: 10, pierce: 1, bounce: 0 },
        { count: 12, delay: 2,    cost: 0, speed: 500, travel: 290, radius: 88,  impact: 24, power: 13, pierce: 1, bounce: 1 },
        { count: 16, delay: 0.72, cost: 1, speed: 685, travel: 345, radius: 104, impact: 34, power: 19, pierce: 1, bounce: 1 },
      ],
      levels: [
        ["6 珠 · 3.2 秒", "鼠标瞄准按 E 或点「抛掷」砸奶茶，炸开 6 颗珍珠，茶渍减速 18% 持续 1.65 秒"],
        ["9 珠 · 穿透", "升级 9 颗珍珠且各穿透 1 只怪，溅射范围和伤害双提升（冷却 2.8 秒）"],
        ["12 珠 · 弹射", "12 颗高速珍珠撞墙或撞怪都能弹射 1 次并保留穿透（冷却 2 秒）"],
        ["16 珠 · 1 Token", "花 1 Token 狂砸奶茶（没币扔不了），冷却 0.72 秒，炸出 16 颗强化珍珠高速乱弹清屏"],
      ],
    },
    {
      id: "piano", name: "钢琴", icon: "v7_keys", evolvedIcon: "v7_grand", exclusiveFor: "kimi",
      reach: 425, interval: 0.105, tempo: { haste: 12, speed: 10 }, tempoTime: 1.65,
      resonance: { stacks: 3, life: 3, radius: 74, power: 13, stun: 0.38, vulnerable: 1 },
      slam: { delay: 5.4, warning: 0.38, fall: 0.2, radius: 125, power: 115, stun: 1.1,
        knock: 690, waveRadius: 215, wavePower: 34, waveTime: 0.5, shards: 24 },
      stages: [
        { notes: 1, delay: 1.05, power: 8, speed: 620, pierce: 0 },
        { notes: 3, delay: 1.45, power: 6, speed: 650, pierce: 2 },
        { notes: 3, delay: 1.32, power: 8, speed: 700, pierce: 2 },
        { notes: 3, delay: 1.32, power: 8, speed: 700, pierce: 2 },
      ],
      levels: [
        ["优雅独奏", "优雅独奏 · 自动弹钢琴放出追踪高速音符，打中微微击退"],
        ["和弦连奏", "和弦连奏 · 三连穿透声波，每演奏 3 次就能拿攻速 +12%、移速 +10%（持续 1.65 秒）"],
        ["狂想乐章", "狂想乐章 · 音符命中叠共鸣，3 秒内叠满 3 层炸音浪，短暂晕怪并挂 1 秒易伤 +20%"],
        ["钢琴砸脸", "钢琴砸脸 · 彻底破防！保留旋律的同时，每 5.4 秒锁死首领、精英或怪堆直接搬整架三角钢琴砸脸，压扁击飞加眩晕再震一圈余波"],
      ],
    },
  ].map((def) => {
    return [def.id, { ...def, type: "special", price: 24 }];
  }),
);

// 每个空道具位独立 4% 的等效概率，每店至多一张。保底看波次，不看同一波刷新次数。
const SPECIAL_SLOT_CHANCE = 0.04, SPECIAL_PITY_WAVES = 6;

const CHESTS = {
  gold_chest: { name: "黄金宝箱", color: U[4], minTier: 2, maxTier: 3, bonus: 0 },
  rare_chest: { name: "稀有宝箱", color: U[3], minTier: 3, maxTier: 5, bonus: 24 },
};
