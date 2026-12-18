"use strict";
// 接线倍率按所选武器面板单轮伤害算，不复制处决、百分比毒伤或暴击。
// 所有接线共用同一冷却；四种输出不会再接出下一段接线。
const WIRE_CD = 1.2;
const WIRE_TRIGGERS = {
  hit:    { name: "命中", rate: 0.55 },
  status: { name: "施加异常", rate: 0.85 },
  kill:   { name: "击杀", rate: 1.15 },
  crit:   { name: "暴击", rate: 1.55 },
};
const WIRE_SKILLS = {
  脉冲: { name: "回浪", text: "范围减速 1 秒", radius: 105, kind: "slow", sprite: "v4_disc_slash", sound: "swish" },
  算力: { name: "跳电", text: "连电最多 3 只怪", jumps: 3, sprite: "v4_shock", sound: "shock" },
  召唤: { name: "标记", text: "单体破甲 2 秒", jumps: 1, kind: "break", sprite: "v4_break", sound: "armorBreak" },
  近战: { name: "震退", text: "范围震退敌群", radius: 120, knock: 265, sprite: "v4_disc_slash", sound: "swish" },
};
const DUO_TABLE = {
  fire: { cores:["毒","火"], name:"毒焰", icon:"v5_duo_fire", sprite:"v5_duo_fx_fire",
    trigger:"中毒或灼烧跳伤时", effect:"炸开一圈并破甲 2 秒", cooldown:1.8,
    radius:120, kind:"break", life:2, base:16, growth:2, color:"#c6fa6c", sound:"flame" },
  ice: { cores:["冰","雷"], name:"霜雷", icon:"v5_duo_ice", sprite:"v5_duo_fx_ice",
    trigger:"打出冻结或感电时", effect:"范围落雷并冻住 0.65 秒", cooldown:2,
    radius:126, kind:"freeze", life:0.65, base:12, growth:1.6, color:"#9ee9ff", sound:"freeze" },
  crit: { cores:["召唤","暴击"], name:"夹击", icon:"v5_duo_crit", sprite:"v5_duo_fx_crit",
    trigger:"武器或基米暴击时", effect:"召唤 3 连光束追着猛打", cooldown:1.4,
    bursts:3, base:7, growth:0.85, color:"#85ffd6", sound:"laser" },
};
const DUO_CORES = {
  毒: { elements:["venom"], weapons:["glm_poison_egg"], affix:"spore", tag:"召唤" },
  火: { elements:["burn"], weapons:["v4_flare","grok_axe"], affix:"cinder" },
  冰: { elements:["freeze","chill"], weapons:["ice","v4_frost","v4_spore"], tag:"脉冲" },
  雷: { elements:["shock"], weapons:["chain","v4_coil"], affix:"reach", tag:"算力" },
  召唤: { tag:"召唤", count:1, special:"chemical_cat" },
  暴击: { crit:12 },
};
