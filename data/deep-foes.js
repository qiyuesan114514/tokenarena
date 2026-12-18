"use strict";
// 首见、抽取概率和同场上限只控制普通投放。具名遭遇不占随机池，主线胜负仍只在第 20 波判定。
const TRENCH_FOES = {
  swift: {name:"闪帆飞鱼",hp:11,speed:96,r:13,damage:4,value:1,move:"feint",interval:2.4,
    debut:[2,.094,7,"提防它甩尾折返偷袭"], note:"斜着贴身掠过再甩尾拉开，冷不丁回头杀个回马枪"},
  howitzer: {name:"抛锚龙虾",hp:28,speed:38,r:19,damage:8,value:3,move:"artillery",interval:4.3,zone:"lob",
    debut:[10,.048,3,"炮弹红圈快闪开"], note:"站远处架炮，照着你刚才站的位置高抛爆弹"},
  shade: {name:"幽影乌贼",hp:23,speed:69,r:16,damage:6,value:3,move:"blink",interval:4.8,windup:.82,minDanger:1,
    debut:[11,.047,3,"紫环亮起赶紧躲开"], note:"隐身闪现到前方紫环，蓄力时照吃范围伤，现身后才会碰人"},
  brood: {name:"孵潮鹦鹉螺",hp:60,speed:29,r:23,damage:6,value:4,move:"incubate",interval:5.3,spawn:"mini",count:2,
    debut:[12,.036,2,"先拆母体，别让它无限生娃"], note:"老远躲着不靠近，每 5.3 秒生 2 只缓存碎片（受场上总数上限限制）"},
  rime: {name:"冰冠蟹",hp:41,speed:37,r:20,damage:6,value:3,move:"artillery",interval:5.3,zone:"frost",armor:.2,
    debut:[13,.044,3,"冰花落地前快溜出蓝圈"], note:"砸出寒霜后留 2 秒冰地，踩上去减速 38%，破甲就能扒掉它的冰壳"},
  cinder: {name:"熔核海胆",hp:38,speed:51,r:18,damage:7,value:3,move:"ember",interval:3.4,zone:"ember",minDanger:2,
    debut:[14,.04,3,"死了也会爆一地余火"], note:"靠近就撒滚烫余烬，死了原地照样留火区，踩到直接着火快绕道"},
  ray: {name:"高压电鳐",hp:44,speed:62,r:21,damage:7,value:4,move:"overdrive",interval:3.2,reach:203,minDanger:3,
    debut:[15,.036,2,"电圈里小怪射速拉爆"], note:"浑身放电让附近小怪攻速暴涨 50%，顺手往两侧甩交错扇弹"},
  prince: {name:"漩流海马王",hp:2080,speed:45,r:32,damage:10,value:23,move:"typhoon",interval:4.7,minDanger:1,
    elite:"large",chest:"gold_chest",wave:16,armor:.18,zone:"whirlpool",
    note:"放漩涡疯狂吸人加减速，掉到半血直接双重施法，卡着环边冲刺就能挣脱"},
  angler: {name:"吞星灯笼鱼",hp:5600,speed:47,r:44,damage:13,value:45,move:"devour",interval:4.9,
    boss:true,staged:true,chest:"rare_chest",wave:19,
    note:"一阶段扇弹加火雨，血量低于 68% 摇鱼群并冰封地面，低于 34% 再补引力涡，实在打不过撑到倒计时结束也能过关"}
};
const TRENCH_ENCOUNTERS = {};
for(const [id,def] of Object.entries(TRENCH_FOES)) {
  _t[id]={...def,art:"v6_"+id};
  if(def.debut) FOE_DEBUT.set(id,def.debut);
  else TRENCH_ENCOUNTERS[def.wave]=id;
}
const THREAT_ZONES={
  lob:{radius:76,lead:1.16,life:0,scale:1,mark:"v5_meteor_mark",fx:"rocket_sparks",missile:"v5_meteor"},
  frost:{radius:100,lead:1.08,life:2,scale:.65,mark:"v5_frost_mark",fx:"v5_frost_burst",slow:.38},
  ember:{radius:67,lead:.91,life:2.35,scale:.66,mark:"v5_meteor_mark",fx:"v5_scorch",ignite:2},
  whirlpool:{radius:130,lead:1.33,life:2.9,scale:.52,mark:"v5_frost_mark",fx:"v6_vortex",pull:78,slow:.18}
};
const FOE_ARCHIVE = {
  crawler:[1,"最老实的直线追击小兵，边打边拉扯，别把自己逼进死胡同"],
  block:[2,"中距离站桩三发扇弹，你一贴脸它还懂得倒车拉距离"],
  bomb:[3,"贴近后原地读秒 0.72 秒自爆，看到红圈麻溜跑路"],
  slime:[4,"打爆直接一分为二，分出来的两只碎片都会先亮预警"],
  mini:[4,"史莱姆或鹦鹉螺孵出来的小脆皮，个头小跑得飞快"],
  guard:[3,"自带血量 60% 的一次性厚蓝盾，先砸碎盾才能刮到肉"],
  shell:[4,"缩进硬壳自带 45% 减伤，挂上破甲直接打成脆皮"],
  lancer:[5,"拉红线蓄力 0.66 秒直线猛刺，往左右横挪轻松躲开"],
  sniper:[6,"退后架枪瞄准 0.92 秒放高速狙击弹，别站红线上硬接"],
  bloom:[7,"专奶 190 码内最残血的小怪，一口奶 18% 血，见了先集火"],
  sting:[8,"原地鼓成球 0.72 秒后朝八个方向爆射尖刺"],
  warden:[9,"自带加速光环让附近小怪移速 +25%，同类光环不叠加"],
  elite:["6–7、11–12、14–15 或 17–18","周身狂甩环形弹幕，干掉稳爆宝箱（危险 2 起在精英试炼现身）"],
  firewall:["14–15、17–18、20 或无尽","限流大爹！分阶段狂喷弹幕加锁定冲撞，危险 5 起第 20 波与另一名首领双打"],
  abyss:["20、无尽每 10 波","终局核心三阶段爆弹幕、召史莱姆加连续轰炸，倒计时归零也必须干掉全部终局首领"]
};
_t.mini.art="v6_mini";
_t.shell.armor=.45;
_t.elite.minDanger=2;
for (const [id,def] of Object.entries(_t)) {
  const [wave,note]=FOE_ARCHIVE[id] || [def.wave || def.debut[0],def.note];
  def.archive={wave,note,art:def.art || (FOE_DEBUT.has(id) ? "v4_"+id : id)};
}
