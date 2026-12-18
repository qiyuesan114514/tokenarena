"use strict";
// 索引 0–9 是 v11 断点和旧地图袋的稳定 ID，新增战场只能追加。
// 每片地形以当前玩家为参照生成。单位：世界像素、模拟秒、敌人最大生命比例。
// count 个点绕 anchor 均布；stagger 错峰生效。buff 仅在圈内或 linger 时长内生效。
// pulse 是独立的区域脉冲，touch 则是一次性踩点。地面标记复用已解码的图像模型素材。
const maps = [
  ["mist", "雾礁遗址", "钻进洋流加速带，移速 +22%", "#7aeae1", "深海", {
    period:8.5, offset:100, margin:70, radius:42, life:4.8, lane:true, buff:{speed:22}, linger:.65 }],
  ["order", "Claude 的大理石厅", "踩进星阵直接拿暴击 +5%、攻速 +8%", "#ffcb83", "古堡", {
    fixed:[[.5,.5,114],[.21,.34,91],[.79,.66,91]], buff:{haste:8,crit:5} }],
  ["server", "冷却机房", "去摸蓝色补给箱，白嫖回血 6 加 3 Token", "#78caff", "算力", {
    period:6, offset:175, margin:48, radius:37, life:5, touch:{heal:6,coins:3,text:"回血 6，+3 Token"} }],
  ["skyway", "空中回廊", "上下两条高速跑道，踩上去移速 +36%", "#97ecff", "云端", {
    tracks:true, buff:{speed:36}, linger:.85 }],
  ["reef", "珊瑚洞", "站进治疗光圈里，每秒稳回 2 滴血", "#78fcc8", "深海", {
    period:9, offset:125, radius:90, margin:100, life:6.5, heal:2 }],
  ["library", "旧书库", "全场拾取范围 +16%，地上 Token 更显眼", "#ffd584", "古堡", {}, {pickup:16}],
  ["lava", "熔岩炉", "橙圈倒计时一到就烫伤全场，敌我照烤不误", "#ffac68", "熔岩", {
    period:6.4, offset:139, altOffset:45, margin:98, radius:93, life:2.95,
    lead:1.55, interval:.72, pulse:{hurt:4,damage:.12,elite:.12,boss:.006,min:3} }],
  ["cache", "缓存老街", "缓存命中，冲刺冷却直接缩短 8%", "#c9a0ff", "算力", {}, {dashReduction:8}],
  ["observatory", "观星台", "远程伤害 +2、攻击范围 +8%，射手快乐图", "#b1c6ff", "星域", {}, {ranged:2,range:8}],
  ["firewall", "防火墙", "白送护甲 +1，脚下预警圈别踩坑", "#ff987c", "算力", {}, {armor:1}],

  ["trench", "深海裂谷", "两股暗流漩涡疯狂吸怪，方便聚怪一锅端", "#86ddff", "深海", {
    period:7, count:2, offset:155, radius:122, life:4.8, icon:"v6_vortex", label:"卷吸",
    interval:.18, pulse:{force:-195} }],
  ["kelp", "海藻密林", "海藻缠住怪减速，钻进去自己闪避 +12%", "#95e9af", "深海", {
    period:8, count:3, offset:144, radius:85, life:5.5, icon:"v8_bubble", label:"闪避↑",
    buff:{dodge:12}, interval:.32, pulse:{snare:.38,seconds:.72} }],
  ["geyser", "熔岩喷泉", "三口喷泉排队喷发，敌我都炸还把怪掀飞", "#ffbe78", "熔岩", {
    period:7.8, line:true, count:3, offset:162, radius:80, life:.54, lead:1.35, stagger:.44,
    icon:"v4_fire", label:"喷发", burst:"rocket_sparks", pulse:{hurt:5,damage:.42,boss:.02,force:480} }],
  ["foundry", "火山铸造厂", "蹲炉心输出拉满，伤害 +24% 但护甲 −2", "#ffc995", "熔岩", {
    period:8.7, offset:92, radius:102, life:6.2, icon:"v6_flame", label:"增伤 · 降甲", buff:{damage:24,armor:-2} }],
  ["glacier", "冰川浮岛", "踩着移动浮冰走，冲刺冷却恢复翻倍", "#96edff", "霜雪", {
    period:9, offset:120, rotate:.7, radius:94, life:7.8, icon:"v6_crystal", label:"冲刺充能", dashRate:1 }],
  ["blizzard", "雪杉山谷", "快躲雪崩圈！自己踩了减速，怪踩了直接变冰雕", "#aeefff", "霜雪", {
    period:8.2, offset:0, radius:140, life:3.2, lead:1.45, frost:true, icon:"v4_snow", label:"雪崩",
    buff:{speed:-24}, interval:1.05, pulse:{status:"freeze",seconds:.72} }],
  ["matrix", "算力矩阵主板", "踩亮超频芯片，3 秒内攻速狂飙 +30%", "#84f5c6", "算力", {
    period:8.5, offset:148, count:2, radius:49, life:5.6, icon:"v4_haste", label:"超频",
    touch:{text:"超频 3 秒"}, buff:{haste:30}, linger:3 }],
  ["relay", "高压电站", "三道落雷敌我通劈，劈中的怪直接挂感电更脆", "#ffe39c", "算力", {
    period:7.2, count:3, offset:122, radius:86, life:.52, lead:1.55, icon:"v4_shock", label:"落雷",
    burst:"v5_duo_fx_ice", pulse:{hurt:5,damage:.28,boss:.016,status:"shock",seconds:2.6} }],
  ["spores", "荧光蘑菇湿地", "站蘑菇圈里慢慢回血，圈里的怪持续掉血", "#aaf4a0", "菌沼", {
    period:8.6, offset:138, radius:96, life:5, icon:"v4_spore", label:"回血 · 蚀敌", heal:1.5,
    interval:.85, pulse:{damage:.061,boss:.003} }],
  ["mire", "瘴气沼泽", "毒潭敌我都毒，怪陷进去还会变乌龟减速", "#dcf990", "菌沼", {
    period:7, offset:48, radius:110, life:3.6, lead:1.5, icon:"poison_field", label:"毒潭",
    interval:.85, pulse:{hurt:3,damage:.11,boss:.005,snare:.46,seconds:.98} }],
  ["keep", "古堡庭院", "两面壁垒帮你挡敌弹，站里面白嫖护甲 +3", "#e2d2a4", "古堡", {
    period:9.6, count:2, offset:184, radius:86, life:6.2, icon:"v4_shield", label:"挡弹",
    buff:{armor:3}, intercept:true }],
  ["chapel", "断壁教堂", "跑去敲钟回血 3 点，顺便震飞周围一圈怪", "#ffdc94", "古堡", {
    period:7.5, offset:146, radius:48, life:5.2, icon:"v5_bell", label:"敲钟",
    touch:{heal:3,text:"钟声 · 回血 3",range:230,pulse:{force:580},burst:"v8_wave"} }],
  ["orbit", "环星观测平台", "两颗巡航卫星绕场转，蹭到的怪全被破甲", "#b4d5ff", "星域", {
    period:10, count:2, offset:168, rotate:1.1, radius:76, life:9.4, icon:"v6_orbit", label:"破甲",
    interval:.24, pulse:{status:"break",seconds:2.3} }],
  ["nebula", "星云漩涡", "星云先吸怪再轰然坍缩，炸之前赶紧溜出红圈", "#e1c1ff", "星域", {
    period:8.2, offset:107, radius:158, life:.55, lead:2.5, icon:"v6_vortex", label:"坍缩",
    windup:{force:-235}, burst:"v8_burst", pulse:{hurt:6,damage:.5,boss:.025} }],
  ["dunes", "沙漠遗迹", "踩上顺风沙带狂飙加速，沙暴还会顺手吹飞小怪", "#ffe198", "荒漠", {
    period:7.2, offset:104, radius:132, life:4.4, icon:"v6_whirl", label:"顺风",
    buff:{speed:28}, linger:.7, interval:.22, pulse:{wind:198} }],
  ["scrapyard", "废土拆车场", "踩亮大磁铁，瞬间把周围 Token 全吸进兜", "#f1c092", "荒漠", {
    period:7.5, offset:145, radius:60, life:5.5, icon:"v4_coil", label:"吸金",
    touch:{magnet:445,text:"磁铁启动",burst:"v7_aim"} }],
  ["bamboo", "竹海石径", "穿竹林攒剑意，短时间内暴击和近战伤害齐涨", "#aff1bd", "竹山", {
    period:8.4, count:3, line:true, offset:164, radius:63, life:5, icon:"v8_slash", label:"剑意",
    buff:{crit:12,melee:4}, linger:1.7 }],
  ["terrace", "山巅茶田", "喝口茶泉回血 3 点，顺手缩 1.5 秒冲刺冷却", "#c0f3a6", "竹山", {
    period:9, offset:165, count:2, radius:48, life:6.6, icon:"v7_cup", label:"茶歇",
    touch:{heal:3,rewind:1.5,text:"回血 3 · 冲刺 −1.5 秒"} }],
  ["carnival", "马戏团圆场", "每摘 1 颗星白拿 1 Token，凑齐本轮 3 颗再奖 4 枚", "#ffce86", "游乐场", {
    period:9, count:3, offset:141, radius:47, life:6.4, icon:"v8_star", label:"摘星",
    touch:{coins:1,jackpot:4,text:"+1 Token"} }],
  ["clockwork", "齿轮钟楼", "踩住转动的时针直接时停，身边怪全冻住", "#f8e3ac", "游乐场", {
    period:8.2, offset:158, rotate:-.98, radius:61, life:6.7, icon:"v5_hourglass", label:"停表",
    touch:{range:240,pulse:{status:"freeze",seconds:1.35},text:"停表",burst:"v5_frost_burst"} }],
].map(([id, name, tip, color, group, terrain, mods = {}], index) => ({ id, name, tip, color, group, terrain, mods, index }));
