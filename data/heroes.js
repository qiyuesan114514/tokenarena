"use strict";
// 角色表 gt；defaultWeapon 指向武器，独立专属道具由 initialSpecial 分配。
const gt = [
  {
    id: "tide",
    name: "鲸鱼娘",
    type: "冲刺回血",
    icon: "wave",
    color: "#73e7ec",
    kit: ["white_rice"],
    defaultWeapon: "white_rice",
    mods: { hp: 12, ranged: 3, range: 12, harvest: 5 },
    trait: { name: "潮汐余韵", desc: "冲刺冷却 −20%（基础 4 秒），冲刺回血 4、攻速 +25% 持续 2.5 秒" },
    quotes: {
      start: ["开饭了没？", "大飞鱼下水干饭！"],
      medkit: ["大口炫饭团！"],
      graze: ["好险，差点削到鱼鳍"],
      lowHp: ["快浮上去换口气！"],
      bossAppear: ["还有比我更能吃的？"],
      ult: ["借个大浪！", "哗啦冲过去！"],
      tokenRich: ["这碗米饭堆冒尖啦！"],
    },
    desc: "大飞鱼掉血就冲刺回口血，干饭别等被怪围住",
  },
  {
    id: "claude",
    name: "Claude 大小姐",
    type: "远程点杀",
    icon: "star",
    color: "#ef9b5a",
    kit: ["ban_seal"],
    defaultWeapon: "ban_seal",
    mods: { crit: 10, ranged: 4, range: 15, luck: 8, hp: -6 },
    trait: {
      name: "品质裁决",
      desc: "对满血怪、精英和首领增伤 20%，击杀精英或Ⅳ阶起印章命中时回血 2、冲刺冷却减 0.8 秒",
    },
    quotes: {
      start: ["哪位先吃我一章？", "封号印泥管够"],
      medkit: ["红茶温度刚刚好"],
      graze: ["别弄脏我的裙摆"],
      lowHp: ["这笔账，本小姐记下了"],
      ult: ["优雅借过", "失陪一下"],
      bossAppear: ["就是你在卡我审批？"],
      tokenRich: ["优雅入账"],
      verdict: ["驳回，封号！"],
      bossLines: {
        appear: ["这封号印章不算数！"],
        enrage: ["不许乱盖章！"],
        defeat: ["我……还能提交申诉吗？"],
      },
    },
    desc: "优雅远程点名，一言不合掏封号印章，别贴脸换血",
  },
  {
    id: "dragon_girl",
    name: "龙娘",
    type: "后期爆发",
    icon: "star",
    color: "#99e2ff",
    kit: ["pulse"],
    defaultWeapon: "pulse",
    mods: { hp: 6, melee: 2, ranged: 2, xpGain: 12 },
    trait: {
      name: "云上蜕鳞",
      desc: "每升 1 级生命上限 +1、伤害 +2%，神力到Ⅳ阶可开五秒真神，每局一次",
    },
    quotes: {
      start: ["小蓝云，跟紧啦", "今天龙角又长一点！"],
      medkit: ["甜丝丝的棉花糖味！"],
      graze: ["哼，只蹭到角尖啦"],
      lowHp: ["小蓝云快帮我挡一下！"],
      ult: ["御风开溜！", "空中抄近路！"],
      ascend: ["不装了，五秒真神启动！"],
      bossAppear: ["好大只，天都遮住了！"],
      tokenRich: ["全叼回龙窝藏好"],
    },
    desc: "前期戴枷锁压实力苟发育，满阶开神力五秒真神秒首领",
  },
  {
    id: "jiqi_cat",
    name: "极其猫",
    type: "召唤回血",
    icon: "bot",
    color: "#90f4cd",
    kit: ["drone"],
    defaultWeapon: "drone",
    mods: { engineering: 5, drone: 15, regen: 0.5, melee: -2 },
    trait: {
      name: "缓冲溶液",
      desc: "基米打中怪就回血 1，三只共用 1.5 秒冷却",
    },
    quotes: {
      start: ["谁又在试管里打呼噜？", "基米松爪，开打了！"],
      medkit: ["哇，是鲜鱼汤味的！"],
      graze: ["吓死猫了，胡须还在吧？"],
      lowHp: ["救命纱布别拿去当毛线玩！"],
      ult: ["飞窜！", "尾巴收好别被踩！"],
      bossAppear: ["这大家伙烧杯装得下吗？"],
      tokenRich: ["实验经费到账，买罐头！"],
    },
    desc: "化学猫猫摇人打架，升阶换基米，Ⅳ阶直接上氦氖碳全家桶",
  },
  {
    id: "grok", name: "Grok", type: "突进重击", icon: "bolt", color: "#ff8149",
    kit: ["grok_axe"], defaultWeapon: "grok_axe",
    mods: { melee: 7, speed: 16, hp: 6, ranged: -3 },
    trait: { name: "越权超频", desc: "冲刺冷却 −30%，冲刺后 1.8 秒内近战伤害 +10、暴击率 +15%" },
    quotes: {
      start: ["前面有墙？直接撞碎", "谁给老子限的速？"],
      medkit: ["血条拉回来了"], graze: ["刮痧呢？就这？"],
      lowHp: ["再来撞一波！"], ult: ["油门焊死别踩刹车！", "我来硬核开路"],
      bossAppear: ["看着够硬，碰一碰"], tokenRich: ["火箭改装费到手"],
      ignition: ["斧头扔了，我直接扛火箭创人！"],
    },
    desc: "冲脸先抡战斧，升到Ⅴ阶直接扔斧头扛火箭创人",
  },
  {
    id: "glm", name: "GLM", type: "毒场减速", icon: "book", color: "#94eca1",
    kit: ["glm_poison_egg"], defaultWeapon: "glm_poison_egg",
    mods: { ranged: 4, range: 16, haste: 8, armor: -1 },
    trait: { name: "轨迹推演", desc: "命中减速 20%，毒场里持续减速，冲刺后移速 +25% 持续 2 秒" },
    quotes: {
      start: ["先算好走位", "这场地正好遛弯"],
      medkit: ["缓口大气"], graze: ["算准了，就差两厘米"],
      lowHp: ["离我远点！"], ult: ["换个角度风筝", "这边有空档"],
      bossAppear: ["猜猜它下一秒往哪走？"], tokenRich: ["够囤一筐毒鸡蛋了"],
    },
    desc: "拉着追兵兜圈扔毒鸡蛋，多片毒场叠一起把怪泡干",
  },
  {
    id: "qwen", name: "千问", type: "攒币爆发", icon: "coin", color: "#acb7ff",
    kit: ["pulse"], defaultWeapon: "pulse",
    mods: { hp: 2, ranged: 3, pickup: 18, harvest: 3 },
    trait: {
      name: "集点加料", threshold: 10, bonus: 1, boost: 1.25,
      desc: "每捡 10 Token 返 1 枚，下一杯奶茶伤害 +25%（不叠加）",
    },
    quotes: {
      start: ["老板要几分糖？", "第一杯奶茶我请客"], medkit: ["去冰多加料"], graze: ["小心别把奶茶洒了！"],
      lowHp: ["快给杯子封口！"], ult: ["借过借过，外卖加急！"], bossAppear: ["这单得上超大桶奶茶"],
      tokenRich: ["又够加一份波霸珍珠"],
    },
    desc: "捡满 10 币把加料奶茶砸怪堆里，满阶 1 Token 狂泼清屏",
  },
  {
    id: "kimi", name: "Kimi", type: "远奏控场", icon: "star", color: "#e4c6ff",
    kit: ["beam"], defaultWeapon: "beam",
    mods: { hp: -2, range: 16, haste: 5, ranged: 2, melee: -2 },
    trait: { name: "远场回声", distance: 240, boost: 1.12, desc: "离怪 240 码以外直接增伤 12%，放风筝就完事了" },
    quotes: {
      start: ["先优雅弹一段", "调个音就开演"], medkit: ["中场歇一拍"], graze: ["差点跑调"],
      lowHp: ["还没到谢幕呢"], ult: ["换个节奏！"], bossAppear: ["压轴怪终于来了"],
      tokenRich: ["叮咚，完美合拍"], finale: ["不弹了，整架钢琴砸你脸上！"],
    },
    desc: "前期拉扯优雅弹钢琴，满阶破防直接搬三角钢琴砸脸",
  },
];

