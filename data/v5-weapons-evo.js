"use strict";

// 发射、推进、表现按独立武器 ID 分派。新增武器和通用武器共用首发、商店、合成、改造与羁绊。
const TIDAL_ARMS = {
  v5_tesla: {
    name: "牵电叉", tag: "算力", stat: "ranged", role: "area", elements: ["shock"],
    damage: 9, delay: 1.02, range: 341, price: 23,
    desc: "拉一条电线拴住两只怪，沿线连电 3 次并感电，只有一只怪就连向自己",
    color: "#ffde72", cue: "shock", interval: 0.26, width: 13, linkRange: 212,
  },
  v5_manta: {
    name: "鳐式轰炸机", tag: "召唤", stat: "engineering", role: "area",
    damage: 7, delay: 1.15, range: 412, price: 24,
    desc: "呼唤飞鳐从怪头顶掠过，一路连投 3 颗炸弹地毯轰炸",
    color: "#8cefff", cue: "shot", blast: 74, spacing: 79, speed: 554,
  },
  v5_bell: {
    name: "沉钟", tag: "脉冲", stat: "ranged", role: "area", elements: ["break"],
    damage: 9, delay: 1.04, range: 225, price: 20,
    desc: "敲出一圈大音浪推开怪群并破甲 2 秒，外圈震得更远",
    color: "#ffbf62", cue: "armorBreak", duration: 0.49,
  },
  v5_viper: {
    name: "蛇牙弩", tag: "算力", stat: "ranged", role: "single", elements: ["venom"],
    damage: 13, delay: 0.54, range: 375, price: 21,
    desc: "淬毒弩箭，3 秒内扎中同一只怪 3 下直接引爆一圈毒雾",
    color: "#c3fb70", cue: "poison", blast: 107, speed: 765, mark: 3,
  },
};
for (const [id, def] of Object.entries(TIDAL_ARMS)) {
  if (w[id]) throw new Error("武器 ID 重复：" + id);
  w[id] = { id, ...def };
  Ft.push(id);
}
