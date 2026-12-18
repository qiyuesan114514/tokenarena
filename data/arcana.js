"use strict";
// 本局法则，非商店道具，互不占武器槽。卡片文本与战斗共用同一组数值。
const ARCANA_WAVES = Object.freeze([1, 10, 15]);
const ARCANA = Object.freeze({
  tides: {
    name:"冰火潮", tag:"暴击", color:"#ffb779", art:"v5_duo_fire", power:13, growth:2.1,
    radius:127, cooldown:.65, freeze:.7, burn:2,
    text: d => `暴击就炸周围一圈，轮流点燃 ${d.burn} 秒或冻住 ${d.freeze} 秒（冷却 ${d.cooldown} 秒）`,
  },
  bounce: {
    name:"折光", tag:"弹道", color:"#9eeafa", art:"v5_prism", range:240, factor:.65,
    text: d => `子弹首次命中后多弹射 1 次找附近怪补刀，造成原伤害的 ${Math.round(100*d.factor)}%`,
  },
  overflow: {
    name:"满杯", tag:"治疗", color:"#9ae8bf", art:"v7_cup",
    power:24, growth:3.2, radius:172, amount:3, cooldown:.5, knock:220,
    text: d => `奶量每溢出 ${d.amount} 点就炸一圈震伤并弹开身边怪（冷却 ${d.cooldown} 秒）`,
  },
  fever: {
    name:"传火", tag:"异常", color:"#c9e586", art:"v4_spore",
    power:13, growth:1.6, radius:144, seconds:2, freeze:.55,
    text: d => `挂着异常的怪死后直接把灼烧、中毒、减速、感电或破甲传染给周围 ${d.seconds} 秒（冰冻传 ${d.freeze} 秒）`,
  },
  charge: {
    name:"引雷步", tag:"走位", color:"#ffdc84", art:"v5_eel",
    power:14, growth:1.8, reach:370, hop:190, jumps:4, distance:300, seconds:1.5,
    text: d => `跑满 ${d.distance} 距离攒满静电，自动连劈最多 ${d.jumps} 只怪并感电 ${d.seconds} 秒`,
  },
  flare: {
    name:"燎原", tag:"冲刺", color:"#ff9771", art:"v4_flare",
    power:16, growth:2, radius:134, burn:2.5,
    text: d => `每次冲刺在起点和落点各炸一圈，炸到的怪顺便烧 ${d.burn} 秒`,
  },
  ward: {
    name:"护心镜", tag:"保命", color:"#adddeb", art:"v8_guard", cooldown:9, grace:.55,
    text: d => `每波开局自带 1 层护盾，挡掉 1 次伤害并无敌 ${d.grace} 秒，${d.cooldown} 秒后自动刷新`,
  },
  anchor: {
    name:"定海", tag:"驻足", color:"#b4bff3", art:"v4_anchor",
    power:16, growth:1.6, radius:185, cooldown:1.3, seconds:2,
    text: d => `站着不动每 ${d.cooldown} 秒放一圈震波，造成伤害、破甲 ${d.seconds} 秒并清掉圈内敌弹`,
  },
  harvest: {
    name:"潮生", tag:"击杀", color:"#ffd994", art:"v5_bell",
    amount:7, healing:2, dash:1,
    text: d => `每杀 ${d.amount} 只怪回血 ${d.healing} 点、冲刺冷却减 ${d.dash} 秒（击杀数跨波保留）`,
  },
});

// 只标记实际走 shots 正速弹体命中路径的装备。射线、落点弹、地雷、近战不因标签误入。
// v8 法棍到Ⅳ阶才会射面包屑；奶茶、钢琴和满阶肚皮火球不占武器槽。
const ARCANA_SHOT_IDS = new Set([
  "pulse","drone","scatter","turret","mine","white_rice","v5_sickle",
  "v13_revolver","v13_gatling","v13_hive","v14_dice","v6_medic",
  "v4_disc","v5_viper","v6_star","v6_burst",
]);
