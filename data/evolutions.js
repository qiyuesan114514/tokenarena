"use strict";
// 保留原武器的 ID / 流派 / 词条 / 花费；进化改变单个槽位，不是新的可抽取阶数。
// 六种进化改写出招，其余保留原动作并追加命中脉冲。每个槽独立冷却。
const SURGES = {
  frost: {sprite:"v5_frost_burst", radius:129, kind:"freeze", seconds:.72, scale:.7, text:"寒霜环直接冻住 0.72 秒"},
  burn: {sprite:"v4_fire", radius:119, kind:"burn", seconds:2, scale:.8, text:"焰浪点燃 2 秒"},
  blight: {sprite:"v4_venom", radius:148, kind:"venom", seconds:2.5, scale:.65, text:"毒雾笼罩 2.5 秒"},
  volt: {sprite:"v4_shock", radius:160, kind:"shock", seconds:2, scale:1, text:"电场挂 2 秒感电"},
  shatter: {sprite:"v4_break", radius:120, kind:"break", seconds:3, scale:1.6, text:"震荡破甲 3 秒"},
  vacuum: {sprite:"v6_vortex", radius:180, pull:485, scale:.85, text:"漩涡把周围怪全吸过来"},
  guard: {sprite:"v6_whirl", radius:152, clear:true, scale:1, text:"环刃顺手削光范围内敌弹"},
  heal: {sprite:"v6_heart", radius:110, heal:2, scale:.9, text:"生命脉冲回血 2 点"},
  gold: {sprite:"v6_coin", radius:90, coins:2, scale:1.12, text:"直接爆出 2 Token"},
  hunt: {sprite:"v6_crystal", radius:88, execute:.36, scale:1.25, text:"对血量低于 36% 的目标砸三倍斩杀脉冲"}
};
const DEEP_RECIPES = [
  ["v14_ring",31,"日冕裂环","shatter"], ["v14_buoy",38,"双星电网","volt"],
  ["v14_guard",32,"回潮屏障","guard"], ["v14_dice",13,"六面生财","gold"],
  ["v14_roulette",2,"满彩转盘","gold"], ["v14_tome",28,"饕餮残卷","hunt"],
  ["v13_whip",7,"缚潮索","vacuum"], ["v13_saw",15,"裂甲链锯","shatter"],
  ["v13_revolver",16,"终场第六响","hunt"], ["v13_gatling",0,"雷鸣转轮","volt"],
  ["v13_venom",35,"磷火烧瓶","burn"], ["v13_hive",19,"蜂后警戒","guard"],
  ["v13_blood",12,"绯红脉搏","heal"],
  ["pulse",1,"星核坍缩","vacuum"],
  ["pliers",15,"断潮碎锋","shatter"], ["knife",12,"零帧绝影","hunt"],
  ["ram",32,"海眼风暴","guard"], ["bubble",4,"冰爆重炮","frost"],
  ["chain",0,"超导风暴","shatter"],
  ["ice",11,"极夜冰冠","frost"], ["mine",21,"瘴雾追星","blight"],
  ["v4_flare",24,"太阳风","burn"], ["v4_frost",33,"雪线守望","guard"],
  ["v4_coil",31,"磁极反转","vacuum"], ["v4_drill",27,"碎星连枷","hunt"],
  ["v4_spore",35,"回春冰川","heal"], ["v4_anchor",34,"深海引力井","vacuum"],
  ["v5_eel",19,"雷暴发信台","volt"],
  ["v5_hourglass",34,"永冻时域","frost"], ["v5_sickle",26,"月蚀回潮","guard"],
  ["v5_trident",15,"海皇穿刺","volt"], ["v5_mallet",20,"镇海巨锤","shatter"],
  ["v5_prism",31,"虹彩裂光","burn"], ["v5_tesla",30,"球状闪电","volt"],
  ["v5_manta",21,"深空空袭","shatter"], ["v5_bell",14,"安魂潮音","heal"],
  ["v5_viper",13,"万蛇之巢","blight"], ["grok_axe",24,"焚天推进器","burn"],
  ["glm_poison_egg",28,"零度毒卵","frost"], ["white_rice",5,"丰年祭","heal"],
  ["ban_seal",36,"终审裁决","guard"], ["v6_reaper",12,"冥河裁断","hunt"],
  ["v6_aegis",32,"海神庇护","heal"], ["v6_star",29,"追星蜂刺","blight"],
  ["v6_burst",0,"蓝焰风暴","burn"], ["v6_medic",37,"蜂王琼浆","heal"],
  ["v6_orbit",26,"卫星剑阵","guard"], ["v6_echo",17,"万象镜渊","vacuum"],
  ["v6_greed",2,"点石成金","gold"], ["v6_capital",39,"黄金分红","gold"],
  ["v6_rage",27,"裂海拳王","shatter"], ["v6_flame",6,"瘴火龙息","blight"]
];
const EVOLUTION_RECIPES = Object.freeze({
  v8_bun: {passive:14, name:"满笼鸿运", art:"v8_feast", fx:"v8_snack", surge:{...SURGES.heal,sprite:"v8_snack"}, cd:2.4,
    desc:"保留爆浆全家桶，命中再炸 90% 范围伤害并回血 2 点（冷却 2.4 秒）"},
  v8_bread: {passive:15, name:"皇家烘焙", art:"v8_relic", fx:"v8_clang", surge:{...SURGES.shatter,sprite:"v8_clang"}, cd:1.35,
    desc:"保留百年玄铁法棍，命中再炸 160% 范围伤害并破甲 3 秒（冷却 1.35 秒）"},
  ...Object.fromEntries(DEEP_RECIPES.map(([id,passive,name,key])=>{
    const surge = SURGES[key];
    const cd = surge.heal || surge.coins ? 2.4 : 1.35;
    return [id, {passive,name,art:w[id].art || "v6_super_"+id,fx:surge.sprite,surge,cd,
      desc:"保留原技能，命中追加 " + Math.round(surge.scale*100) + "% 面板范围伤害，" + surge.text + "（冷却 " + cd + " 秒）"}];
  })),
  scatter: {
    passive:18, name:"霰星熔铸", art:"v6_super_scatter", fx:"v4_trail", color:"#ffc97f",
    desc:"5 枚碎晶飞到扇面尽头自动折返，回程造成 75% 伤害，来回各自结算",
    spread:.155, speed:585, recall:805, factor:.75,
  },
  turret: {
    passive:19, name:"护航堡台", art:"v6_super_turret", fx:"v6_bolt", color:"#90ffdf",
    desc:"架起双座炮台交叉集火，每发 74% 伤害，只有一座够得着时单塔照常打满原伤害",
    factor:.74, speed:740, offset:104, tether:230,
  },
  v5_mine: {
    passive:22, name:"地心焰床", art:"v6_super_v5_mine", fx:"v4_trail", color:"#ffad61",
    desc:"双雷之间拉起 1 秒电网火线，怪踩线就挨打、减速加点燃，收线时两端再各炸一发",
    half:88, width:13, duration:1, burn:1.5, slow:1, blast:.86, link:.90,
  },
  beam: {
    passive: 38, name: "分光棱镜", art: "v5_evo_1", fx: "v5_evo_fx_1", color: "#78f4ec",
    desc: "保留直线贯穿，还会从首个目标折射散开，最多追加 3 道 65% 伤害光束",
    branches: 3, radius: 185, scale: 0.65,
  },
  v4_disc: {
    passive: 7, name: "双月飞轮", art: "v5_evo_2", fx: "v5_evo_fx_2", color: "#ffce64",
    desc: "一轮往返贯穿敌群，另一轮贴身绕圈顺手切光碰到的敌弹",
    radius: 94, duration: 0.72,
  },
  drone: {
    passive: 10, name: "蜂群母舰", art: "v5_evo_3", fx: "v5_evo_fx_3", color: "#ffe096",
    desc: "一口气放出 5 枚蜂刺分头追击，场上只剩一只怪时全员集火猛怼",
    count: 5, scale: 0.4, speed: 566,
  },
});
const EVOLUTION_STOCK = { first: 2, interval: 3, markup: 0.06 };

// 精英与首领掉落才掷连开；保底补给不掷。每箱只给一次零件。
// 已齐配方必进化，不会被连开挤掉。掉落入包和揭箱是两个时刻：
// 同一波的上一箱也可能刚好补齐本箱需要的配件，因此到队首才判定。
const CHEST_COMBOS = Object.freeze({
  gold_chest: { five: .06, three: .24 },
  rare_chest: { five: .12, three: .32 },
});
// 第 4–6 波的野外精英仍必掉箱，保留三连和五连机会，第 7 波起恢复完整概率
const FIELD_GOLD_COMBOS = Object.freeze({from:4, until:7, five:.03, three:.12});
const EVO_BY_ITEM = new Map();
for (const id of Ft) {
  const passive = EVOLUTION_RECIPES[id].passive;
  if (!EVO_BY_ITEM.has(passive)) EVO_BY_ITEM.set(passive, []);
  EVO_BY_ITEM.get(passive).push(id);
}
