"use strict";
// 各阶的说明和战斗参数成对登记。专属被动只进入 specialItems，不进普通商品池。
const SIGNATURES = {
  mimo: {
    id:"lag_system", name:"Leijun? 金凡!", icon:"v8_lag", skill:"给全场怪强行刷入卡顿系统，转圈圈越慢怪越追不上你",
    stages:[
      {move:.90, other:.90, label:"全属性 −10%", text:"全场怪的移速、攻速、生命和伤害统统 −10%"},
      {move:.65, other:.78, label:"移速 −35%", text:"移速 −35%，攻速、生命和伤害 −22%"},
      {move:.35, other:.65, label:"移速 −65%", text:"移速 −65%，攻速、生命和伤害 −35%"},
      {move:.01, other:.50, label:"PPT 终极卡死", text:"全场怪掉帧 99% 卡成 PPT，攻速、生命和伤害直接腰斩，加载圈每秒才闪一格"},
    ],
  },
  wenxin: {
    id:"life_chair", name:"生命维持轮椅", icon:"v8_chair", skill:"开局坐轮椅慢吞吞，自带生命 +12、护甲 +3，越升阶推轮子越快",
    stages:[
      {mods:{speed:-30}, label:"移速 −30%", text:"坐轮椅手推移动，移速 −30%"},
      {mods:{speed:-15,regen:.8,armor:2}, label:"移速 −15%", text:"移速惩罚缩到 −15%，额外护甲 +2、每秒回血 +0.8"},
      {mods:{regen:.8,armor:2}, label:"康复中", text:"甩掉移速惩罚恢复正常，额外回血和护甲照留"},
      {mods:{speed:99,regen:.8,armor:2}, noSlow:true, power:38, knock:640, lock:.4, label:"医学奇迹！", text:"免疫减速、移速狂飙 +99%，开氮气直接把路上怪全撞飞"},
    ],
  },
  seed: {
    id:"story_prism", name:"全模态分镜棱镜", icon:"v8_prism", skill:"在怪堆头顶拉出全息分镜框定身切片，顺手复制你身上的武器齐射",
    stages:[
      {delay:5, size:150, stun:.5, power:17, frames:1, copies:1, label:"每 5 秒扫描", text:"每 5 秒展开 1 个分镜框定身 0.5 秒并切片，随机复制 1 把已装武器补射 1 次"},
      {delay:4.3, size:190, stun:.68, power:24, frames:1, copies:1, label:"宽幅分镜", text:"每 4.3 秒扫更大一片，定身 0.68 秒并随机复制 1 把武器补射"},
      {delay:3.6, size:232, stun:.85, power:33, frames:1, copies:1, label:"高速分镜", text:"每 3.6 秒定身 0.85 秒，切片增伤并随机复制 1 把武器补射"},
      {delay:3.4, size:246, stun:1, power:45, frames:3, copies:2, label:"全模态过载", text:"同时拉出 3 个分镜框折射激光扫射，所有已装武器各多打 2 次残影齐射"},
    ],
  },
  minimax: {
    id:"conch_slate", name:"海螺导演板", icon:"v8_slate", skill:"拍板放出声波震退近敌、打断冲锋清敌弹，还会偷偷录下近 5 秒最高爆发",
    stages:[
      {delay:5, radius:164, knock:380, stun:.28, label:"收音", text:"每 5 秒拍板震退附近怪、打断冲锋并清敌弹，同时记录近 5 秒最高一击"},
      {delay:4.4, radius:215, knock:480, stun:.38, label:"扩音", text:"每 4.4 秒拍板，声波范围更大、击退更狠"},
      {delay:3.9, radius:286, knock:580, stun:.52, label:"环绕声", text:"每 3.9 秒大范围拍板，打断顺带眩晕 0.52 秒"},
      {delay:4, knock:670, stun:.65, replay:1, expose:2, label:"导演剪辑版", text:"每 4 秒全场轰出声浪，把近 5 秒最高爆发原样复刻砸全场，怪随后 2 秒易伤 +20%"},
    ],
  },
  muse: {
    id:"dream_pillow", name:"∞ 梦境羊驼枕", icon:"v8_pillow", skill:"打哈欠铺出云雾把怪减速催眠，梦境泡泡里蹦出的瞌睡羊驼四处弹跳撞怪",
    stages:[
      {delay:4.5, radius:140, slow:.40, sleep:.55, count:1, power:18, label:"浅眠", text:"云雾减速 40%，每 3 秒催眠 0.55 秒，每 4.5 秒蹦出 1 只弹跳羊驼"},
      {delay:4, radius:180, slow:.50, sleep:.7, count:2, power:23, label:"打个盹", text:"减速 50%、催眠 0.7 秒，每 4 秒蹦出 2 只羊驼"},
      {delay:3.5, radius:220, slow:.60, sleep:.9, count:3, power:28, label:"好梦", text:"减速 60%、催眠 0.9 秒，每 3.5 秒蹦出 3 只羊驼"},
      {delay:5.5, radius:250, slow:.68, sleep:1.1, count:12, power:43, shield:2.5, label:"∞ 深度梦游", text:"每 5.5 秒梦游 2.5 秒（减伤 60% 且每秒回血 4），12 只羊驼沿 ∞ 轨无限踩踏催眠撞飞全场"},
    ],
  },
  naibao: {
    id:"dragon_belly", name:"奶龙大肚皮", icon:"v8_belly", skill:"Q 弹大肚皮撞飞贴脸怪还能挡伤，顺手朝怪喷出扇形金焰持续灼烧",
    stages:[
      {delay:3.4, guard:6, radius:48, reach:187, arc:.51, knock:480, power:14, label:"弹弹肚皮", text:"贴脸直接弹飞并造成伤害，每 6 秒挡 1 次伤，每 3.4 秒喷金焰灼烧 2 秒"},
      {delay:2.9, guard:5, radius:55, reach:226, arc:.66, knock:575, power:21, label:"加倍回弹", text:"每 5 秒挡 1 次伤，肚皮更 Q 弹，喷火射程更远更宽"},
      {delay:2.45, guard:4, radius:62, reach:268, arc:.8, knock:675, power:29, label:"烈焰吐息", text:"每 4 秒挡 1 次伤，每 2.45 秒喷火，弹飞和灼烧伤害双双拉高"},
      {delay:2.2, guard:3, radius:74, reach:288, arc:.93, knock:790, power:39, slam:6, label:"我是奶龙！", text:"每 6 秒变大砸地，震出三圈火浪弹飞敌人并狂喷 24 颗火球，每 3 秒挡 1 次伤"},
    ],
  },
};
for (const [owner, spec] of Object.entries(SIGNATURES)) {
  const hero = gt.find(h => h.id === owner), last = spec.stages.at(-1);
  specialItems.set(spec.id, {...spec, exclusiveFor:owner, type:"special", price:24,
    levels:spec.stages.map(s => [s.label,s.text])});
  V4_SIGNATURES[owner] = {id:spec.id, name:hero.trait.name, skill:spec.skill, evolution:last.label, evolved:last.text};
}
for (const id of ["v8_bun","v8_bread"]) {
  const arm = w[id], last = arm.unlocks.at(-1), owner = arm.exclusiveFor[0];
  V4_SIGNATURES[owner] = {id, name:gt.find(h=>h.id===owner).trait.name, skill:arm.desc, evolution:last.name, evolved:last.desc};
}
const BUN_STAGES = [
  {count:1, radius:75, life:1.9, slow:.28, chance:.35, heal:2, shield:0, burn:0, knock:65},
  {count:1, radius:98, life:3, slow:.38, chance:1, heal:3, shield:.8, burn:0, knock:90},
  {count:2, radius:105, life:3.3, slow:.46, chance:1, heal:3, shield:.8, burn:.42, knock:120},
  {count:3, radius:136, life:4.2, slow:.65, chance:1, heal:3, shield:.8, burn:.85, knock:460, regen:3},
];
const BREAD_STAGES = [
  {arc:1.64, width:22, pierce:0, reach:1, knock:305},
  {arc:1.83, width:29, pierce:.1, reach:1.09, knock:355},
  {arc:2, width:36, pierce:.2, reach:1.2, knock:410},
  {arc:2.25, width:49, pierce:.3, heavyPierce:1, reach:1.86, knock:510, stun:1, crumbs:12},
];
const CRUST = [
  {name:"刚出炉", power:1, knock:1, pierce:.12},
  {name:"隔夜硬法棍", power:1.12, knock:1.14, pierce:.24},
  {name:"钢筋法棍", power:1.25, knock:1.29, pierce:.4},
  {name:"百年化石法棍", power:1.4, knock:1.48, pierce:.58},
];
// 第四波后每波仍增加攻击、击退和剩余护甲的穿透比例。
function breadHardness(wave) {
  if (wave <= CRUST.length) return CRUST[Math.max(0, wave - 1)];
  const last = CRUST.at(-1), extra = wave - CRUST.length;
  return { name:last.name, power:last.power + .045*extra, knock:last.knock + .03*extra,
    pierce:1 - (1-last.pierce) * .93**extra };
}
const SIGNATURE_SHOTS = {
  crumb:{sprite:"v8_crumb", speed:390, radius:8, size:19, reach:386, pierce:1, power:.29, knock:48},
  return:{sprite:"v8_reflect", speed:540, radius:9, size:36, reach:625, pierce:1, power:.85, knock:120},
  flame:{sprite:"v8_fireball", speed:345, radius:12, size:40, reach:735, pierce:3, power:.9, knock:164, burn:2},
};
const SIGNATURE_TIMING = {
  bun:{gap:.145, flight:.46, height:96, pickupLife:9, pulse:.4},
  bread:{duration:.31, breakTime:2}, slate:{record:5}, prism:{scan:.42, width:13},
  muse:{sleepPeriod:3, flight:3.2, cycle:2.8, speed:368, knock:365, lock:.32, regen:4, damage:.4},
  belly:{lock:.56, grow:1.46, rings:[145,245,360], gap:.32, flames:24, breath:.48, burn:2},
};