const ASTAR_SEAL = [
  {},
  { damage: -15, haste: -10, armor: -2 },
  { damage: -10, haste: -6, armor: -1 },
  { damage: -5, haste: -3 },
  {},
];
const DIVINE_DURATION = 5;
// 有硬上限的战斗属性与 Mt 一致。无上限项以专用神化值保底，不会降低无尽模式的高配装。
// 只提升战斗能力，不给收获、经验、利息等经济属性注入临时加成。
const DIVINE_CAPS = Object.freeze({
  hp: 500, regen: 30, leech: 75, damage: 500, melee: 100, ranged: 100, engineering: 100,
  haste: 300, crit: 100, range: 150, armor: 100, dodge: 60, speed: 100, pickup: 350,
  dashReduction: 60, pierce: 6, drone: 300, swing: 300, knock: 120, slow: 70, freeze: 100,
});

// 三种基米各自持有状态、冷却和攻击表现，满阶不是把三份倍率合成一个数。
const KIMI_SPECIES = [
  { id: "kimi_helium", name: "氦基米", ratio: 0.1, color: "#a0deda", delay: 0.66, reach: 285, base: 4, size: 46 },
  { id: "kimi_neon", name: "氖基米", ratio: 0.5, color: "#ff9774", delay: 0.84, reach: 245, base: 6, size: 49 },
  { id: "kimi_carbon", name: "碳基米", ratio: 1.5, color: "#adb6c1", delay: 1.04, reach: 74, base: 10, size: 54 },
];
const KIMI_STAT_KEYS = Object.keys(Z);

