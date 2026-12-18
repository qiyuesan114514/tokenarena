"use strict";
// 每条武器只声明一个主动机制。羁绊、属性、首发、商店和接线统一读取 w。
const DEEP_ARMS = {
  v6_reaper: {
    name:"断潮处刑镰", tag:"近战", stat:"melee", role:"area", damage:9, delay:.72, range:162, price:26,
    action:"execute", threshold:.24, bossScale:2.4, arc:1.68, color:"#d49aff", cue:"swish",
    desc:"横斩直接秒杀血量 ≤24% 的无盾小怪，对低血精英和首领改打 2.4 倍伤害"
  },
  v6_aegis: {
    name:"玳瑁反刃", tag:"近战", stat:"melee", role:"area", damage:9, delay:.64, range:136, price:24,
    action:"parry", guard:2.8, multiplier:2, color:"#8dffeb", cue:"shieldBlock",
    desc:"贴身盾击，每 2.8 秒可格挡 1 次伤害，触发双倍反击并震飞周围怪"
  },
  v6_star: {
    name:"珊瑚跳镖", tag:"算力", stat:"ranged", role:"area", damage:8, delay:.64, range:358, price:22,
    action:"ricochet", jumps:3, bounce:216, speed:735, color:"#ff924d", cue:"swish",
    desc:"飞镖打中后自动弹向附近其他怪，最多弹 3 次且不重复打同一只"
  },
  v6_orbit: {
    name:"环星光剑", tag:"召唤", stat:"engineering", role:"area", damage:9, delay:.74, range:132, price:23,
    action:"satellite", width:23, color:"#86fcff", cue:"swish",
    desc:"光剑绕着你转一圈，边切怪边消敌弹，收剑顺带扫贴身怪"
  },
  v6_echo: {
    name:"镜海分身", tag:"召唤", stat:"engineering", role:"single", damage:31, delay:1.14, range:405, price:26,
    action:"mirror", count:3, beat:.31, offset:96, color:"#c7a4ff", cue:"laser",
    desc:"在怪背后丢下分身定点狙击 3 次，激光沿路全贯穿"
  },
  v6_greed: {
    name:"淘金磁极", tag:"脉冲", stat:"ranged", role:"single", damage:14, delay:.48, range:303, price:20,
    action:"bounty", extra:1, color:"#ffdb72", cue:"shot",
    desc:"把目标往你这边拽，用它补刀击杀额外白嫖 1 Token"
  },
  v6_capital: {
    name:"复利光炮", tag:"算力", stat:"ranged", role:"single", damage:31, delay:1.08, range:585, price:27,
    action:"charge", windup:.36, per:5, cap:100, width:13, color:"#85ffc1", cue:"armWind",
    desc:"蓄力轰出贯穿激光，身上每攒 5 Token 增伤 1%（封顶 +100%，不花钱）"
  },
  v6_rage: {
    name:"赤潮狂拳", tag:"近战", stat:"melee", role:"single", damage:16, delay:.44, range:108, price:22,
    action:"fury", bonus:1.5, threshold:.4, color:"#ff776e", cue:"swish",
    desc:"每少 10% 血量增伤 15%，血量跌破 40% 后出拳冷却直接减半"
  },
  v6_flame: {
    name:"熔礁喷焰器", tag:"脉冲", stat:"ranged", role:"area", damage:7, delay:.34, range:214, price:24,
    action:"torch", arc:.58, beats:3, burn:2, color:"#ffab59", cue:"flame", elements:["burn"],
    desc:"跟着你的朝向连喷三段扇形火流，顺带点燃敌人 2 秒"
  }
};
for (const [id, def] of Object.entries(DEEP_ARMS)) {
  if (w[id]) throw new Error("重复武器 " + id);
  w[id] = {id, ...def};
  Ft.push(id);
}
