"use strict";
// 8 个已有槽位保留 ID；角色默认装备、已锁商品和旧断点都按 ID 恢复。
// style 对应 WORKSHOP_CAST / WORKSHOP_STEP；art、fx 与该动作共用同一个资源键。
const V14_ARMS = {
  v4_drill: {
    name:"锁链流星锤", style:"flail", tag:"近战", stat:"melee", role:"area",
    damage:9, delay:.82, range:174, price:24, mount:.16, elements:["break"],
    edge:{wind:.16,flight:.19,returnTime:.20,radius:59,width:12,returnFactor:.72},
    desc:"甩出铁球砸地震飞并破甲，收链子时沿路再刮一轮",
  },
  v6_burst: {
    name:"脉冲三连发步枪", style:"burst", tag:"算力", stat:"ranged", role:"single",
    damage:21, delay:.57, range:411, price:23, mount:-2.98, elements:["break"],
    edge:{count:3,beat:.082,speed:890,blast:79,splash:.65,armor:1.8},
    desc:"三连发逐发重新瞄准，第 3 发附带贯穿、破甲和溅射震伤",
  },
  pulse: {
    name:"弹射弹珠枪", style:"pinball", tag:"脉冲", stat:"ranged", role:"area",
    damage:8, delay:.56, range:378, price:19, mount:0,
    edge:{speed:845,bounces:3,bonus:.4,wallRadius:225},
    desc:"飞出去先穿目标，每飞 225 距离或撞墙就反弹，每弹增伤 40%（最多 3 次）",
  },
  v4_disc: {
    name:"分裂集束弩", style:"cluster", tag:"算力", stat:"ranged", role:"area",
    damage:9, delay:.75, range:390, price:23, mount:-2.55,
    edge:{speed:760,split:4,power:.68,fan:.54,reach:240},
    desc:"命中后啪地炸出 4 支贯穿小箭，优先分头射向周围怪",
  },
  v5_prism: {
    name:"蓄力激光炮", style:"focus", tag:"算力", stat:"ranged", role:"area",
    damage:8, delay:.92, range:465, price:24, mount:-.16,
    edge:{charge:.28,pulses:3,beat:.105,width:6,widthStep:6},
    desc:"蓄力连射 3 道贯穿激光，一道比一道更粗、伤害更爆",
  },
  v14_ring: {
    name:"烈焰火环", style:"ring", tag:"脉冲", stat:"ranged", role:"area",
    damage:9, delay:.88, range:166, price:23, elements:["burn"],
    beats:3, burn:1.5, band:24,
    desc:"火圈绕着你往外扩三圈，贴脸怪也跑不掉，擦到就烧 1.5 秒",
  },
  v14_buoy: {
    name:"浮游激光浮标", style:"buoy", tag:"召唤", stat:"engineering", role:"area",
    damage:9, delay:.92, range:365, price:24, width:12, pulses:3, offset:104,
    desc:"两枚浮标一左一右夹住目标，拉激光来回切 3 趟，中间全挨打",
  },
  v14_guard: {
    name:"护盾发生器", style:"guard", tag:"召唤", stat:"engineering", role:"area",
    damage:9, delay:1.18, range:218, price:24, radius:91, blocks:2, bonus:.5,
    desc:"开盾震飞怪顺带挡 2 颗敌弹，收盾再震一圈，每多挡 1 弹增伤 50%",
  },
  v4_spore: {
    name:"寒霜减速塔", style:"frosttower", tag:"召唤", stat:"engineering", role:"area",
    damage:9, delay:1.16, range:362, price:24, radius:122, pulses:3, chill:.85, elements:["slow"],
    desc:"往怪堆里插根减速塔，连放三圈寒气减速，第 3 圈顺带震飞",
  },
  v5_eel: {
    name:"电磁脉冲塔", style:"emptower", tag:"召唤", stat:"engineering", role:"area",
    damage:9, delay:1.08, range:338, price:24, radius:142, shock:1.6, bonus:.65, elements:["shock"],
    desc:"塔心放出一圈脉冲挂感电，缩回来时对感电怪额外多打 65%",
  },
  v6_medic: {
    name:"战斗蜂群巢", style:"beehive", tag:"召唤", stat:"engineering", role:"area",
    damage:9, delay:1.23, range:383, price:24, count:3, speed:585, stings:2, hover:38,
    desc:"放 3 只战斗蜂围殴，每只连蜇 2 下，打死自动换目标",
  },
  v14_dice: {
    name:"幸运骰子枪", style:"dice", tag:"算力", stat:"ranged", role:"single",
    damage:14, delay:.59, range:386, price:22, speed:705, radius:85, mount:0,
    desc:"1–2 点贯穿、3–4 点爆炸、5 点双发、6 点三发，幸运越高越容易出大点",
  },
  v14_roulette: {
    name:"赌徒轮盘炮", style:"roulette", tag:"脉冲", stat:"ranged", role:"area",
    damage:9, delay:.8, range:396, price:24, mount:.24, radius:96, spin:.3, cycle:5, jackpot:.25, prize:4, cap:3,
    desc:"每第 5 炮押 1 Token，25% 几率双倍大爆炸再吐 4 Token（每波限押 3 次，没钱也照样开炮）",
  },
  v14_tome: {
    name:"吞噬成长魔典", style:"tome", tag:"算力", stat:"ranged", role:"single",
    damage:15, delay:.71, range:322, price:25, cap:50, bonus:.02, radius:95,
    desc:"魔典每亲自击杀 1 只怪就永久增伤 2%（上限 +100%），每攒 10 杀多咬 1 只近敌",
  },
};
for (const [id, def] of Object.entries(V14_ARMS)) {
  if (w[id]) throw new Error("重复武器：" + id);
  const prefix = "v14_" + def.style;
  w[id] = {id, ...def, kind:"workshop", art: prefix+"_icon", fx: prefix+"_fx"};
  Ft.push(id);
}
