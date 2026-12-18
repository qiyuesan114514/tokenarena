"use strict";
// 品质沿用商店的阶数体系，收藏页按已获得的最高品质筛选。以下额外标签不增加同系件数。
const ARM_TRAITS = {
  v14_ring:"火环 灼烧", v14_buoy:"浮标 扫射 贯穿", v14_guard:"拦弹 震退 增幅",
  v14_dice:"幸运 贯穿 爆炸", v14_roulette:"经济 轮盘 爆炸", v14_tome:"击杀 成长 连咬",
  v8_bun:"爆浆 减速 治疗 灼烧", v8_bread:"横扫 破甲 弹反",
  pulse:"墙弹 增幅", drone:"追踪", scatter:"散射", pliers:"横扫 破甲", knife:"快刺 暴击",
  beam:"瞬发 贯穿", ram:"旋风 清弹", bubble:"抛射 二段爆炸", turret:"炮台", chain:"连锁 感电",
  ice:"折射 减速", mine:"追踪 爆破", v4_flare:"陨石 灼烧", v4_frost:"横扫 冻结 减速",
  v4_coil:"感电 增幅", v4_drill:"锁链 破甲 回收", v4_disc:"分裂 贯穿", v4_spore:"减速 范围 震退",
  v4_anchor:"牵引 减速", v5_mine:"陷阱 灼烧", v5_eel:"感电 回扫 增幅", v5_hourglass:"延迟 减速",
  v5_sickle:"弧线 折返", v5_trident:"贯穿 尖端", v5_mallet:"蓄力 破甲", v5_prism:"蓄力 贯穿",
  v5_tesla:"感电 牵线", v5_manta:"空袭 轰炸", v5_bell:"击退 破甲", v5_viper:"中毒 引爆",
  white_rice:"散射 减速 复活", ban_seal:"减速 处决", grok_axe:"横扫 灼烧", glm_poison_egg:"毒场 破甲",
  v13_whip:"伸缩 牵引", v13_saw:"连续切割 增幅", v13_revolver:"暴击 轮转", v13_gatling:"预热 连射",
  v13_venom:"泼溅 中毒", v13_hive:"虫巢 追踪 自爆", v13_blood:"吸血 治疗",
  v6_reaper:"横扫 处决", v6_aegis:"格挡 反击", v6_star:"弹射", v6_burst:"连射 破甲 震荡",
  v6_medic:"蜂巢 围攻 追踪", v6_orbit:"环绕 清弹", v6_echo:"分身 穿透", v6_greed:"经济 牵引",
  v6_capital:"经济 蓄力 穿透", v6_rage:"狂暴", v6_flame:"扇形 灼烧"
};
for (const id of Ft) {
  const arm = w[id];
  arm.traits = ARM_TRAITS[id].split(" ");
  arm.tiers = DAMAGE_SCALE.map((scale,i)=>({
    power:Math.round(arm.damage*scale), delay:arm.delay/(1+i*.05), price:Math.round(arm.price*PRICE_SCALE[i])
  }));
  arm.wire = WIRE_SKILLS[arm.tag];
  arm.recipe = EVOLUTION_RECIPES[id];
  arm.milestone = UNLOCKS[id] || null;
}
const ARCHIVE_SECTIONS = [
  ["arms","武器图鉴","v6_orbit"], ["foes","怪物图鉴","v5_sting"],
  ["recipes","羁绊与进化","v6_crystal"], ["world","角色与地图","v6_pearl"]
];
const HAZARD_NOTES = {
  meteor:["v5_meteor","红圈预警 1.55 秒后砸下陨石，留下的焦土每 0.8 秒烫 1 次（共 3 次）"],
  cold:["v5_frost_burst","蓝圈预警 1.6 秒后爆发寒潮，自己挨打僵直 0.4 秒，圈内小怪直接冻住 1 秒"],
  barrage:["v5_hazard_bolt","黄线预警 1.5 秒后齐射弹幕，危险 0–2 无尽开启，3–4 第 10 波、5 第 7 波、6–7 第 6 波、8–9 第 5 波起出现（高危每波最多两次）"]
};

// 攻击方式只计一次，方便选武、商店轮换和图鉴使用同一口径；羁绊与属性加成仍由 tag、stat 决定。
// 每一把基础武器只有一个主类；不把英雄、进化形态、弹道或羁绊另算作武器。
const ARM_GROUPS = Object.freeze({
  近战: [
    "pliers","knife","ram","v5_mallet","v5_sickle","v13_saw",
    "v13_whip","v6_aegis","v8_bread","v5_trident","grok_axe","v4_drill",
  ],
  ranged: [
    "v13_revolver","v13_gatling","scatter","beam","v6_star","mine",
    "v5_prism","bubble","v6_burst","white_rice","pulse","v4_disc",
  ],
  元素: [
    "v6_flame","ice","chain","v13_venom","v4_flare","v4_anchor",
    "glm_poison_egg","v4_frost","v14_ring","v5_tesla","v5_viper","v4_coil",
  ],
  召唤: [
    "turret","v6_orbit","v13_hive","drone","v14_buoy","v5_mine",
    "v4_spore","v5_eel","v6_echo","v6_medic","v5_manta","v14_guard",
  ],
  特殊: [
    "v6_greed","v6_capital","v13_blood","v6_rage","v5_bell","v5_hourglass",
    "v8_bun","v14_dice","v14_roulette","ban_seal","v6_reaper","v14_tome",
  ],
});
const ARM_FAMILIES = Object.keys(ARM_GROUPS).map(key=>[key,key==="ranged" ? "远程" : key]);
const ARM_FAMILY_BY_ID = Object.create(null);
for (const [family, ids] of Object.entries(ARM_GROUPS)) {
  if (ids.length!==12) throw new Error("分类数量错误：" + family);
  for (const id of ids) {
    if (!w[id] || ARM_FAMILY_BY_ID[id]) throw new Error("武器分类缺失或重复：" + id);
    ARM_FAMILY_BY_ID[id] = family;
  }
}
if (Ft.length!==60 || Ft.some(id=>!ARM_FAMILY_BY_ID[id])) throw new Error("请检查武器总表与分类");
function armFamily(id) { return ARM_FAMILY_BY_ID[id]; }
