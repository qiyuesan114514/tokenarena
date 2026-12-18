"use strict";
// goal 是实际事件计数，单局目标跨波保留，局末仅存最好成绩。危险通关按达到的最高难度累计。
// 绑定旧成就记录，而不是重置档案。其余 19 项仅记录挑战，不再挡住开局或商店。
const SECRET_ARMS = ["v6_reaper","v6_echo"];
const MILESTONES = [
  ["v6_burst", "首轮齐射", "kills", 25, "单局干掉 25 只怪"],
  ["v4_drill", "拆甲专家", "breaks", 12, "单局打出 12 次破甲"],
  ["v5_sickle", "破浪", "dashes", 8, "单局冲刺 8 次"],
  ["v4_anchor", "逆流而上", "hazards", 2, "单局扛过 2 次地图异变"],
  ["v6_medic", "救生站", "kits", 6, "单局捡到 6 个血包"],
  ["v6_star", "满载而归", "tokens", 150, "单局亲手捡满 150 Token"],
  ["v5_eel", "冷启动", "chill", 30, "单局打出 30 次减速或冻结"],
  ["v5_viper", "深海毒师", "venom", 30, "单局触发 30 次中毒跳伤"],
  ["v5_bell", "换班钟", "merges", 3, "单局合成 3 次武器"],
  ["v6_flame", "余烬", "burn", 40, "单局触发 40 次灼烧跳伤"],
  ["v4_coil", "双星", "duos", 1, "凑出任意一个双重融合祝福"],
  ["v5_tesla", "并联", "bond", 6, "凑齐 6 把同羁绊武器"],
  ["v5_prism", "蜕变", "evolutions", 1, "开箱把任意武器进化成超武"],
  ["v6_reaper", "悬赏猎人", "elites", 5, "累计击杀 5 名精英怪", "total"],
  ["v6_rage", "绝境反扑", "clutch", 1, "剩余血量不超过 25% 时过波"],
  ["v5_manta", "云端巡游", "dragon", 1, "用龙娘打通第 20 波"],
  ["v6_aegis", "不动如礁", "danger", 1, "通关危险 1 及以上难度"],
  ["v5_hourglass", "时间旅人", "danger", 2, "通关危险 2 及以上难度"],
  ["v6_orbit", "星环", "danger", 3, "通关危险 3 及以上难度"],
  ["v6_capital", "深海大亨", "danger", 4, "通关危险 4 及以上难度"],
  ["v6_echo", "双王之影", "danger", 5, "通关危险 5 及以上难度"]
].map(([id,title,key,goal,text,scope="run"])=>({id,title,key,goal,text,scope,secret:SECRET_ARMS.includes(id)}));
const UNLOCKS = Object.fromEntries(MILESTONES.map(row=>[row.id,row]));
const INITIAL_ARMS = Ft.filter(id => !UNLOCKS[id]?.secret);
const PROGRESS_TRACKS = {};
for (const row of MILESTONES) (PROGRESS_TRACKS[row.key] ??= []).push(row);