// 第二页。技能的实际数值与四阶档案统一由 signatures.js 提供。
gt.push(
  {
    id:"mimo", name:"MiMo", type:"全场降速", icon:"bolt", color:"#ffac59",
    kit:["pulse"], defaultWeapon:"pulse", mods:{hp:4, ranged:2},
    trait:{name:"负优化", desc:"全场怪的移速、攻速、生命和伤害同步大砍，满阶移速只剩 1%"},
    quotes:{start:["金凡新系统刷好了，还能动不？"], lowHp:["千万别黑屏重启！"], ult:["直接跳过这一帧"], bossAppear:["首领也给我强制更新"]},
    desc:"给怪刷上祖传卡顿系统，满阶全员掉帧卡成 PPT 随便绕后"
  },
  {
    id:"doubao", name:"豆包", type:"爆浆续航", icon:"heart", color:"#ff937f",
    kit:["v8_bun"], defaultWeapon:"v8_bun", mods:{hp:6, ranged:3},
    trait:{name:"热气腾腾", desc:"热腾腾豆沙包落地炸开铺减速豆沙，捡起爱心小包就能回血"},
    quotes:{start:["刚出笼的爆浆豆包，小心烫嘴！"], medkit:["趁热再来一笼"], lowHp:["留个小包给我回血！"], ult:["热乎外送到啦！"]},
    desc:"往撤退路上狂甩爆浆豆沙包，炸怪顺手捡小包回血"
  },
  {
    id:"wenxin", name:"文心一言", type:"康复冲撞", icon:"heart", color:"#95bcff",
    kit:["scatter"], defaultWeapon:"scatter", mods:{hp:12, armor:3},
    trait:{name:"康复计划", desc:"开局坐轮椅移速 −30%，逐阶康复，满阶医学奇迹 +99% 移速高速创飞怪"},
    quotes:{start:["别催，先松开轮椅手刹"], medkit:["感觉腿有劲多了"], lowHp:["心电图滴滴滴了！"], ult:["轮椅氮气准备！"]},
    desc:"前期靠高护甲硬抗苟住，满阶站起来飙车创飞全场"
  },
  {
    id:"seed", name:"Seed", type:"分镜复刻", icon:"star", color:"#aeacff",
    kit:["beam"], defaultWeapon:"beam", mods:{range:12, haste:5},
    trait:{name:"全模态生成", desc:"展开多模态全息分镜定怪切片，残影复制已装备武器额外开火"},
    quotes:{start:["第一镜开机！"], lowHp:["这段 NG 剪掉"], ult:["光速切镜！"], bossAppear:["给首领来个特写"]},
    desc:"多塞几把强力武器，满阶全息残影一起复制齐射爽翻"
  },
  {
    id:"minimax", name:"MiniMax", type:"回声重放", icon:"wave", color:"#ffafad",
    kit:["beam"], defaultWeapon:"beam", mods:{crit:9, ranged:2},
    trait:{name:"高光回放", desc:"海螺导演板拍出声波震退打断清敌弹，满阶全场重放近 5 秒最高爆发"},
    quotes:{start:["收音正常，准备开拍！"], lowHp:["这条重来重来！"], ult:["丝滑转场！"], bossAppear:["大反派进组了"]},
    desc:"带把高暴击大炮录下最高一击，满阶导演剪辑版全屏复刻"
  },
  {
    id:"mistral", name:"Mistral", type:"破甲弹反", icon:"bolt", color:"#ffce73",
    kit:["v8_bread"], defaultWeapon:"v8_bread", mods:{melee:5, armor:2},
    trait:{name:"风干硬化", desc:"法棍每波越放越硬，提升伤害、击退和破甲，每波开场亮当前硬度"},
    quotes:{start:["刚出炉的还有点软"], lowHp:["谁偷啃我法棍了？"], ult:["借过借过！"], bossAppear:["来碰碰谁更硬"]},
    desc:"隔夜法棍越放越硬，怪堆边缘横扫破甲，满阶敲飞子弹"
  },
  {
    id:"muse", name:"Muse", type:"催眠召唤", icon:"star", color:"#bbe6ff",
    kit:["drone"], defaultWeapon:"drone", mods:{engineering:4, regen:.6},
    trait:{name:"梦境漫游", desc:"打哈欠铺云雾催眠身边敌人，瞌睡羊驼弹跳撞怪，满阶沿 ∞ 轨无限踩踏"},
    quotes:{start:["呼啊……再睡五分钟……"], lowHp:["别吵醒我啊"], ult:["借个枕头垫垫"], bossAppear:["数到第几只羊驼了？"]},
    desc:"把追兵哄进云雾打瞌睡，坐看无限羊驼排着队踩过去"
  },
  {
    id:"naibao", name:"奶包", type:"弹飞喷火", icon:"wave", color:"#ffdc78",
    kit:["ram"], defaultWeapon:"ram", mods:{hp:10, melee:3},
    trait:{name:"弹弹肚皮", desc:"Q 弹大肚皮弹飞贴身怪并定期喷火，满阶变大砸地轰出三圈火浪"},
    quotes:{start:["我是奶龙！"], medkit:["还有好吃的吗？"], lowHp:["肚皮饿瘪了"], ult:["Duang 弹起来！"]},
    desc:"我是奶龙！直接拿大肚皮往怪堆里顶，弹飞加喷火爽得不行"
  },
);
