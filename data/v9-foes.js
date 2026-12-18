"use strict";
// 新敌人在各自的危险和波次都满足后入池。首领由终局规则投放，不参加普通抽取。
// spriteFace 为贴图本身朝向：+1 朝右、−1 朝左、0 正面固定（不来回镜像）。
const V9_FOES = {
  v9_fan: {spriteFace:-1,name:"金扇虾",hp:20,speed:49,r:16,damage:5,value:2,move:"tideFan",interval:3.15,minDanger:1,
    debut:[3,.039,4,"钻两轮扇弹中间的空隙躲"],reach:414,windup:.55,burst:5,gap:.255,
    note:"停步连泼两轮扇弹，第二轮专门错开半个身位封路，危险 6 起首轮从 5 弹涨到 7 弹"},
  v9_scope: {spriteFace:1,name:"红线乌贼",hp:25,speed:46,r:17,damage:9,value:3,move:"tideSight",interval:4.18,minDanger:2,
    debut:[6,.027,2,"红线锁死就麻溜横移"],reach:615,windup:1.12,gap:.185,
    note:"拉红线瞄准 1.12 秒后放出高速狙击，危险 6 起左右各再多架一条狙线"},
  v9_mortar: {spriteFace:0,name:"导火蟹",hp:36,speed:41,r:19,damage:8,value:3,move:"tideLob",interval:4.85,minDanger:2,
    debut:[7,.027,3,"快躲炮击和落地后的火坑"],reach:446,zone:"firePot",
    note:"高抛燃烧弹，红圈亮 1.2 秒后起火并留 2.8 秒火区，沾到就着火，危险 6 起一口气连扔两炮"},
  v9_rotor: {spriteFace:-1,name:"灯塔鳐",hp:51,speed:42,r:22,damage:8,value:4,move:"tideSweep",interval:4.15,minDanger:4,
    debut:[10,.024,2,"要么拉出射程，要么冲刺穿激光"],reach:345,windup:1.12,sweep:2.45,arc:2.45,
    note:"亮出预警线后扇形扫射激光，绕去它背后就安全，但危险 7 起背后也会多出一束"},
  v9_bulwark: {spriteFace:-1,name:"铁壁海龟",hp:42,speed:36,r:22,damage:8,value:4,move:"tidePlate",interval:4.4,minDanger:1,
    debut:[5,.031,3,"先砸碎蓝盾，再破甲拆硬壳"],armor:.4,barrier:.55,reach:142,windup:.79,
    note:"自带 55% 血量的厚蓝盾加 40% 硬壳减伤，破盾后挂破甲打最爽，举盾时还会蓄力震飞周围"},
  v9_rush: {spriteFace:-1,name:"撞锤鲨",hp:34,speed:64,r:19,damage:9,value:3,move:"tideRush",interval:3.65,minDanger:2,
    debut:[5,.029,3,"看准冲锋红线赶紧侧闪"],reach:325,windup:.78,rushSpeed:640,rushTime:.49,
    note:"蓄力后沿锁定方向野蛮冲撞，危险 7 起冲过头还会掉头二次反扑"},
  v9_coral: {spriteFace:0,name:"荧疗水母",hp:39,speed:43,r:18,damage:5,value:4,move:"tideMend",interval:3.35,minDanger:3,
    debut:[8,.022,2,"先切死水母，别让它给怪套一屏蓝盾"],reach:176,healRate:.12,giftRate:.16,
    note:"每 3.35 秒给圈内小怪奶 12% 血、套 16% 蓝盾再加速 1.8 秒，好在同类不互奶"},
  v9_blink: {spriteFace:-1,name:"闪现螳螂虾",hp:34,speed:72,r:17,damage:8,value:3,move:"tideBlink",interval:4.35,minDanger:4,
    debut:[11,.025,3,"盯紧紫色落点再躲红线扑击"],reach:373,windup:.77,rushSpeed:505,rushTime:.36,
    note:"先在侧后方亮紫圈闪现过去，现身后顿一下马上顺着红线扑脸"},
  v9_nest: {spriteFace:-1,name:"孵化章鱼",hp:72,speed:34,r:24,damage:6,value:5,move:"tideNest",interval:5.7,minDanger:5,
    debut:[13,.019,2,"优先拆章鱼，断了它摇人"],windup:.92,reach:458,
    note:"定期孵出 1 只闪帆飞鱼和 1 只缓存碎片，危险 7 起再加码摇 1 只金扇虾（援兵均有出场预警）"},
  v9_burst: {spriteFace:1,name:"裂变河豚",hp:26,speed:74,r:17,damage:9,value:3,move:"tideBurst",minDanger:1,
    debut:[4,.032,4,"贴脸会自爆，提前打死只分裂"],reach:80,windup:.72,
    note:"贴身就停步鼓气，0.72 秒后自爆甩一圈尖刺，趁它没炸前先秒掉就只会裂出 2 只小碎片"},
  v9_king: {spriteFace:0,name:"王冠利维坦",hp:16700,speed:41,r:53,damage:17,value:88,move:"tideKing",minDanger:8,
    wave:20,boss:true,staged:true,chest:"rare_chest",interval:5.2,reach:522,windup:1.35,sweep:1.86,arc:.84,
    note:"开场狂洒环弹，血量掉到 2/3 架十字激光，掉到 1/3 转激光扫场还摇铁壁海龟护驾，危险 9 起弹幕和护卫双双加量"}
};
for(const [id,def] of Object.entries(V9_FOES)) {
  _t[id]={...def,art:id,archive:{art:id,wave:def.wave||def.debut[0],note:def.note}};
  if(def.debut)FOE_DEBUT.set(id,def.debut);
}
THREAT_ZONES.firePot={radius:78,lead:1.2,life:2.8,scale:.68,mark:"v5_meteor_mark",fx:"v5_scorch",missile:"v8_fireball",ignite:2};
THREAT_ZONES.shellShock={radius:127,lead:.79,life:0,scale:.85,mark:"v5_meteor_mark",fx:"v8_quake"};
