/* === data/art.js === */
"use strict";
// 角色三件套（立绘、待机、行走）与单图精灵 ID；加载器只负责解析文件和切片。
const GENERATED_HERO_IDS = ["dragon_girl", "jiqi_cat", "grok", "glm", "qwen", "kimi",
  "mimo", "doubao", "wenxin", "seed", "minimax", "mistral", "muse", "naibao"];
const GENERATED_SPRITE_IDS = [
  "v18_hermit", "v18_magma", "v18_fox", "v18_chip", "v18_cap", "v18_helm",
  "v18_planet", "v18_lizard", "v18_panda", "v18_clown", "v18_cloud", "v18_scarab",
  // v14 ImageGen weapon icons and action sprites.
  "v14_ring_icon", "v14_ring_fx", "v14_dice_icon", "v14_dice_fx",
  "v14_roulette_icon", "v14_roulette_fx", "v14_tome_icon", "v14_tome_fx",
  "v14_buoy_icon", "v14_buoy_fx", "v14_guard_icon", "v14_guard_fx",
  "v14_frosttower_icon", "v14_frosttower_fx", "v14_emptower_icon", "v14_emptower_fx",
  "v14_beehive_icon", "v14_beehive_fx", "v14_flail_icon", "v14_flail_fx",
  "v14_burst_icon", "v14_burst_fx", "v14_pinball_icon", "v14_pinball_fx",
  "v14_cluster_icon", "v14_cluster_fx", "v14_focus_icon", "v14_focus_fx",
  // v13 ImageGen weapon portraits and combat effects.
  "v13_greatsword_icon", "v13_greatsword_fx", "v13_whirlaxe_icon", "v13_whirlaxe_fx", "v13_sickle_icon", "v13_sickle_fx", "v13_blackhole_icon", "v13_blackhole_fx",
  "v13_sniper_icon", "v13_sniper_fx", "v13_ice_icon", "v13_ice_fx", "v13_missile_icon", "v13_missile_fx", "v13_mortar_icon", "v13_mortar_fx",
  "v13_meteor_icon", "v13_meteor_fx", "v13_whip_icon", "v13_whip_fx", "v13_saw_icon", "v13_saw_fx", "v13_revolver_icon", "v13_revolver_fx",
  "v13_gatling_icon", "v13_gatling_fx", "v13_venom_icon", "v13_venom_fx", "v13_hive_icon", "v13_hive_fx", "v13_blood_icon", "v13_blood_fx",
  "mimo_hud", "doubao_hud", "wenxin_hud", "seed_hud", "minimax_hud", "mistral_hud", "muse_hud", "naibao_hud",
  "mimo_hurt", "doubao_hurt", "wenxin_hurt", "seed_hurt", "minimax_hurt", "mistral_hurt", "muse_hurt", "naibao_hurt",
  "v8_lag", "v8_bun", "v8_chair", "v8_prism",
  "v8_slate", "v8_bread", "v8_pillow", "v8_belly",
  "v8_feast", "v8_relic", "v8_spinner", "v8_snack",
  "v8_alpaca", "v8_nap", "v8_crumb", "v8_fireball",
  "v8_sauce", "v8_burst", "v8_steam", "v8_guard",
  "v8_jet", "v8_miracle", "v8_impact", "v8_glitch",
  "v8_frame", "v8_laser", "v8_split", "v8_phantom",
  "v8_wave", "v8_film", "v8_echo", "v8_clap",
  "v8_slash", "v8_clang", "v8_reflect", "v8_stun",
  "v8_mist", "v8_bubble", "v8_dream", "v8_infinity",
  "v8_elastic", "v8_bounce", "v8_breath", "v8_burn",
  "v8_quake", "v8_drop", "v8_flicker", "v8_star",
  "tide_hurt", "claude_hurt", "dragon_girl_hurt", "jiqi_cat_hurt", "grok_hurt", "glm_hurt",
  "qwen_hurt", "kimi_hurt",
  "qwen_hud", "kimi_hud",
  "v7_cup", "v7_pearl", "v7_burst", "v7_splash", "v7_stain", "v7_drop", "v7_aim", "v7_royal",
  "v7_grand", "v7_keys", "v7_ivory", "v7_ebony", "v7_note", "v7_chord", "v7_wave", "v7_moon",
  "v4_guard", "v4_shell", "v4_lancer", "v4_sniper", "v4_bloom", "v4_warden",
  "v4_spawn", "v4_shield", "v4_aim", "v4_splash", "v4_heal", "v4_haste", "v4_hit",
  "astar_divinity", "chemical_cats",
  "kimi_helium", "kimi_neon", "kimi_carbon",
  "grok_axe", "grok_rocket", "glm_poison_egg",
  "v4_flare", "v4_frost", "v4_coil", "v4_drill", "v4_disc", "v4_spore", "v4_anchor",
  "v4_fire", "v4_frozen", "v4_snow", "v4_shock", "v4_break", "v4_venom",
  "v4_trail", "v4_disc_slash", "v4_icebolt",
  "divinity_aura", "rocket_flame", "rocket_sparks", "axe_slash", "poison_field", "poison_bubble",
  "v4_chest", "v4_traits", "v4_event", "v4_curse", "v4_bond", "v4_evolve",
  // ImageGen v5 registration
  "v5_bell", "v5_duo_crit", "v5_duo_fire", "v5_duo_fx_crit", "v5_duo_fx_fire",
  "v5_duo_fx_ice", "v5_duo_ice", "v5_eel", "v5_evo_1", "v5_evo_2",
  "v5_evo_3", "v5_evo_fx_1", "v5_evo_fx_2", "v5_evo_fx_3", "v5_frost_burst",
  "v5_frost_mark", "v5_hazard_bolt", "v5_hourglass", "v5_mallet", "v5_manta",
  "v5_meteor", "v5_meteor_mark", "v5_mine", "v5_prism", "v5_scorch",
  "v5_sickle", "v5_sting", "v5_tesla", "v5_trident", "v5_viper",
  "v9_fan", "v9_scope", "v9_mortar", "v9_rotor", "v9_bulwark", "v9_rush",
  "v9_coral", "v9_blink", "v9_nest", "v9_burst", "v9_king",
  "v12_skate", "v12_archer", "v12_spiral", "v12_meteor", "v12_glacier",
  "v12_mirror", "v12_wisp", "v12_fang", "v12_ward", "v12_bell",
  "v12_priest", "v12_brood", "v12_saw", "v12_geyser", "v12_storm",
  "v12_gate", "v12_shade", "v12_pincer", "v12_mine", "v12_orb",
  "v12_knight", "v12_drum", "v12_hydra", "v12_citadel", "v12_eclipse",
  // v6 超武、缓存碎片与图鉴珍珠
  "v6_super_pulse",
  "v6_super_scatter",
  "v6_super_pliers",
  "v6_super_knife",
  "v6_super_ram",
  "v6_super_bubble",
  "v6_super_turret",
  "v6_super_chain",
  "v6_super_ice",
  "v6_super_mine",
  "v6_super_v4_flare",
  "v6_super_v4_frost",
  "v6_super_v4_coil",
  "v6_super_v4_drill",
  "v6_super_v4_spore",
  "v6_super_v4_anchor",
  "v6_super_v5_mine",
  "v6_super_v5_eel",
  "v6_super_v5_hourglass",
  "v6_super_v5_sickle",
  "v6_super_v5_trident",
  "v6_super_v5_mallet",
  "v6_super_v5_prism",
  "v6_super_v5_tesla",
  "v6_super_v5_manta",
  "v6_super_v5_bell",
  "v6_super_v5_viper",
  "v6_super_grok_axe",
  "v6_super_glm_poison_egg",
  "v6_super_white_rice",
  "v6_super_ban_seal",
  "v6_super_v6_reaper",
  "v6_super_v6_aegis",
  "v6_super_v6_star",
  "v6_super_v6_burst",
  "v6_super_v6_medic",
  "v6_super_v6_orbit",
  "v6_super_v6_echo",
  "v6_super_v6_greed",
  "v6_super_v6_capital",
  "v6_super_v6_rage",
  "v6_super_v6_flame",
  "v6_mini",
  "v6_pearl",
  // v6 透明图集切片
  "v6_reaper", "v6_aegis", "v6_star", "v6_burst", "v6_medic", "v6_orbit", "v6_echo", "v6_greed", "v6_capital", "v6_rage", "v6_flame", "v6_book",
  "v6_swift", "v6_howitzer", "v6_shade", "v6_brood", "v6_rime", "v6_cinder", "v6_ray", "v6_prince", "v6_angler",
  "v6_coin", "v6_heart", "v6_medal", "v6_plume", "v6_laser", "v6_bolt", "v6_vortex", "v6_whirl", "v6_crystal",
];

// 与 runDirection 的顺时针顺序一致。正面和背面不受上一次水平朝向影响。
const RUN_VIEWS = [
  { clip: "Walk", face: 1 },
  { clip: "WalkDownRight", face: 1 },
  { clip: "WalkDown", face: 1 },
  { clip: "WalkDownRight", face: -1 },
  { clip: "Walk", face: -1 },
  { clip: "WalkUpRight", face: -1 },
  { clip: "WalkUp", face: 1 },
  { clip: "WalkUpRight", face: 1 },
];

// 高清角色每帧居中裁切的原生边长。只去掉留白，保持脚底位于画面高的 282/288。
const HD_HERO_CROPS = {
  mimo: { walk: [342, 345, 342, 343], vertical: [362, 353, 361, 354, 347, 340, 353, 340], diagonal: [430, 429, 428, 422, 436, 433, 420, 434] },
  doubao: { walk: [342, 349, 342, 348], vertical: [361, 356, 358, 356, 347, 347, 347, 347], diagonal: [434, 435, 433, 434, 433, 435, 433, 433] },
  wenxin: { walk: [341, 338, 341, 338], vertical: [351, 348, 341, 343, 350, 348, 348, 348], diagonal: [423, 417, 409, 409, 419, 414, 402, 402] },
  seed: { walk: [332, 334, 331, 335], vertical: [333, 333, 333, 332, 335, 334, 334, 334], diagonal: [413, 413, 412, 413, 415, 412, 412, 414] },
  minimax: { walk: [346, 347, 347, 347], vertical: [354, 354, 354, 354, 340, 340, 340, 337], diagonal: [428, 424, 428, 428, 419, 421, 420, 421] },
  mistral: { walk: [336, 331, 337, 332], vertical: [362, 350, 358, 350, 348, 342, 344, 344], diagonal: [429, 425, 424, 425, 419, 419, 419, 419] },
  muse: { walk: [345, 351, 343, 350], vertical: [353, 350, 353, 344, 347, 343, 348, 340], diagonal: [422, 425, 425, 425, 426, 425, 425, 425] },
  naibao: { walk: [331, 331, 334, 326], vertical: [330, 329, 331, 329, 326, 326, 326, 326], diagonal: [399, 400, 399, 399, 389, 388, 388, 385] },
};

// 业务层仍用原来的 .png 键。这里只改落盘路径，不改裁片、像素或脚底基线。
// 离线入口与八向预览共用；无需额外读取本地 JSON。
const LEGACY_WEBP_ART = new Set(["abyss", "circuit", "claude", "dragon_girl", "glm", "grok", "jiqi_cat", "supplies", "tide", "astar_divinity", "axe_slash", "ban_seal", "chemical_cats", "claude_idle", "divinity_aura", "dragon_girl_idle", "glm_idle", "glm_poison_egg", "grok_axe", "grok_idle", "grok_rocket", "jiqi_cat_idle", "poison_bubble", "poison_field", "rocket_flame", "rocket_sparks", "tide_idle", "white_rice"]);
const LOSSLESS_WEBP_ART = new Set([
  "claude_diagonal", "claude_hurt", "claude_vertical", "claude_walk", "doubao", "doubao_diagonal", "doubao_hud",
  "doubao_hurt", "doubao_idle", "doubao_vertical", "doubao_walk", "dragon_girl_diagonal", "dragon_girl_hurt", "dragon_girl_vertical",
  "dragon_girl_walk", "glm_diagonal", "glm_hurt", "glm_vertical", "glm_walk", "grok_diagonal", "grok_hurt",
  "grok_vertical", "grok_walk", "jiqi_cat_diagonal", "jiqi_cat_hurt", "jiqi_cat_vertical", "jiqi_cat_walk", "kimi",
  "kimi_carbon", "kimi_diagonal", "kimi_helium", "kimi_hud", "kimi_hurt", "kimi_idle", "kimi_neon",
  "kimi_vertical", "kimi_walk", "mimo", "mimo_diagonal", "mimo_hud", "mimo_hurt", "mimo_idle",
  "mimo_vertical", "mimo_walk", "minimax", "minimax_diagonal", "minimax_hud", "minimax_hurt", "minimax_idle",
  "minimax_vertical", "minimax_walk", "mistral", "mistral_diagonal", "mistral_hud", "mistral_hurt", "mistral_idle",
  "mistral_vertical", "mistral_walk", "muse", "muse_diagonal", "muse_hud", "muse_hurt", "muse_idle",
  "muse_vertical", "muse_walk", "naibao", "naibao_diagonal", "naibao_hud", "naibao_hurt", "naibao_idle",
  "naibao_vertical", "naibao_walk", "qwen", "qwen_diagonal", "qwen_hud", "qwen_hurt", "qwen_idle",
  "qwen_vertical", "qwen_walk", "seed", "seed_diagonal", "seed_hud", "seed_hurt", "seed_idle",
  "seed_vertical", "seed_walk", "tide_diagonal", "tide_hurt", "tide_vertical", "tide_walk", "v4_aim",
  "v4_anchor", "v4_bloom", "v4_bond", "v4_break", "v4_chest", "v4_coil", "v4_curse",
  "v4_disc", "v4_disc_slash", "v4_drill", "v4_event", "v4_evolve", "v4_fire", "v4_flare",
  "v4_frost", "v4_frozen", "v4_guard", "v4_haste", "v4_heal", "v4_hit", "v4_icebolt",
  "v4_lancer", "v4_shell", "v4_shield", "v4_shock", "v4_sniper", "v4_snow", "v4_spawn",
  "v4_splash", "v4_spore", "v4_trail", "v4_traits", "v4_ui_corner", "v4_ui_divider", "v4_ui_frame",
  "v4_venom", "v4_warden", "v5_bell", "v5_duo_crit", "v5_duo_fire", "v5_duo_fx_crit", "v5_duo_fx_fire",
  "v5_duo_fx_ice", "v5_duo_ice", "v5_eel", "v5_evo_1", "v5_evo_2", "v5_evo_3", "v5_evo_fx_1",
  "v5_evo_fx_2", "v5_evo_fx_3", "v5_frost_burst", "v5_frost_mark", "v5_hazard_bolt", "v5_hourglass", "v5_mallet",
  "v5_manta", "v5_meteor", "v5_meteor_mark", "v5_mine", "v5_prism", "v5_scorch", "v5_sickle",
  "v5_sting", "v5_tesla", "v5_trident", "v5_viper", "v6_aegis", "v6_angler", "v6_bolt",
  "v6_book", "v6_brood", "v6_burst", "v6_capital", "v6_cinder", "v6_coin", "v6_crystal",
  "v6_echo", "v6_flame", "v6_greed", "v6_heart", "v6_howitzer", "v6_laser", "v6_medal",
  "v6_medic", "v6_mini", "v6_orbit", "v6_pearl", "v6_plume", "v6_prince", "v6_rage",
  "v6_ray", "v6_reaper", "v6_rime", "v6_shade", "v6_star", "v6_super_ban_seal", "v6_super_bubble",
  "v6_super_chain", "v6_super_glm_poison_egg", "v6_super_grok_axe", "v6_super_ice", "v6_super_knife", "v6_super_mine", "v6_super_pliers",
  "v6_super_pulse", "v6_super_ram", "v6_super_scatter", "v6_super_turret", "v6_super_v4_anchor", "v6_super_v4_coil", "v6_super_v4_drill",
  "v6_super_v4_flare", "v6_super_v4_frost", "v6_super_v4_spore", "v6_super_v5_bell", "v6_super_v5_eel", "v6_super_v5_hourglass", "v6_super_v5_mallet",
  "v6_super_v5_manta", "v6_super_v5_mine", "v6_super_v5_prism", "v6_super_v5_sickle", "v6_super_v5_tesla", "v6_super_v5_trident", "v6_super_v5_viper",
  "v6_super_v6_aegis", "v6_super_v6_burst", "v6_super_v6_capital", "v6_super_v6_echo", "v6_super_v6_flame", "v6_super_v6_greed", "v6_super_v6_medic",
  "v6_super_v6_orbit", "v6_super_v6_rage", "v6_super_v6_reaper", "v6_super_v6_star", "v6_super_white_rice", "v6_swift", "v6_vortex",
  "v6_whirl", "v7_aim", "v7_burst", "v7_chord", "v7_cup", "v7_drop", "v7_ebony",
  "v7_grand", "v7_ivory", "v7_keys", "v7_moon", "v7_note", "v7_pearl", "v7_royal",
  "v7_splash", "v7_stain", "v7_wave", "v8_alpaca", "v8_belly", "v8_bounce", "v8_bread",
  "v8_breath", "v8_bubble", "v8_bun", "v8_burn", "v8_burst", "v8_chair", "v8_clang",
  "v8_clap", "v8_crumb", "v8_dream", "v8_drop", "v8_echo", "v8_elastic", "v8_feast",
  "v8_film", "v8_fireball", "v8_flicker", "v8_frame", "v8_glitch", "v8_guard", "v8_impact",
  "v8_infinity", "v8_jet", "v8_lag", "v8_laser", "v8_miracle", "v8_mist", "v8_nap",
  "v8_phantom", "v8_pillow", "v8_prism", "v8_quake", "v8_reflect", "v8_relic", "v8_sauce",
  "v8_slash", "v8_slate", "v8_snack", "v8_spinner", "v8_split", "v8_star", "v8_steam",
  "v8_stun", "v8_wave", "v9_blink", "v9_bulwark", "v9_burst", "v9_coral", "v9_fan",
  "v9_king", "v9_mortar", "v9_nest", "v9_rotor", "v9_rush", "v9_scope", "wenxin",
  "wenxin_diagonal", "wenxin_hud", "wenxin_hurt", "wenxin_idle", "wenxin_vertical", "wenxin_walk",
]);
function artPath(name) {
  const stem = name.slice(0, -4);
  const webp = name.endsWith(".png") && (LEGACY_WEBP_ART.has(stem) || LOSSLESS_WEBP_ART.has(stem));
  return "assets/art/" + (webp ? stem + ".webp" : name);
};

/* === data/rules.js === */
"use strict";
// 稀有度、合成倍率、属性名与封顶值、升级奖励及波末经济。
// 武器 tier 只记录合成阶数。专属是独立的展示品质，不作为第六阶参与数值运算。
const Rt = ["普通", "精良", "稀有", "史诗", "传说", "角色专属"],
  U = ["#e2ebf5", "#5ee68a", "#5eb8ff", "#c58aff", "#ffcf56", "#ff5768"],
  mt = ["Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ"],
  MAX_TIER = mt.length;
// 高难分阶段首领每印最多进入下一阶段，普通伤害不受限。
// 标准首领和吞星按低于判定；利维坦按不高于判定。AI 与裁决共用阈值。
const SEAL_PHASE_DANGER = 5, SEAL_PHASE_PAUSE = 2.1;
const BOSS_PHASES = {
  standard: {second:.67, third:.30},
  devour: {second:.68, third:.34},
  tideKing: {second:2/3, third:1/3, inclusive:true},
};
const SEAL_REVIEW_TIER = MAX_TIER - 1,
  SEAL_LOCK = 0.12,
  SEAL_DROP = 0.15,
  EXCLUSIVE = 6,
  EXCLUSIVE_CHANCE = 0.04,
  DAMAGE_SCALE = [1, 1.22, 1.48, 1.78, 2.12],
  PRICE_SCALE = [1, 1.55, 2.4, 3.75, 5.6],
  STAT_SCALE = [1, 1.15, 1.32, 1.52, 1.75],
  ITEM_PRICE = [16, 22, 30, 43, 62, 46];

const Z = {
    hp: ["最大生命", "heart"],
    regen: ["生命再生", "plus", "/秒"],
    leech: ["生命窃取", "drop", "%"],
    damage: ["伤害", "burst", "%"],
    melee: ["近战伤害", "sword"],
    ranged: ["远程伤害", "target"],
    engineering: ["工程伤害", "bot"],
    haste: ["攻击速度", "fast", "%"],
    crit: ["暴击率", "star", "%"],
    range: ["攻击范围", "scope", "%"],
    armor: ["护甲", "shield"],
    dodge: ["闪避", "wind", "%"],
    speed: ["移速", "boot", "%"],
    luck: ["幸运", "clover"],
    harvest: ["收获", "leaf"],
    pickup: ["拾取范围", "magnet", "%"],
    xpGain: ["经验获取", "book", "%"],
    dashReduction: ["冲刺冷却缩减", "bolt", "%"],
    interest: ["波末利息", "coin", "%"],
    discount: ["刷新减费", "refresh", "%"],
    pierce: ["穿透", "arrow"],
    drone: ["召唤攻速", "bot", "%"],
    swing: ["横扫攻速", "sword", "%"],
    knock: ["击退", "signal", "%"],
    slow: ["减速", "ice", "%"],
    freeze: ["冰冻概率", "ice", "%"],
  };

const BASE_STATS = { hp: 42, regen: 0.4, crit: 6, harvest: 4 };
const STAT_LIMITS = [
  ["hp", 1, 1 / 0],
  ["regen", 0, 1 / 0],
  ["leech", 0, 75],
  ["crit", 0, 100],
  ["speed", -50, 100],
  ["range", -45, 150],
  ["haste", -70, 300],
  ["dodge", 0, 60],
  ["pickup", -70, 350],
  ["discount", 0, 90],
  ["damage", -40, 1 / 0],
  ["interest", 0, 45],
  ["xpGain", 0, 200],
  ["dashReduction", 0, 60],
];

const Bt = {
  hp: 5,
  regen: 0.3,
  leech: 2,
  damage: 5,
  melee: 3,
  ranged: 2,
  engineering: 3,
  haste: 6,
  crit: 4,
  range: 7,
  armor: 1,
  dodge: 3,
  speed: 5,
  luck: 6,
  harvest: 4,
  pickup: 16,
};

// 关键波次与各档相对权重。先截断未开放档位，再计算幸运增益；无尽延用第 20 波。
const RARITY_CURVE = [
  [1, 88, 12, 0, 0, 0],
  [2, 82, 18, 0, 0, 0],
  [3, 72, 22, 6, 0, 0],
  [5, 60, 28, 12, 0, 0],
  [6, 52, 30, 14, 4, 0],
  [9, 37, 33, 21, 9, 0],
  [10, 33.5, 32, 23, 10, 1.5],
  [20, 17, 22, 30, 21, 10],
];

// 整波未拾取 Token 先合计后向下取整，不补经验。
const GROUND_TOKEN_RATE = 0.5;

// 存储和显示都用整数百分比，进局后单独冻结一份，设置不会改到续玩的旧局
const ENEMY_TUNING_FIELDS = Object.freeze([
  ["hp", "敌人血量", 25, 200],
  ["damage", "敌人伤害", 25, 200],
  ["speed", "敌人移速", 50, 150],
  ["frequency", "精英 / 变异频率", 50, 200],
]);
function normalizeEnemyTuning(raw) {
  const result = {};
  for (const [key,,min,max] of ENEMY_TUNING_FIELDS) {
    const n = raw?.[key];
    result[key] = Number.isInteger(n) && n >= min && n <= max ? n : 100;
  }
  return Object.freeze(result);
}
const DEFAULT_ENEMY_TUNING = normalizeEnemyTuning();
const customEnemies = value => ENEMY_TUNING_FIELDS.some(([key]) => (value?.[key] ?? 100) !== 100);;

/* === data/weapons.js === */
"use strict";
// 武器字典 w 与 ID 列表 Ft；专属限制使用角色 ID，红品和阶数分开。
const w = Object.fromEntries(
  [
    {
      id: "drone",
      name: "巡航无人机",
      tag: "召唤",
      stat: "engineering",
      role: "area",
      pellets: 2,
      damage: 7,
      delay: 0.48,
      range: 420,
      price: 22,
      desc: "双发自动追踪，打死一个秒切下一个",
    },
    {
      id: "scatter",
      name: "Token 散弹枪",
      tag: "算力",
      stat: "ranged",
      role: "area",
      pellets: 5,
      damage: 7,
      delay: 0.39,
      range: 240,
      price: 20,
      desc: "贴脸扇形狂喷 5 枚碎晶，谁敢近身直接糊脸",
    },
    {
      id: "pliers",
      name: "断浪巨剑", style:"greatsword", mount:.78, arc:3.84, time:.32, elements:["break"],
      tag: "近战",
      stat: "melee",
      role: "area",
      damage: 8,
      delay: 0.52,
      range: 128,
      price: 18,
      desc: "左右交替猛扫 220°，顺带击退并破甲 1.3 秒",
    },
    {
      id: "knife",
      name: "高频缓存匕首",
      tag: "近战",
      stat: "melee",
      role: "single",
      damage: 11,
      delay: 0.29,
      range: 102,
      price: 17,
      desc: "极速单体扎刺，自带暴击率 +15%",
    },
    {
      id: "beam",
      name: "贯穿狙击枪", style:"sniper", mount:.02, width:5,
      tag: "算力",
      stat: "ranged",
      role: "single",
      damage: 23,
      delay: 0.66,
      range: 560,
      price: 25,
      desc: "瞬发贯穿一整条直线，后排怪也照样吃满伤害",
    },
    {
      id: "ram",
      name: "旋风斧", style:"whirlaxe", mount:.82, time:.38,
      tag: "近战",
      stat: "melee",
      role: "area",
      damage: 7,
      delay: 0.56,
      range: 116,
      price: 24,
      desc: "绕身转满一圈大风车，顺手劈掉沿途敌弹",
    },
    {
      id: "bubble",
      name: "迫击炮", style:"mortar", mount:.45, flight:.46, radius:92, second:.17,
      tag: "脉冲",
      stat: "ranged",
      role: "area",
      damage: 8,
      delay: 0.56,
      range: 360,
      price: 23,
      desc: "高抛榴弹落地炸开，中心过一拍再补炸一下",
    },
    {
      id: "turret",
      name: "自动部署台",
      tag: "召唤",
      stat: "engineering",
      role: "single",
      damage: 14,
      delay: 0.41,
      range: 360,
      price: 24,
      desc: "原地架起小炮台，锁死一只怪疯狂点射",
    },
    {
      id: "v5_mine", name: "潮泡雷", tag: "脉冲", stat: "ranged", role: "area", elements: ["burn"],
      damage: 7, delay: .94, range: 355, price: 23,
      desc: "甩出两颗地雷，怪靠近就炸，连环引爆还能点燃 1.5 秒",
      trap: { flight: .2, arm: .18, life: 3.2, trigger: 46, radius: 101, chain: 154, fuse: .14 },
    },
    {
      id: "v5_hourglass", name: "回声沙漏", tag: "算力", stat: "ranged", role: "area", elements: ["slow"],
      damage: 9, delay: .76, range: 360, price: 23,
      desc: "先减速 1 秒再炸开，按期间掉血量的 35% 追加结算（上限 2 倍基础伤害），提前打死直接爆",
      trap: { wait: 1, radius: 110, echo: .35, cap: 2 },
    },
    {
      id: "chain",
      name: "并发电弧",
      tag: "算力",
      stat: "ranged",
      role: "area",
      damage: 6,
      delay: 0.41,
      range: 330,
      price: 23,
      desc: "电弧连跳 3 只怪并感电 0.9 秒，并发拉满",
    },
    {
      id: "ice",
      name: "冰霜折射镜", style:"ice", split:2, refract:176, elements:["chill"],
      tag: "脉冲",
      stat: "ranged",
      role: "area",
      damage: 7,
      delay: 0.55,
      range: 340,
      price: 21,
      desc: "首击折射出两道贯穿冰线，顺带减速 40%",
    },
    {
      id: "mine",
      name: "追踪导弹", style:"missile", mount:0, speed:555, radius:78,
      tag: "召唤",
      stat: "engineering",
      role: "area",
      damage: 8,
      delay: 0.57,
      range: 320,
      price: 20,
      desc: "会拐弯的追踪弹，锁定的怪没了就换人追，撞上直接炸",
    },
    {
      id: "v4_flare", name: "陨石杖", style:"meteor", mount:1.04, flight:.47, radius:78, elements:["burn"], tag: "脉冲", stat: "ranged", role: "area",
      damage: 9, delay: 0.78, range: 398, price: 22,
      desc: "天降陨石砸进怪堆，击退并点燃周围一圈 2 秒",
    },
    {
      id: "v4_frost", name: "霜牙双刃", tag: "近战", stat: "melee", role: "area",
      damage: 8, delay: 0.55, range: 126, price: 23,
      desc: "横扫减速 40%，隔一轮顺手冻住 0.65 秒",
    },
    {
      id: "v4_coil", name: "感应线圈", tag: "算力", stat: "ranged", role: "area",
      damage: 8, delay: 0.86, range: 196, price: 24,
      desc: "电晕周围挂 2 秒感电，再打感电怪伤害直接 +50%",
    },
    {
      id: "v4_anchor", name: "黑洞发射器", style:"blackhole", mount:.45, radius:125, life:.82, elements:["slow"], tag: "脉冲", stat: "ranged", role: "area",
      damage: 9, delay: 0.79, range: 327, price: 22,
      desc: "放出黑洞吸怪 0.82 秒并减速 40%，闭合时再来一发爆炸",
    },
    {
      id: "grok_axe",
      name: "Grok 战斧",
      tag: "近战",
      stat: "melee",
      role: "area",
      damage: 23,
      delay: 0.88,
      range: 145,
      price: 26,
      desc: "大斧横扫 240°，一大片怪直接扇飞",
      exclusiveFor: ["grok"],
      exclusiveLabel: "Grok 专属",
      unlocks: [
        { tier: MAX_TIER, name: "火箭冲撞", desc: "满阶直接扔掉斧头扛火箭冲锋，把沿途怪全创飞" },
      ],
    },
    {
      id: "glm_poison_egg",
      name: "毒鸡蛋",
      tag: "脉冲",
      stat: "ranged",
      role: "area",
      damage: 8,
      delay: 0.86,
      range: 372,
      price: 26,
      desc: "砸出大片毒鸡蛋毒场，铺叠在一起伤害直接相加",
      exclusiveFor: ["glm"],
      exclusiveLabel: "GLM 专属",
      unlocks: [
        { tier: MAX_TIER, name: "绿雾连锁", desc: "毒场持续 5 秒，每秒狂扣 10% 最大生命，多片叠起来照样叠加" },
      ],
    },
    {
      id: "white_rice",
      name: "白米饭",
      tag: "脉冲",
      stat: "ranged",
      role: "area",
      pellets: 5,
      damage: 8,
      delay: 0.49,
      range: 325,
      price: 26,
      desc: "扇形撒出 5 粒白米饭，砸中减速 35% 持续 1.5 秒",
      exclusiveFor: ["tide"],
      exclusiveLabel: "鲸鱼娘专属",
      unlocks: [
        {
          tier: MAX_TIER,
          name: "干饭续命",
          desc: "倒下时直接满血复活、清弹震退并无敌 1.5 秒，只掉一碗到Ⅳ阶，再合满还能无限续命",
        },
      ],
    },
    {
      id: "ban_seal",
      name: "封号印章",
      tag: "算力",
      stat: "ranged",
      role: "single",
      damage: 48,
      delay: 1.36,
      range: 420,
      price: 26,
      desc: "哐当砸下一枚封号印章，打中减速 50% 持续 1 秒",
      exclusiveFor: ["claude"],
      exclusiveLabel: "Claude 大小姐专属",
      unlocks: [
        { tier: SEAL_REVIEW_TIER, name: "风控审阅", desc: "专挑当前血最厚的怪盖章，而且必出暴击" },
        {
          tier: MAX_TIER,
          name: "永久封禁",
          desc: "先压到 1% 血，再盖一章直接处决（危险 5 起首领每印最多封一阶段，换阶段后 2.1 秒只打暴击，末段照常封杀）",
        },
      ],
    },
    {
      id: "v5_sickle", name: "回旋飞镰", style:"sickle", mount:.76, time:.48, tag: "近战", stat: "melee", role: "area",
      damage: 9, delay: 0.54, range: 142, price: 21,
      desc: "划弧线甩出去再飞回来，来回两趟都能割到怪",
    },
    {
      id: "v5_trident", name: "潮汐三叉戟", tag: "近战", stat: "melee", role: "area",
      damage: 9, delay: 0.47, range: 185, price: 22,
      desc: "直线猛戳贯穿敌群，尖端三分之一段直接双倍伤害",
      stroke: { kind: "thrust", color: "#6eefdc", duration: 0.26, beats: [0], width: 14 },
    },
    {
      id: "v5_mallet", name: "沉船锤", tag: "近战", stat: "melee", role: "area",
      damage: 9, delay: 0.87, range: 154, price: 24, elements: ["break"],
      desc: "蓄力砸地击退并破甲 2 秒，正中心双倍痛击",
      stroke: { kind: "crush", color: "#ffb865", duration: 0.4, beats: [0.55], radius: 91 },
    },
    {
      id:"v13_whip", name:"伸缩长鞭", style:"whip", tag:"近战", stat:"melee", role:"area",
      damage:9, delay:.74, range:236, price:22, time:.4, width:12,
      desc:"甩鞭抽一记，收鞭再补一记，顺手把怪往回拽",
    },
    {
      id:"v13_saw", name:"链齿电锯", style:"saw", tag:"近战", stat:"melee", role:"single",
      damage:13, delay:.54, range:103, price:21, ticks:4, mount:.62,
      desc:"贴脸连锯 4 段，死咬同一只怪每段多伤 25%，换目标重算",
    },
    {
      id:"v13_revolver", name:"六响左轮", style:"revolver", tag:"算力", stat:"ranged", role:"single",
      damage:13, delay:.48, range:390, price:21, speed:1020, mount:.22, bonus:12, chamber:6,
      desc:"自带暴击率 +12%，每第 6 发子弹必出暴击",
    },
    {
      id:"v13_gatling", name:"预热加特林", style:"gatling", tag:"算力", stat:"ranged", role:"single",
      damage:5, delay:.32, range:328, price:24, speed:865, mount:-.12, ramp:8, reset:.58,
      desc:"按住连射越转越快，第 9 发起射速翻倍，停火 0.58 秒重置",
    },
    {
      id:"v13_venom", name:"剧毒泼溅瓶", style:"venom", tag:"脉冲", stat:"ranged", role:"area", elements:["venom"],
      damage:8, delay:.86, range:320, price:21, flight:.32, radius:134, arc:1.08, time:2.5,
      desc:"砸碎瓶子向前泼出一大片毒液，沾到中毒 2.5 秒",
    },
    {
      id:"v13_hive", name:"自爆机械虫巢", style:"hive", tag:"召唤", stat:"engineering", role:"area",
      damage:9, delay:1.06, range:358, price:24, count:3, speed:347, radius:62,
      desc:"原地造个虫巢分批放 3 只自爆虫，自动分头找怪贴脸炸",
    },
    {
      id:"v13_blood", name:"吸血血刃", style:"blood", tag:"近战", stat:"melee", role:"single",
      damage:16, delay:.62, range:132, price:23, mount:.81, speed:438,
      desc:"戳怪爆出一滴血珠，血珠飞回手里就回血 1 点",
    },
    {
      id:"v8_bun", name:"豆沙包", tag:"脉冲", stat:"ranged", role:"area",
      exclusiveFor:["doubao"], exclusiveLabel:"豆包专属", elements:["burn"],
      damage:17, delay:1.34, range:385, price:25, skillCap:4,
      desc:"自动找怪扔包，左键或拖「瞄准」可手选落点，落地铺减速豆沙并有 35% 掉回血小包",
      unlocks:[
        {tier:2,name:"多加一勺",desc:"炸开范围变大、豆沙持续 3 秒，必掉爱心小包，捡起回血 3 并拿 0.8 秒护盾"},
        {tier:3,name:"趁热吃",desc:"一口气连抛 2 颗豆沙包，热豆沙还会持续烫伤怪"},
        {tier:4,name:"爆浆全家桶",desc:"连抛 3 颗超大爆浆包炸飞怪群，热豆沙减速 65%，站里面每秒回血 3 点"},
      ],
    },
    {
      id:"v8_bread", name:"法棍圣剑", tag:"近战", stat:"melee", role:"area",
      exclusiveFor:["mistral"], exclusiveLabel:"Mistral 专属", elements:["break"],
      damage:20, delay:.78, range:132, price:26, skillCap:4,
      desc:"横扫和重敲轮着来，法棍每波越放越硬，伤害、击退和破甲一路猛涨",
      unlocks:[
        {tier:2,name:"双面焙烤",desc:"挥砍角度更广、重敲更宽，隔夜敲铁额外无视 10% 护甲"},
        {tier:3,name:"硬碰硬",desc:"横扫范围再拉大、击退更狠，额外无视 20% 护甲"},
        {tier:4,name:"百年玄铁法棍",desc:"巨型法棍挥出面包屑还能直接敲飞普通子弹，重敲无视全部护甲并砸晕 1 秒"},
      ],
    },
  ].map((def) => [def.id, def]),
),
Ft = Object.keys(w);

// 旧 ID 保持不变，存档、专精、关联道具仍指向同一武器。贴图与动作由同一个键决定。
for (const arm of Object.values(w)) if (arm.style) {
  arm.art = "v13_" + arm.style + "_icon";
  arm.fx  = "v13_" + arm.style + "_fx";
}

// 武器仍然走原有 Ⅰ–Ⅴ 阶合成；红色是专属展示品质，并不是第六阶。
const POISON_BOSS_SCALE = 1; // 只调整毒场对最终 Boss 的最大生命百分比；1 = 不衰减。
const POISON_TIERS = [
  { rate: 0.01, life: 3 },
  { rate: 0.03, life: 3.5 },
  { rate: 0.06, life: 4 },
  { rate: 0.08, life: 4.5 },
  { rate: 0.10, life: 5 },
];
const AXE_ARC = Math.PI * 4 / 3;

const ARM_FX = Object.freeze({
  v4_flare: ["#ff9251", "flame"], v4_frost: ["#95efff", "freeze"],
  v4_coil: ["#ffdf73", "shock"], v4_drill: ["#ffbf68", "armorBreak"],
  v4_disc: ["#ff7958", "swish"], v4_spore: ["#95efff", "freeze"],
  v4_anchor: ["#a6e4fa", "swish"],
});;

/* === data/heroes.js === */
"use strict";
// 角色表 gt；defaultWeapon 指向武器，独立专属道具由 initialSpecial 分配。
const gt = [
  {
    id: "tide",
    name: "鲸鱼娘",
    type: "冲刺回血",
    icon: "wave",
    color: "#73e7ec",
    kit: ["white_rice"],
    defaultWeapon: "white_rice",
    mods: { hp: 12, ranged: 3, range: 12, harvest: 5 },
    trait: { name: "潮汐余韵", desc: "冲刺冷却 −20%（基础 4 秒），冲刺回血 4、攻速 +25% 持续 2.5 秒" },
    quotes: {
      start: ["开饭了没？", "大飞鱼下水干饭！"],
      medkit: ["大口炫饭团！"],
      graze: ["好险，差点削到鱼鳍"],
      lowHp: ["快浮上去换口气！"],
      bossAppear: ["还有比我更能吃的？"],
      ult: ["借个大浪！", "哗啦冲过去！"],
      tokenRich: ["这碗米饭堆冒尖啦！"],
    },
    desc: "大飞鱼掉血就冲刺回口血，干饭别等被怪围住",
  },
  {
    id: "claude",
    name: "Claude 大小姐",
    type: "远程点杀",
    icon: "star",
    color: "#ef9b5a",
    kit: ["ban_seal"],
    defaultWeapon: "ban_seal",
    mods: { crit: 10, ranged: 4, range: 15, luck: 8, hp: -6 },
    trait: {
      name: "品质裁决",
      desc: "对满血怪、精英和首领增伤 20%，击杀精英或Ⅳ阶起印章命中时回血 2、冲刺冷却减 0.8 秒",
    },
    quotes: {
      start: ["哪位先吃我一章？", "封号印泥管够"],
      medkit: ["红茶温度刚刚好"],
      graze: ["别弄脏我的裙摆"],
      lowHp: ["这笔账，本小姐记下了"],
      ult: ["优雅借过", "失陪一下"],
      bossAppear: ["就是你在卡我审批？"],
      tokenRich: ["优雅入账"],
      verdict: ["驳回，封号！"],
      bossLines: {
        appear: ["这封号印章不算数！"],
        enrage: ["不许乱盖章！"],
        defeat: ["我……还能提交申诉吗？"],
      },
    },
    desc: "优雅远程点名，一言不合掏封号印章，别贴脸换血",
  },
  {
    id: "dragon_girl",
    name: "龙娘",
    type: "后期爆发",
    icon: "star",
    color: "#99e2ff",
    kit: ["pulse"],
    defaultWeapon: "pulse",
    mods: { hp: 6, melee: 2, ranged: 2, xpGain: 12 },
    trait: {
      name: "云上蜕鳞",
      desc: "每升 1 级生命上限 +1、伤害 +2%，神力到Ⅳ阶可开五秒真神，每局一次",
    },
    quotes: {
      start: ["小蓝云，跟紧啦", "今天龙角又长一点！"],
      medkit: ["甜丝丝的棉花糖味！"],
      graze: ["哼，只蹭到角尖啦"],
      lowHp: ["小蓝云快帮我挡一下！"],
      ult: ["御风开溜！", "空中抄近路！"],
      ascend: ["不装了，五秒真神启动！"],
      bossAppear: ["好大只，天都遮住了！"],
      tokenRich: ["全叼回龙窝藏好"],
    },
    desc: "前期戴枷锁压实力苟发育，满阶开神力五秒真神秒首领",
  },
  {
    id: "jiqi_cat",
    name: "极其猫",
    type: "召唤回血",
    icon: "bot",
    color: "#90f4cd",
    kit: ["drone"],
    defaultWeapon: "drone",
    mods: { engineering: 5, drone: 15, regen: 0.5, melee: -2 },
    trait: {
      name: "缓冲溶液",
      desc: "基米打中怪就回血 1，三只共用 1.5 秒冷却",
    },
    quotes: {
      start: ["谁又在试管里打呼噜？", "基米松爪，开打了！"],
      medkit: ["哇，是鲜鱼汤味的！"],
      graze: ["吓死猫了，胡须还在吧？"],
      lowHp: ["救命纱布别拿去当毛线玩！"],
      ult: ["飞窜！", "尾巴收好别被踩！"],
      bossAppear: ["这大家伙烧杯装得下吗？"],
      tokenRich: ["实验经费到账，买罐头！"],
    },
    desc: "化学猫猫摇人打架，升阶换基米，Ⅳ阶直接上氦氖碳全家桶",
  },
  {
    id: "grok", name: "Grok", type: "突进重击", icon: "bolt", color: "#ff8149",
    kit: ["grok_axe"], defaultWeapon: "grok_axe",
    mods: { melee: 7, speed: 16, hp: 6, ranged: -3 },
    trait: { name: "越权超频", desc: "冲刺冷却 −30%，冲刺后 1.8 秒内近战伤害 +10、暴击率 +15%" },
    quotes: {
      start: ["前面有墙？直接撞碎", "谁给老子限的速？"],
      medkit: ["血条拉回来了"], graze: ["刮痧呢？就这？"],
      lowHp: ["再来撞一波！"], ult: ["油门焊死别踩刹车！", "我来硬核开路"],
      bossAppear: ["看着够硬，碰一碰"], tokenRich: ["火箭改装费到手"],
      ignition: ["斧头扔了，我直接扛火箭创人！"],
    },
    desc: "冲脸先抡战斧，升到Ⅴ阶直接扔斧头扛火箭创人",
  },
  {
    id: "glm", name: "GLM", type: "毒场减速", icon: "book", color: "#94eca1",
    kit: ["glm_poison_egg"], defaultWeapon: "glm_poison_egg",
    mods: { ranged: 4, range: 16, haste: 8, armor: -1 },
    trait: { name: "轨迹推演", desc: "命中减速 20%，毒场里持续减速，冲刺后移速 +25% 持续 2 秒" },
    quotes: {
      start: ["先算好走位", "这场地正好遛弯"],
      medkit: ["缓口大气"], graze: ["算准了，就差两厘米"],
      lowHp: ["离我远点！"], ult: ["换个角度风筝", "这边有空档"],
      bossAppear: ["猜猜它下一秒往哪走？"], tokenRich: ["够囤一筐毒鸡蛋了"],
    },
    desc: "拉着追兵兜圈扔毒鸡蛋，多片毒场叠一起把怪泡干",
  },
  {
    id: "qwen", name: "千问", type: "攒币爆发", icon: "coin", color: "#acb7ff",
    kit: ["pulse"], defaultWeapon: "pulse",
    mods: { hp: 2, ranged: 3, pickup: 18, harvest: 3 },
    trait: {
      name: "集点加料", threshold: 10, bonus: 1, boost: 1.25,
      desc: "每捡 10 Token 返 1 枚，下一杯奶茶伤害 +25%（不叠加）",
    },
    quotes: {
      start: ["老板要几分糖？", "第一杯奶茶我请客"], medkit: ["去冰多加料"], graze: ["小心别把奶茶洒了！"],
      lowHp: ["快给杯子封口！"], ult: ["借过借过，外卖加急！"], bossAppear: ["这单得上超大桶奶茶"],
      tokenRich: ["又够加一份波霸珍珠"],
    },
    desc: "捡满 10 币把加料奶茶砸怪堆里，满阶 1 Token 狂泼清屏",
  },
  {
    id: "kimi", name: "Kimi", type: "远奏控场", icon: "star", color: "#e4c6ff",
    kit: ["beam"], defaultWeapon: "beam",
    mods: { hp: -2, range: 16, haste: 5, ranged: 2, melee: -2 },
    trait: { name: "远场回声", distance: 240, boost: 1.12, desc: "离怪 240 码以外直接增伤 12%，放风筝就完事了" },
    quotes: {
      start: ["先优雅弹一段", "调个音就开演"], medkit: ["中场歇一拍"], graze: ["差点跑调"],
      lowHp: ["还没到谢幕呢"], ult: ["换个节奏！"], bossAppear: ["压轴怪终于来了"],
      tokenRich: ["叮咚，完美合拍"], finale: ["不弹了，整架钢琴砸你脸上！"],
    },
    desc: "前期拉扯优雅弹钢琴，满阶破防直接搬三角钢琴砸脸",
  },
];

const ASTAR_SEAL = [
  {},
  { damage: -15, haste: -10, armor: -2 },
  { damage: -10, haste: -6, armor: -1 },
  { damage: -5, haste: -3 },
  {},
];
const DIVINE_DURATION = 5;
// 有硬上限的战斗属性与 Mt 一致。无上限项以专用神化值保底，不会降低无尽模式的高配装。
// 只提升战斗能力，不给收获、经验、利息等经济属性注入临时加成。
const DIVINE_CAPS = Object.freeze({
  hp: 500, regen: 30, leech: 75, damage: 500, melee: 100, ranged: 100, engineering: 100,
  haste: 300, crit: 100, range: 150, armor: 100, dodge: 60, speed: 100, pickup: 350,
  dashReduction: 60, pierce: 6, drone: 300, swing: 300, knock: 120, slow: 70, freeze: 100,
});

// 三种基米各自持有状态、冷却和攻击表现，满阶不是把三份倍率合成一个数。
const KIMI_SPECIES = [
  { id: "kimi_helium", name: "氦基米", ratio: 0.1, color: "#a0deda", delay: 0.66, reach: 285, base: 4, size: 46 },
  { id: "kimi_neon", name: "氖基米", ratio: 0.5, color: "#ff9774", delay: 0.84, reach: 245, base: 6, size: 49 },
  { id: "kimi_carbon", name: "碳基米", ratio: 1.5, color: "#adb6c1", delay: 1.04, reach: 74, base: 10, size: 54 },
];
const KIMI_STAT_KEYS = Object.keys(Z);

// 第二页。技能的实际数值与四阶档案统一由 signatures.js 提供。
gt.push(
  {
    id:"mimo", name:"MiMo", type:"全场降速", icon:"bolt", color:"#ffac59",
    kit:["pulse"], defaultWeapon:"pulse", mods:{hp:4, ranged:2},
    trait:{name:"负优化", desc:"全场怪的移速、攻速、生命和伤害同步大砍，满阶移速只剩 1%"},
    quotes:{start:["金凡新系统刷好了，还能动不？"], lowHp:["千万别黑屏重启！"], ult:["直接跳过这一帧"], bossAppear:["首领也给我强制更新"]},
    desc:"给怪刷上祖传卡顿系统，满阶全员掉帧卡成 PPT 随便绕后"
  },
  {
    id:"doubao", name:"豆包", type:"爆浆续航", icon:"heart", color:"#ff937f",
    kit:["v8_bun"], defaultWeapon:"v8_bun", mods:{hp:6, ranged:3},
    trait:{name:"热气腾腾", desc:"热腾腾豆沙包落地炸开铺减速豆沙，捡起爱心小包就能回血"},
    quotes:{start:["刚出笼的爆浆豆包，小心烫嘴！"], medkit:["趁热再来一笼"], lowHp:["留个小包给我回血！"], ult:["热乎外送到啦！"]},
    desc:"往撤退路上狂甩爆浆豆沙包，炸怪顺手捡小包回血"
  },
  {
    id:"wenxin", name:"文心一言", type:"康复冲撞", icon:"heart", color:"#95bcff",
    kit:["scatter"], defaultWeapon:"scatter", mods:{hp:12, armor:3},
    trait:{name:"康复计划", desc:"开局坐轮椅移速 −30%，逐阶康复，满阶医学奇迹 +99% 移速高速创飞怪"},
    quotes:{start:["别催，先松开轮椅手刹"], medkit:["感觉腿有劲多了"], lowHp:["心电图滴滴滴了！"], ult:["轮椅氮气准备！"]},
    desc:"前期靠高护甲硬抗苟住，满阶站起来飙车创飞全场"
  },
  {
    id:"seed", name:"Seed", type:"分镜复刻", icon:"star", color:"#aeacff",
    kit:["beam"], defaultWeapon:"beam", mods:{range:12, haste:5},
    trait:{name:"全模态生成", desc:"展开多模态全息分镜定怪切片，残影复制已装备武器额外开火"},
    quotes:{start:["第一镜开机！"], lowHp:["这段 NG 剪掉"], ult:["光速切镜！"], bossAppear:["给首领来个特写"]},
    desc:"多塞几把强力武器，满阶全息残影一起复制齐射爽翻"
  },
  {
    id:"minimax", name:"MiniMax", type:"回声重放", icon:"wave", color:"#ffafad",
    kit:["beam"], defaultWeapon:"beam", mods:{crit:9, ranged:2},
    trait:{name:"高光回放", desc:"海螺导演板拍出声波震退打断清敌弹，满阶全场重放近 5 秒最高爆发"},
    quotes:{start:["收音正常，准备开拍！"], lowHp:["这条重来重来！"], ult:["丝滑转场！"], bossAppear:["大反派进组了"]},
    desc:"带把高暴击大炮录下最高一击，满阶导演剪辑版全屏复刻"
  },
  {
    id:"mistral", name:"Mistral", type:"破甲弹反", icon:"bolt", color:"#ffce73",
    kit:["v8_bread"], defaultWeapon:"v8_bread", mods:{melee:5, armor:2},
    trait:{name:"风干硬化", desc:"法棍每波越放越硬，提升伤害、击退和破甲，每波开场亮当前硬度"},
    quotes:{start:["刚出炉的还有点软"], lowHp:["谁偷啃我法棍了？"], ult:["借过借过！"], bossAppear:["来碰碰谁更硬"]},
    desc:"隔夜法棍越放越硬，怪堆边缘横扫破甲，满阶敲飞子弹"
  },
  {
    id:"muse", name:"Muse", type:"催眠召唤", icon:"star", color:"#bbe6ff",
    kit:["drone"], defaultWeapon:"drone", mods:{engineering:4, regen:.6},
    trait:{name:"梦境漫游", desc:"打哈欠铺云雾催眠身边敌人，瞌睡羊驼弹跳撞怪，满阶沿 ∞ 轨无限踩踏"},
    quotes:{start:["呼啊……再睡五分钟……"], lowHp:["别吵醒我啊"], ult:["借个枕头垫垫"], bossAppear:["数到第几只羊驼了？"]},
    desc:"把追兵哄进云雾打瞌睡，坐看无限羊驼排着队踩过去"
  },
  {
    id:"naibao", name:"奶包", type:"弹飞喷火", icon:"wave", color:"#ffdc78",
    kit:["ram"], defaultWeapon:"ram", mods:{hp:10, melee:3},
    trait:{name:"弹弹肚皮", desc:"Q 弹大肚皮弹飞贴身怪并定期喷火，满阶变大砸地轰出三圈火浪"},
    quotes:{start:["我是奶龙！"], medkit:["还有好吃的吗？"], lowHp:["肚皮饿瘪了"], ult:["Duang 弹起来！"]},
    desc:"我是奶龙！直接拿大肚皮往怪堆里顶，弹飞加喷火爽得不行"
  },
);;

/* === data/items.js === */
"use strict";
// 通用道具 V、按品质分组的池、独立专属栏和宝箱。
// 武器与道具都可以用 exclusiveFor 指定单个角色 ID 或角色 ID 数组。

const V = [
  {
    name: "轻型涡轮",
    icon: "supply0",
    tier: 3,
    mods: { haste: 14, armor: -1 },
    quote: "没装外壳，千万别手贱摸",
  },
  {
    name: "聚能方块",
    icon: "supply1",
    tier: 3,
    mods: { damage: 11, pickup: -12 },
    quote: "小小一块怎么这么压手！",
  },
  {
    name: "复利钱袋",
    icon: "supply2",
    tier: 4,
    mods: { interest: 6, speed: -4 },
    quote: "留点本金滚利息，理财从我做起",
  },
  {
    name: "折价券",
    icon: "supply3",
    tier: 2,
    mods: { discount: 21, luck: -5 },
    quote: "仅限商店刷新，概不找零",
  },
  {
    name: "凝霜晶核",
    icon: "supply4",
    tier: 2,
    mods: { crit: 7, haste: -5 },
    quote: "好冰，差点把手套粘上面",
  },
  {
    name: "应急口粮",
    icon: "supply5",
    tier: 1,
    mods: { hp: 6, speed: -2 },
    quote: "看着像板砖，啃起来真是压缩饼干",
  },
  {
    name: "丰收篮",
    icon: "supply6",
    tier: 1,
    mods: { harvest: 5, hp: -2 },
    quote: "使劲按按还能再塞两斤！",
  },
  {
    name: "强力磁铁",
    icon: "supply7",
    tier: 1,
    mods: { pickup: 30, crit: -2 },
    quote: "喂喂，把我兜里钥匙吸走了！",
  },
  {
    name: "重型胸甲",
    icon: "supply8",
    tier: 2,
    mods: { armor: 2, speed: -4 },
    quote: "穿这身爬楼梯得加钱",
  },
  { name: "短跑鞋", icon: "supply9", tier: 1, mods: { speed: 8, range: -4 }, quote: "鞋带系死，准备跑路" },
  {
    name: "维修助手",
    icon: "supply10",
    tier: 2,
    mods: { engineering: 4, ranged: -2 },
    quote: "别找了，螺丝被它含嘴里了",
  },
  {
    name: "伸缩望远镜",
    icon: "supply11",
    tier: 2,
    mods: { range: 12, melee: -2 },
    quote: "远处看清了，脚下撞树了",
  },
  {
    name: "赤露吊坠",
    icon: "supply12",
    tier: 3,
    mods: { leech: 3, regen: -0.2 },
    quote: "贴近听，这吊坠居然在扑通跳",
  },
  {
    name: "幸运草",
    icon: "supply13",
    tier: 1,
    mods: { luck: 9, armor: -1 },
    quote: "嘘，第四片叶子是拿针缝上去的",
  },
  {
    name: "安眠月石",
    icon: "supply14",
    tier: 1,
    mods: { regen: 0.5, haste: -4 },
    quote: "就再眯五分钟，真不赖床",
  },
  {
    name: "重击键帽",
    icon: "supply15",
    tier: 2,
    mods: { melee: 4, ranged: -2 },
    quote: "回车键特别耐敲，专治红温",
  },
  {
    name: "校准靶",
    icon: "supply16",
    tier: 1,
    mods: { ranged: 3, melee: -2 },
    quote: "好家伙，又穿进同一个弹孔里了",
  },
  {
    name: "幻影面具",
    icon: "supply17",
    tier: 2,
    mods: { dodge: 6, damage: -4 },
    quote: "你猜我下一秒闪哪去了？",
  },
  { name: "破阵锥", icon: "supply18", tier: 4, mods: { pierce: 1, haste: -6 }, quote: "两只怪排一起，一锥全打穿" },
  {
    name: "协同芯片",
    icon: "supply19",
    tier: 3,
    mods: { drone: 17, armor: -1 },
    quote: "插槽不够了？先拆一块护甲顶上",
  },
  {
    name: "全能勋章",
    icon: "supply20",
    tier: 4,
    mods: { melee: 3, ranged: 3, engineering: 3, hp: -6 },
    quote: "连考三场才混来的全能证",
  },
  {
    name: "反推螺旋桨",
    icon: "supply21",
    tier: 1,
    mods: { knock: 32, damage: -3 },
    quote: "喷气口开大了，千万别站我后面",
  },
  {
    name: "回收箱",
    icon: "supply22",
    tier: 3,
    mods: { harvest: 8, luck: -5 },
    quote: "什么破烂都收，瓶盖也不嫌弃",
  },
  {
    name: "活力药剂",
    icon: "supply23",
    tier: 5,
    mods: { hp: 12, regen: 0.8, speed: -6 },
    quote: "喝起来一股浓郁止咳糖浆味",
  },
  {
    name: "烈阳核心",
    icon: "supply24",
    tier: 5,
    mods: { damage: 21, haste: -8 },
    quote: "好烫！差点把手套烧穿洞",
  },
  {
    name: "夜行斗篷",
    icon: "supply25",
    tier: 4,
    mods: { dodge: 9, hp: -5 },
    quote: "奇怪，我影子怎么跑丢了？",
  },
  {
    name: "疾风飞靴",
    icon: "supply26",
    tier: 4,
    mods: { speed: 10, haste: 10, armor: -2 },
    quote: "跑得贼快，唯一缺点是没装刹车",
  },
  {
    name: "特训拳套",
    icon: "supply27",
    tier: 2,
    mods: { swing: 16, engineering: -3 },
    quote: "戴上后拳头贼快，就是拧不了螺丝",
  },
  {
    name: "勘探手记",
    icon: "supply28",
    tier: 1,
    mods: { xpGain: 13, luck: -2 },
    quote: "翻到最后一页藏着条刷级近道",
  },
  {
    name: "寻迹雷达",
    icon: "supply29",
    tier: 1,
    mods: { pickup: 18, xpGain: 5 },
    quote: "嘀嘀嘀，沙发底下滚了一枚！",
  },
  {
    name: "微型助推器",
    icon: "supply30",
    tier: 3,
    mods: { speed: 8, dashReduction: 4, armor: -1 },
    quote: "噗的一下，喷完就没了",
  },
  {
    name: "星辉指环",
    icon: "supply31",
    tier: 3,
    mods: { crit: 5, damage: 3, hp: -2 },
    quote: "哇靠，太亮了差点闪瞎眼！",
  },
  {
    name: "壁垒盾牌",
    icon: "supply32",
    tier: 4,
    mods: { armor: 3, hp: 4, dodge: -3 },
    quote: "拆了块实木门板直接改的",
  },
  {
    name: "轻羽",
    icon: "supply33",
    tier: 1,
    mods: { dodge: 3, speed: 3, hp: -2 },
    quote: "轻得离谱，谁打喷嚏差点吹跑了？",
  },
  {
    name: "回旋沙漏",
    icon: "supply34",
    tier: 3,
    mods: { dashReduction: 11, range: -3 },
    quote: "沙漏翻个面，接着冲刺跑路",
  },
  {
    name: "常青幼苗",
    icon: "supply35",
    tier: 1,
    mods: { harvest: 4, regen: 0.2 },
    quote: "昨天刚冒头的小嫩芽，看着就喜庆",
  },
  {
    name: "联票册",
    icon: "supply36",
    tier: 2,
    mods: { discount: 13, harvest: 3 },
    quote: "攒了十张优惠券换的大礼包",
  },
  {
    name: "复苏模块",
    icon: "supply37",
    tier: 5,
    mods: { regen: 1, hp: 8, speed: -3 },
    quote: "电池盖拿胶布缠着，但奶量贼稳",
  },
  {
    name: "折光透镜",
    icon: "supply38",
    tier: 2,
    mods: { range: 9, crit: 3, haste: -3 },
    quote: "用之前先把镜片上的指纹擦了",
  },
  {
    name: "算力基金",
    icon: "supply39",
    tier: 5,
    mods: { interest: 4, harvest: 9, xpGain: 10 },
    quote: "每波躺赚利息，全拿去商店扫货",
  },
].map((def, index) => {
  const tier = def.exclusiveFor ? EXCLUSIVE : def.tier;
  const id = def.id ?? index;
  return {
    ...def,
    id,
    icon: def.icon || "item_" + id,
    type: "item",
    tier,
    price: def.price ?? ITEM_PRICE[tier - 1],
  };
}),
itemsById = new Map(V.map((item) => [item.id, item])),
itemPools = Array.from({ length: MAX_TIER }, (_, i) =>
  V.filter((item) => !item.exclusiveFor && item.tier === i + 1),
);

// 红色是展示品质，Ⅰ～Ⅳ 是专属道具的培养进度。不要放入武器表、通用道具池或宝箱。
const SPECIAL_MAX_TIER = 4;
const specialItems = new Map(
  [
    {
      id: "astar_power",
      name: "astar神力",
      icon: "astar_divinity",
      exclusiveFor: "dragon_girl",
      levels: [
        ["伤−15% 攻速−10% 甲−2", "前期压实力，伤害 −15%、攻速 −10%、护甲 −2"],
        ["伤−10% 攻速−6% 甲−1", "枷锁松一点，伤害 −10%、攻速 −6%、护甲 −1"],
        ["伤害−5% 攻速−3%", "快熬出头了，只剩伤害 −5%、攻速 −3%"],
        ["化身为神 · 5 秒", "彻底解除封印！按 E 或点「神力」化身五秒真神，战斗属性全拉满，没用完的时长能带到下一波（每局一次）"],
      ],
    },
    {
      id: "chemical_cat",
      name: "化学猫猫？！",
      icon: "chemical_cats",
      exclusiveFor: "jiqi_cat",
      levels: [
        ["氦基米 · 10%", "召唤氦基米上阵，继承你 10% 属性，发射光束给怪减速"],
        ["氖基米 · 50%", "换氖基米接班，继承你 50% 属性，电弧一次连劈 3 只怪"],
        ["碳基米 · 150%", "换碳基米压轴，继承你 150% 属性，猛扑落地直接震飞一片"],
        ["氦、氖、碳齐上", "化学猫猫全家桶全员出动！氦 10%、氖 50%、碳 150% 属性一起上阵围殴"],
      ],
    },
    {
      id: "milk_tea", name: "奶茶", icon: "v7_cup", evolvedIcon: "v7_royal", exclusiveFor: "qwen",
      reach: 460, stickReach: 235, stainTime: 1.65, slow: 0.18,
      stages: [
        { count: 6,  delay: 3.2,  cost: 0, speed: 330, travel: 175, radius: 62,  impact: 12, power: 7,  pierce: 0, bounce: 0 },
        { count: 9,  delay: 2.8,  cost: 0, speed: 360, travel: 235, radius: 78,  impact: 17, power: 10, pierce: 1, bounce: 0 },
        { count: 12, delay: 2,    cost: 0, speed: 500, travel: 290, radius: 88,  impact: 24, power: 13, pierce: 1, bounce: 1 },
        { count: 16, delay: 0.72, cost: 1, speed: 685, travel: 345, radius: 104, impact: 34, power: 19, pierce: 1, bounce: 1 },
      ],
      levels: [
        ["6 珠 · 3.2 秒", "鼠标瞄准按 E 或点「抛掷」砸奶茶，炸开 6 颗珍珠，茶渍减速 18% 持续 1.65 秒"],
        ["9 珠 · 穿透", "升级 9 颗珍珠且各穿透 1 只怪，溅射范围和伤害双提升（冷却 2.8 秒）"],
        ["12 珠 · 弹射", "12 颗高速珍珠撞墙或撞怪都能弹射 1 次并保留穿透（冷却 2 秒）"],
        ["16 珠 · 1 Token", "花 1 Token 狂砸奶茶（没币扔不了），冷却 0.72 秒，炸出 16 颗强化珍珠高速乱弹清屏"],
      ],
    },
    {
      id: "piano", name: "钢琴", icon: "v7_keys", evolvedIcon: "v7_grand", exclusiveFor: "kimi",
      reach: 425, interval: 0.105, tempo: { haste: 12, speed: 10 }, tempoTime: 1.65,
      resonance: { stacks: 3, life: 3, radius: 74, power: 13, stun: 0.38, vulnerable: 1 },
      slam: { delay: 5.4, warning: 0.38, fall: 0.2, radius: 125, power: 115, stun: 1.1,
        knock: 690, waveRadius: 215, wavePower: 34, waveTime: 0.5, shards: 24 },
      stages: [
        { notes: 1, delay: 1.05, power: 8, speed: 620, pierce: 0 },
        { notes: 3, delay: 1.45, power: 6, speed: 650, pierce: 2 },
        { notes: 3, delay: 1.32, power: 8, speed: 700, pierce: 2 },
        { notes: 3, delay: 1.32, power: 8, speed: 700, pierce: 2 },
      ],
      levels: [
        ["优雅独奏", "优雅独奏 · 自动弹钢琴放出追踪高速音符，打中微微击退"],
        ["和弦连奏", "和弦连奏 · 三连穿透声波，每演奏 3 次就能拿攻速 +12%、移速 +10%（持续 1.65 秒）"],
        ["狂想乐章", "狂想乐章 · 音符命中叠共鸣，3 秒内叠满 3 层炸音浪，短暂晕怪并挂 1 秒易伤 +20%"],
        ["钢琴砸脸", "钢琴砸脸 · 彻底破防！保留旋律的同时，每 5.4 秒锁死首领、精英或怪堆直接搬整架三角钢琴砸脸，压扁击飞加眩晕再震一圈余波"],
      ],
    },
  ].map((def) => {
    return [def.id, { ...def, type: "special", price: 24 }];
  }),
);

// 每个空道具位独立 4% 的等效概率，每店至多一张。保底看波次，不看同一波刷新次数。
const SPECIAL_SLOT_CHANCE = 0.04, SPECIAL_PITY_WAVES = 6;

const CHESTS = {
  gold_chest: { name: "黄金宝箱", color: U[4], minTier: 2, maxTier: 3, bonus: 0 },
  rare_chest: { name: "稀有宝箱", color: U[3], minTier: 3, maxTier: 5, bonus: 24 },
};;

/* === data/v5-weapons-evo.js === */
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
};

/* === data/deep-arms.js === */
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
};

/* === data/v14-arms.js === */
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
};

/* === data/evolutions.js === */
"use strict";
// 保留原武器的 ID / 流派 / 词条 / 花费；进化改变单个槽位，不是新的可抽取阶数。
// 六种进化改写出招，其余保留原动作并追加命中脉冲。每个槽独立冷却。
const SURGES = {
  frost: {sprite:"v5_frost_burst", radius:129, kind:"freeze", seconds:.72, scale:.7, text:"寒霜环直接冻住 0.72 秒"},
  burn: {sprite:"v4_fire", radius:119, kind:"burn", seconds:2, scale:.8, text:"焰浪点燃 2 秒"},
  blight: {sprite:"v4_venom", radius:148, kind:"venom", seconds:2.5, scale:.65, text:"毒雾笼罩 2.5 秒"},
  volt: {sprite:"v4_shock", radius:160, kind:"shock", seconds:2, scale:1, text:"电场挂 2 秒感电"},
  shatter: {sprite:"v4_break", radius:120, kind:"break", seconds:3, scale:1.6, text:"震荡破甲 3 秒"},
  vacuum: {sprite:"v6_vortex", radius:180, pull:485, scale:.85, text:"漩涡把周围怪全吸过来"},
  guard: {sprite:"v6_whirl", radius:152, clear:true, scale:1, text:"环刃顺手削光范围内敌弹"},
  heal: {sprite:"v6_heart", radius:110, heal:2, scale:.9, text:"生命脉冲回血 2 点"},
  gold: {sprite:"v6_coin", radius:90, coins:2, scale:1.12, text:"直接爆出 2 Token"},
  hunt: {sprite:"v6_crystal", radius:88, execute:.36, scale:1.25, text:"对血量低于 36% 的目标砸三倍斩杀脉冲"}
};
const DEEP_RECIPES = [
  ["v14_ring",31,"日冕裂环","shatter"], ["v14_buoy",38,"双星电网","volt"],
  ["v14_guard",32,"回潮屏障","guard"], ["v14_dice",13,"六面生财","gold"],
  ["v14_roulette",2,"满彩转盘","gold"], ["v14_tome",28,"饕餮残卷","hunt"],
  ["v13_whip",7,"缚潮索","vacuum"], ["v13_saw",15,"裂甲链锯","shatter"],
  ["v13_revolver",16,"终场第六响","hunt"], ["v13_gatling",0,"雷鸣转轮","volt"],
  ["v13_venom",35,"磷火烧瓶","burn"], ["v13_hive",19,"蜂后警戒","guard"],
  ["v13_blood",12,"绯红脉搏","heal"],
  ["pulse",1,"星核坍缩","vacuum"],
  ["pliers",15,"断潮碎锋","shatter"], ["knife",12,"零帧绝影","hunt"],
  ["ram",32,"海眼风暴","guard"], ["bubble",4,"冰爆重炮","frost"],
  ["chain",0,"超导风暴","shatter"],
  ["ice",11,"极夜冰冠","frost"], ["mine",21,"瘴雾追星","blight"],
  ["v4_flare",24,"太阳风","burn"], ["v4_frost",33,"雪线守望","guard"],
  ["v4_coil",31,"磁极反转","vacuum"], ["v4_drill",27,"碎星连枷","hunt"],
  ["v4_spore",35,"回春冰川","heal"], ["v4_anchor",34,"深海引力井","vacuum"],
  ["v5_eel",19,"雷暴发信台","volt"],
  ["v5_hourglass",34,"永冻时域","frost"], ["v5_sickle",26,"月蚀回潮","guard"],
  ["v5_trident",15,"海皇穿刺","volt"], ["v5_mallet",20,"镇海巨锤","shatter"],
  ["v5_prism",31,"虹彩裂光","burn"], ["v5_tesla",30,"球状闪电","volt"],
  ["v5_manta",21,"深空空袭","shatter"], ["v5_bell",14,"安魂潮音","heal"],
  ["v5_viper",13,"万蛇之巢","blight"], ["grok_axe",24,"焚天推进器","burn"],
  ["glm_poison_egg",28,"零度毒卵","frost"], ["white_rice",5,"丰年祭","heal"],
  ["ban_seal",36,"终审裁决","guard"], ["v6_reaper",12,"冥河裁断","hunt"],
  ["v6_aegis",32,"海神庇护","heal"], ["v6_star",29,"追星蜂刺","blight"],
  ["v6_burst",0,"蓝焰风暴","burn"], ["v6_medic",37,"蜂王琼浆","heal"],
  ["v6_orbit",26,"卫星剑阵","guard"], ["v6_echo",17,"万象镜渊","vacuum"],
  ["v6_greed",2,"点石成金","gold"], ["v6_capital",39,"黄金分红","gold"],
  ["v6_rage",27,"裂海拳王","shatter"], ["v6_flame",6,"瘴火龙息","blight"]
];
const EVOLUTION_RECIPES = Object.freeze({
  v8_bun: {passive:14, name:"满笼鸿运", art:"v8_feast", fx:"v8_snack", surge:{...SURGES.heal,sprite:"v8_snack"}, cd:2.4,
    desc:"保留爆浆全家桶，命中再炸 90% 范围伤害并回血 2 点（冷却 2.4 秒）"},
  v8_bread: {passive:15, name:"皇家烘焙", art:"v8_relic", fx:"v8_clang", surge:{...SURGES.shatter,sprite:"v8_clang"}, cd:1.35,
    desc:"保留百年玄铁法棍，命中再炸 160% 范围伤害并破甲 3 秒（冷却 1.35 秒）"},
  ...Object.fromEntries(DEEP_RECIPES.map(([id,passive,name,key])=>{
    const surge = SURGES[key];
    const cd = surge.heal || surge.coins ? 2.4 : 1.35;
    return [id, {passive,name,art:w[id].art || "v6_super_"+id,fx:surge.sprite,surge,cd,
      desc:"保留原技能，命中追加 " + Math.round(surge.scale*100) + "% 面板范围伤害，" + surge.text + "（冷却 " + cd + " 秒）"}];
  })),
  scatter: {
    passive:18, name:"霰星熔铸", art:"v6_super_scatter", fx:"v4_trail", color:"#ffc97f",
    desc:"5 枚碎晶飞到扇面尽头自动折返，回程造成 75% 伤害，来回各自结算",
    spread:.155, speed:585, recall:805, factor:.75,
  },
  turret: {
    passive:19, name:"护航堡台", art:"v6_super_turret", fx:"v6_bolt", color:"#90ffdf",
    desc:"架起双座炮台交叉集火，每发 74% 伤害，只有一座够得着时单塔照常打满原伤害",
    factor:.74, speed:740, offset:104, tether:230,
  },
  v5_mine: {
    passive:22, name:"地心焰床", art:"v6_super_v5_mine", fx:"v4_trail", color:"#ffad61",
    desc:"双雷之间拉起 1 秒电网火线，怪踩线就挨打、减速加点燃，收线时两端再各炸一发",
    half:88, width:13, duration:1, burn:1.5, slow:1, blast:.86, link:.90,
  },
  beam: {
    passive: 38, name: "分光棱镜", art: "v5_evo_1", fx: "v5_evo_fx_1", color: "#78f4ec",
    desc: "保留直线贯穿，还会从首个目标折射散开，最多追加 3 道 65% 伤害光束",
    branches: 3, radius: 185, scale: 0.65,
  },
  v4_disc: {
    passive: 7, name: "双月飞轮", art: "v5_evo_2", fx: "v5_evo_fx_2", color: "#ffce64",
    desc: "一轮往返贯穿敌群，另一轮贴身绕圈顺手切光碰到的敌弹",
    radius: 94, duration: 0.72,
  },
  drone: {
    passive: 10, name: "蜂群母舰", art: "v5_evo_3", fx: "v5_evo_fx_3", color: "#ffe096",
    desc: "一口气放出 5 枚蜂刺分头追击，场上只剩一只怪时全员集火猛怼",
    count: 5, scale: 0.4, speed: 566,
  },
});
const EVOLUTION_STOCK = { first: 2, interval: 3, markup: 0.06 };

// 精英与首领掉落才掷连开；保底补给不掷。每箱只给一次零件。
// 已齐配方必进化，不会被连开挤掉。掉落入包和揭箱是两个时刻：
// 同一波的上一箱也可能刚好补齐本箱需要的配件，因此到队首才判定。
const CHEST_COMBOS = Object.freeze({
  gold_chest: { five: .06, three: .24 },
  rare_chest: { five: .12, three: .32 },
});
// 第 4–6 波的野外精英仍必掉箱，保留三连和五连机会，第 7 波起恢复完整概率
const FIELD_GOLD_COMBOS = Object.freeze({from:4, until:7, five:.03, three:.12});
const EVO_BY_ITEM = new Map();
for (const id of Ft) {
  const passive = EVOLUTION_RECIPES[id].passive;
  if (!EVO_BY_ITEM.has(passive)) EVO_BY_ITEM.set(passive, []);
  EVO_BY_ITEM.get(passive).push(id);
};

/* === data/enemies.js === */
"use strict";
// 敌人基础面板、入场保护、首次出现波次和行为参数。
const _t = {
  crawler: { name: "吞包甲虫", hp: 14, speed: 55, r: 14, damage: 5, value: 1 },
  block: { name: "429 弹幕块", hp: 29, speed: 39, r: 18, damage: 6, value: 2 },
  bomb: { name: "OOM 自爆球", hp: 24, speed: 91, r: 15, damage: 12, value: 2 },
  slime: { name: "分裂史莱姆", hp: 42, speed: 42, r: 20, damage: 7, value: 2 },
  mini: { name: "缓存碎片", hp: 8, speed: 82, r: 10, damage: 4, value: 1 },
  guard: { name: "泡盾水母", hp: 21, speed: 48, r: 17, damage: 5, value: 2 },
  shell: { name: "铁壳寄居蟹", hp: 29, speed: 33, r: 20, damage: 7, value: 3 },
  lancer: { name: "冲浪剑鱼", hp: 28, speed: 58, r: 17, damage: 8, value: 2 },
  sniper: { name: "墨镜乌贼", hp: 23, speed: 43, r: 17, damage: 8, value: 2 },
  bloom: { name: "急救海葵", hp: 26, speed: 41, r: 17, damage: 4, value: 2 },
  warden: { name: "领航鳐", hp: 37, speed: 49, r: 20, damage: 6, value: 3 },
  sting: { name: "爆刺河豚", hp: 34, speed: 48, r: 19, damage: 6, value: 3, minDanger: 1,
    art: "v5_sting", windup: 0.72, burst: 8, interval: 3.7, reach: 295 },
  elite: {
    name: "宝库守卫",
    hp: 300,
    speed: 53,
    r: 29,
    damage: 9,
    value: 15,
    elite: "small",
    chest: "gold_chest",
  },
  firewall: {
    name: "限流领主 429",
    hp: 2350,
    speed: 38,
    r: 43,
    damage: 13,
    value: 48,
    elite: "large",
    staged: true,
    chest: "rare_chest",
  },
  abyss: {
    name: "超载核心",
    hp: 15000,
    speed: 42,
    r: 50,
    damage: 17,
    value: 74,
    boss: true,
    chest: "rare_chest",
    staged: true,
  },
};

const FOE_ARRIVAL = 0.45;
const FOE_DEBUT = new Map([
  // 首见波次、抽取占比、同场上限（含预告）、首次登场提示。
  ["guard",  [3, 0.075, 10, "先砸碎蓝盾再打肉"]],
  ["shell",  [4, 0.075,  9, "硬壳怪，先破甲再打"]],
  ["lancer", [5, 0.065,  4, "看红线快往旁边闪"]],
  ["sniper", [6, 0.055,  3, "别傻站红线上吃狙"]],
  ["bloom",  [7, 0.045,  2, "奶妈怪，先秒别让它回血"]],
  ["sting",  [8, 0.060,  3, "一鼓气就要炸八向尖刺"]],
  ["warden", [9, 0.040,  2, "加速光环怪，优先点掉"]],
]);
const LUNGE_TIME = 0.39, LUNGE_SPEED = 585, SNIPE_SPEED = 465, SNIPE_REACH = 670;
// 防火墙冲锋的实距与预警线共用；攻击速度只延长蓄力，不延长位移段。
const FIREWALL_TIME = .42, FIREWALL_SPEED = 535;
const HASTE_RADIUS = 166;

// 阶位叠在物种上，不额外挤占生态名额。具名敌人已经有专属体型、血量和掉落。
const FOE_RANKS = [
  {name:"普通",color:"#d6dfec",mark:"",size:1,hp:1,damage:1,loot:1,
    description:"没有额外词条，按自己的套路来"},
  {name:"强化头目",color:"#89d9ff",mark:"Ⅱ",ring:"v6_vortex",size:1.2,hp:1.45,damage:1.06,loot:2,
    description:"第 2 波起，带护盾或急速，掉双倍 Token"},
  {name:"精英",color:"#ffda66",mark:"Ⅲ",ring:"divinity_aura",size:1.4,hp:3.25,damage:1.15,loot:3,
    description:"第 4 波起有机会碰到，随机 1 个词条，干掉必掉宝箱"},
  {name:"变异诅咒",color:"#ff83cf",mark:"Ⅳ",ring:"v6_whirl",size:1.6,hp:4.1,damage:1.2,loot:6,
    description:"第 7 波起，狂暴再加 1 个词条，掉 6 倍 Token"},
  {name:"领主 Boss",color:"#ff766e",mark:"Ⅴ",ring:"v14_ring_fx",size:1,hp:1,damage:1,loot:1,
    description:"掉血会换招，击败后别忘了捡箱子"},
];
const FOE_AFFIXES = {
  shield:{name:"护盾",mark:"盾",description:"出场多一层盾，能挡相当于 35% 血量的伤害",shield:.35},
  haste:{name:"急速",mark:"速",description:"平时跑得快 25%，冲锋不加速",speed:1.25},
  rage:{name:"狂暴",mark:"怒",description:"血量掉到一半后，移速和伤害各加 25%",threshold:.5,speed:1.25,damage:1.25},
  phases:{name:"换招",mark:"王",description:"领主分 3 个阶段，头上的数字跟着阶段走"},
  split:{name:"分裂",mark:"裂",description:"倒下后分出 2 只小怪，场上挤满了就不再分",count:2},
};
// 按整波给额外精英和变异排时刻，难度越高越密；不碰原有的试炼、双王及无尽预告。
const RANK_SCHEDULE = [
  {rank:2,from:4,perWave:.40,perDanger:.024},
  {rank:3,from:7,perWave:.90,perDanger:.048},
];;

/* === data/waves.js === */
"use strict";
// 主线波次参数；第 CLEAR_WAVE 波之后由 getWaveCfg 按末波档位递增。
const CLEAR_WAVE = 20;
// 增援秒数是落点预警开始，第 20 波主线表不受影响。保留场上上限，给增援预留位置。
const ENDLESS_CAP = 128;
const ENDLESS_REINFORCEMENTS = [
  {from:70, slots:[[15,3],[31,3],[46,3]]},
  {from:45, slots:[[19,3],[41,2]]},
  {from:31, slots:[[28,2]]},
];
// 每行依次为时长、初始数量、每批上下限、生成间隔上下限、同场上限、生命倍率、
// 速度倍率、三种特殊敌人占比以及基础首领。第 20 波允许超时决战。
const WAVE_CFG = [
  [22, 2, 1, 2, 1.55, 2.15, 14, 0.48, 0.88, 0.0, 0.0, 0.0],
  [25, 3, 1, 2, 1.34, 1.82, 18, 0.55, 0.91, 0.1, 0.0, 0.0],
  [27, 3, 1, 3, 1.21, 1.64, 24, 0.63, 0.94, 0.13, 0.07, 0.0],
  [29, 3, 2, 3, 1.13, 1.53, 28, 0.7, 0.97, 0.15, 0.09, 0.06],
  [32, 3, 2, 3, 1.06, 1.45, 34, 0.79, 1.0, 0.16, 0.1, 0.07],
  [34, 4, 2, 3, 1.0, 1.37, 40, 0.89, 1.02, 0.17, 0.1, 0.09],
  [36, 4, 2, 4, 0.95, 1.31, 46, 1, 1.05, 0.17, 0.11, 0.1],
  [38, 4, 2, 4, 0.9, 1.25, 50, 1.12, 1.08, 0.18, 0.11, 0.11],
  [40, 4, 2, 4, 0.86, 1.19, 56, 1.3, 1.11, 0.18, 0.12, 0.11],
  [42, 4, 2, 4, 0.83, 1.15, 60, 1.5, 1.14, 0.18, 0.12, 0.12],
  [44, 4, 3, 4, 0.8, 1.11, 66, 1.73, 1.17, 0.19, 0.13, 0.12],
  [46, 4, 3, 4, 0.77, 1.07, 70, 1.99, 1.2, 0.19, 0.13, 0.13],
  [48, 5, 3, 5, 0.74, 1.04, 76, 2.28, 1.23, 0.2, 0.13, 0.13],
  [50, 5, 3, 5, 0.71, 1.01, 82, 2.6, 1.26, 0.2, 0.14, 0.13],
  [52, 5, 3, 5, 0.68, 0.98, 88, 2.95, 1.29, 0.2, 0.14, 0.14],
  [54, 5, 3, 5, 0.65, 0.95, 94, 3.34, 1.32, 0.21, 0.14, 0.14],
  [56, 5, 4, 5, 0.62, 0.92, 100, 3.77, 1.35, 0.21, 0.15, 0.14],
  [58, 5, 4, 6, 0.6, 0.89, 106, 4.23, 1.38, 0.21, 0.15, 0.15],
  [59, 5, 4, 6, 0.58, 0.86, 112, 4.73, 1.41, 0.22, 0.16, 0.15],
  [60, 5, 4, 6, 0.56, 0.84, 116, 5.26, 1.44, 0.22, 0.16, 0.15, "abyss"],
].map(([dur, init, bMin, bMax, spMin, spMax, cap, hp, spd, block, bomb, slime, encounter = null]) => ({
  dur,
  init,
  bMin,
  bMax,
  spMin,
  spMax,
  cap,
  hp,
  spd,
  block,
  bomb,
  slime,
  encounter,
}));

// 危险档：生命/伤害与移速是相对基础值的一次性修正，不逐档累乘。
// 异变和弹幕给出首波，间隔按战斗秒计；每个异变都有原样的完整预警。
const DANGER_RULES = [
  {label:"见习", bonus: 0, speed: 0, trials:0, hazard:21, barrage:21, note:"新手热身局，各地图地形照常生效，先摸清老怪套路", art:"crawler"},
  {label:"幼潮", bonus: 4, speed: 2, trials:0, hazard:14, barrage:21, note:"新怪入场：金扇虾、铁壁海龟、裂变河豚", art:"v9_fan"},
  {label:"伏击", bonus: 8, speed: 4, trials:1, hazard: 9, barrage:21, note:"加入狙击、炮击和冲锋怪，还会刷出精英或怪潮", art:"v9_scope"},
  {label:"暗流", bonus:12, speed: 6, trials:2, hazard: 3, barrage:10, note:"荧疗水母给怪加血套盾，第 10 波起小心黄线环境弹幕", art:"v9_coral"},
  {label:"扫荡", bonus:26, speed: 8, trials:3, hazard: 3, barrage:10, note:"新增旋转激光和闪现突脸，末轮试炼必刷精英", art:"v9_rotor"},
  {label:"双王", bonus:40, speed:10, trials:3, hazard: 3, barrage: 7, note:"孵化章鱼疯狂摇人，第 20 波双首领联手堵门", art:"v9_nest"},
  {label:"齐射", bonus:52, speed:12, trials:4, hazard: 3, barrage: 6, interval:10.25, note:"火力升级：7 发扇弹、三线狙击、双发燃烧炮", art:"v9_mortar"},
  {label:"回击", bonus:64, speed:14, trials:5, hazard: 3, barrage: 6, interval:10, note:"双向旋转激光、二段折返冲锋，章鱼还会摇金扇虾", art:"v9_rush"},
  {label:"王冠", bonus:76, speed:16, trials:5, hazard: 3, barrage: 5, interval:9, double:true, king:"v9_king", note:"王冠利维坦三阶段狂暴：环弹、十字激光加召盾卫", art:"v9_king"},
  {label:"深渊", bonus:90, speed:18, trials:6, hazard: 3, barrage: 5, interval:8, double:true, king:"v9_king", note:"最高坐牢难度！利维坦环弹加密，再多摇一名护卫", art:"v9_king"},
].map((row,index)=>Object.freeze({interval:11.5, twin:index>=5 ? "firewall" : null, ...row}));
// 各窗口独立，在两波中二选一。高档额外窗口倒排，避开 16、19、20 波具名遭遇。
const TRIAL_WINDOWS = [
  { first:11, horde:.40 }, { first:14, horde:.40 }, { first:17, horde:0 },
  { first: 8, horde:1 }, { first: 6, horde:0 }, { first: 4, horde:1 },
];
const HORDE_RULES = { extraBatch: 2, extraCap: 36, interval: .82, tokenPercent: 65 };
const WAVE_SUPPLIES = { 5: "gold_chest", 10: "rare_chest", 15: "rare_chest", 18: "rare_chest" };;

/* === data/dialogue.js === */
"use strict";
// 普通战斗台词、首领对白、成绩评价与台词冷却。角色台词在 heroes.js。
const j = {
    meta: { title: "Token 大作战 v1.0" },
    battleQuotes: {
      start: ["开工抢币！", "往哪边冲？", "先热个身"],
      medkit: ["回口大血！", "救命稻草", "瞬间活过来了"],
      graze: ["好险好险！", "擦边躲过", "差一毫米！"],
      lowHp: ["救命快找血包", "先溜为敬", "再挨一下就寄了"],
      ult: ["闪开闪开！", "往这边突！", "冲鸭！"],
      bossAppear: ["大家伙进场了", "先看它出啥招", "留好冲刺别贪刀"],
      tokenRich: ["满地 Token 捡不完啦！", "兜里快塞爆了", "别漏了那枚！"],
    },
    bossLines: {
      appear: ["429 警告，别插队", "预约排队了吗？", "今日额度已发完"],
      enrage: ["强制限流关门！", "并发太高要宕机了！", "还敢贴脸薅？"],
      defeat: [
        "行吧，放行放行",
        "服务器重启中……",
        "算你狠，额度归你了",
      ],
    },
    rankTiers: [
      {
        id: "tier_1",
        minTokens: 0,
        title: "Token 乞丐",
        comment: "先把脚边那枚捡起来吧，下把一定起飞",
        emotion: "cry",
      },
      {
        id: "tier_2",
        minTokens: 120,
        title: "刚够温饱",
        comment: "总算攒了点本钱，进商店不用光逛不买了",
        emotion: "panic",
      },
      {
        id: "tier_3",
        minTokens: 550,
        title: "商店熟客",
        comment: "老板看你来了，好货都偷偷留柜台底下",
        emotion: "normal",
      },
      {
        id: "tier_4",
        minTokens: 1550,
        title: "扫货大户",
        comment: "整排货架快被你搬空啦！",
        emotion: "happy",
      },
      {
        id: "tier_5",
        minTokens: 3300,
        title: "今日包场",
        comment: "老板连夜去借第二台点钞机了",
        emotion: "happy",
      },
    ],
  },
  je = { graze: 10, lowHp: 9, tokenRich: 9, ult: 8, medkit: 9, verdict: 14 },
  nt = new Set(["bossAppear", "ult", "lowHp"]);;

/* === data/maps.js === */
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
].map(([id, name, tip, color, group, terrain, mods = {}], index) => ({ id, name, tip, color, group, terrain, mods, index }));;

/* === data/hazards.js === */
"use strict";
// 中立地图异变。player 是护甲、闪避前的基础伤害；mob / elite / boss 为最大生命占比。
// 地上圈定的边缘就是判定线，按双方脚下中心计算，站在线外不吃伤害。
const HAZARDS = {
  meteor: { name: "陨石", lead: 1.55, radius: 94, life: 2.65, player: 8, mob: .55, elite: .14, boss: .025,
    mark: "v5_meteor_mark", color: "#ffad83", sound: "flame" },
  scorch: { name: "焦土", interval: .8, ticks: 3, player: 3, mob: .1, elite: .03, boss: .005, color: "#ffb568" },
  cold: { name: "寒潮", lead: 1.6, radius: 105, life: .6, player: 5, mob: .32, elite: .08, boss: .015,
    mark: "v5_frost_mark", color: "#a9edff", sound: "freeze", lock: .4, freeze: 1 },
  barrage: { name: "弹幕", lead: 1.5, radius: 10, life: 2.6, player: 6, mob: .4, elite: .1, boss: .02,
    color: "#ffd598", sound: "barrageWind", gap: 88, length: 630 },
};
const HAZARD_PLAN = {
  first: 5.8, barrageSlot: 2, doubleSlots: [1,4], // 从零编号；高危两道弹幕之间仍穿插陨石和寒潮。
};;

/* === data/build-tables.js === */
"use strict";
// 专属技能、改造词条、奇遇、同系增益及跨系联动。
const V4_SIGNATURES = {
  tide: {
    id: "white_rice", name: "开饭", skill: "每轮撒出 5 粒白米饭，打中减速 1.5 秒",
    evolution: "干饭续命", evolved: "倒下时直接满血复活、清弹震退并无敌 1.5 秒，只掉一阶还能接着续",
  },
  claude: {
    id: "ban_seal", name: "盖章", skill: "盖中就破甲 2 秒，Ⅳ阶起优先砸血最厚的怪且必暴击",
    evolution: "永久封禁", evolved: "先压到 1% 血再直接处决，周围破甲感电 2 秒（危险 5 起每印封一阶段，换阶段后 2.1 秒改打暴击）",
  },
  dragon_girl: {
    id: "astar_power", name: "云雷", skill: "冲刺顺手给近敌挂 1.5 秒感电，前期神力会自觉压属性",
    evolution: "化身为神", evolved: "按 E 或点「神力」开启五秒真神，战斗属性全拉满、每秒落雷清敌弹，每局一次",
  },
  jiqi_cat: {
    id: "chemical_cat", name: "分子式", skill: "氦基米每 3 击冻 0.6 秒，氖基米感电 1 秒，碳基米破甲 1.5 秒",
    evolution: "三体反应", evolved: "氦、氖、碳基米全家桶一起上，分别继承 10%、50%、150% 属性，碳基米还会烧 2 秒",
  },
  grok: {
    id: "grok_axe", name: "熔刃", skill: "大斧横扫 240°，砍中点燃 1.5 秒",
    evolution: "火箭冲撞", evolved: "直接弃斧扛火箭撞飞一路怪并点燃 3 秒，手动冲刺可随时刹车中断",
  },
  glm: {
    id: "glm_poison_egg", name: "凝胶", skill: "毒蛋碎壳破甲 1.5 秒，毒场按最大生命扣血且多片可叠加",
    evolution: "绿雾连锁", evolved: "碎壳顺带冻住 0.8 秒，毒场持续 5 秒、每秒狂扣 10% 最大生命",
  },
  qwen: {
    id: "milk_tea", name: "珍珠飞溅", skill: "鼠标瞄准按 E，触屏点「抛掷」顺摇杆扔（松杆自动找怪），拖瞄松手扔、拖回取消，茶渍减速、珍珠乱弹",
    evolution: "满杯加料", evolved: "花 1 Token 狂砸奶茶，冷却 0.72 秒，炸出 16 颗高速弹射珍珠直接清屏",
  },
  kimi: {
    id: "piano", name: "月下独奏", skill: "自动弹奏追踪，Ⅱ阶三连穿透每 3 轮提速，Ⅲ阶叠满共鸣震晕一片",
    evolution: "钢琴砸脸", evolved: "直接破防！自动瞄准首领、精英或怪堆搬整架三角钢琴砸脸，击飞眩晕再炸一圈音浪",
  },
};

const V4_AFFIX = {
  cinder: { name: "火种", kind: "burn", text: "打中点燃 2 秒" },
  brine:  { name: "冷萃", kind: "slow", text: "打中减速 40%，持续 2 秒" },
  spore:  { name: "毒囊", kind: "venom", text: "打中施毒 2 秒" },
  crack:  { name: "裂纹", kind: "break", text: "打中破甲 2 秒" },
  haste:  { name: "红线", curse: true, delay: 0.74, mods: { armor: -2 }, text: "攻击间隔 −26%，护甲 −2" },
  reach:  { name: "越界", curse: true, reach: 1.4, kind: "shock", mods: { hp: -6 }, text: "射程 +40%、命中感电 2 秒，生命上限 −6" },
};
const V4_EVENTS = [
  { id: "motor", name: "旧引擎", text: "修船师傅直呼把散热板拆了能超频更快", choices: [
    { name: "抹点机油", mods: { haste: 6 } }, { name: "狠心拆散热板", mods: { haste: 20, armor: -2 } },
  ] },
  { id: "tidepool", name: "退潮", text: "退潮后的礁石缝里露出一整排宝箱", choices: [
    { name: "拿走最顺手的", mods: { harvest: 5 } }, { name: "我全都要", mods: { harvest: 15, speed: -8 } },
  ] },
  { id: "ferry", name: "最后一班船", text: "船底开始进水了，要不要扔点护板减重？", choices: [
    { name: "咬牙划回去", mods: { speed: 5 } }, { name: "甩掉护板轻装跑", mods: { speed: 16, hp: -5 } },
  ] },
  { id: "forge", name: "码头铁匠", text: "铁匠眼睛直勾勾盯着你那身护甲", choices: [
    { name: "小换一点零件", charges: 1 }, { name: "拆甲多换改装次数", charges: 2, mods: { armor: -2 } },
  ] },
  { id: "bet", name: "漂流瓶", text: "里面有张皱巴巴的纸条：敢不敢赌一把暴击？", choices: [
    { name: "算了留个纪念", mods: { crit: 4 } }, { name: "梭哈赌一把", mods: { crit: 16, dodge: -6, speed: -4 } },
  ] },
  { id: "wake", name: "暗流", text: "水底藏着一条刺激的近道", choices: [
    { name: "老实沿岸走", mods: { damage: 5 } }, { name: "猛扎进去拼一把", mods: { damage: 19, hp: -6 } },
  ] },
];

const yt = {
  脉冲: {
    icon: "signal",
    text: (t) => `范围 +${10 * t}% · 减速 ${15 * t}% · ${6 * t}% 冰冻`,
    bonus: (t) => ({ range: t * 10, slow: t * 15, freeze: t * 6 }),
  },
  算力: {
    icon: "chip",
    text: (t) => `穿透 +${t} · 暴击 +${t * 6}%`,
    bonus: (t) => ({ pierce: t, crit: t * 6 }),
  },
  召唤: {
    icon: "bot",
    text: (t) => `工程 +${t * 2} · 召唤攻速 +${t * 10}%`,
    bonus: (t) => ({ engineering: t * 2, drone: t * 10 }),
  },
  近战: {
    icon: "sword",
    text: (t) => `横扫攻速 +${10 * t}% · 击退 +${20 * t}% · 吸血 +${2 * t}%`,
    bonus: (t) => ({ swing: t * 10, knock: t * 20, leech: t * 2 }),
  },
};

const We = { 脉冲: "#68ecff", 算力: "#ffe486", 召唤: "#99f7cc", 近战: "#ffca98" };

// 同类攻击先触发本系，再接通双系回路。走同一套状态时钟，既不绕过登场保护，也不再次进入命中链。
const V4_TAGS = {
  "脉冲": { name: "凝霜", text: "把落点周围的怪冻住 0.5 秒", kind: "freeze", time: 0.5 },
  "算力": { name: "过载", text: "让落点周围全员感电 1.5 秒", kind: "shock", time: 1.5 },
  "召唤": { name: "换班", text: "其他系武器冷却减 0.3 秒，顺带让附近怪中毒 2 秒", kind: "venom", time: 2 },
  "近战": { name: "开路", text: "冲刺冷却减 0.4 秒，顺带给落点周围破甲 1.5 秒", kind: "break", time: 1.5 },
};
const V4_LINKS = [
  ["脉冲","算力","雷云","双系齐发时额外点燃 2 秒","burn"],
  ["脉冲","近战","冰锤","双系齐发时额外感电 1.5 秒","shock"],
  ["脉冲","召唤","酸雨","双系齐发时额外破甲 1.5 秒","break"],
  ["算力","近战","弹返","双系齐发时直接清掉落点周围敌弹","clear"],
  ["算力","召唤","急救","双系齐发时顺手回血 1 点","heal"],
  ["召唤","近战","牵制","双系齐发时额外冻住 0.5 秒","freeze"],
];
const V4_COOLDOWNS = [Infinity, 3, 2, 1];;

/* === data/synergy.js === */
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
};;

/* === data/arcana.js === */
"use strict";
// 本局法则，非商店道具，互不占武器槽。卡片文本与战斗共用同一组数值。
const ARCANA_WAVES = Object.freeze([1, 10, 15]);
const ARCANA = Object.freeze({
  tides: {
    name:"冰火潮", tag:"暴击", color:"#ffb779", art:"v5_duo_fire", power:13, growth:2.1,
    radius:127, cooldown:.65, freeze:.7, burn:2,
    text: d => `暴击就炸周围一圈，轮流点燃 ${d.burn} 秒或冻住 ${d.freeze} 秒（冷却 ${d.cooldown} 秒）`,
  },
  bounce: {
    name:"折光", tag:"弹道", color:"#9eeafa", art:"v5_prism", range:240, factor:.65,
    text: d => `子弹首次命中后多弹射 1 次找附近怪补刀，造成原伤害的 ${Math.round(100*d.factor)}%`,
  },
  overflow: {
    name:"满杯", tag:"治疗", color:"#9ae8bf", art:"v7_cup",
    power:24, growth:3.2, radius:172, amount:3, cooldown:.5, knock:220,
    text: d => `奶量每溢出 ${d.amount} 点就炸一圈震伤并弹开身边怪（冷却 ${d.cooldown} 秒）`,
  },
  fever: {
    name:"传火", tag:"异常", color:"#c9e586", art:"v4_spore",
    power:13, growth:1.6, radius:144, seconds:2, freeze:.55,
    text: d => `挂着异常的怪死后直接把灼烧、中毒、减速、感电或破甲传染给周围 ${d.seconds} 秒（冰冻传 ${d.freeze} 秒）`,
  },
  charge: {
    name:"引雷步", tag:"走位", color:"#ffdc84", art:"v5_eel",
    power:14, growth:1.8, reach:370, hop:190, jumps:4, distance:300, seconds:1.5,
    text: d => `跑满 ${d.distance} 距离攒满静电，自动连劈最多 ${d.jumps} 只怪并感电 ${d.seconds} 秒`,
  },
  flare: {
    name:"燎原", tag:"冲刺", color:"#ff9771", art:"v4_flare",
    power:16, growth:2, radius:134, burn:2.5,
    text: d => `每次冲刺在起点和落点各炸一圈，炸到的怪顺便烧 ${d.burn} 秒`,
  },
  ward: {
    name:"护心镜", tag:"保命", color:"#adddeb", art:"v8_guard", cooldown:9, grace:.55,
    text: d => `每波开局自带 1 层护盾，挡掉 1 次伤害并无敌 ${d.grace} 秒，${d.cooldown} 秒后自动刷新`,
  },
  anchor: {
    name:"定海", tag:"驻足", color:"#b4bff3", art:"v4_anchor",
    power:16, growth:1.6, radius:185, cooldown:1.3, seconds:2,
    text: d => `站着不动每 ${d.cooldown} 秒放一圈震波，造成伤害、破甲 ${d.seconds} 秒并清掉圈内敌弹`,
  },
  harvest: {
    name:"潮生", tag:"击杀", color:"#ffd994", art:"v5_bell",
    amount:7, healing:2, dash:1,
    text: d => `每杀 ${d.amount} 只怪回血 ${d.healing} 点、冲刺冷却减 ${d.dash} 秒（击杀数跨波保留）`,
  },
});

// 只标记实际走 shots 正速弹体命中路径的装备。射线、落点弹、地雷、近战不因标签误入。
// v8 法棍到Ⅳ阶才会射面包屑；奶茶、钢琴和满阶肚皮火球不占武器槽。
const ARCANA_SHOT_IDS = new Set([
  "pulse","drone","scatter","turret","mine","white_rice","v5_sickle",
  "v13_revolver","v13_gatling","v13_hive","v14_dice","v6_medic",
  "v4_disc","v5_viper","v6_star","v6_burst",
]);;

/* === data/deep-foes.js === */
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
};

/* === data/v9-foes.js === */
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
THREAT_ZONES.shellShock={radius:127,lead:.79,life:0,scale:.85,mark:"v5_meteor_mark",fx:"v8_quake"};;

/* === data/v12-foes.js === */
"use strict";
// 普通敌人共用 debut=[首次波次, 权重, 同场上限, 提示]；具名遭遇只用 windows，绝不混入普通池。
// 参数在出生时复制到池对象，只有计时、朝向等局内状态随帧变化。
const V12_FOES = {
  v12_skate: {spriteFace:1,name:"滑轮海胆",hp:15,speed:88,r:14,damage:4,value:1,move:"skateCut",minDanger:0,
    debut:[3,.038,4,"小心它斜着漂移擦过来"],interval:2.65,reach:166,windup:.43,rushSpeed:345,rushTime:.52,angle:.22,
    note:"靠近后斜切冲锋，收尾还会甩尾漂移，盯紧红线别追着它画圈"},
  v12_archer: {spriteFace:1,name:"珊瑚蝶",hp:19,speed:49,r:16,damage:5,value:2,move:"foldFan",minDanger:1,
    debut:[4,.031,3,"第一波钻中间，第二波马上闪两边"],interval:3.5,reach:399,windup:.62,gap:.28,
    note:"先封死左右两边逼你走中间，半秒后立刻朝中间空档补一发快弹"},
  v12_spiral: {spriteFace:-1,name:"双旋螺",hp:28,speed:37,r:18,damage:5,value:3,move:"doubleSpiral",minDanger:2,
    debut:[6,.023,2,"顺着螺旋弹幕绕圈躲"],interval:4.6,reach:392,windup:.7,burst:8,gap:.27,
    note:"站定往反方向连吐 8 对旋转珠子，每停一拍就反转方向"},
  v12_meteor: {spriteFace:-1,name:"毒釉甲虫",hp:31,speed:39,r:19,damage:6,value:3,move:"toxicArc",minDanger:0,
    debut:[7,.024,2,"地上冒泡毒液别踩"],interval:4.65,reach:438,zone:"sporePot",
    note:"专往你脚下砸毒囊，落地后连冒 3 秒毒泡，每跳各自算伤"},
  v12_glacier: {spriteFace:1,name:"晶牙海象",hp:46,speed:40,r:22,damage:6,value:3,move:"iceWall",minDanger:2,
    debut:[8,.022,2,"别傻顺着冰墙跑，直接前后穿出去"],interval:5.75,reach:355,armor:.24,
    note:"在你身旁横排砸出三根冰柱，冻土会减速，干脆前后穿出冰墙最省事"},
  v12_mirror: {name:"回光贝",hp:40,speed:45,r:18,damage:5,value:3,move:"mirrorShell",minDanger:2,
    debut:[8,.026,2,"打它会反伤，盯紧反弹红线"],interval:2.5,reach:385,windup:.68,armor:.18,reflect:.28,
    note:"挨打后顺着红线反你 28% 实伤（封顶不超过它的撞击伤），两次反伤间隔至少 2.5 秒"},
  v12_wisp: {name:"鬼灯水母",hp:25,speed:46,r:16,damage:5,value:3,move:"ghostWell",minDanger:3,
    debut:[9,.021,2,"离它隐身的漩涡远点"],interval:5.4,reach:345,windup:.84,
    note:"隐身摸到侧面，原地丢个吸人漩涡，紫环亮哪它就从哪冒头"},
  v12_fang: {spriteFace:-1,name:"墨钩蝎",hp:32,speed:58,r:18,damage:7,value:3,move:"stingDash",minDanger:3,
    debut:[9,.021,2,"它冲刺刹停处会甩毒刺"],interval:4.1,reach:280,windup:.72,rushSpeed:558,rushTime:.5,
    note:"锁定后直愣愣猛冲，冲到终点再顺手甩一圈毒刺，别急着贴回去追打"},
  v12_ward: {spriteFace:-1,name:"护符树蛙",hp:27,speed:43,r:16,damage:5,value:3,move:"wardGift",minDanger:1,
    debut:[10,.021,2,"专门给残血怪套厚盾"],interval:3.15,reach:212,giftRate:.36,
    note:"专挑圈内血量比例最低的无盾小怪套盾，盾厚足足有对方最大生命的 36%"},
  v12_bell: {spriteFace:1,name:"晚钟蜗牛",hp:41,speed:41,r:19,damage:7,value:3,move:"toll",minDanger:4,
    debut:[11,.021,2,"躲完内圈第一响就往里贴"],interval:4.45,reach:184,armor:.25,
    note:"第一响震脚下内圈，第二响专炸外圈，躲过第一声马上贴进去最安全"},
  v12_priest: {spriteFace:-1,name:"白袍海马",hp:33,speed:48,r:18,damage:4,value:3,move:"saltMend",minDanger:4,
    debut:[11,.018,2,"先秒白袍，它会帮怪解毒灭火"],interval:4.2,reach:184,healRate:.09,
    note:"帮周围小怪清掉中毒和灼烧再奶 9% 血，好在地上的毒场照样能继续泡它们"},
  v12_brood: {name:"菌伞蛛后",hp:67,speed:31,r:23,damage:6,value:4,move:"sporeNest",minDanger:3,
    debut:[12,.019,2,"会孵海胆，死了还爆大毒滩"],interval:5.8,reach:400,windup:.92,spawn:"v12_skate",count:2,deathZone:"sporePot",
    note:"定期生出 2 只滑轮海胆，打死原地还会炸开毒囊，最好先把它拉远再收割"},
  v12_saw: {spriteFace:-1,name:"飞轮蟹",hp:39,speed:58,r:20,damage:7,value:3,move:"wheelRush",minDanger:4,
    debut:[12,.023,2,"滚起来左右两边还会狂甩刺"],interval:4.55,reach:322,windup:.84,rushSpeed:436,rushTime:.72,
    note:"化身风火轮高速滚过全场，滚的时候左右两边各狂甩 3 根尖刺"},
  v12_geyser: {spriteFace:-1,name:"涌泉豚",hp:37,speed:39,r:18,damage:7,value:3,move:"geyserTrain",minDanger:5,
    debut:[13,.022,2,"水柱朝前连环喷，快横移"],interval:4.9,reach:428,burst:3,
    note:"水柱从你脚下起步朝锁定方向排队冒出，往侧面横挪轻松躲开后两股"},
  v12_storm: {spriteFace:-1,name:"鸣雷羊",hp:48,speed:47,r:20,damage:8,value:4,move:"forkStorm",minDanger:5,
    debut:[13,.022,2,"先劈正中，再往斜两侧分叉落雷"],interval:5.8,reach:391,
    note:"先照脚下劈一道雷，接着往两侧斜线分叉再劈，第二轮不追踪很好躲"},
  v12_gate: {name:"闸门石像",hp:59,speed:33,r:24,damage:7,value:4,move:"gateLock",minDanger:5,
    debut:[14,.019,2,"砸破它的盾就能打断蓄力"],interval:5.7,reach:329,windup:1.2,barrier:.34,armor:.28,gap:.34,
    note:"架起 34% 血量的厚盾往两侧齐射，把盾砸碎就能直接打断它蓄力，下轮才会重架"},
  v12_shade: {name:"夜行斗篷鳐",hp:36,speed:62,r:19,damage:7,value:4,move:"cloakFan",minDanger:6,
    debut:[14,.02,2,"闪到侧后方就会朝前散射"],interval:5.3,reach:357,windup:.8,gap:.27,
    note:"短暂隐身闪到你侧后方，现身后重新瞄准放散弹，盯紧红线缝隙钻出去"},
  v12_pincer: {spriteFace:-1,name:"剪刀虾",hp:42,speed:43,r:21,damage:7,value:4,move:"crossClaws",minDanger:6,
    debut:[15,.02,2,"别傻蹲在双线交叉点上"],interval:3.9,reach:397,windup:.91,span:52,
    note:"两只大钳子各射一弹在你原来的位置交叉夹击，横着跑开别回头"},
  v12_mine: {name:"浮囊种子",hp:29,speed:68,r:16,damage:8,value:3,move:"seedMine",minDanger:7,
    debut:[16,.022,3,"趁它没扎根赶紧秒掉"],interval:3.9,reach:128,windup:1.12,deathSpawn:"mini",
    note:"贴身扎根读红圈，圈缩完就自爆留火坑，抢先打碎只会蹦出 1 只小碎片"},
  v12_orb: {name:"发条鸮",hp:48,speed:40,r:21,damage:8,value:4,move:"clockBeam",minDanger:8,
    debut:[17,.018,1,"三道指针扫完会停顿一下再倒扫回来"],interval:5.35,reach:306,windup:1.14,sweep:2.65,arc:1.34,
    note:"三道激光一起横扫过去，顿一下马上原路倒扫回来，躲完去程别忘了回程"},
  v12_knight: {spriteFace:-1,name:"绯红骑士",hp:640,speed:55,r:30,damage:9,value:15,move:"knightLeap",minDanger:2,
    windows:[6,7],elite:"small",chest:"gold_chest",angle:.57,interval:3.75,reach:363,windup:.8,rushSpeed:551,rushTime:.44,
    note:"先斜冲一段再拐 90° 直角冲你脸，第二段有独立预警，躲完第一段千万别松懈"},
  v12_drum: {spriteFace:-1,name:"铜鼓龟",hp:910,speed:43,r:34,damage:9,value:19,move:"drumRoll",minDanger:3,
    windows:[8,9],elite:"large",chest:"gold_chest",interval:3.65,reach:235,windup:.84,armor:.18,
    note:"一敲战鼓身边小怪全员打鸡血提速，鼓声顺带震出一大圈弹幕"},
  v12_hydra: {spriteFace:-1,name:"三首鳗",hp:1470,speed:44,r:38,damage:10,value:24,move:"hydraHeads",minDanger:4,
    windows:[10],boss:true,staged:true,chest:"rare_chest",interval:4.5,reach:475,
    note:"第一颗头轮流喷火吐毒，打到 2/3 血再多加喷冰，残血三颗头齐开火扇弹越来越密"},
  v12_citadel: {name:"行走沙堡",hp:2310,speed:34,r:42,damage:11,value:30,move:"sandFort",minDanger:6,
    windows:[13],boss:true,staged:true,chest:"rare_chest",interval:5.4,reach:476,armor:.14,barrier:.13,
    note:"城楼轮番砸抛射弹和环弹，二阶段摇铁壳怪护驾，三阶段重开护盾再加一圈外环震击"},
  v12_eclipse: {spriteFace:-1,name:"蚀日龙王",hp:4340,speed:40,r:46,damage:12,value:40,move:"solarWheel",minDanger:8,
    windows:[17,18],boss:true,staged:true,chest:"rare_chest",interval:3.85,reach:455,windup:1.35,sweep:2.32,arc:1.96,
    note:"激光从两道涨到四道，二阶段日轮反转方向，跌破 1/3 血直接环弹加引力漩涡齐上"}
};
const V12_NAMED=[];
for(const [id,def] of Object.entries(V12_FOES)) {
  const wave=def.windows?.join("–")||def.debut[0];
  const hint=def.windows?"避开随机试炼，无尽第 23 波起每 5 波轮换一位已解锁首领":"";
  _t[id]={spriteFace:0,...def,art:id,archive:{art:id,wave,note:def.note,hint}};
  if(def.debut)FOE_DEBUT.set(id,def.debut);
  else V12_NAMED.push(id);
}
// 共有的落点预警、护盾、毒泡与雷花均复用现有透明素材。
Object.assign(THREAT_ZONES,{
  sporePot:{radius:68,lead:1.12,life:3,scale:.46,mark:"v5_meteor_mark",fx:"poison_field",missile:"v4_spore"},
  iceSpike:{radius:62,lead:1.28,life:1.65,scale:.58,mark:"v5_frost_mark",fx:"v5_frost_burst",slow:.32},
  bellCore:{radius:91,lead:.93,life:0,scale:.83,mark:"v5_meteor_mark",fx:"v8_quake"},
  bellRim:{radius:170,inner:95,lead:2,life:0,scale:.8,mark:"v5_meteor_mark",fx:"v6_vortex"},
  springJet:{radius:59,lead:.92,life:0,scale:.82,mark:"v5_frost_mark",fx:"v4_splash"},
  thunderFork:{radius:59,lead:1.03,life:0,scale:.91,mark:"v5_meteor_mark",fx:"v4_shock"},
  seedFlame:{radius:95,lead:1.12,life:2.35,scale:.7,mark:"v5_meteor_mark",fx:"v5_scorch",ignite:2}
});;

/* === data/ecology.js === */
"use strict";
// 基础种不抢专家怪名额，不提早放出弹幕和冲锋
// ID、名称、血量、移速、半径、行动记录
const NATIVE_STARTERS = [
  ["v18_hermit","珊瑚寄居蟹",14,60,14,"隔一会儿换边横着爬，贴近了才会直冲你来"],
  ["v18_magma","炉心火蜥",15,51,15,"平时慢吞吞，挨打掉到半血以下就会加速追人"],
  ["v18_fox","冰尾狐",12,61,13,"爱踩着弧线兜侧面，靠近了才收弯"],
  ["v18_chip","短路芯片",13,60,14,"走一段就重新锁方向，横着挪两步能骗它走歪"],
  ["v18_cap","红帽菇",14,56,14,"走三步歇一步，等它停下来再从旁边绕"],
  ["v18_helm","空心盔",16,48,15,"隔远了走得慢，靠近后会加快脚步堵路"],
  ["v18_planet","迷你土星",13,63,14,"靠到你身边就开始绕圈，绕着绕着越贴越近"],
  ["v18_lizard","沙巾蜥",13,58,14,"爱跟着你跑，追得越久脚步越快"],
  ["v18_panda","竹笋团子",15,60,15,"走两步就会换个角度切进来，别沿直线往回跑"],
  ["v18_clown","弹簧小丑",14,54,14,"一蹦一停，盯着它收脚的空当穿过去"],
  ["v18_cloud","闷雷云",13,59,14,"一边飘一边追，受伤后会向另一侧拐弯"],
  ["v18_scarab","砂金圣甲虫",16,53,15,"远处奔着你来，近身沿斜线卡位"]
];
for (const [id,name,hp,speed,r,note] of NATIVE_STARTERS) {
  _t[id]={name,hp,speed,r,damage:5,value:1,move:"nativePursuit",minDanger:0,
    art:id,spriteFace:1,archive:{wave:1,art:id,note}};
}

// 每种常驻怪只属于一个生态，四种老面孔跨区出现
// 同区各图各有一只偏重刷出的招牌怪，仍受首波、危险门槛和同屏上限约束
const LOCAL_PACKS = {
  深海:[["v18_hermit"],["shell","lancer","v9_fan","v9_nest","v12_geyser","v9_rush"]],
  熔岩:[["v18_magma"],["howitzer","cinder","v9_mortar","v9_bulwark"]],
  霜雪:[["v18_fox"],["rime","v12_glacier","v12_mirror","v9_burst"]],
  算力:[["v18_chip"],["sniper","ray","v9_scope","v9_rotor","v12_gate"]],
  菌沼:[["v18_cap"],["brood","v12_meteor","v12_brood","v12_mine"]],
  古堡:[["v18_helm"],["guard","v12_priest","v12_bell","v12_shade"]],
  星域:[["v18_planet"],["warden","v12_spiral","v12_wisp","shade"]],
  荒漠:[["v18_lizard","v18_scarab"],["v12_fang","v12_saw","v12_pincer"]],
  竹山:[["v18_panda"],["bloom","v12_ward","v12_archer","v9_blink"]],
  游乐场:[["v18_clown"],["v12_skate","v12_orb","sting"]],
  云端:[["v18_cloud"],["swift","v12_storm","v9_coral"]]
};
const LOCAL_FAVORITES = {
  mist:"shell",reef:"v9_fan",trench:"v9_rush",kelp:"v9_nest",
  lava:"cinder",geyser:"v9_mortar",foundry:"v9_bulwark",
  glacier:"v12_glacier",blizzard:"rime",
  server:"v9_scope",cache:"sniper",firewall:"v12_gate",matrix:"v9_rotor",relay:"ray",
  spores:"v12_brood",mire:"v12_meteor",
  order:"v12_shade",library:"v12_priest",keep:"guard",chapel:"v12_bell",
  observatory:"warden",orbit:"v12_spiral",nebula:"v12_wisp",
  dunes:"v12_fang",scrapyard:"v12_saw",bamboo:"v12_archer",terrace:"v12_ward",
  carnival:"v12_skate",clockwork:"v12_orb",skyway:"swift"
};
const WANDERING_FOES=["crawler","block","bomb","slime"];
const ECOLOGY_BY_MAP = new Map(maps.map(({id,group:name})=>{
  const [basic,pool]=LOCAL_PACKS[name], favorite=LOCAL_FAVORITES[id];
  const specialists=[favorite,...pool.filter(k=>k!==favorite)].map(k=>{
    const [first,weight,cap]=FOE_DEBUT.get(k);
    return {id:k,first,cap,min:_t[k].minDanger||0,weight:weight*(k===favorite?1.65:1)};
  });
  const native=basic.concat(specialists.map(d=>d.id));
  return [id,{name,basic,native,common:WANDERING_FOES,specialists}];
}));
function ecologyForMap(id) {return ECOLOGY_BY_MAP.get(id);}
function ecologyForEnemy(id) {
  const native=[],common=[];
  for (const [name,[basic,specialists]] of Object.entries(LOCAL_PACKS)) {
    if (basic.includes(id)||specialists.includes(id)) native.push(name);
    if (WANDERING_FOES.includes(id)) common.push(name);
  }
  const special=id==="mini"?"分裂或召唤时出场":_t[id].elite||_t[id].boss?"看波次登场，不挑地图":"";
  return {native,common,special};
};

/* === data/milestones.js === */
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
for (const row of MILESTONES) (PROGRESS_TRACKS[row.key] ??= []).push(row);;

/* === data/signatures.js === */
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
};;

/* === data/collection.js === */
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
function armFamily(id) { return ARM_FAMILY_BY_ID[id]; };

/* === systems/collection.js === */
"use strict";
// 正式进度和试玩开关分键。快照属于本局，任何时候切换开关都不会把试玩局写回正式档。
const ARCHIVE_KEY = "token-arena.collection.v6";
const TRIAL_KEY = "token-arena.trial.v6";
function createCollection(storage) {
  let saved = {}, dirty = false, timer = 0, persistent = !!storage, trial = false;
  const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
  try {
    trial = storage?.getItem(TRIAL_KEY) === "1";
    saved = JSON.parse(storage?.getItem(ARCHIVE_KEY) || "null") || {};
  } catch { saved = {}; }
  const best = {}, weapons = {}, foes = {};
  for (const key of Object.keys(PROGRESS_TRACKS)) best[key] = count(saved.best?.[key]);
  for (const id of Ft) {
    const row = saved.weapons?.[id];
    weapons[id] = {runs:count(row?.runs), kills:count(row?.kills), tier:Math.min(MAX_TIER,count(row?.tier)), evolved:!!row?.evolved};
  }
  for (const id of Object.keys(_t)) {
    const row = saved.foes?.[id];
    foes[id] = {seen:!!row?.seen, kills:count(row?.kills)};
  }
  const unlocked = new Set(INITIAL_ARMS);
  for (const row of MILESTONES) if (row.secret && best[row.key] >= row.goal) unlocked.add(row.id);
  // 同一波被系统中断后重打时，跨局累计记录只补记超过先前进度的部分。
  // 水位和图鉴在同一个 JSON 落盘，不单独保存每只怪。
  const credit = {run:saved.credit?.run, marks:Object.create(null)};
  for (const [k,n] of Object.entries(saved.credit?.marks||{})) if(count(n)) credit.marks[k]=n;
  const state = {version:1, weapons, foes, best, credit};
  function persist(key,value) {
    if (!storage) return;
    try { storage.setItem(key,value); persistent=true; }
    catch { persistent=false; }
  }
  function flush() {
    if (timer) clearTimeout(timer);
    timer=0;
    if (!dirty) return;
    persist(ARCHIVE_KEY,JSON.stringify({...state,unlocked:[...unlocked]}));
    dirty=!persistent;
  }
  function change(now=false) {
    dirty=true;
    if (now) flush();
    else if (storage && !timer && typeof setTimeout === "function") timer=setTimeout(flush,900);
  }
  return { ...state, unlocked, flush, change,
    get trial(){return trial;}, get persistent(){return persistent;},
    setTrial(active){ trial=!!active; persist(TRIAL_KEY,trial?"1":"0"); },
    allows(id,preview=trial){return !!w[id] && (preview || unlocked.has(id));}
  };
}
const collection = createCollection((()=>{try{return globalThis.localStorage;}catch{return null;}})());
function subscribeCollection(run, bus) {
  const book = run.book;
  const progress = run.progress = {newArms:[], values:{}, usage:new Set(), kills:{}};
  // 复盘与吞噬魔典共用本局最后一击归属。试玩只保存本局计数，不触碰正式图鉴。
  bus.on("onKill",({hit})=>{
    const id=hit?.id;
    if (Object.hasOwn(w,id)) progress.kills[id]=(progress.kills[id]||0)+1;
  });
  if (run.trial || book.practice) return;
  // 只访问本事件涉及的记录。里程碑立即落盘，击杀计数合并写入。
  function advance(key,amount=1,absolute=false) {
    const rows=PROGRESS_TRACKS[key];
    if (!rows || amount<=0) return;
    const total=rows[0].scope==="total";
    const now=absolute ? amount : (total ? book.best[key] : progress.values[key]||0)+amount;
    progress.values[key]=now;
    if (now<=book.best[key]) return;
    const before=book.best[key];
    book.best[key]=now;
    let achieved=false;
    for(const row of rows) if (before<row.goal && now>=row.goal) {
      achieved=true;
      if (!row.secret || book.unlocked.has(row.id)) continue;
      book.unlocked.add(row.id);
      progress.newArms.push(row.id);
      bus.emit("onUnlock",null,null,now,row.id);
    }
    // 普通成就跨过门槛时也立即落盘，但不能冒充新武器发奖。
    book.change(achieved);
  }
  let local=Object.create(null);
  function earned(key) {
    if (!run.saveId || !book.credit) return true;
    const k=run.saveId+":"+run.wave, c=book.credit;
    if(c.run!==k) { c.run=k; c.marks=Object.create(null); }
    local[key]=(local[key]||0)+1;
    if(local[key]<=(c.marks[key]||0)) return false;
    c.marks[key]=local[key]; return true;
  }
  function kit(inBattle) {
    for (const entry of run.kit) {
      const stat=book.weapons[entry.id];
      if (!stat) continue;
      if (inBattle && !progress.usage.has(entry.id)) {
        if(earned("weapon:"+entry.id)) stat.runs++;
        progress.usage.add(entry.id);
      }
      stat.tier=Math.max(stat.tier,entry.tier);
      if (entry.evolved) stat.evolved=true;
    }
    advance("bond",Math.max(...Object.values(run.counts)),true);
    book.change();
  }
  bus.on("onWaveStart",()=>{local=Object.create(null);kit(true);});
  bus.on("onLoadout",({kind})=>{
    if (kind==="merge") advance("merges");
    if (kind==="evolve") advance("evolutions");
    if (kind==="duo") advance("duos");
    kit(false);
  });
  bus.on("onSpawn",({foe})=>{
    const stat=book.foes[foe.id];
    if (stat && !stat.seen) { stat.seen=true; book.change(); }
  });
  bus.on("onKill",({foe,hit})=>{
    const enemy=book.foes[foe.id];
    if (enemy) {enemy.seen=true;if(earned("foe:"+foe.id))enemy.kills++;}
    const id=hit?.id, stat=book.weapons[id];
    if (stat) stat.kills=Math.max(stat.kills,progress.kills[id]);
    advance("kills");
    if (foe.elite && earned("elite")) advance("elites");
    book.change();
  });
  bus.on("onStatusApply",({kind})=>{
    if(kind==="break") advance("breaks");
    if(kind==="slow" || kind==="freeze") advance("chill");
  });
  bus.on("onStatusTick",({kind,damage})=>{
    if(damage>0 && (kind==="venom" || kind==="burn")) advance(kind);
  });
  bus.on("onPickup",({kind,damage})=>advance(kind,damage));
  bus.on("onDash",()=>advance("dashes"));
  bus.on("onHazardEnd",()=>advance("hazards"));
  bus.on("onWaveEnd",({outcome,wave})=>{
    if(outcome==="cleared") {
      if(run.p.hp<=run.stats.hp*.25) advance("clutch");
      if(wave===CLEAR_WAVE && run.finalDefeated) {
        advance("danger",run.danger,true);
        if(run.hero.id==="dragon_girl") advance("dragon");
      }
    }
    book.flush();
  });
};

/* === systems/save-archive.js === */
"use strict";
// 只认游戏自己的键。备份是数据，不是键名列表，更不执行备份中的代码
const saveArchive = (() => {
  const maxBytes=8*1024*1024, plans=new WeakMap();
  const keys={
    main:"token-arena.checkpoint.v11.main",trial:"token-arena.checkpoint.v11.trial",
    archive:ARCHIVE_KEY,records:"token-arena.records.v4",tuning:"token-arena.enemy-tuning.v18",
    trialMode:TRIAL_KEY,muted:"token-rush.muted",clearFX:"token-arena.clearFX",
    shake:"token-arena.shake",openings:"token-arena.openings.v5"
  };
  const preferences=["trialMode","muted","clearFX","shake","tuning","openings"];
  const legacy=["token-arena.records.v3","token-rush.deep.v2"];
  const reject=message=>{throw new Error(message)};
  const check=(yes,message)=>{if(!yes)reject(message||"备份内容不完整或格式不对，没改本机存档")};
  const obj=value=>value!==null && typeof value==="object" && !Array.isArray(value);
  const shape=(o,names)=>obj(o) && Object.keys(o).every(k=>names.includes(k));
  const count=n=>Number.isSafeInteger(n) && n>=0;
  const tune=o=>shape(o,Object.keys(DEFAULT_ENEMY_TUNING)) &&
    ENEMY_TUNING_FIELDS.every(([k,,lo,hi])=>Number.isInteger(o[k])&&o[k]>=lo&&o[k]<=hi);
  const pack=JSON.stringify;
  const fits=text=>typeof text==="string" && text.length<=maxBytes &&
    (text.length<=Math.floor(maxBytes/3)||new TextEncoder().encode(text).length<=maxBytes);
  function inspect(node,depth=0){
    check(depth<=20);
    if (node && typeof node==="object") {
      for(const [k,v] of Object.entries(node)){
        check(k.length<=100 && !["__proto__","constructor","prototype"].includes(k) && !/[<>]/.test(k));
        inspect(v,depth+1);
      }
    } else if (typeof node==="number") check(Number.isFinite(node)&&Math.abs(node)<=Number.MAX_SAFE_INTEGER);
    else if (typeof node==="string") check(node.length<=1024 && !/[<>\u0000]/.test(node));
  }
  function book(archive,trial=false){
    return createCollection({getItem:k=>k===TRIAL_KEY?Number(trial).toString():pack(archive)});
  }
  function validateCollection(a){
    check(shape(a,["version","weapons","foes","best","credit","unlocked"]) && a.version===1);
    check(shape(a.weapons,Ft)&&shape(a.foes,Object.keys(_t))&&shape(a.best,Object.keys(PROGRESS_TRACKS)));
    for(const r of Object.values(a.weapons))check(shape(r,["runs","kills","tier","evolved"]) &&
      [r.runs,r.kills,r.tier].every(count) && r.tier<=MAX_TIER && typeof r.evolved==="boolean");
    for(const r of Object.values(a.foes))check(shape(r,["kills","seen"]) && count(r.kills)&&typeof r.seen==="boolean");
    check(Object.values(a.best).every(count));
    if ("unlocked" in a) check(Array.isArray(a.unlocked)&&a.unlocked.length<=Ft.length&&a.unlocked.every(id=>Ft.includes(id)));
    if ("credit" in a) {
      const c=a.credit;
      check(shape(c,["run","marks"]) && obj(c.marks) &&
        (c.run===undefined||typeof c.run==="string"&&/^[a-z0-9-]{1,40}:\d{1,16}$/.test(c.run)&&
          count(Number(c.run.slice(c.run.indexOf(":")+1)))));
      const valid=new Set(["elite",...Ft.map(id=>"weapon:"+id),...Object.keys(_t).map(id=>"foe:"+id)]);
      check(Object.entries(c.marks).every(([k,n])=>valid.has(k)&&count(n)));
    }
  }
  // 旧游戏的读档器会给部分缺失字段补零；跨设备导入不能把残缺进度当作完好的存档
  const slotFields=("v uid trial hero danger play enemyTuning seed first legacyWaves starter cursor phase "+
    "wave level kills bossKills lastSignatureWave lastSpecialWave rolls teaPoints upgradeRolls pendingLevelUps chestSerial "+
    "balance total xp survived godTime cloudClock waveStart harvest interest godUsed extraTea rocketAnnounced recovered finalDefeated "+
    "kit items tier bonus shop restockPrices shelfHistory forge progress wire learned casts arcana picked harvestKills choices chests ground card").split(" ");
  const stock=o=>shape(o,["id","type","tier","price","locked","regularPrice","issuedWave"]);
  function validSlot(d,archive,trial){
    return shape(d,slotFields) && pack(d).length<=2000000 &&
      ["wave","level","kills","bossKills","rolls","pendingLevelUps","upgradeRolls"].every(k=>count(d[k])) &&
      typeof d.godUsed==="boolean" && (d.enemyTuning===undefined||tune(d.enemyTuning)) &&
      checkpoints.valid(d,book(archive,trial)) &&
      d.kit.every(k=>shape(k,["id","tier","affix","evolved","cost","turn"]) && (k.turn==null||typeof k.turn==="number")) &&
      d.shop.every(o=>o===null||stock(o)) &&
      (d.restockPrices==null||shape(d.restockPrices,["wave","coupons"])&&d.restockPrices.coupons.every(stock)) &&
      shape(d.forge,["wave","charges","cards","used","event","lastEvent","deals"]) &&
      d.forge.deals.every(a=>Array.isArray(a)&&a.length===3) &&
      shape(d.progress,["values","kills","newArms","usage"]) &&
      [d.progress.values,d.progress.kills,d.casts].every(rows=>Object.values(rows).every(count)) &&
      (d.wire==null||Array.isArray(d.wire)&&d.wire.length===2) &&
      d.choices.every(c=>c.duo?shape(c,["key","duo"])&&c.key==="duo_"+c.duo:shape(c,["key","tier","value"])) &&
      d.chests.every(c=>shape(c,["kind","id","recycle","source","promoted","serial","loot"]) &&
        (c.source===undefined||["elite","boss","supply"].includes(c.source)) &&
        (c.loot==null||c.loot.every(draw=>shape(draw,["id","recycle","keep"])))) &&
      (d.ground==null||shape(d.ground,["left","lost","returned"])&&d.ground.left===d.ground.lost+d.ground.returned);
  }
  function validate(data){
    check(shape(data,Object.keys(keys)));
    inspect(data);
    if("archive" in data)validateCollection(data.archive);
    for(const mode of ["main","trial"])if(mode in data){
      const d=data[mode];
      check(validSlot(d,data.archive,mode==="trial"),mode==="trial"?"试玩局断点无效，没改本机存档":"正式局断点无效，没改本机存档");
    }
    if("records" in data){
      check(Array.isArray(data.records)||shape(data.records,["standard","custom"]));
      data.records=recordBoardsFrom(data.records,true);
    }
    for(const k of preferences.slice(0,4))if(k in data)check(data[k]===0||data[k]===1);
    if("tuning" in data)check(tune(data.tuning));
    if("openings" in data){
      const o=data.openings;
      check(shape(o,["size","opening","queue","last"])&&o.size===arenaIndices.length &&
        Array.isArray(o.queue)&&o.queue.length<=o.size&&o.queue.every(i=>arenaIndices.includes(i))&&
        new Set(o.queue).size===o.queue.length&&["opening","last"].every(k=>!(k in o)||arenaIndices.includes(o[k])));
    }
    return data;
  }
  function read(){
    try{
      const s=globalThis.localStorage;
      return new Map([...Object.values(keys),...legacy].map(k=>[k,s.getItem(k)]));
    }catch{reject("读不到本机存档，请确认浏览器允许本地存储")}
  }
  function local(raw){
    try{
      const data={};
      for(const [k,id] of Object.entries(keys)){
        const str=raw.get(id)??(k==="records"?raw.get(legacy[0])??raw.get(legacy[1]):null);
        if(str!==null)data[k]=JSON.parse(str);
      }
      return validate(data);
    }catch{reject("本机存档有异常，先保留原文件，检查进度后再试")}
  }
  // 计数不相加，避免重复导入同一文件刷成就。只保留对应正式断点的本波计数水位
  function mergeBooks(current,incoming,main){
    const a=book(current), b=book(incoming);
    const max=(x,y)=>{
      for(const [k,v] of Object.entries(y))x[k]=typeof v==="boolean"?x[k]||v:Math.max(x[k]||0,v);
    };
    for(const group of ["weapons","foes"])for(const id of Object.keys(a[group]))max(a[group][id],b[group][id]);
    max(a.best,b.best);
    const run=main&&main.uid+":"+(main.wave+Number(main.play));
    const imported=main && b.credit.run?.startsWith(main.uid+":");
    const credit=imported && (b.credit.run===run||a.credit.run!==run)?b.credit:a.credit;
    if(a.credit.run===b.credit.run)max(credit.marks,credit===a.credit?b.credit.marks:a.credit.marks);
    return {version:1,weapons:a.weapons,foes:a.foes,best:a.best,credit,unlocked:[...book({best:a.best}).unlocked]};
  }
  const boards=()=>typeof recordStore==="undefined"?null:recordStore;
  function exportText(){
    const verify=boards()?.prepareExport?.();
    let data;
    try { data=local(read()); }
    finally { verify?.(data); }
    check(Object.keys(data).length,"还没有存档，玩一局再来导出吧");
    const text=pack({game:"TokenArena",format:1,source:20,createdAt:new Date().toISOString(),data});
    check(fits(text),"存档太大了，暂时没法导出");
    return text;
  }
  function describe(d){
    if(!d)return "";
    const phase=d.play?"波初":({shop:"商店",upgrade:"选天赋",chest:"宝箱"})[d.phase];
    return gt.find(h=>h.id===d.hero).name+" · 危险 "+d.danger+" · 第 "+(d.wave+Number(d.play))+" 波 · "+phase;
  }
  function preview(text){
    check(fits(text));
    let file;
    try{file=JSON.parse(text.replace(/^\uFEFF/,""))}catch{reject("文件不是有效的 JSON，重新选一份游戏备份吧")}
    check(shape(file,["game","format","source","createdAt","data"]) &&
      file.game==="TokenArena" && file.format===1 && [19,20].includes(file.source),"只支持 Token 大作战 v19 或 v20 的 JSON 备份");
    check(typeof file.createdAt==="string"&&Number.isFinite(Date.parse(file.createdAt))&&new Date(file.createdAt).toISOString()===file.createdAt);
    const incoming=validate(file.data), raw=read(), current=local(raw);
    check(Object.keys(incoming).length,"备份里没有进度或设置");
    const slots=["main","trial"].map(id=>({id,title:id==="main"?"正式局":"试玩局",
      incoming:describe(incoming[id]),local:describe(current[id]),
      conflict:!!(current[id]&&incoming[id]&&pack(current[id])!==pack(incoming[id]))}));
    const summary=[], a=incoming.archive, r=incoming.records,settings=preferences.some(k=>k in incoming);
    if(a)summary.push("图鉴 · 见过 "+Object.values(a.foes).filter(f=>f.seen).length+" 种怪，计数取较高值");
    if(r)summary.push("战绩 · 标准 "+r.standard.length+" 局 / 自调 "+r.custom.length+" 局，合并后各留前五");
    const plan={slots,summary,settings,source:file.source,createdAt:file.createdAt,
      changes:Object.keys(incoming).some(k=>pack(incoming[k])!==pack(current[k]))};
    plans.set(plan,{raw,current,incoming});
    return plan;
  }
  function apply(plan,{replace=[],settings=false}={}){
    const ticket=plans.get(plan);
    check(ticket,"请重新选择备份文件");
    check(!boards()?.pendingScore,"新战绩还没存好，先别关页面，请先导出备份，再重新选择文件导入");
    const {raw,current,incoming}=ticket;
    check(Array.isArray(replace)&&replace.every(k=>k==="main"||k==="trial")&&typeof settings==="boolean");
    const before=read();
    check([...raw].every(([key,value])=>before.get(key)===value),"本机存档刚有变化，关掉其他游戏页面后重新选文件");
    const next={...current};
    let skipped=0;
    for(const k of ["main","trial"])if(incoming[k]){
      if(!current[k]||replace.includes(k))next[k]=incoming[k];
      else if(pack(current[k])!==pack(incoming[k]))skipped++;
    }
    if(incoming.archive)next.archive=mergeBooks(current.archive,incoming.archive,next.main);
    if(incoming.records)next.records=mergeRecordBoards(...[current.records,incoming.records].filter(Boolean));
    if(settings)for(const k of preferences)if(k in incoming)next[k]=incoming[k];
    validate(next);
    const updates=Object.entries(next).filter(([k,v])=>pack(v)!==pack(current[k])).map(([k,v])=>[keys[k],pack(v)]);
    // localStorage 不支持跨键事务。同步写入失败时按相反顺序撤回，绝不覆盖其他页面的新值
    const written=[];
    try{
      const storage=globalThis.localStorage;
      for(const [key,value] of updates){
        check(storage.getItem(key)===raw.get(key));
        storage.setItem(key,value);
        written.push([key,value]);
        check(storage.getItem(key)===value);
      }
    }catch{
      let ok=true;
      for(const [key,value] of written.reverse())try{
        const storage=globalThis.localStorage,old=raw.get(key);
        if(storage.getItem(key)===value)old===null?storage.removeItem(key):storage.setItem(key,old);
        if(storage.getItem(key)!==old)ok=false;
      }catch{ok=false}
      reject(ok?"没能写入，已撤回改动，检查存储空间或关掉其他游戏页再试":"导入中断，部分改动没能撤回，请保留备份并核对进度");
    }
    if(written.length)plans.delete(plan);
    return {written:written.length,skipped};
  }
  return Object.freeze({maxBytes,exportText,preview,apply});
})();;

/* === engine/catalog.js === */
"use strict";
// 经典脚本与相对地址可直接在 file:// 和应用的本地静态目录运行。
const gameArt = Object.fromEntries(
  [
    "supplies.png",
    "circuit.png",
    "abyss.png",
    "token.svg",
    "ban_seal.png",
    "white_rice.png",
    "tide.png",
    "tide_idle.png",
    "tide_walk.png",
    "tide_vertical.png",
    "tide_diagonal.png",
    "claude.png",
    "claude_idle.png",
    "claude_walk.png",
    "claude_vertical.png",
    "claude_diagonal.png",
    ...GENERATED_HERO_IDS.flatMap((id) => [
      id + ".png", id + "_idle.png", id + "_walk.png", id + "_vertical.png", id + "_diagonal.png",
    ]),
    ...GENERATED_SPRITE_IDS.map((id) => id + ".png"),
  ].map((name) => [name, artPath(name)]),
);
const canUse = (def, hero) => {
    if (!def) return false;
    const owners = def.exclusiveFor;
    if (!owners) return true;
    const id = typeof hero === "string" ? hero : hero?.id;
    return Array.isArray(owners) ? owners.includes(id) : owners === id;
  },
  canUseWeapon = (id, hero, run) => canUse(w[id], hero) && (run?.book || collection).allows(id,run?.trial),
  heroWeapons = (hero) => Ft.filter((id) => canUseWeapon(id, hero)),
  starterId = (hero) => [hero.defaultWeapon, ...(hero.kit || []), ...Ft].find((id) => canUseWeapon(id, hero)),
  definition = (entry) =>
    entry.type === "special" ? specialItems.get(entry.id) : entry.type === "item" ? itemsById.get(entry.id) : w[entry.id],
  qualityOf = (entry) => (definition(entry)?.exclusiveFor ? EXCLUSIVE : entry.tier),
  toneOf = (entry) => U[qualityOf(entry) - 1],
  it = (t, e = 1) => ({ id: t, tier: e, cool: 0, recoil: 0, station: null }),
  ve = (t) => w[t.id].tiers[t.tier-1].power,
  _ = (t) => w[t.id].tiers[t.tier-1].price,
  // 面板给出每轮对同一目标的总伤害。范围武器的固定加成只计一次。
  // 群攻单目标上限为 9 × 阶数倍率，单体保留至少 94% 的同阶基础值。
  // 两者均受全局伤害百分比影响。配装偏向某一系时仍保留点杀优势。
  bt = (weapon, stats) => {
    const def = w[weapon.id];
    const base = ve(weapon),
      flat = stats[def.stat],
      scale = 1 + stats.damage / 100;
    // 重斧是慢速群攻，不适用散射武器的单体上限。
    if (def.skillCap) return Math.max(1, Math.round((base + flat) * scale));
    if (weapon.id === "grok_axe") return Math.max(1, Math.round((base + flat) * scale * (isGrokRocket(weapon) ? 1.65 : 1)));
    if (def.role === "single") return Math.round(Math.max(base * 0.94, base + flat) * scale);
    const ceiling = Math.floor(9 * DAMAGE_SCALE[weapon.tier - 1] * scale + 1e-8);
    return W(Math.round((base + flat * 0.33) * scale), def.pellets || 1, ceiling);
  },
  riceSlow = (tier) => 35 + (tier - 1) * 2,
  weaponDesc = (entry) =>
    evolvedForm(entry) ? evolvedForm(entry).desc :
    entry.id === "glm_poison_egg" ? eggDescription(entry.tier) :
    isGrokRocket(entry) ? "直接扛火箭冲锋，把沿途怪全创飞" :
    entry.id === "white_rice" ? `扇形撒出 5 粒白米饭，砸中减速 ${riceSlow(entry.tier)}% 持续 1.5 秒` : w[entry.id].desc,
  damageLabel = (weapon, stats) =>
    weapon.id === "drone" && evolvedForm(weapon) ? stingPower(weapon, stats) + " × 5" :
    weapon.id === "ban_seal" && weapon.tier === MAX_TIER ? "99%" : bt(weapon, stats),
  kt = (t, e) => {
    const { tag, role, tiers } = w[t.id];
    const haste = Math.max(0.3, 1 + e.haste / 100);
    const bonus = (tag === "近战" ? e.swing : tag === "召唤" ? e.drone : 0) / 100;
    const category = role === "single" ? bonus : Math.min(bonus, 0.3 * haste);
    const interval = (isGrokRocket(t) ? 1 : tiers[t.tier-1].delay) * (V4_AFFIX[t.affix]?.delay || 1) / (haste + category);
    return isGrokRocket(t) ? Math.max(0.56, interval) : interval;
  },
  vt = (t, e) => (isGrokRocket(t) ? 275 : w[t.id].range) *
    (t.id === "v8_bread" ? BREAD_STAGES[Math.min(t.tier, w[t.id].skillCap)-1].reach : 1) * (1 + e.range / 100) * (V4_AFFIX[t.affix]?.reach || 1);
const at = {
    circuit: [
      4,
      4,
      [
        "pulse",
        "scatter",
        "pliers",
        "knife",
        "beam",
        "ram",
        "bubble",
        "turret",
        "chain",
        "ice",
        "crawler",
        "block",
        "bomb",
        "slime",
        "elite",
        "firewall",
      ],
      // 最后一行两台机甲之间的分界线略偏左。
      { 14: [627, 935, 300, 318], 15: [927, 935, 327, 318] },
    ],
    supplies: [
      4,
      11,
      [...Array.from({ length: 40 }, (_, i) => "supply" + i), "gold_chest", "rare_chest", "drone", "mine"],
    ],
  },
  Vt = new Map(),
  singleArt = new Map();
for (const [t, [e, i, s]] of Object.entries(at))
  s.forEach((a, n) => a && Vt.set(a, { sheet: t, cols: e, rows: i, i: n }));
function D(t, e = "", raw = false) {
  // 有单张原画的武器优先于旧图集。装备传 ID 或直接传 art 均可。
  if (!raw) t = w[t]?.art || t;
  const m = Vt.get(t);
  if (!m) {
    const u = singleArt.get(t) || gameArt[t + ".png"] || gameArt["token.svg"];
    return `<i aria-hidden="true" class="sprite custom-gear ${e}" style="background-image:url('${u}')"></i>`;
  }
  const { sheet: i, cols: s, rows: a, i: n } = m;
  return `<i aria-hidden="true" class="sprite ${i} ${e}" style="background-position:${((n % s) / Math.max(1, s - 1)) * 100}% ${(Math.floor(n / s) / Math.max(1, a - 1)) * 100}%"></i>`;
}
const heroArt = (hero) => D(hero.id, "hero-art");
const v = {};
function Wt(t, e, i, s, a, n) {
  const o = document.createElement("canvas");
  o.width = o.height = n;
  const r = o.getContext("2d");
  return (r.imageSmoothingQuality = "high"), r.drawImage(t, e, i, s, a, 0, 0, n, n), o;
}
function flashOf(art, color = "#fff") {
  const flash = document.createElement("canvas");
  flash.width = art.width;
  flash.height = art.height;
  const ctx = flash.getContext("2d");
  ctx.drawImage(art,0,0);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, flash.width, flash.height);
  return flash;
}
async function ye() {
  // 独立立绘和图集并存，战斗时只读取裁好的缓存。
  const images = gameArt;
  for (const entry of [...gt, ...Object.values(w), ...V]) {
    const key = entry.type === "item" ? entry.icon : entry.id;
    if (Vt.has(key) || w[key]?.art) continue;
    const src = entry.image || key + ".png";
    singleArt.set(key, images[src] || images["token.svg"]);
  }
  const load = async (src) => {
    const img = new Image();
    img.src = src;
    try {
      await img.decode();
    } catch (cause) {
      throw new Error("无法读取本地贴图：" + src, { cause });
    }
    return img;
  };
  const effectCache = (image, maxSide = 512) => {
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    if (scale === 1) return image;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  };
  const tasks = [
    ...gt.map(({ id }) => async () => {
      // 战斗用同一套轮廓和脚底基线，选人立绘仅用于头像和菜单。
      const [img, idle, vertical, diagonal] = await Promise.all([
        load(images[id + "_walk.png"]), load(images[id + "_idle.png"]), load(images[id + "_vertical.png"]),
        load(images[id + "_diagonal.png"]),
      ]);
      const crops = HD_HERO_CROPS[id];
      v[id + "Idle"] = crops ? idle : Wt(idle, 0, 0, idle.width, idle.height, 288);
      v[id + "IdleFlash"] = flashOf(v[id + "Idle"]);
      // 高清帧只去掉格子四周的透明留白，按原像素缓存。实际显示尺寸由战场决定。
      const frame = (sheet, cols, sizes, i) => {
        const cell = sheet.width / cols;
        const side = sizes ? sizes[i] : cell;
        const inset = Math.floor((cell - side) / 2);
        return Wt(sheet, (i % cols) * cell + inset, Math.floor(i / cols) * cell + inset,
          side, side, sizes ? side : 288);
      };
      const frames = Array.from({ length: 4 }, (_, i) => frame(img, 2, crops?.walk, i));
      v[id + "Walk"] = frames;
      v[id + "WalkFlash"] = frames.map(flashOf);
      // 两张图集的首行朝前，次行朝后。左斜向在绘制时镜像，共用右斜向缓存。
      const row = (sheet, sizes, y) => Array.from({ length: 4 }, (_, x) =>
        frame(sheet, 4, sizes, y * 4 + x),
      );
      v[id + "WalkDown"] = row(vertical, crops?.vertical, 0);
      v[id + "WalkUp"] = row(vertical, crops?.vertical, 1);
      v[id + "WalkDownRight"] = row(diagonal, crops?.diagonal, 0);
      v[id + "WalkUpRight"] = row(diagonal, crops?.diagonal, 1);
    }),
    ...Object.entries(at).map(([sheet, [cols, rows, ids, rects]]) => async () => {
      const img = await load(images[sheet + ".png"]),
        width = img.width / cols,
        height = img.height / rows;
      ids.forEach((id, i) => {
        if (!id || (sheet === "supplies" && i < 40 && i !== 37)) return;
        const rect = rects?.[i] || [(i % cols) * width, Math.floor(i / cols) * height, width, height];
        v[id] = Wt(img, ...rect, 192);
      });
    }),
    ...[
      ...new Map(GENERATED_SPRITE_IDS.map((id) => [id, images[id + ".png"]]).concat([...singleArt])),
      ["token", images["token.svg"]],
      ["abyss", images["abyss.png"]],
    ].map(([id, src]) => async () => {
      const img = await load(src);
      if (HD_HERO_CROPS[id.replace(/_(hud|hurt)$/, "")]) {
        v[id] = img;
        return;
      }
      // 与图集切出的角色、武器使用同尺寸的战斗缓存，选人页仍使用原画。
      const size = id === "abyss" || id.endsWith("_hud") || gt.some((hero) => hero.id === id) ? 288 : w[id] && !id.startsWith('v6_') ? 192 : 0;
      // 素材文件保留高清原图；特效只保留按比例缩小的绘制缓存。
      v[id] = size ? Wt(img, 0, 0, img.width, img.height, size)
        : GENERATED_SPRITE_IDS.includes(id) ? effectCache(img) : img;
    }),
  ];
  // 逐批解码高清图集；线上走 HTTP/3 时提高并发以缩短首轮资源加载耗时。
  let nextTask = 0;
  const decodeWorker = async () => {
    while (nextTask < tasks.length) await tasks[nextTask++]();
  };
  const workers = location.protocol === "file:" ? 4 : 16;
  await Promise.all(Array.from({ length: workers }, decodeWorker));
  // 共用已解码的原图；不重复缩放或下载。保留旧法则与敌人通过原 ID 使用的旧图。
  for (const arm of Object.values(w)) if (arm.art) v[arm.id] ??= v[arm.art];
  v.pianoShadow = flashOf(v.v7_grand, "#0a041a");
  for (const [id,def] of Object.entries(_t)) if (def.archive.art!==id) v[id]=v[def.archive.art];
  v.token = Wt(v.token, 0, 0, 96, 96, 96);
  for (const id of Object.keys(_t)) {
    v[id + "Flash"] = flashOf(v[id]);
  }
}
const W = (t, e, i) => Math.max(e, Math.min(t, i)),
  wt = (t, e) => t[Math.floor(e() * t.length)];
function Q(t, e) {
  for (const [i, s] of Object.entries(e)) t[i] = Math.round(((t[i] || 0) + s) * 100) / 100;
}
function Mt(t) {
  const e = Object.fromEntries(Object.keys(Z).map((s) => [s, 0]));
  Object.assign(e, BASE_STATS), Q(e, t.hero.mods), Q(e, t.bonus);
  for (const s of t.items) Q(e, itemsById.get(s).mods);
  const i = Object.fromEntries(Object.keys(yt).map((s) => [s, 0]));
  for (const s of t.kit) i[w[s.id].tag]++;
  for (const [s, a] of Object.entries(i)) Q(e, yt[s].bonus(Math.floor(a / 2)));
  forgeStats(t, e);
  // 夹击只看常驻暴击。Grok 冲刺、钢琴、地图和神化都属于战斗内临时修正。
  refreshSynergy(t, i, e.crit);
  if (t.hero.id === "tide" && (t.tideBuff || 0) > 0) Q(e, { haste: 25 });
  if (t.phase === "fight" && t.piano?.tempoUntil > t.elapsed) Q(e, PIANO.tempo);
  weaponHeroStats(t, e);
  if (t.phase === "fight" && t.field) Q(e, t.field.mods);
  specialHeroStats(t, e);
  signatureStats(t, e);
  for (const [s, a, n] of STAT_LIMITS)
    e[s] = W(e[s], a, n);
  (t.stats = e), (t.counts = i);
}
function unlockedTier(wave) {
  return wave >= 10 ? 5 : wave >= 6 ? 4 : wave >= 3 ? 3 : 2;
}
function rarityWeights(t) {
  const wave = W(Math.floor(t.wave) || 1, 1, 20);
  const index = RARITY_CURVE.findIndex((row) => row[0] >= wave);
  const hi = RARITY_CURVE[index],
    lo = RARITY_CURVE[Math.max(0, index - 1)];
  const progress = (wave - lo[0]) / (hi[0] - lo[0] || 1);
  const luck = W(Number(t.stats?.luck) || 0, -1e6, 1e6);
  const boost = luck / (80 + Math.abs(luck));
  return Array.from({ length: unlockedTier(wave) }, (_, i) => {
    const base = lo[i + 1] + (hi[i + 1] - lo[i + 1]) * progress;
    return base * (1 + 0.16 * i * boost);
  });
}
function xt(t, minTier = 1, maxTier = MAX_TIER) {
  const weights = rarityWeights(t);
  const cap = Math.min(maxTier, weights.length);
  const floor = W(minTier, 1, cap);
  // 保底只把低档结果抬到下限，不把低档的概率摊给传说。
  let ticket = t.rng() * weights.reduce((sum, weight) => sum + weight, 0);
  for (let tier = weights.length; tier > floor; --tier) {
    ticket -= weights[tier - 1];
    if (ticket < 0) return Math.min(cap, tier);
  }
  return floor;
}
function ge(t, previous = []) {
  const e = Object.keys(Bt).filter((key) => !previous.some((card) => card.key === key));
  const choices = Array.from({ length: 4 }, () => {
    const i = e.splice(Math.floor(t.rng() * e.length), 1)[0],
      s = xt(t),
      a = i === "regen" ? 10 : 1,
      n = Math.round(Bt[i] * STAT_SCALE[s - 1] * a) / a;
    return { key: i, tier: s, value: n };
  });
  return duoReward(t, choices, previous);
}
function Kt(t, e) {
  (t.balance += e), (t.total += e);
}
function we(t) {
  const { interest: e, harvest: i } = t.stats;
  (t.interest = Math.floor((t.balance * e) / 100)), (t.harvest = i), Kt(t, t.interest + t.harvest);
}
function $t(t, minTier = 1, maxTier = MAX_TIER, avoidId = null) {
  const cap = Math.min(unlockedTier(t.wave), maxTier),
    floor = Math.min(minTier, cap);
  const tier = xt(t, floor, cap);
  // 配置缺档时向两侧查找最近的可用档位，不越过保底和波次上限。
  for (let step = 0; step <= cap - floor; step++) {
    for (const rank of step ? [tier - step, tier + step] : [tier]) {
      if (rank < floor || rank > cap) continue;
      const pool = itemPools[rank - 1];
      if (!pool.length) continue;
      const options = avoidId != null && pool.length > 1 ? pool.filter((item) => item.id !== avoidId) : pool;
      return wt(options, t.rng);
    }
  }
  return null;
}

// 自定义专属道具允许单独指定图标，不能覆盖已解析的图片路径。
for (const def of specialItems.values()) {
  gameArt[def.icon + ".png"] ??= artPath(def.icon + ".png");
}
function initialSpecial(hero) {
  for (const def of specialItems.values())
    if (canUse(def, hero)) return { type: "special", id: def.id, tier: 1 };
  return null;
}
function specialTier(run) {
  const slot = run.special;
  return slot && canUse(specialItems.get(slot.id), run.hero) &&
      Number.isInteger(slot.tier) && slot.tier >= 1 && slot.tier <= SPECIAL_MAX_TIER
    ? slot.tier
    : 0;
};

/* === engine/geometry.js === */
"use strict";
const WORLD_SCALE = 1.72;
// 摄像机中心和投影都以世界单位计算，HUD 与设备像素比只在渲染时参与换算。
function follow(run, dt, snap = false) {
  const c = run.camera;
  const ease = snap ? 1 : -Math.expm1(-10.5 * dt);
  for (const axis of ["x", "y"]) {
    const horizontal = axis === "x";
    const half = (horizontal ? run.viewW : run.viewH) / 2;
    const limit = (horizontal ? run.w : run.h) - half;
    // 朝未钳制的目标插值，抵达边缘时直接停靠，避免贴墙缓慢爬行。
    c[axis] = W(c[axis] + (run.p[axis] - c[axis]) * ease, half, limit);
  }
}

function resizeWorld(run, width, height, safeW = width / WORLD_SCALE, safeH = height / WORLD_SCALE) {
  clearEncounterGrids(run);
  const sx = width / run.w,
    sy = height / run.h;
  run.w = width;
  run.h = height;
  // viewW / viewH 是扣除 HUD 后用于靠墙停靠、刷怪和屏内提示的安全区域。
  run.viewW = safeW;
  run.viewH = safeH;
  if (!run.p) return;
  // 炮台和光束端点各自保存坐标。锁定的敌人、追踪弹目标均是引用，避免重复变换。
  // 同一端点可能同时给主束和进化特效使用，按引用去重，不作二次缩放。
  const transformed = new WeakSet();
  const transform = (obj) => {
    if (!obj || !Number.isFinite(obj.x) || !Number.isFinite(obj.y) || transformed.has(obj)) return;
    transformed.add(obj);
    obj.x *= sx;
    obj.y *= sy;
  };
  for (const list of [
    [run.p, run.camera, run.revival, run.hazard],
    run.hazardBolts || [],
    run.foes,
    run.kit,
    run.drops,
    run.shots,
    run.surges || [],
    run.eggLobs,
    run.poisonFields,
    run.sauce || [], run.herd || [], run.phantoms || [], [run.signature?.slam],
    run.warnings,
    run.hostile,
    run.zones,
    run.effects,
    run.ghosts,
    run.kimis || [],
    [run.tea?.aim, run.piano, run.bunAim],
    run.cups || [],
    run.stains || [],
    run.fragments || [],
    run.field.zones,
  ]) {
    for (const item of list) {
      transform(item);
      transform(item?.from);
      transform(item?.blinkTo);
      transform(item?.focus); transform(item?.ground);
      transform(item?.station);
      transform(item?.wing);
      transform(item?.swing?.landing);
      transform(item?.to);
    }
  }
  for (const z of run.field.zones) if (z.length) z.length = Math.min(560, width * 0.72);
  for (const pet of run.kimis || []) Y(run, pet, pet.size * 0.5);
  for (const foe of run.foes) Y(run, foe);
  for (const warning of run.warnings) Y(run, warning, warning.r + 9);
  for (const drop of run.drops) Y(run, drop, 14);
  Y(run, run.p, 36);
  alignHazardLanes(run);
  follow(run, 0);
}
const $ = Math.PI * 2,
  M = (t, e) => (t.x - e.x) ** 2 + (t.y - e.y) ** 2,
  O = (t, e) => Math.atan2(e.y - t.y, e.x - t.x),
  A = (t, e, i) => ({ x: t.x + Math.cos(e) * i, y: t.y + Math.sin(e) * i });
function Y(t, e, i = e.r) {
  return (e.x = W(e.x, i, t.w - i)), (e.y = W(e.y, i, t.h - i)), e;
}
// 出场保护和死亡均排除在自动索敌之外；碰撞、范围技与持续伤害也复用同一判定。
function foeReady(foe) {
  return !!foe && foe.hp > 0 && !(foe.arrival > 0);
}
function Tt(t, e, i, s) {
  let a = null,
    n = 1 / 0;
  for (const o of t) {
    if (!foeReady(o) || o.vanish>0 || s?.has(o)) continue;
    const r = M(o, e);
    r < n && r <= (i + o.r) ** 2 && ((a = o), (n = r));
  }
  return a;
}
function Nt(t, e, i, s) {
  const a = e.x - t.x,
    n = e.y - t.y,
    o = W(((i.x - t.x) * a + (i.y - t.y) * n) / (a * a + n * n || 1), 0, 1);
  return (t.x + o * a - i.x) ** 2 + (t.y + o * n - i.y) ** 2 <= (i.r + s) ** 2;
}
function Me(t, e) {
  invalidateFoeGrid(t);
  separateFoes(t, e);
};

/* === systems/fields.js === */
"use strict";

// Fisher–Yates。先在允许的开场位置中抽一张，再均匀打乱余下的牌。
// 预加载永远只看牌，不会把下一个场地提前消费掉。
const arenaIndices = maps.map(map => map.index);
function shuffleMaps(indices, rng) {
  const out = indices.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i],out[j]] = [out[j],out[i]];
  }
  return out;
}
function createOpeningBag(storage, rng = Math.random) {
  const key = "token-arena.openings.v5";
  let queue = [], opening, last, fallback;
  try {
    const saved = JSON.parse(storage?.getItem(key) || "null");
    if (saved && Array.isArray(saved.queue) && saved.queue.length <= arenaIndices.length &&
        new Set(saved.queue).size === saved.queue.length &&
        saved.queue.every(i=>arenaIndices.includes(i))) {
      // v11 的十张余牌不应让新地图等到下一个开局袋；仅保留“别连图”的历史。
      queue = saved.size===arenaIndices.length ? saved.queue : [];
      opening = saved.opening;
      last = saved.last;
    }
  } catch {} // file://、无痕模式等可能不给持久化权限；本次会话仍使用同一副牌。
  const save = () => {
    try { storage?.setItem(key, JSON.stringify({size:arenaIndices.length, queue, opening, last})); } catch {}
  };
  function peek() {
    if (!queue.length) queue = shuffleMaps(arenaIndices, rng);
    const next = queue.find(i => i !== last && i !== opening);
    if (next !== undefined) return next;
    // 唯一余牌恰好是上一局的末图：留着它，下次优先，先借新一轮的一张。
    return fallback ??= shuffleMaps(arenaIndices.filter(i=>i!==last && i!==opening), rng)[0];
  }
  function record(index, isOpening) {
    if (isOpening) {
      const n = queue.indexOf(index);
      if (n >= 0) queue.splice(n, 1);
      opening = index;
    }
    last = index;
    fallback = undefined;
    save();
  }
  return {peek, record};
}
function rollArena(rng) {
  return arenaIndices[Math.floor(rng() * arenaIndices.length)];
}
const V11_ARENA_COUNT = 10;
// v20.5 能存到 100000 波商店，仍可从这个断点接着开 100001 波。
const V205_RESUME_WAVE = 100001;
function makeArenaRoute(first, seed, legacyWaves=0) {
  if (!Number.isSafeInteger(legacyWaves) || legacyWaves < 0 || legacyWaves > V205_RESUME_WAVE)
    throw new RangeError("旧版地图进度超出范围");
  // 战斗随机流只用于生成一次独立种子。异步预载、取消、旋转或刷新不会干扰后续战斗抽取。
  const routeSeed = Math.floor(seed * 4294967296) >>> 0;
  let state = routeSeed;
  const random = () => (state = (Math.imul(1664525,state) + 1013904223) >>> 0) / 4294967296;
  const old = legacyWaves ? arenaIndices.slice(0,V11_ARENA_COUNT) : arenaIndices;
  const route = [first, ...shuffleMaps(old.filter(i=>i!==first), random)];
  function extend(wave, indices) {
    while (wave > route.length) {
      const next = shuffleMaps(indices, random);
      if (next[0] === route.at(-1)) {
        const j = 1 + Math.floor(random() * (next.length - 1));
        [next[0],next[j]] = [next[j],next[0]];
      }
      route.push(...next);
    }
  }
  if (legacyWaves) {
    // 复原旧局已打过的地图和断点波。将最后一袋未翻的牌和 20 张新牌一起洗。
    extend(legacyWaves,old);
    route.length=legacyWaves;
    const seen=new Set(route.slice(Math.floor((legacyWaves-1)/old.length)*old.length));
    route.push(...shuffleMaps(arenaIndices.filter(i=>!seen.has(i)),random));
  }
  // 保留旧档能预告的场地到完整袋尾；再往后按袋号直接洗，不用先算完过去的每一波。
  const size = arenaIndices.length;
  const legacyEnd = route.length + Math.max(0, Math.ceil((V205_RESUME_WAVE-route.length)/size))*size;
  function indexedBag(index) {
    let cursor = (routeSeed ^ 0x7f4a7c15 ^ Math.imul(index >>> 0, 0x9e3779b1) ^
      Math.imul(Math.floor(index / 4294967296), 0x85ebca77)) >>> 0;
    return shuffleMaps(arenaIndices, () => (cursor = (Math.imul(1664525,cursor) + 1013904223) >>> 0) / 4294967296);
  }
  let cachedIndex = -1, cachedBag;
  return wave => {
    if (!Number.isSafeInteger(wave) || wave < 1) return undefined;
    if (wave <= legacyEnd) {
      extend(wave,arenaIndices);
      return route[wave-1];
    }
    const offset = wave - legacyEnd - 1, index = Math.floor(offset / size);
    if (index !== cachedIndex) {
      cachedBag = indexedBag(index);
      if (index === 0) extend(legacyEnd,arenaIndices);
      const previous = index === 0 ? route.at(-1) : indexedBag(index-1).at(-1);
      // 只换袋头前两张，袋尾保持原样，前一袋不必递归追溯。
      if (cachedBag[0] === previous) [cachedBag[0],cachedBag[1]] = [cachedBag[1],cachedBag[0]];
      cachedIndex = index;
    }
    return cachedBag[offset % size];
  };
}
const mapIndex = (run, wave) => run.arenaRoute(wave);

// 每次只保留当前与下一张，避免整副高清图常驻 WebView。
const floors = {
  cache: new Map(),
  load(index) {
    let item = this.cache.get(index);
    if (!item) {
      const img = new Image();
      img.src = "assets/maps/" + maps[index].id + ".webp";
      item = { img, ready: false };
      item.promise = img
        .decode()
        .then(() => {
          item.ready = true;
          return img;
        })
        .catch((error) => {
          if (this.cache.get(index) === item) this.cache.delete(index);
          throw error;
        });
      this.cache.set(index, item);
    }
    return item.promise;
  },
  retain(now, next) {
    for (const id of this.cache.keys()) if (id !== now && id !== next) this.cache.delete(id);
  },
  prepare(run) {
    const now = run.field.spec.index;
    const next = mapIndex(run, run.wave + 1);
    this.retain(now, next);
    this.load(now).catch(() => fullNotice("地图贴图没加载出来，检查下本地资源是否完整"));
    if (next !== now) this.load(next).catch(() => {}); // 到达该波时会再尝试一次
  },
};

function fieldZone(run, x, y, radius, life, warm=0) {
  const z = poolTake(run, "terrainZones");
  z.x=x; z.y=y; z.r=radius; z.age=0; z.life=life; z.warm=z.tick=warm; z.pullAt=0;
  run.field.zones.push(z);
  return z;
}

function initField(run) {
  initHazards(run);
  const spec = maps[mapIndex(run, run.wave)], t = spec.terrain;
  run.field = { spec, mods:spec.mods, active:false, boost:0, next:t.period ? 2.3 : Infinity,
    zones:poolClear(run,"terrainZones"), cycle:0, points:0 };
  if (t.fixed) for (const [x,y,r] of t.fixed) fieldZone(run,run.w*x,run.h*y,r,Infinity);
}

function fieldPoint(run, dist, margin) {
  const p = run.p;
  const angle = run.rng() * $;
  let point;
  for (let i = 0; i < 8; i++) {
    point = Y(run, A(p, angle + i * 2.4, dist), margin);
    if (M(point, p) > (dist * 0.7) ** 2) break;
  }
  return point;
}

const trackOffset = (run) => Math.min(106, run.h * 0.12);
function spawnField(run) {
  const f=run.field, t=f.spec.terrain, count=t.count || 1;
  if (!t.period) return;
  const dist = f.cycle%2 ? t.altOffset ?? t.offset : t.offset;
  // 多点先把阵心移回场内，再沿一条线或圆周布点；靠墙也不会几枚重合。
  const array = count>1 || t.rotate;
  const radius = Math.min(dist, Math.min(run.w,run.h)*.31);
  const origin = array ? Y(run, qt(run.p), radius+t.radius*.45) : fieldPoint(run,dist,t.margin ?? t.radius*.72);
  const angle = array ? run.rng()*$ : 0;
  for (let n=0; n<count; n++) {
    const dir = angle + (t.line ? 0 : n*$/count);
    const offset = t.line ? (n-(count-1)/2)*radius : radius;
    const pos = array ? A(origin,dir,offset) : origin;
    const warm = (t.lead || 0) + n*(t.stagger || 0);
    const z = fieldZone(run,pos.x,pos.y,t.radius,t.life+warm,warm);
    z.dir=dir;
    if (t.rotate) { z.from=qt(origin); z.distance=offset; }
    if (t.lane) z.length=Math.min(560,run.w*.72);
  }
  if (t.lead && t.icon) run.sound("warn");
  f.points=0;
  f.next=t.period;
  f.cycle++;
}

function terrainPulse(run, z, radius, pulse) {
  const {id,color}=run.field.spec, rr=radius*radius;
  if (pulse.hurt && M(run.p,z)<=rr)
    run.hurt(pulse.hurt,run.field.spec.name,run.field.spec.terrain.label || "熔岩烫伤");
  // 伤害中立，不触发武器命中、吸血或条件追加攻击。受保护的出生帧不受影响。
  // 击杀和法则可能嵌套查询同一网格槽；保留这一批候选的快照直到本次脉冲结束。
  const targets=run.field.targets ??= [];
  let touched=false;
  for (const enemy of foeCandidates(run,z,z,radius,3)) targets.push(enemy);
  for (const foe of targets) {
    if (!foeReady(foe) || M(foe,z)>rr) continue;
    if (pulse.damage) {
      const ratio = foe.staged || foe.boss ? pulse.boss : foe.elite ? pulse.elite ?? pulse.damage*.36 : pulse.damage;
      const amount = Math.max(pulse.min || 1,Math.ceil(foe.max*ratio - 1e-8));
      const damage = foeDamage(run,foe,amount,{direct:true});
      if (damage>0) {
        foe.hp=Math.max(0,foe.hp-damage);
        foe.flash=.08;
        if (id!=="lava") spawnTick(run,foe.x,foe.y-foe.r,damage,color,.5);
        run.events.emit("onStatusTick",foe,null,damage,id);
        if (foe.hp<=0) { run.kill(foe); continue; }
      }
    }
    if (pulse.status || !(foe.staged || foe.boss)) touched=true;
    if (pulse.status) markStatus(run,foe,pulse.status,0,pulse.seconds,false);
    if (pulse.snare) {
      foe.slow=Math.max(foe.slowTime>0 ? foe.slow : 0,pulse.snare);
      foe.slowTime=Math.max(foe.slowTime,pulse.seconds);
    }
    if ((pulse.force || pulse.wind) && !(foe.staged || foe.boss)) {
      const power=(pulse.wind || pulse.force)*(foe.elite ? .35 : 1);
      const angle=pulse.wind ? z.dir : O(z,foe);
      foe.kx+=power*Math.cos(angle);
      foe.ky+=power*Math.sin(angle);
    }
  }
  targets.length=0;
  return touched;
}

function touchTerrain(run,z,action) {
  const f=run.field, p=run.p;
  f.points++;
  const bonus=action.jackpot && f.points===f.spec.terrain.count;
  if (action.coins) Kt(run,action.coins + (bonus ? action.jackpot : 0));
  if (action.heal) run.heal(action.heal);
  const rewind = Math.min(p.cd,action.rewind || 0);
  if (action.rewind) p.cd=Math.max(0,p.cd-action.rewind);
  if (action.magnet) for (const coin of run.drops)
    if (coin.kind==="coin" && !coin.done && M(coin,z)<=action.magnet**2) coin.magnet=true;
  if (action.pulse && terrainPulse(run,z,action.range,action.pulse) && action.burst)
    weaponFX(run,z,action.burst,action.range*2,.34,{opacity:.65});
  run.sound(action.heal ? "heal" : "ready");
  // 血量由 heal 按实回数反馈；磁铁看金币飞来，冰钟看怪物结冰
  const text = action.coins ? (bonus ? "集齐！" : "") + "+" + (action.coins+(bonus ? action.jackpot : 0)) + " Token"
    : rewind>=.05 ? "冲刺 −" + Number(rewind.toFixed(1)) + " 秒"
    : f.spec.terrain.buff?.haste ? "攻速 +" + f.spec.terrain.buff.haste + "%" : "";
  if (text) spawnTick(run,p.x,p.y-44,text,f.spec.color,.72);
}

// 先查敌弹哈希，再统一归池。不能仅写 life=0：敌弹下一步移动时还会判一次碰撞。
function interceptShots(run) {
  if (!run.hostile.length) return;
  const grid=run.hostileGrid ??= new CombatGrid();
  grid.rebuild(run.hostile);
  let blocked=false;
  for (const z of run.field.zones) {
    for (const shot of grid.query(z,z,z.r))
      if (shot.life>0 && M(shot,z)<=(z.r+shot.r)**2) {
        shot.life=0; blocked=true;
        weaponFX(run,shot,"v4_hit",32,.15);
      }
  }
  grid.invalidate();
  if (blocked) poolFilter(run,"hostile",keepEnemyShot);
}

const keepTerrain = z => z.age<z.life;
function stepField(run, dt) {
  const f=run.field, t=f.spec.terrain, p=run.p;
  f.next-=dt;
  if (f.next<=0) spawnField(run);
  f.boost=Math.max(0,f.boost-dt);
  if (t.tracks && Math.abs(Math.min(p.y,run.h-p.y)-trackOffset(run))<46) f.boost=t.linger;
  let active=false;
  for (const z of f.zones) {
    z.age+=dt;
    if (z.age>=z.life) continue;
    if (t.rotate) {
      const angle=z.dir+t.rotate*z.age;
      z.x=z.from.x+Math.cos(angle)*z.distance;
      z.y=z.from.y+Math.sin(angle)*z.distance;
      Y(run,z,z.r*.5);
    }
    if (z.age+1e-8<z.warm) {
      if (t.windup && z.age>=z.pullAt) { terrainPulse(run,z,z.r,t.windup); z.pullAt+=.18; }
      continue;
    }
    const within=t.lane ? Math.abs(z.x-p.x)<z.length/2 && Math.abs(z.y-p.y)<z.r : M(p,z)<=z.r*z.r;
    if (within) {
      if (t.linger) f.boost=t.linger;
      if (t.heal) run.heal(t.heal*dt);
      if (t.dashRate) p.cd=Math.max(0,p.cd-dt*t.dashRate);
      if (t.touch) { touchTerrain(run,z,t.touch); z.age=z.life; }
      else if (t.buff || t.heal || t.dashRate) active=true;
    }
    if (t.pulse && z.age+1e-8>=z.tick) {
      terrainPulse(run,z,z.r,t.pulse);
      if (t.burst) weaponFX(run,z,t.burst,z.r*2,.35);
      z.tick+=t.interval || Infinity;
    }
    if (p.hp<=0 || run.finalDefeated) break;
  }
  if (f.zones.length) poolFilter(run,"terrainZones",keepTerrain);
  if (t.intercept && f.zones.length) interceptShots(run);
  active ||= f.boost>0;
  if (f.active!==active) {
    f.active=active;
    f.mods=active && t.buff ? t.buff : f.spec.mods;
    Mt(run);
  }
  stepHazards(run,dt);
}

function paintTerrain(ctx,z,t,time) {
  const warm=z.age<z.warm, d=z.r*2;
  const mark=t.frost ? "v5_frost_mark" : t.lead ? "v5_meteor_mark" : "v7_aim";
  const pulse=Math.sin(time*4);
  drawWeaponSprite(ctx,mark,z.x,z.y,d*1.08,d*1.08,0,warm ? .88+.1*pulse : .63);
  const size=t.touch ? 49 : Math.min(d*.7,84);
  drawWeaponSprite(ctx,t.icon,z.x,z.y,size,size,0,(warm ? .68 : .81)+pulse*.08);
}

function paintLane(ctx, x, y, length, width, time, fast, direction) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction, 1);
  const l = length / 2,
    speed = fast ? 102 : 56;
  const wash = ctx.createLinearGradient(-l, 0, l, 0);
  for (const [p, a] of [
    [0, "00"],
    [0.11, "20"],
    [0.85, "20"],
    [1, "00"],
  ])
    wash.addColorStop(p, "#59ebff" + a);
  ctx.fillStyle = wash;
  ctx.fillRect(-l, -width, length, width * 2);
  for (const s of [-1, 1]) {
    q(ctx, -l, s * width, l, s * width, "#94fdff70", 1.5);
    if (fast) q(ctx, -l, s * (width - 6), l, s * (width - 6), "#ffffff55", 2);
  }
  for (let k = -l + ((time * speed) % 82); k < l - 23; k += 82) {
    const alpha = Math.min(1, (k + l) / 60, (l - k) / 60);
    ctx.globalAlpha = alpha;
    for (let j = 0; j < (fast ? 2 : 1); j++) {
      const u = k + j * 11;
      for (const s of [-1, 1]) q(ctx, u, 14 * s, u + 11, 0, fast ? "#c8ffff91" : "#7cfafa8c", 3.4);
    }
    if (!fast) {
      for (const d of [-1, 1]) q(ctx, k, d * 26, k + 23, d * 26, "#97fff958", 2);
    }
  }
  ctx.restore();
}

function paintField(ctx, run) {
  const { spec, zones } = run.field,
    { id, color } = spec;
  const time = run.elapsed;
  if (id === "mist" || id === "reef") Se(ctx, run);
  if (id === "order" || id === "library") drawGoldDust(ctx, run);
  if (id === "skyway") {
    const off = trackOffset(run);
    for (const y of [off, run.h - off]) paintLane(ctx, run.w / 2, y, run.w, 46, time, true, y === off ? 1 : -1);
  }
  if (id === "observatory") {
    ctx.save();
    for (let i = 0; i < 92; i++) {
      const x = (i * 0.618034 * run.w + time * ((i % 4) + 2)) % run.w;
      const y = ((i * 0.4537 * run.h) % run.h) + 20 * Math.sin(time * 0.48 + i);
      ctx.globalAlpha = 0.3 + 0.18 * Math.sin(time * 1.7 + i);
      g(ctx, x, y, 1 + (i % 3) * 0.4, "#bfdcff");
      if (i % 9 === 0) {
        q(ctx, x - 4, y, x + 4, y, "#c6d5ff", 1);
        q(ctx, x, y - 6, x, y + 6, "#edeaff", 1);
      }
    }
    ctx.restore();
  }
  for (const z of zones) {
    if (spec.terrain.icon) { paintTerrain(ctx,z,spec.terrain,time); continue; }
    const { x, y, r, age, life } = z;
    if (id === "mist") {
      paintLane(ctx, x, y, z.length, r, time, false, 1);
      continue;
    }
    const hot = id === "lava",
      danger = hot && age >= z.warm;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = hot ? 1 : Math.min(1, age * 4, (life - age) * 4);
    const pulse = Math.sin(time * 3.4) * 0.5 + 0.5;
    const light = ctx.createRadialGradient(0, 0, 1, 0, 0, r);
    light.addColorStop(0, danger ? "#ff700838" : color + "0d");
    light.addColorStop(0.8, danger ? "#ff75114b" : color + "21");
    light.addColorStop(1, danger ? "#ff941a9c" : color + "50");
    g(ctx, 0, 0, r, light, danger ? "#ffb258" : color + "aa", hot ? 3 : 1.6);
    if (hot) {
      if (!danger) {
        ctx.setLineDash([7, 7]);
        g(ctx, 0, 0, r - 6, null, "#ffd277", 2);
        ctx.setLineDash([]);
        g(ctx, 0, 0, r * (1 - age / z.warm), null, "#ffe498", 2.4);
      }
      if (danger)
        for (let j = 0; j < 22; j++) {
          const b = (age * 1.2 + j * 0.41) % 1,
            dx = Math.sin(j * 19) * r * 0.76,
            dy = (Math.cos(j * 3) * 0.4 + 0.3 - b * 0.75) * r;
          q(ctx, dx, dy, dx + 2, dy - 10 * b, "#ffce75b3", 2);
        }
    } else if (id === "order") {
      g(ctx, 0, 0, r - 10, null, color + "99", 1);
      ctx.rotate(time * 0.19);
      for (let j = 0; j < 16; j++) {
        ctx.rotate($ / 16);
        q(ctx, r - 5, 0, r + 4, 0, "#ffe1a1", 2);
        q(ctx, r * 0.44, 0, r * 0.81, j % 2 ? 6 : -6, color + "65", 1.6);
      }
    } else if (id === "server") {
      L(ctx, "supply37", 0, -4 + 3 * pulse, 43);
    } else if (id === "reef") {
      for (let j = 0; j < 6; j++) {
        const a = time * 0.4 + (j * $) / 6,
          dx = r * 0.67 * Math.cos(a),
          dy = r * 0.67 * Math.sin(a);
        q(ctx, dx - 5, dy, dx + 5, dy, "#a9ffd6af", 3);
        q(ctx, dx, dy - 5, dx, dy + 5, "#a9ffd6af", 3);
      }
    }
    ctx.restore();
  }
}

// 图鉴和选图仍读作者的原始文案，战斗只看实际变化
function terrainEffectLabel(t) {
  if (t.lead) return t.label;
  const b=t.buff;
  if (b?.melee) return "暴击 +" + b.crit + "% · 近战 +" + b.melee;
  if (b?.damage) return "伤害 +" + b.damage + "% · 护甲 −" + Math.abs(b.armor);
  if (b?.speed) return "移速 +" + b.speed + "%";
  if (b?.dodge) return "闪避 +" + b.dodge + "%";
  if (b?.haste) return "攻速 +" + b.haste + "%";
  if (t.dashRate) return "冲刺回得快";
  if (t.pulse?.force<0) return "聚怪";
  if (t.heal) return "回血 · 伤怪";
  if (t.touch?.heal) return t.touch.rewind ? "回血 · 减冷却" : "回血 · 击退";
  if (t.touch?.coins) return "+" + t.touch.coins + " Token";
  if (t.touch?.pulse?.status==="freeze") return "冻住周围怪";
  return t.label;
}
// 同一种增益地形只标最近的那块，危险地形每个落点都保留倒计时
function paintHeatLabels(ctx, run, scale) {
  const {terrain:t,color}=run.field.spec;
  if (!t.lead && !t.label) return;
  let nearest;
  if (!t.lead) {
    let best=Infinity;
    for (const z of run.field.zones) {
      if (Math.abs(z.x-run.camera.x)>run.viewW/2 || Math.abs(z.y-run.camera.y)>run.viewH/2) continue;
      const d=M(z,run.p);
      if (d<best) { best=d; nearest=z; }
    }
    if (!nearest) return;
  }
  ctx.save();
  ctx.font = "bold " + W(12 / scale, 16, 23) + 'px "Microsoft YaHei",system-ui';
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff0a3";
  ctx.strokeStyle = "#57210c";
  ctx.lineWidth = 5;
  for (const z of run.field.zones) {
    if (nearest && nearest !== z) continue;
    const danger = z.age < z.warm;
    const title=terrainEffectLabel(t) || (danger ? "高热" : "灼烧");
    const text=danger ? title+" "+(Math.ceil((z.warm-z.age)*10)/10).toFixed(1) : title;
    ctx.fillStyle=danger ? "#fff0a3" : color;
    ctx.strokeStyle=t.lead ? "#57210c" : "#152532";
    let offset = z.y > run.camera.y + 0.29 * run.viewH ? -0.53 : 0.58;
    if (nearest) offset = z.y>run.camera.y+run.viewH*.29 || (z.y<run.p.y && z.y>run.camera.y-run.viewH*.29) ? -.83 : .92;
    const y = z.y + offset * Math.max(72,z.r);
    const x = nearest ? W(z.x,run.camera.x-run.viewW/2+100,run.camera.x+run.viewW/2-100) : z.x;
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
  }
  ctx.restore();
};

/* === systems/hazards.js === */
"use strict";

// 同时只有一场异变。预警、伤害、退场共享模拟时钟，和特效池裁剪、暂停、帧率无关。
function initHazards(run) {
  poolClear(run, "hazardBolts");
  run.hazard = { kind: "", sequence: 0, next: HAZARD_PLAN.first, previous: {} };
}
function closeHazards({ run }) {
  poolClear(run, "hazardBolts");
  if (run.hazard) run.hazard.kind = "";
  if (run.p) run.p.frostLock = 0;
}
const FROZEN_INPUT = Object.freeze({});

function warnHazard(run) {
  const h = run.hazard, p = run.p, index = h.sequence++;
  const rules = DANGER_RULES[run.danger ?? 0];
  const bolts = run.wave >= rules.barrage && (rules.double
    ? HAZARD_PLAN.doubleSlots.includes(index) : index === HAZARD_PLAN.barrageSlot);
  h.kind = bolts ? "barrage" : (run.wave + index) % 2 ? "meteor" : "cold";
  h.age = h.ticks = 0;
  h.next = rules.interval;
  h.hitPlayer = false;
  // 只锁一次落点。沿当前移动方向略提前，留出转身把怪群引进圈内的时间。
  if (bolts) {
    h.x = p.x; h.y = p.y;
    prepareHazardLanes(run);
  } else {
    const inset = HAZARDS[h.kind].radius * .8;
    h.x = W(p.x + (p.moving ? p.lastX || 0 : 0) * 32, inset, run.w - inset);
    h.y = W(p.y + (p.moving ? p.lastY || 0 : 0) * 32, inset, run.h - inset);
  }
  run.sound("warn");
}

function prepareHazardLanes(run) {
  const h = run.hazard, c = run.camera, spec = HAZARDS.barrage;
  // 从视野较空的一边扫过刚才的位置。两条相邻弹道之间至少留一人宽。
  const horizontal = h.horizontal = run.viewW >= run.viewH;
  const axis = horizontal ? "x" : "y", cross = horizontal ? "y" : "x";
  const half = (horizontal ? run.viewW : run.viewH) / 2 - 28;
  const side = (horizontal ? run.viewH : run.viewW) / 2 - 18;
  const sign = h[axis] >= c[axis] ? 1 : -1;
  const from = h[axis] - sign * Math.min(spec.length / 2, half + Math.abs(c[axis] - h[axis]));
  const to = W(from + sign * spec.length, 8, (horizontal ? run.w : run.h) - 8);
  h.angle = (horizontal ? 0 : Math.PI / 2) + (sign < 0 ? Math.PI : 0);
  for (let j = -4; j <= 4; j++) {
    const lane = h[cross] + spec.gap * j;
    if (j && Math.abs(lane - c[cross]) > side) continue;
    const bolt = poolTake(run, "hazardBolts");
    bolt[axis] = from;
    bolt[cross] = lane;
    bolt.lane = j;
    bolt.to = poolPoint(bolt, bolt);
    bolt.to[axis] = to;
    run.hazardBolts.push(bolt);
  }
}
// 旋转屏幕后保留间隙，不能因纵横比改变而让弹道挤成一堵墙。
function alignHazardLanes(run) {
  const h = run.hazard;
  if (h?.kind !== "barrage") return;
  const cross = h.horizontal ? "y" : "x";
  for (const b of run.hazardBolts) b[cross] = b.to[cross] = h[cross] + b.lane * HAZARDS.barrage.gap;
}

function hitByHazard(run, foe, kind) {
  const spec = HAZARDS[kind];
  const ratio = foe.boss || foe.staged ? spec.boss : foe.elite ? spec.elite : spec.mob;
  const damage = foeDamage(run, foe, Math.max(1, Math.ceil(foe.max * ratio - 1e-8)), { direct: true });
  if (damage > 0) {
    foe.hp = Math.max(0, foe.hp - damage);
    foe.flash = .08;
    spawnTick(run, foe.x, foe.y - foe.r, Math.round(damage * 10) / 10, spec.color, .58);
    run.events.emit("onStatusTick", foe, null, damage, kind);
    if (foe.hp <= 0) run.kill(foe);
  }
  // 中立寒潮不是玩家命中：不偷血，不套用玩家的暴击、技能或异常联动。
  if (kind === "cold" && foe.hp > 0) markStatus(run, foe, "freeze", 0, spec.freeze, false);
}

function pulseHazard(run, kind) {
  const h = run.hazard, p = run.p, rr = HAZARDS[h.kind].radius ** 2, spec = HAZARDS[kind];
  for (const foe of run.foes) if (foeReady(foe) && M(foe, h) <= rr) hitByHazard(run, foe, kind);
  if (M(p, h) > rr) return;
  const before = p.hp, revival = run.revival;
  run.hurt(spec.player, "地图异变", spec.name);
  // 闪避、复活、冲刺无敌均不带冰冻；只在真正掉血且存活时锁移动和冲刺。
  if (kind === "cold" && !run.noSlow && p.hp > 0 && p.hp < before && revival === run.revival)
    p.frostLock = spec.lock;
}

function sweepHazardLanes(run, prev, age) {
  const h = run.hazard, spec = HAZARDS.barrage;
  const t = W((age - prev) / Math.max(1e-8, spec.life - prev), 0, 1);
  for (const bolt of run.hazardBolts) {
    const last = h.previous;
    last.x = bolt.x; last.y = bolt.y;
    bolt.x += (bolt.to.x - bolt.x) * t;
    bolt.y += (bolt.to.y - bolt.y) * t;
    if (!h.hitPlayer && Nt(last, bolt, run.p, spec.radius)) {
      h.hitPlayer = true;
      run.hurt(spec.player, "地图异变", "环境弹幕");
    }
    // 穿透敌我。每道弹幕对同一生命只判一次，横跨两条弹道的大体型首领也不会重复扣血。
    for (const foe of foeCandidates(run, last, bolt, spec.radius, 3)) {
      if (!foeReady(foe) || foe.barrageStamp === h.sequence || !Nt(last, bolt, foe, spec.radius)) continue;
      foe.barrageStamp = h.sequence;
      hitByHazard(run, foe, "barrage");
    }
  }
}

function stepHazards(run, dt) {
  if (dt <= 0 || run.phase !== "fight" || run.p.hp <= 0 || run.finalDefeated ||
      run.wave < DANGER_RULES[run.danger ?? 0].hazard || run.closedWave === run.wave) return;
  const h = run.hazard;
  h.next -= dt;
  if (!h.kind) {
    if (h.next <= 1e-8 && run.left > 4.3) warnHazard(run);
    return;
  }
  const k = h.kind, spec = HAZARDS[k], prev = h.age - spec.lead;
  h.age += dt;
  const age = h.age - spec.lead;
  if (age < -1e-8) return;
  if (prev < -1e-8) {
    run.sound(spec.sound);
    if (k !== "barrage") {
      shake(run, k === "meteor" ? 3 : 1.6, h);
      pulseHazard(run, k);
    }
  }
  if (k === "meteor") {
    const { interval, ticks } = HAZARDS.scorch;
    while (h.ticks < ticks && (h.ticks + 1) * interval <= age + 1e-8) {
      h.ticks++;
      pulseHazard(run, "scorch");
    }
  } else if (k === "barrage" && age > 1e-8) sweepHazardLanes(run, Math.max(0, prev), age);
  if (age >= spec.life - 1e-8) {
    if (run.p.hp>0) run.events.emit("onHazardEnd",null,null,0,k);
    poolClear(run, "hazardBolts");
    h.kind = "";
  }
}

// 图像模型的预载精灵仅做缩放、旋转和透明度混合。地面层不挡角色，上层保留警示字与弹头。
function paintHazardGround(ctx, run, still, view) {
  const h = run.hazard;
  if (!h?.kind || run.phase !== "fight") return;
  const spec = HAZARDS[h.kind], age = h.age - spec.lead;
  if (h.kind === "barrage") {
    if (age >= -1e-8) return;
    for (const b of run.hazardBolts) {
      const distance = Math.sqrt(M(b, b.to));
      tideLine(ctx,b,h.angle,distance,12,.58,view);
      const fraction = still ? .13 : (h.age * 1.5 % 1) / 3;
      for (let k = 0; k < 3; k++) {
        const t = fraction + k / 3;
        drawHostileBolt(ctx,b.x+t*(b.to.x-b.x),b.y+t*(b.to.y-b.y),h.angle,18,.68);
      }
    }
    return;
  }
  const d = spec.radius * 2, { x, y } = h;
  if (age < -1e-8) {
    drawWeaponSprite(ctx, spec.mark, x, y, d * 1.09, d * 1.09, 0, still ? 1 : .91 + .09 * Math.cos(h.age * 14));
  } else if (h.kind === "meteor") {
    drawWeaponSprite(ctx, "v5_scorch", x, y, d, d, 0, Math.min(.93, (spec.life - age) * 4));
    if (age < .4) drawWeaponSprite(ctx, "rocket_sparks", x, y, d, d, 0, 1 - age / .4);
  } else {
    drawWeaponSprite(ctx, "v5_frost_burst", x, y, d, d, 0, Math.min(1, (spec.life - age) * 3));
  }
}
function paintHazardWarning(ctx, run, scale, still, view) {
  const h = run.hazard, p = run.p;
  if (!h?.kind || run.phase !== "fight") return;
  const spec = HAZARDS[h.kind], age = h.age - spec.lead;
  if (h.kind === "barrage" && age >= -1e-8) {
    for (const b of run.hazardBolts) {
      view?.dangerAreas.push(b.x,b.y,spec.radius);
      drawHostileBolt(ctx,b.x,b.y,h.angle,Math.max(24,9/scale));
    }
    return;
  }
  // 前摇交给顶层处理；爆炸与落地后的地面贴图仍在角色下方。
  if (age < -1e-8) paintHazardGround(ctx,run,still,view);
  if (h.kind !== "barrage" && (age < -1e-8 || h.kind === "meteor"))
    view?.dangerAreas.push(h.x,h.y,spec.radius);
  if (h.kind === "meteor" && age >= -1e-8 && h.ticks < HAZARDS.scorch.ticks)
    drawWeaponSprite(ctx,spec.mark,h.x,h.y,spec.radius*2.18,spec.radius*2.18,0,.58);
  if (h.kind === "meteor" && age > -.48 && age < -1e-8) {
    const lift = 30 + (still ? 47 : -age * 425);
    drawWeaponSprite(ctx, "v5_meteor", h.x + lift * .4, h.y - lift, 110, null, Math.atan2(1, -.4));
  }
  const frozen = p.frostLock > 0;
  if (frozen) drawWeaponSprite(ctx, "v4_frozen", p.x, p.y - 7, 82, 82, 0, .86);
  const warning = age < -1e-8;
  if (!warning && h.kind === "cold" && !frozen) return;
  const text = warning ? spec.name + " " + (Math.ceil(-age * 10 - 1e-8) / 10).toFixed(1)
    : frozen ? "冻住了" : HAZARDS.scorch.name;
  const at = frozen ? p : h;
  // 紧贴上下边缘时，把文字翻到另一侧。脱离画面的警戒区不钉在玩家身上。
  const sign = at.y > run.camera.y + run.viewH * .25 ? -1 : 1;
  const offset = at.x - run.camera.x;
  const x = at.x - Math.sign(offset) * W(Math.abs(offset) - run.viewW / 2 + 74, 0, 35);
  const y = at.y + sign * (h.kind === "barrage" ? 47 : spec.radius * .68);
  ctx.save();
  ctx.font = "bold " + W(13 / scale, 16, 32) + 'px "Microsoft YaHei",system-ui';
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.lineJoin = "round"; ctx.lineWidth = 5;
  ctx.strokeStyle = "#281c22"; ctx.fillStyle = spec.color;
  ctx.strokeText(text, x, y); ctx.fillText(text, x, y);
  ctx.restore();
};

/* === systems/tide-traps.js === */
"use strict";
// 异步武器共用弹池、出场保护、同轮去重和目标生命周期。离开战斗时由 shots 统一回收。
function tidePayload(run, wp, target, hit) {
  const obj = spawnShot(run, hit, wp.x, wp.y, O(wp, target), 0, 9, 1);
  obj.arsenal = true;
  return obj;
}
function tideBlast(run, obj, spec, knock, burn = false) {
  const radius = spec.radius * (1 + run.stats.range / 100);
  for (const foe of foeCandidates(run, obj, obj, radius, 1)) {
    if (!foeReady(foe) || M(foe, obj) > (radius + foe.r) ** 2) continue;
    J(run, foe, obj, knock);
    if (burn) markStatus(run, foe, "burn", obj.power, 1.5, true, obj.id);
  }
  weaponFX(run, obj, burn ? "rocket_sparks" : "v4_splash", radius * 2, .28);
  if (burn) weaponFX(run, obj, "v4_fire", radius * 1.55, .31);
  shake(run, 1.6, obj);
  obj.left = 0;
}
const TIDE_TRAPS = {
  v5_mine: {
    cast(run, wp, target, hit, spec) {
      // 前后各埋一枚，后雷慢半拍。落点固定，可把新一批怪引回来。
      const dir = O(run.p, target);
      for (let n = 0; n < 2; n++) {
        const mine = tidePayload(run, wp, target, hit);
        mine.to = poolPoint(mine, Y(run, A(target, dir, n ? 78 : -22), 16));
        mine.arm = spec.flight + spec.arm + n * .32;
        mine.triggerAt = spec.life;
      }
      run.sound("shot");
    },
    step(run, mine, dt, spec) {
      const t = W(dt / Math.max(1e-8, spec.flight - mine.age + dt), 0, 1);
      mine.x += (mine.to.x - mine.x) * t;
      mine.y += (mine.to.y - mine.y) * t;
      if (mine.age + 1e-8 < mine.triggerAt) {
        if (mine.age + 1e-8 < mine.arm || !Tt(run.foes, mine, spec.trigger)) return;
      }
      // 链式引爆按模拟时间排队，不递归调用命中，不引爆仍在飞行的雷。
      for (const other of run.shots) {
        if (other === mine || other.id !== mine.id || other.left <= 0 || other.age < spec.flight - 1e-8) continue;
        if (M(mine, other) <= spec.chain ** 2) other.triggerAt = Math.min(other.triggerAt, other.age + spec.fuse);
      }
      mine.origin = mine.to;
      tideBlast(run, mine, spec, 63, true);
      run.sound("flame");
    },
    draw(ctx, mine, spec) {
      const lift = 45 * Math.sin(Math.PI * Math.min(1, mine.age / spec.flight));
      const chained = mine.triggerAt < spec.life;
      const size = chained ? 51 : mine.age >= mine.arm ? 39 + Math.sin(mine.age * 18) * 3 : 33;
      if (chained) drawWeaponSprite(ctx, "v4_fire", mine.x, mine.y - 12, 55, null);
      drawWeaponSprite(ctx, payloadArtId(mine), mine.x, mine.y - lift, size, null, lift * .1);
    },
  },
  v5_hourglass: {
    cast(run, wp, target, hit, spec) {
      const mark = tidePayload(run, wp, target, hit);
      mark.x = target.x; mark.y = target.y;
      mark.target = target; mark.baseline = target.hp;
      markStatus(run, target, "slow", 0, spec.wait);
      weaponFX(run, wp, "v4_trail", 12, .19, {to:qt(target)});
      run.sound("sealLock");
    },
    step(run, mark, dt, spec) {
      const victim = mark.target;
      mark.x = victim.x; mark.y = victim.y;
      if (victim.hp > 0 && mark.age + 1e-8 < spec.wait) return;
      const lost = Math.max(0, mark.baseline - Math.max(0, victim.hp));
      const echo = Math.min(Math.round(lost * spec.echo), mark.power * spec.cap);
      mark.power += echo;
      mark.origin = poolPoint(mark, mark);
      tideBlast(run, mark, spec, 24);
      if (echo > 0) weaponFX(run, mark, "v4_disc_slash", 145, .32);
      run.sound("sealFall");
    },
    draw(ctx, mark, spec) {
      const t = Math.min(1, mark.age / spec.wait);
      const charged = W((mark.baseline - mark.target.hp) * spec.echo / (mark.power * spec.cap), 0, 1);
      const size = 34 + 14 * charged;
      drawWeaponSprite(ctx, payloadArtId(mark), mark.x, mark.y - mark.target.r - size / 2, size, null, t * Math.PI);
    },
  },
};;

/* === engine/fx.js === */
"use strict";

function shake(run, amplitude, origin) {
  if (
    origin &&
    run.camera &&
    (Math.abs(origin.x - run.camera.x) > run.viewW * 0.58 || Math.abs(origin.y - run.camera.y) > run.viewH * 0.58)
  )
    return;
  // 连续暴击只触发一个短脉冲，重击可覆盖残余轻震，振幅不叠加。
  if (run.shakeGate > 0 && amplitude < 2.4) return;
  run.shake = Math.min(3.1, Math.max(run.shake, amplitude));
  run.shakeGate = 0.18;
}

// 预烘焙软光斑，避免每发子弹和每枚晶体都重复创建径向渐变。
const glows = new Map();
function glow(ctx, x, y, color, radius, opacity = 1, height = radius) {
  let sprite = glows.get(color);
  if (!sprite) {
    sprite = document.createElement("canvas");
    sprite.width = sprite.height = 96;
    const c = sprite.getContext("2d"),
      gradient = c.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [offset, a] of [
      [0, "e0"],
      [0.22, "92"],
      [0.5, "39"],
      [1, "00"],
    ])
      gradient.addColorStop(offset, color + a);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 96, 96);
    glows.set(color, sprite);
  }
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * opacity;
  ctx.drawImage(sprite, x - radius, y - height, 2 * radius, 2 * height);
  ctx.globalAlpha = alpha;
}

function beginSwing(weapon, dir, radius, distance) {
  const maxTime = weapon.id === "knife" ? 0.23 : weapon.id === "ram" ? 0.34 : 0.33;
  const turn = (weapon.turn = -(weapon.turn || -1));
  weapon.swing = {
    dir,
    radius,
    distance,
    turn,
    age: 0,
    duration: Math.min(maxTime, Math.max(0.09, weapon.cool * 0.96)),
  };
}

const smooth01 = (n) => ((n = W(n, 0, 1)), n * n * (3 - 2 * n));

// 返回真实的武器中心与刃向，轨迹与精灵在相同角度、半径和时间轴上采样。
function swingPose(run, weapon) {
  const s = weapon.swing,
    p = run.p,
    knife = weapon.id === "knife",
    ram = weapon.id === "ram";
  const t = W(s.age / s.duration, 0, 1),
    a = smooth01(t / 0.12),
    b = smooth01((t - 0.74) / 0.26);
  const progress = smooth01((t + 0.02) / 0.82);
  const span = ram ? $ : 3.84;
  const angle = s.dir + (ram ? progress * $ : (progress - 0.5) * span) * s.turn;
  const thrust =
    1 - (1 - W(t / 0.24, 0, 1)) ** 3 - 0.46 * smooth01((t - 0.26) / 0.17) + 0.5 * smooth01((t - 0.43) / 0.16);
  const dir = knife ? s.dir : angle;
  const reach = knife
    ? 32 + (W(s.distance + 6, 65, s.radius) - 32) * thrust
    : (s.radius - 12) * (0.78 + 0.22 * Math.sin(progress * Math.PI));
  const mix = (0.16 + 0.84 * a) * (1 - b);
  const point = A(p, dir, reach);
  const x = weapon.x + (point.x - weapon.x) * mix,
    y = weapon.y + (point.y - weapon.y) * mix;
  const facing = knife ? dir : dir + (ram ? 1.32 : 0.48) * s.turn;
  const delta = Math.atan2(Math.sin(facing - weapon.aim), Math.cos(facing - weapon.aim));
  return { x, y, angle: weapon.aim + delta * mix, dir, reach, progress, t, mix };
}

function ribbon(ctx, angle, span, r, width, color, alpha) {
  if (Math.abs(span) < 0.02 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const start = angle - span;
  const grad = ctx.createLinearGradient(
    Math.cos(start) * r,
    Math.sin(start) * r,
    Math.cos(angle) * r,
    Math.sin(angle) * r,
  );
  grad.addColorStop(0, color + "00");
  grad.addColorStop(0.52, color + "a2");
  grad.addColorStop(1, color);
  ctx.fillStyle = grad;
  ctx.beginPath();
  const n = 26;
  for (let side = 0; side < 2; side++)
    for (let i = 0; i <= n; i++) {
      const u = side ? 1 - i / n : i / n,
        d = start + u * span;
      const radius = r + (side ? -0.78 : 0.22) * width * (0.05 + Math.sin(u * 2.55) * 0.96);
      ctx.lineTo(Math.cos(d) * radius, Math.sin(d) * radius);
    }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function paintMelee(ctx, run, weapon) {
  const s = weapon.swing,
    pose = swingPose(run, weapon);
  const { x, y, angle, dir, reach, progress, t, mix } = pose;
  const ram = weapon.id === "ram",
    knife = weapon.id === "knife";
  const color = knife ? "#99dcd3" : ram ? "#9ebdd9" : "#efb663";
  const power = smooth01(t * 7) * (1 - smooth01((t - 0.7) / 0.3));
  ctx.save();
  ctx.translate(run.p.x, run.p.y);
  ctx.globalAlpha = power;
  if (knife) {
    ctx.rotate(dir);
    const tip = reach + 30,
      streak = ctx.createLinearGradient(14, 0, tip, 0);
    streak.addColorStop(0, "#83ccc300");
    streak.addColorStop(0.67, "#a3dfd3b0");
    streak.addColorStop(1, "#fcffff");
    glow(ctx, reach, 0, color, 46, 0.34, 12);
    for (const off of [-1, 0, 1]) {
      ctx.beginPath();
      ctx.moveTo(10, off * 11);
      ctx.lineTo(tip - Math.abs(off) * 18, off * 5);
      ctx.lineTo(reach * 0.6, off * 10 + 3.3);
      ctx.fillStyle = streak;
      ctx.fill();
    }
    for (let j = 3; j > 0; j--) {
      ctx.globalAlpha = 0.09 * power * (4 - j);
      L(ctx, weaponArtId(weapon), reach - j * 13, 0, 53);
    }
  } else {
    const end = dir,
      span = s.turn * Math.min(progress * (ram ? $ : 3.84) + 0.24, ram ? 2.98 : 2.5);
    const r = reach + 15;
    ribbon(ctx, end, span * 0.95, r, 20, color, 0.62);
    ribbon(ctx, end, span * 0.97, r + 1, 5, "#fff7d1", 0.97);
    if (ram) {
      g(ctx, 0, 0, s.radius * (0.8 + 0.18 * progress), null, "#8edfffa8", 2.3);
      ribbon(ctx, end + Math.PI, span, r - 5, 17, color, 0.63);
      ribbon(ctx, end + Math.PI, span, r - 4, 4, "#eaffff", 0.92);
    }
    for (let j = 0; j < 7; j++) {
      const u = (j * 0.618 + t * 2) % 1,
        theta = end - u * span;
      const d = r + ((j % 4) - 1) * 12 * u;
      const p1 = A({ x: 0, y: 0 }, theta, d),
        p2 = A(p1, theta + s.turn * 0.77, 3 + 12 * u);
      ctx.globalAlpha = power * (1 - u);
      q(ctx, p1.x, p1.y, p2.x, p2.y, j % 2 ? color : "#fffac8", 1.2 + (j % 3));
    }
  }
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  glow(ctx, 0, 0, color, 38, 0.32 * power);
  L(ctx, weaponArtId(weapon), 0, 0, 43 + mix * (knife ? 15 : 26));
  ctx.restore();
}

function paintGhosts(ctx, run) {
  if (!run.ghosts.length) return;
  for (const ghost of run.ghosts) {
    const { tilt, lift, shift, face } = ghost.pose;
    const art = heroFrame(run.hero.id, ghost.pose);
    ctx.save();
    ctx.globalAlpha = 0.35 * (1 - ghost.age / 0.28);
    ctx.translate(ghost.x, ghost.y - 5);
    ctx.scale(face, 1);
    ctx.translate(shift, -lift);
    ctx.rotate(tilt);
    ctx.drawImage(art, -37, -37, 74, 74);
    ctx.restore();
  }
}

function paintWind(ctx, fx, k) {
  ctx.rotate(fx.dir);
  ctx.globalAlpha *= 1 - k;
  const r = 24 + 88 * Math.sqrt(k);
  ctx.scale(0.55, 1);
  for (const side of [-1, 1]) {
    ribbon(ctx, side * 2.35, side * 2.45, r, 10, "#90c5c6", 0.52);
    ribbon(ctx, side * 2.2, side * 2.25, r + 5, 3, "#effbf4", 0.82);
    q(ctx, -28 - 108 * k, side * 20, 24, side * (15 + k * 31), "#99d5cb84", 3.5);
  }
}

function paintBurst(ctx, e, k) {
  const kill = e.kind === "pop",
    grade = e.grade || 0,
    crit = e.crit;
  const count = kill ? 7 + grade * 4 : crit ? 6 : 4;
  const size = kill ? e.radius * (2.2 + 0.34 * grade) : crit ? 35 : 22;
  const arc = 1 - (1 - k) ** 2;
  if (kill || crit) glow(ctx, 0, 0, e.color, size * 1.15, (1 - k) ** 2 * 0.45);
  if (kill && grade > 0) g(ctx, 0, 0, size * arc, null, e.color + "88", 3 * (1 - k));
  ctx.rotate(e.dir || e.x % $);
  for (let j = 0; j < count; j++) {
    const d = size * arc * (0.48 + 0.53 * ((j * 0.618) % 1)),
      len = (1 - k) * (kill ? 13 + grade * 3 : 9);
    ctx.rotate(2.4);
    ctx.beginPath();
    ctx.moveTo(d + len, 0);
    ctx.lineTo(d, (2.5 + grade) * (1 - k));
    ctx.lineTo(d - len * 0.46, 0);
    ctx.lineTo(d, -(1.7 + grade) * (1 - k));
    ctx.fillStyle = j % 3 ? e.color : "#ffffe7";
    ctx.fill();
  }
}

function paintTrail(ctx, shot) {
  const d = Math.min(58, shot.speed * shot.age),
    r = shot.r;
  if (d < 3) return;
  const color = shot.color;
  glow(ctx, -d * 0.32, 0, color, d * 0.76, 0.3, r * 2);
  const trail = ctx.createLinearGradient(-d, 0, 0, 0);
  trail.addColorStop(0, color + "00");
  trail.addColorStop(0.74, color + "98");
  trail.addColorStop(1, "#fbffff");
  ctx.fillStyle = trail;
  ctx.beginPath();
  ctx.moveTo(-d, 0);
  ctx.lineTo(0, -r * 0.8);
  ctx.lineTo(0, r * 0.8);
  ctx.fill();
}
function paintReflections(ctx, run, visible) {
  // 只画能落入镜头的倒影，保留原弹道、方向和敌弹预警。
  for (const shot of run.shots)
    if (visible(shot, 40)) glow(ctx, shot.x, shot.y + 12, shot.color, 14, 0.25, 28);
  for (const b of run.hostile)
    if (visible(b, 31)) glow(ctx, b.x, b.y + 11, "#ec8d73", 14, 0.26, 20);
  for (const f of run.effects)
    if (f.crit && f.kind === "spark" && visible(f, 44))
      glow(ctx, f.x, f.y + 20, "#eaba85", 39, 0.28 * (1 - f.age / f.life), 24);
};

/* === systems/strokes.js === */
"use strict";
// 每一拍都用当前坐标重新判定。只记录方向、落点和攻击快照，不持有可能已归池的目标。
function castStroke(run, weapon, target, reach, hit) {
  const stroke = w[weapon.id].stroke;
  hit.color = stroke.color;
  const swing = weapon.swing = {
    stroke, hit, reach, dir: O(run.p, target), age: 0, next: 0,
    duration: Math.min(stroke.duration, weapon.cool * 0.92),
  };
  if (stroke.kind === "crush") swing.landing = qt(target);
  advanceStroke(run, swing, 0);
}
function advanceStroke(run, swing, dt) {
  const spec = swing.stroke;
  const progress = (swing.age + dt) / swing.duration;
  while (swing.next < spec.beats.length && progress + 1e-8 >= spec.beats[swing.next]) {
    STROKE_HITS[spec.kind](run, swing, swing.next++);
  }
}
const STROKE_HITS = {
  thrust(run, {dir, reach, hit, stroke}) {
    const tip = A(run.p, dir, reach);
    run.sound("swish");
    weaponFX(run, run.p, "v4_trail", 21, 0.15, {to:tip});
    const strong = {...hit, power:hit.power * 2};
    for (const foe of foeCandidates(run, run.p, tip, stroke.width, 2)) {
      if (!foeReady(foe) || !Nt(run.p, tip, foe, stroke.width)) continue;
      const forward = (foe.x-run.p.x)*Math.cos(dir) + (foe.y-run.p.y)*Math.sin(dir);
      if (forward >= 0) J(run, foe, forward >= reach*2/3 ? strong : hit, 98);
    }
  },
  crush(run, {reach, landing, hit, stroke}) {
    const radius = stroke.radius * reach / w[hit.id].range;
    const strike = {...hit, origin:landing}, direct = {...strike, power:hit.power*2};
    run.sound("armorBreak");
    shake(run, 2.5, landing);
    weaponFX(run, landing, "rocket_sparks", 2.2*radius, 0.29);
    weaponFX(run, landing, "v4_splash", 1.8*radius, 0.23);
    for (const foe of foeCandidates(run, landing, landing, radius, 2)) {
      const dist2 = M(landing, foe);
      if (!foeReady(foe) || dist2 > (radius+foe.r) ** 2) continue;
      J(run, foe, dist2 <= (radius*0.46) ** 2 ? direct : strike, 410);
      if (foeReady(foe)) markStatus(run, foe, "break", 0, 2);
    }
  },
};

// 贴图的刀尖朝上、戟尖朝右上、锤头朝左上，转到握柄指向角色。
const STROKE_MOUNT = {thrust:Math.PI/4, crush:2.2};
// 只有已解码的模型贴图；动作与命中使用同一进度及锁定的方向/落点。
function paintStroke(ctx, run, weapon) {
  const {id, swing:s, x, y} = weapon;
  if (!s) {
    const mount = STROKE_MOUNT[w[id].stroke.kind];
    drawWeaponSprite(ctx, weaponArtId(weapon), x, y, 46, null, mount == null ? 0 : weapon.aim + mount);
    return;
  }
  const t = W(s.age / s.duration,0,1);
  const kind = s.stroke.kind;
  if (kind === "thrust") {
    const dist = s.reach*(0.22 + 0.52*(1-smooth01((t-0.16)/0.84)));
    const tip = A(run.p,s.dir,dist);
    drawWeaponSprite(ctx,weaponArtId(weapon),tip.x,tip.y,Math.min(130,s.reach*0.64),null,s.dir+STROKE_MOUNT.thrust);
  } else if (kind === "crush") {
    const down = smooth01(t/s.stroke.beats[0]);
    const lift = (1-down)*82;
    const angle = (down-1)*1.3;
    // 锤头中心在图像中心左上约 (9,16)；命中时让它落在实际伤害中心。
    drawWeaponSprite(ctx,weaponArtId(weapon),s.landing.x+9,s.landing.y-lift+16,82,null,angle);
  }
};

/* === engine/render.js === */
"use strict";
function xe(run) {
  const game = document.getElementById("game"),
    rect = game.getBoundingClientRect();
  const width = rect.width,
    height = rect.height;
  const style = getComputedStyle(game);
  const inset = (side) => parseFloat(style.getPropertyValue("padding-" + side)) || 0;
  const tall = height > width * 1.1,
    compact = height <= 540;
  const side = (compact ? 12 : 22) + Math.max(inset("left"), inset("right"));
  const top = (tall ? 93 : compact ? 46 : 78) + Math.max(inset("top"), inset("bottom"));
  const innerW = Math.max(120, width - 2 * side),
    innerH = Math.max(140, height - 2 * top);
  const scale = Math.sqrt((innerW * innerH) / (tall ? 537000 : compact ? 680000 : 645000));
  // 战场按整个画布扩展，刘海和 HUD 的留白只影响停靠和预警位置。
  const w = width / scale,
    h = height / scale;
  run?.resize(w * WORLD_SCALE, h * WORLD_SCALE, innerW / scale, innerH / scale);
  return { width, height, tall, side, top, scale, w, h, insetTop: inset("top") };
}

function drawWall(ctx, x, y, angle, length, color, clock, proximity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const count = Math.ceil(length / 78),
    len = length / count;
  const face = ctx.createLinearGradient(0, -24, 0, 6);
  for (const [at, tone] of [
    [0, "#101d2b"],
    [0.12, "#708397"],
    [0.25, "#3d5265"],
    [0.72, "#27394b"],
    [0.78, "#122335"],
    [1, "#070f1c"],
  ])
    face.addColorStop(at, tone);
  ctx.fillStyle = face;
  ctx.fillRect(-18, -24, length + 36, 30);
  for (let j = 0; j < count; j++) {
    const x0 = j * len,
      mid = x0 + len / 2;
    q(ctx, x0, -23, x0, 0, "#091a2c", 3);
    q(ctx, x0 + 3, -19, x0 + 3, -5, "#9baeb648", 1.6);
    q(ctx, x0 + 8, -16, x0 + len - 8, -16, "#ffffff19", 2);
    if (j % 3 === 1) {
      q(ctx, mid - 14, -14, mid, -7, color + "b5", 3);
      q(ctx, mid + 14, -14, mid, -7, color + "b5", 3);
      if (proximity < 140) {
        ctx.globalAlpha = (1 - proximity / 140) * (0.55 + 0.35 * Math.cos(clock * 5));
        q(ctx, mid - 12, 13, mid, 19, color, 2);
        q(ctx, mid + 12, 13, mid, 19, color, 2);
        ctx.globalAlpha = 1;
      }
    }
  }
  const light = ctx.createLinearGradient(0, 1, 0, 38);
  light.addColorStop(0, color + "48");
  light.addColorStop(1, color + "00");
  ctx.fillStyle = light;
  ctx.fillRect(0, 1, length, 37);
  q(ctx, 0, 3, length, 3, color, 2.5);
  q(ctx, 0, 7, length, 7, color + "6e", 1);
  ctx.restore();
}

function paintFloor(ctx, run, bounds, visible) {
  const {
    w,
    h,
    field: { spec },
    elapsed,
    p,
  } = run;
  const item = floors.cache.get(spec.index);
  if (item?.ready) {
    const img = item.img;
    // 等比铺满地图，在极宽屏与竖屏都保持石刻圆盘的比例。
    const turn = h > w;
    const width = turn ? h : w,
      height = turn ? w : h;
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const sw = width / scale,
      sh = height / scale;
    ctx.save();
    if (turn) {
      ctx.translate(w, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, 0, 0, width, height);
    ctx.restore();
    // 只压低背景饱和度。场地预警、敌弹与角色在此之后绘制。
    ctx.fillStyle = spec.id === "skyway" ? "#20272f70" : spec.id === "firewall" ? "#271f214a"
      : spec.id === "cache" ? "#25252d59" : "#20262937";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  paintField(ctx, run);
  if (spec.id === "cache") paintReflections(ctx, run, visible);
  ctx.restore();
  if (bounds.top < 32) drawWall(ctx, 0, 0, 0, w, spec.color, elapsed, p.y);
  if (bounds.right > w - 32) drawWall(ctx, w, 0, Math.PI / 2, h, spec.color, elapsed, w - p.x);
  if (bounds.bottom > h - 32) drawWall(ctx, w, h, Math.PI, w, spec.color, elapsed, h - p.y);
  if (bounds.left < 32) drawWall(ctx, 0, h, -Math.PI / 2, h, spec.color, elapsed, p.x);
}

function bossPointer(ctx, run) {
  for (const e of run.foes) if (e.hp > 0 && (e.elite || e.boss)) pointToBoss(ctx, run, e);
  for (const w of run.warnings) if (_t[w.id].elite || _t[w.id].boss) pointToBoss(ctx, run, w);
}
function pointToBoss(ctx, run, boss) {
  const c = run.camera,
    dx = boss.x - c.x,
    dy = boss.y - c.y;
  const k = Math.max(Math.abs(dx) / (run.viewW / 2 - 23), Math.abs(dy) / (run.viewH / 2 - 26));
  if (k <= 1.08) return;
  ctx.save();
  ctx.translate(c.x + dx / k, c.y + dy / k);
  ctx.rotate(Math.atan2(dy, dx));
  g(ctx, 0, 0, 15, "#361e33ee", "#ffbf83", 1.7);
  q(ctx, -4, -7, 5, 0, "#ffc89b", 4);
  q(ctx, -4, 7, 5, 0, "#ffc89b", 4);
  ctx.restore();
}
function drawGoldDust(ctx, { w, h, elapsed }) {
  ctx.save();
  ctx.fillStyle = "#ffdf98";
  for (let i = 0; i < 32; i++) {
    const y = ((i * 0.618 * h + elapsed * (6 + (i % 10))) % (h + 48)) - 24;
    const x = (((i * 0.273 * w + w - y * 0.47 + Math.cos(i + elapsed * 0.5) * 7) % w) + w) % w;
    const glow = 0.5 + 0.5 * Math.sin(i * 7 + elapsed * 1.3);
    ctx.globalAlpha = 0.04 + 0.18 * glow;
    if (i % 7) g(ctx, x, y, 0.65 + (i % 3) * 0.38, "#ffdfa3");
    else {
      const r = 1.8 + glow * 2.4;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const angle = (k * $) / 8,
          d = k % 2 ? r * 0.25 : r;
        ctx.lineTo(x + Math.cos(angle) * d * 0.72, y + Math.sin(angle) * d);
      }
      ctx.fill();
    }
  }
  ctx.restore();
}
function Se(t, e) {
  const i = e.elapsed;
  t.save();
  for (let s = 0; s < 7; s++) {
    const a = e.w * ((0.718 * s) % 1) + Math.sin(s * 3 + i * 0.36) * 38,
      n = e.h * ((0.381 * s) % 1) + Math.cos(s + i * 0.43) * 26;
    t.beginPath(),
      t.moveTo(a - 110, n + 20),
      t.bezierCurveTo(a - 38, n - 26 + 19 * Math.sin(i + s), a - 55, n + 26, a + 48, n - 6),
      t.quadraticCurveTo(a + 72, n - 8, a + 115, n + 24 + 7 * Math.cos(i * 0.8));
    const o = t.createLinearGradient(a - 110, 0, a + 115, 0);
    o.addColorStop(0, "#b3faff00"),
      o.addColorStop(0.55, "#b3faff10"),
      o.addColorStop(1, "#b3faff00"),
      (t.strokeStyle = o),
      (t.lineWidth = 2.7 + Math.sin(i + s)),
      t.stroke();
  }
  for (let s = 0; s < 35; s++)
    (t.fillStyle = `rgba(200,226,228,${0.14 + 0.11 * Math.sin(s * 44 + i * 1.5)})`),
      t.beginPath(),
      t.arc(
        ((e.w * 1.251 * s) % e.w) + Math.cos(s + i * 0.45) * 10,
        e.h - ((e.h * 2.39 * s + i * (5 + (s % 10))) % e.h),
        0.9 + (s % 3) * 0.5,
        0,
        $,
      ),
      t.fill();
  t.restore();
}
function g(t, e, i, s, a, n, o = 1) {
  t.beginPath(),
    t.arc(e, i, s, 0, $),
    a && ((t.fillStyle = a), t.fill()),
    n && ((t.lineWidth = o), (t.strokeStyle = n), t.stroke());
}
function q(t, e, i, s, a, n, o) {
  (t.strokeStyle = n), (t.lineWidth = o), t.beginPath(), t.moveTo(e, i), t.lineTo(s, a), t.stroke();
}
function L(ctx, id, x, y, size) {
  const art = v[id];
  // 召唤物按原图比例放进同一尺寸的画框，换图不影响中心点和碰撞范围。
  const scale = size / Math.max(art.width, art.height);
  const width = art.width * scale, height = art.height * scale;
  ctx.drawImage(art, x - width / 2, y - height / 2, width, height);
}
function St(t, e, i, s) {
  (t.fillStyle = "#05172960"), t.beginPath(), t.ellipse(e, i, s, s * 0.35, 0, 0, $), t.fill();
}
// 出场、护盾、警戒线与消散只合成预载的透明素材，不在战斗里建图或读像素。
function Ae(ctx, warning) {
  const { x, y, r, wait } = warning;
  const size = (Math.max(18, r) + 10) * (2.03 + 0.65 * wait);
  drawWeaponSprite(ctx, "v4_spawn", x, y, size, size, 0, 0.97 - 0.18 * Math.sin(wait * 15));
}
function enemyAuras(ctx, run) {
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    const { x, y, id, heading, age } = foe;
    if(foe.move || foe.boostUntil>run.elapsed)drawTrenchSignal(ctx,run,foe);
    if (id === "warden" && !(foe.freeze > 0)) {
      const size = HASTE_RADIUS * 2;
      drawWeaponSprite(ctx, "v4_haste", x, y, size, size, 0, 0.18 + 0.05 * Math.sin(age * 6));
    }
    if (foe.rushUntil > run.elapsed)
      drawWeaponSprite(ctx, "v4_haste", x, y + foe.r * 0.72, foe.r * 3, foe.r * 1.1, 0, 0.72);
    if (foe.lungeTime > 0) {
      const back = A(foe, heading, -36);
      drawWeaponSprite(ctx, "v4_aim", back.x, back.y, 80, 11, heading, 0.8);
    }
  }
}
// 贴图包含长尾焰；弹头中心在图宽约 80% 处，不能把整张图的中心当碰撞点。
function drawHostileBolt(ctx, x, y, angle, height, opacity = 1) {
  const width = 2 * height, back = width * .30;
  drawWeaponSprite(ctx,"v5_hazard_bolt",x - back*Math.cos(angle),y - back*Math.sin(angle),
    width,height,angle,opacity);
}
const firewallReach = foe => FIREWALL_TIME * FIREWALL_SPEED * chargeRate(foe);
// 战场底层保留火、冰、毒和炮弹等图像，只把实际落区轮廓及瞄准线放到飘字之上。
function enemySignals(ctx, run, view) {
  const terrain = run.field.spec.terrain;
  if (terrain.lead && (terrain.pulse?.hurt || terrain.buff?.speed < 0)) {
    const mark = terrain.frost ? "v5_frost_mark" : "v5_meteor_mark";
    for (const z of run.field.zones) {
      // 单次落雷、喷泉等打完不再伪装成待爆区。持续伤害只亮到最后一跳。
      if (z.age >= z.warm && terrain.pulse?.hurt && !(z.tick < z.life)) continue;
      view.dangerAreas.push(z.x,z.y,z.r);
      drawWeaponSprite(ctx,mark,z.x,z.y,z.r*2.16,z.r*2.16,0,z.age < z.warm ? .84 : .54);
    }
  }
  for (const z of run.zones) {
    const d = THREAT_ZONES[z.kind];
    const t = d ? z.age / d.lead : 1 - z.time / 1.2;
    const size = z.r * 2.13;
    if(d?.inner)drawWeaponSprite(ctx,"v5_frost_mark",z.x,z.y,d.inner*2.13,null,0,.82);
    drawWeaponSprite(ctx, d?.mark || "v5_meteor_mark", z.x, z.y, size, size, 0, t < 1 ? .7 + .26*t : .6);
  }
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    const {id, heading} = foe;
    if (V9_FOES[id]) drawTideFoe(ctx,run,foe,view);
    else if(V12_FOES[id]) drawShoalSignal(ctx,run,foe,view);
    if (foe.fuse > 0) {
      view.dangerAreas.push(foe.x,foe.y,95);
      drawWeaponSprite(ctx,"v5_meteor_mark",foe.x,foe.y,202,202,0,.8);
    }
    if (foe.charge > FIREWALL_TIME) tideLine(ctx, foe, heading, firewallReach(foe), 14, .9, view);
    if (!(foe.aimTime > 0)) continue;
    const reach = id === "lancer" ? LUNGE_SPEED * LUNGE_TIME * chargeRate(foe) : SNIPE_REACH;
    const lock = 1 - foe.aimTime / foe.aimDuration;
    tideLine(ctx,foe,heading,reach,id === "lancer" ? 14 : 7,.68 + .3*lock,view);
    if (lock > 0.65) {
      const point = A(foe, heading, reach * lock);
      drawWeaponSprite(ctx, "v4_hit", point.x, point.y, 22, 22, heading, 0.66);
    }
  }
}
function Gt(t, e, i, s, a) {
  g(t, e, i, s, "#e9424837", "#ff846b", 2), g(t, e, i, s * Math.max(0, a), "#ff4f4938");
}
function foeSpriteSize(id, radius) {
  return radius * (id === "lancer" ? 4.05 : id === "crawler" ? 3.03 : FOE_DEBUT.has(id) ? 2.88 : 2.52);
}
function qe(ctx, foe, elapsed, still = false) {
  const { x, y, r, id } = foe;
  const age = foe.moveRate === .01 ? Math.floor(foe.age) : foe.age;
  const bob = Math.sin(age * 9 + x * 0.019);
  const arriving = foe.arrival > 0;
  const landing = arriving ? foe.arrival / FOE_ARRIVAL : 0;
  const rise = y - 3 + bob * 2.3 - 12 * landing * landing;
  const held = !still && foe.impactUntil > elapsed;
  const strength = held ? 1 : W((foe.flash || 0) / 0.096, 0, 1);
  const inflate = foe.inflateTime > 0 ? 1.2 + .46 * (1 - foe.inflateTime / foe.windup) : 1;
  const size = foeSpriteSize(id, r) * inflate * (1 - 0.23 * landing + 0.13 * Math.sin(landing * Math.PI));
  St(ctx, x, y + r * 0.91, r);
  if (foe.rank && !(foe.vanish > 0)) {
    // 只复用原有透明光环贴图，贴地收扁，别让它看起来像范围攻击
    const ring = FOE_RANKS[foe.rank].ring;
    drawWeaponSprite(ctx,ring,x,y+r*.85,r*3.6,r*1.28,0,.94);
  }
  if (arriving) {
    const width = Math.max(48, r * 3.8);
    drawWeaponSprite(ctx, "v4_spawn", x, y + r * 0.52, width, width * 0.66, 0, 0.86 * landing);
  }
  ctx.save();
  const kick = still ? 0 : strength * 3;
  ctx.translate(x + Math.cos(foe.hitDir || 0) * kick, rise + Math.sin(foe.hitDir || 0) * kick);
  if (!still) ctx.rotate(0.063 * bob + (foe.aimTime > 0 ? 0.035 * Math.sin(age * 55) : 0));
  const face = foe.move || id === "lancer" || id === "sniper" ? foe.face || 1 : 1;
  if(foe.vanish>0)ctx.globalAlpha=.21;
  if (still) ctx.scale(face,1);
  else ctx.scale(face * (1 + (held ? .2 : .1) * strength), 1 - (held ? .21 : .12) * strength);
  if (elapsed - foe.crushedAt < 0.44) {
    const t = (elapsed - foe.crushedAt) / 0.44;
    const squash = Math.max(0, 1 - t * 3);
    ctx.translate(0, squash * r * 0.67 - Math.sin(Math.PI * t) * (foe.staged ? 5 : 30));
    ctx.scale(1 + 0.45 * squash, 1 - 0.66 * squash);
  }
  L(ctx, id, 0, 0, size);
  if (strength > 0) {
    ctx.globalAlpha *= Math.min(still ? .48 : .96, strength * 1.55);
    L(ctx, id + "Flash", 0, 0, size);
  }
  ctx.restore();
  if (foe.shield > 0) {
    const width = r * (3.72 + 0.08 * bob);
    drawWeaponSprite(ctx, "v4_shield", x, rise, width, width, 0, 0.76 + 0.2 * strength);
  }
  if (!foe.staged && (foe.rank || foe.hp < foe.max)) {
    q(ctx, x - r, y - r - 9, x + r, y - r - 9, "#172539", 5);
    q(ctx, x - r, y - r - 9, x - r + (2 * r * Math.max(0, foe.hp)) / foe.max, y - r - 9,
      foe.rank ? FOE_RANKS[foe.rank].color : "#ff8576", 3);
  }
}
// 固定在血条上，不占战斗飘字预算。隐身不暴露位置，最后一层仍留给敌弹和预警
function paintRankBadge(ctx, foe, scale) {
  if (!foe.rankBadge || foe.vanish > 0) return;
  const spec = FOE_RANKS[foe.rank];
  const font = Math.max(14,10/scale);
  const y = foe.y - foe.r - 10 - font*.28;
  ctx.save();
  ctx.font = "900 " + font + "px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.lineWidth = font*.27;
  ctx.lineJoin = "round";
  ctx.strokeStyle = foe.enraged ? "#9d1122" : "#101522";
  ctx.fillStyle = spec.color;
  const label = foe.boss ? foe.rankBadge + foe.phase : foe.rankBadge;
  ctx.strokeText(label,foe.x,y);
  ctx.fillText(label,foe.x,y);
  ctx.restore();
}
function Ee(ctx, drop, library) {
  const big = drop.large || drop.amount > 5,
    age = drop.age;
  const pulse = 0.5 + 0.5 * Math.sin(age * 5 + drop.x * 0.47);
  const size = (big ? 35 : drop.amount > 1 ? 24 : 21) * (1 + 0.09 * pulse);
  const hop = age < 0.55 ? Math.abs(Math.sin((age * Math.PI) / 0.26)) * 15 * (1 - age / 0.55) : 0;
  const y = drop.y - hop - 2 * pulse,
    x = drop.x;
  St(ctx, x, drop.y + size * 0.38, size * 0.44);
  // 常规掉落只留一层暖光；图书馆仍有更宽、更亮的拾取提示。
  glow(ctx, x, y, "#efc471", size * (library ? 1.32 : 0.88), (library ? 0.7 : 0.35) + 0.12 * pulse);
  if (big) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(age * 2);
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, size * (0.6 + i * 0.13), 0, Math.PI * 1.24);
      ctx.strokeStyle = i ? "#f0d094" : "#fff2cc";
      ctx.lineWidth = i ? 1.7 : 2;
      ctx.stroke();
      ctx.rotate(Math.PI - age * 3.8);
    }
    ctx.restore();
  }
  L(ctx, "token", x, y, size);
}
function Ce(t, e, library) {
  const i = e.x,
    s = e.y + Math.cos(e.age * 4 + e.x) * 2;
  if (e.kind === "coin") return Ee(t, e, library);
  if (e.kind === "v8_snack") return L(t, "v8_snack", i, s, 35);
  if (CHESTS[e.kind]) {
    const rare = e.kind === "rare_chest";
    g(t, i, s, rare ? 24 : 21, CHESTS[e.kind].color + "33", CHESTS[e.kind].color, 1.4);
    return L(t, e.kind, i, s, rare ? 49 : 43);
  }
  g(t, i, s, 15, "#68fbbc4a", "#99ffd5", 1);
  L(t, "supply37", i, s, 25);
}
function heroFrame(id, { frame, clip }) {
  return frame < 0 ? v[id + "Idle"] : v[id + clip][frame];
}
function heroPose(run) {
  const { p, hero } = run;
  // 松键先落脚约三帧，再缓入呼吸。只选择显示帧，短暂停顿不改步态时钟。
  const landing = !p.moving && p.stride > 0.55 && p.hurt <= 0;
  const step = Math.floor(p.walk);
  const frame = p.moving ? step : landing ? step | 1 : -1;
  const view = frame >= 0 && p.hurt <= 0 ? RUN_VIEWS[p.runDir] : null;
  const face = view ? view.face : p.face;
  const clock = (run.elapsed + (run.phase === "collect" ? run.sweepTime : 0)) * (hero.id === "tide" ? 2.64 : 2.38);
  const breath = 0.68 * Math.sin(clock);
  const restAngle = 0.012 * Math.sin(clock - 0.75);
  const dash = Math.sin(Math.PI * W(p.dash / 0.16, 0, 1));
  // 所有跑姿共用贴图基线。普通跑步不额外抬高或倾斜角色。
  if (p.hurt <= 0 || (hero.id !== "qwen" && hero.id !== "kimi")) {
    const blend = frame < 0 && p.hurt <= 0 ? 1 - p.stride * p.stride * (3 - 2 * p.stride) : 0;
    return {
      frame, face, clip: view ? view.clip : "Walk",
      lift: breath * blend + 1.2 * dash,
      tilt: restAngle * blend + 0.14 * dash,
      shift: 31 * restAngle * blend + 1.6 * dash,
    };
  }
  // 保留千问和 Kimi 原有的受击姿态。
  const phase = ((p.walk - 0.5) * Math.PI) / 2;
  const rise = Math.sin(phase) ** 2;
  const sway = Math.cos(phase - 0.21);
  const weight = p.stride * p.stride * (3 - 2 * p.stride);
  const lift = breath * (1 - weight) + weight * (4 * rise - 0.6) + 1.2 * dash;
  const tilt = restAngle * (1 - weight) + weight * (0.035 + 0.055 * sway) + 0.14 * dash;
  const shift = 31 * restAngle * (1 - weight) + weight * (0.65 + 1.55 * sway) + 1.6 * dash;
  return { lift, tilt, shift, frame, face, clip: "Walk" };
}
function Ie(t, e) {
  const { p: i, hero: s } = e;
  const pose = heroPose(e);
  const { lift, tilt, shift, frame, face } = pose;
  const hurt = i.hurt > 0 && v[s.id + "_hurt"];
  const art = hurt || heroFrame(s.id, pose);
  const drawX = i.x;
  St(t, drawX, i.y + 28, 25 - lift * 0.46);
  drawRocketRide(t, e);
  t.save();
  t.translate(drawX, i.y - 5);
  if (e.signature?.growAt != null) paintBellySlam(t, e);
  if (i.inv > 0) g(t, 0, 0, 39, "#a4f5ff27", i.hurt > 0 ? "#ff9b96" : "#a3fffd", 2);
  t.scale(face, 1);
  t.translate(shift, -lift);
  t.rotate(tilt);
  t.imageSmoothingQuality = "high";
  t.drawImage(art, -37, -37, 74, 74);
  if (!hurt && i.hurt > 0.15) {
    const flash = frame < 0 ? v[s.id + "IdleFlash"] : v[s.id + "WalkFlash"][frame];
    t.globalAlpha = 0.9;
    t.drawImage(flash, -37, -37, 74, 74);
  }
  t.restore();
  for (const o of e.kit) {
    if (o.id === "v8_bread" || o.id === "v8_bun") { drawBakery(t, e, o); continue; }
    if (w[o.id].style) { drawWorkshopArm(t,e,o); continue; }
    if (drawDeepArm(t,e,o) || drawTidalArm(t, e, o)) continue;
    if (drawEvolvedWeapon(t, e, o)) continue;
    if (drawArsenalWeapon(t, e, o) || drawSignatureWeapon(t, e, o)) continue;
    if (w[o.id].stroke) { paintStroke(t, e, o); continue; }
    if (o.swing) {
      paintMelee(t, e, o);
      continue;
    }
    if (o.station) {
      const { x: c, y: l, aim: h } = o.station;
      St(t, c, l + 14, 19),
        t.save(),
        t.translate(c, l),
        t.scale(Math.cos(h) < 0 ? -1 : 1, 1),
        L(t, weaponArtId(o), 0, o.recoil * 3, 42),
        o.recoil > 0.55 && g(t, 18, -3, 7, "#fff9bf"),
        t.restore();
    }
    t.save(), t.translate(o.x, o.y);
    if (M(o, i) < 42 ** 2) t.globalAlpha = 0.76;
    if (o.id === "white_rice") {
      const ready = o.tier === MAX_TIER;
      t.translate(0, -5 * o.recoil);
      t.rotate(0.07 * Math.sin(e.elapsed * 3));
      g(t, 0, 1, 20, ready ? "#ffc67332" : null, ready ? "#ffe598" : "#ff8c8598", 1.5);
      L(t, weaponArtId(o), 0, -2, 42);
      t.restore();
      continue;
    }
    if (o.id === "ban_seal") {
      t.translate(0, -6 * o.recoil);
      t.rotate(-0.13 + 0.09 * Math.sin(e.elapsed * 3));
      g(t, 0, 0, 19, null, "#ff8c8598", 1.2);
      L(t, weaponArtId(o), 0, 0, 41);
      t.restore();
      continue;
    }
    const r = o.aim;
    if (
      (t.rotate(r),
      Math.cos(r) < 0 && t.scale(1, -1),
      t.translate(-7 * Math.sin(o.recoil * Math.PI * 0.69), 0),
      qualityOf(o) > 1 && g(t, 0, 0, 19, null, toneOf(o) + "88", 1.2),
      L(t, weaponArtId(o), 0, 0, 41),
      o.recoil > 0.58)
    ) {
      t.translate(21, 0);
      const c = (o.recoil - 0.58) * 32;
      g(t, 0, 0, c, "#ffdf905d"),
        q(t, -4, 0, c * 1.3, 0, "#ffe594", 5),
        q(t, 2, -c * 0.5, 2, c * 0.5, "#ffffe0", 3);
    }
    t.restore();
  }
}
function ze(t, e) {
  if (e.id === "arcana_bounce") return drawWeaponSprite(t, "v4_icebolt", e.x, e.y, 37, 15, e.dir, .94);
  if (e.signature) return drawSignatureProjectile(t, e);
  if (e.id === TEA.id || e.id === PIANO.id) return paintSpecialShot(t, e);
  if (e.workshop) return drawWorkshopShot(t,e);
  if (e.deep) return drawDeepShot(t,e);
  if (e.tidal) return TIDAL_ACTIONS[e.id].paint(t, e, TIDAL_ARMS[e.id]);
  if (e.evolved) return drawEvolvedShot(t, e);
  if (drawPayload(t, e)) return;
  t.save(), t.translate(e.x, e.y), t.rotate(e.dir);
  paintTrail(t, e);
  if (e.id === "white_rice") {
    // 圆润的米粒、冷色暗部与两层半透明尾迹。
    q(t, -28, 0, -5, 0, "#f1ffff46", 4);
    q(t, -17, 0, -3, 0, "#f6ffff89", 6);
    t.rotate(0.28 * Math.sin(e.age * 17 + e.dir));
    t.beginPath();
    t.ellipse(0, 0, 8, 4.9, 0, 0, $);
    t.fillStyle = "#ffeedd";
    t.fill();
    t.strokeStyle = "#82d6ed";
    t.lineWidth = 1.2;
    t.stroke();
    t.fillStyle = "#fff";
    t.beginPath();
    t.ellipse(0.6, -1, 6.7, 3.7, -0.06, 0, $);
    t.fill();
  } else {
    q(t, -e.r * 3, 0, 0, 0, e.color + "72", e.r * 1.28),
      g(t, 0, 0, e.r, e.color, "#ffffffca", 1.4),
      g(t, 1, -1, e.r * 0.52, "#fff");
  }
  t.restore();
}
function drawSealLock(ctx, { target, age }) {
  const k = Math.min(1, age / SEAL_LOCK);
  const r = (target.r + 16) * (1 + 0.38 * (1 - k) ** 2);
  ctx.save();
  ctx.translate(target.x, target.y + target.r * 0.7);
  ctx.scale(1, 0.73);
  ctx.fillStyle = "#e5264233";
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.strokeStyle = "#ff6268";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(-r, -r, r * 2, r * 2);
  g(ctx, 0, 0, r * 0.88, null, "#ffae73c0", 1.5);
  for (let i = 0; i < 4; i++) {
    ctx.rotate($ / 4);
    ctx.beginPath();
    ctx.moveTo(r * 0.48, -r);
    ctx.lineTo(r, -r);
    ctx.lineTo(r, -r * 0.48);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#c4112b";
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#ffe5a1";
    ctx.stroke();
    q(ctx, 0, -r - 5, 0, -r * 0.77, "#ffca76", 2);
  }
  ctx.restore();
}
function drawFallingSeal(ctx, { target, age, tier }) {
  if (age < SEAL_LOCK) return;
  const k = Math.min(1, (age - SEAL_LOCK) / SEAL_DROP);
  const size = sealSize(target.r, tier === MAX_TIER);
  const bottom = target.y + target.r * 0.7;
  // 靠近上沿时缩短下落距离，保持印面与锁定框对齐。
  const height = Math.max(64, Math.min(185, bottom - size * 0.45));
  const y = bottom - height * (1 - k * (0.42 + k * 0.58)) - 0.36 * size;
  ctx.save();
  ctx.translate(target.x, y);
  ctx.globalAlpha *= Math.min(1, 0.5 + k * 3);
  const trail = ctx.createLinearGradient(0, -size * 1.45, 0, size * 0.28);
  trail.addColorStop(0, "#ff984000");
  trail.addColorStop(0.65, "#ff492372");
  trail.addColorStop(1, "#ffdf89ce");
  ctx.fillStyle = trail;
  ctx.fillRect(-size * 0.24, -size * 1.45, size * 0.48, size * 1.7);
  for (let i = -3; i <= 3; i++) {
    const x = i * size * 0.11;
    q(ctx, x, -size * (1.25 - (i % 2) * 0.16), x, size * 0.24, trail, i % 2 ? 2 : 4);
  }
  ctx.shadowColor = "#ff381e";
  ctx.shadowBlur = 7;
  L(ctx, "ban_seal", 0, 0, size);
  ctx.restore();
}
function sealSize(r, permanent) {
  return (permanent ? 109 : 88) + r * 0.96;
}
// 火漆留在地板层，Token、预警和敌弹始终在它上面。
function drawSealWax(ctx, fx) {
  const k = fx.age / fx.life,
    r = fx.radius;
  ctx.save();
  ctx.translate(fx.x, fx.y);
  ctx.rotate(-0.18);
  ctx.scale(1, 0.82);
  ctx.globalAlpha *= (1 - k * k) * 0.87;
  const wax = ctx.createRadialGradient(-r * 0.2, -r * 0.35, 0, 0, 0, r * 1.14);
  wax.addColorStop(0, "#fa4440");
  wax.addColorStop(0.74, "#a70e28");
  wax.addColorStop(0.88, "#f93739");
  wax.addColorStop(1, "#710f26");
  ctx.beginPath();
  for (let i = 0; i < 72; i++) {
    const a = ($ * i) / 72,
      d = r * (1.06 + 0.047 * Math.sin(8 * a) + 0.035 * Math.cos(13 * a));
    ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fillStyle = wax;
  ctx.fill();
  ctx.strokeStyle = "#721022";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  g(ctx, 0, 0, r * 0.88, null, "#ffb37c", 1.8);
  g(ctx, 0, 0, r * 0.8, null, "#ff9d67", 0.9);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffe3a3";
  ctx.font = "900 " + r * 0.98 + 'px "Microsoft YaHei","PingFang SC",sans-serif';
  ctx.fillText("封", 0, -r * 0.16);
  ctx.font = "900 " + r * 0.36 + "px Arial,sans-serif";
  ctx.fillText("BAN", 0, r * 0.52);
  ctx.restore();
}
function drawSealBurst(ctx, fx) {
  const alpha = ctx.globalAlpha;
  const k = fx.age / fx.life,
    r = fx.radius,
    power = fx.permanent ? 1.35 : 1;
  const reach = (1 - (1 - k) ** 3) * (r + 54) * power;
  ctx.save();
  ctx.translate(fx.x, fx.y);
  if (fx.age < 0.15) {
    const size = sealSize(fx.foeRadius, fx.permanent);
    const rebound = Math.max(0, (fx.age - 0.045) / 0.105);
    ctx.globalAlpha = alpha * (1 - rebound);
    L(ctx, "ban_seal", 0, -size * (0.36 + rebound * 0.35), size);
  }
  ctx.globalAlpha = alpha * (1 - k) ** 1.25;
  ctx.scale(1, 0.79);
  g(ctx, 0, 0, reach + 4, "#ff39201a", "#f4332f", 6 * power);
  g(ctx, 0, 0, reach, null, "#ffec9b", 3 * power);
  if (fx.permanent) g(ctx, 0, 0, reach * 0.69, null, "#ff9950", 3.5);
  const rays = fx.permanent ? 24 : 12;
  for (let i = 0; i < rays; i++) {
    ctx.rotate($ / rays);
    const d = reach * (0.8 + 0.4 * Math.sin(i * 8) ** 2);
    q(ctx, d, 0, d + (1 - k) * (i % 2 ? 10 : 25), 0, i % 2 ? "#ff6642" : "#ffdb78", 3 * power);
  }
  ctx.restore();
}
function drawVerdict(ctx, fx) {
  const k = fx.age / fx.life,
    size = 1 + Math.max(0, 1 - k * 5) * 0.23;
  ctx.save();
  ctx.translate(fx.x, fx.y - 15 - k * 39);
  ctx.scale(size, size);
  ctx.globalAlpha = Math.min(1, (1 - k) * 3);
  ctx.textAlign = "center";
  ctx.font = '900 29px Arial,"Microsoft YaHei","PingFang SC",sans-serif';
  const gradient = ctx.createLinearGradient(0, -25, 0, 3);
  gradient.addColorStop(0, "#fff9d6");
  gradient.addColorStop(0.55, "#ffdf72");
  gradient.addColorStop(1, "#ff8643");
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#4c0718";
  ctx.strokeText(fx.text, 0, 0);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#d72129";
  ctx.strokeText(fx.text, 0, 0);
  ctx.fillStyle = gradient;
  ctx.fillText(fx.text, 0, 0);
  ctx.restore();
}
function drawRiceRevival(ctx, run, scale) {
  const { x, y, age } = run.revival;
  const k = Math.min(1, age / 0.72),
    radius = 28 + 162 * (1 - (1 - k) ** 3);
  ctx.save();
  if (k < 1) {
    ctx.globalAlpha = 1 - k;
    g(ctx, x, y, radius, "#7eefff22", "#92fff4", 5);
    g(ctx, x, y, radius * 0.83, null, "#ffde84", 2.5);
    for (let i = 0; i < 16; i++) {
      const a = ($ * i) / 16 + k * 0.25;
      const point = A(run.revival, a, radius * (i % 2 ? 0.92 : 0.78));
      ctx.beginPath();
      ctx.ellipse(point.x, point.y - 34 * k, 8, 4, a + k, 0, $);
      ctx.fillStyle = i % 2 ? "#fff" : "#ffe593";
      ctx.fill();
    }
  }
  // 飘字始终留在战场内，最后绘制，不受普通命中特效数量上限影响。
  ctx.globalAlpha = Math.min(1, (1.5 - age) * 3.5);
  const zoom = W(0.76 / scale, 1, Math.min(1.8, run.viewW / 305));
  const left = run.camera.x - run.viewW / 2,
    upper = run.camera.y - run.viewH / 2;
  const center = W(x, left + 150 * zoom, left + run.viewW - 150 * zoom);
  const offset = 51 + 38 * zoom;
  const top = y < upper + offset + 70 * zoom ? y + offset + 17 : y - offset;
  ctx.translate(center, W(top - 17 * k, upper + 62 * zoom, upper + run.viewH - 55 * zoom));
  const pop = zoom * (1 + Math.sin(Math.min(1, age / 0.29) * Math.PI) * 0.08);
  ctx.scale(pop, pop);
  ctx.fillStyle = "#10243df5";
  ctx.strokeStyle = "#ffe392";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-134, -36, 268, 72, 18);
  ctx.fill();
  ctx.stroke();
  L(ctx, "white_rice", -94, -1, 58);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffe785";
  ctx.font = '900 27px "Microsoft YaHei",sans-serif';
  ctx.fillText("干饭续命！", 30, -5);
  ctx.fillStyle = "#b1fff0";
  ctx.font = 'bold 16px "Microsoft YaHei",sans-serif';
  ctx.fillText("满血复活 · 白米饭 −1 阶", 30, 20);
  ctx.restore();
}
function paintEnemyFeedback(ctx, e, still) {
  const k = W(e.age / e.life, 0, 1), ease = 1 - (1 - k) ** 3;
  const { x, y, radius: r, grade = 0, dir = 0 } = e;
  if (e.kind === "foeMend") {
    const width = r * (1.3 + 1.6 * ease);
    drawWeaponSprite(ctx, "v4_heal", x, y - r * (0.6 + k), width, width, 0, 1 - k * k);
  } else if (e.kind === "wardBreak") {
    const width = r * (3.5 + 2.9 * ease);
    drawWeaponSprite(ctx, "v4_shield", x, y, width, width, k, (1 - k) ** 2);
    drawWeaponSprite(ctx, "v4_splash", x, y, width, width, -k, 0.85 * (1 - k));
  } else if (e.kind === "spark") {
    const width = (e.crit ? 55 : 34) * (0.58 + 0.54 * ease);
    drawWeaponSprite(ctx, "v4_hit", x, y, width, width, dir + 0.3 * k, 1 - k);
  } else {
    // 死亡只占用一个特效槽；沿末次攻击方向弹开，随后用同一张碎片图扩散。
    const distance = (grade >= 2 ? 20 : 35) * ease;
    const rise = Math.sin(k * Math.PI) * 18;
    const size = foeSpriteSize(e.id, r) * (1 - k * k);
    const width = r * (1.68 + (4.3 + grade * 0.47) * ease);
    if (!still && e.id && k < 0.82) {
      const face = _t[e.id]?.move || e.id === "lancer" || e.id === "sniper" ? e.face || 1 : 1;
      ctx.save();
      ctx.translate(x + Math.cos(dir) * distance, y + Math.sin(dir) * distance - rise);
      ctx.rotate(k * Math.sign(Math.cos(dir)) * 1.8);
      ctx.scale(face, 1);
      ctx.globalAlpha *= Math.max(0, 0.92 - 1.12 * k);
      L(ctx, e.id, 0, 0, size);
      ctx.restore();
    }
    drawWeaponSprite(ctx, "v4_splash", x, y, width, width, dir + 0.32 * k, 1 - k * k);
    if (grade >= 2) drawWeaponSprite(ctx, "v4_hit", x, y, width * 0.64, width * 0.64, -k, 1 - k);
  }
}
function Ut(t, e, still = false) {
  if (e.kind === "pop" || e.kind === "spark" || e.kind === "wardBreak" || e.kind === "foeMend")
    return paintEnemyFeedback(t, e, still);
  if (e.kind === "prismFrame" || e.kind === "echoWave" || e.kind === "goldBreath") return paintSignatureFX(t, e);
  if (e.kind === "weaponVFX") return drawArsenalFX(t, e);
  if (e.kind === "rocketImpact") return drawRocketImpact(t, e);
  if (e.verdict) return drawVerdict(t, e);
  const i = e.age / e.life;
  t.save(), t.translate(e.x, e.y), (t.globalAlpha *= 1 - i * i);
  const s = e.color;
  if (e.damage) {
    const drift = 1 - (1 - i) ** 3;
    t.translate((Math.cos(e.dir) * 17 + (e.lane - 1) * 23) * drift,
      -9 * Math.sin(i * Math.PI) - 7 * e.lane);
  }
  if (!still && e.kind === "text" && e.crit) {
    const pop = 1 + 0.5 * Math.exp(-5 * i) * Math.sin(i * 17) - 0.21 * Math.exp(-44 * i);
    t.translate(0, -17 - i * 39);
    t.scale(pop, pop);
    t.translate(0, 17 + i * 39);
  }
  if (e.kind === "text")
    (t.textAlign = "center"),
      (t.font = `900 ${e.damage ? (e.crit ? 29 : 20) : e.crit ? 24 : 17}px ${e.damage ? 'ui-monospace,Consolas,"Liberation Mono",monospace' : 'Arial,"Microsoft YaHei",sans-serif'}`),
      (t.lineWidth = e.damage ? (e.crit ? 5.6 : 4.5) : 4),
      (t.strokeStyle = e.damage && e.crit ? "#632f24" : "#14253c"),
      (t.fillStyle = s),
      t.strokeText(e.text, 0, -17 - i * 39),
      t.fillText(e.text, 0, -17 - i * 39);
  else if (e.kind === "beam" || e.kind === "arc") {
    beamSprite(t, {x:0, y:0}, {x:e.to.x-e.x, y:e.to.y-e.y}, e.kind === "beam" ? "v4_trail" : "v4_icebolt", e.kind === "beam" ? 20 : 15, 0.82);
    const { x: a, y: n } = e.to,
      o = a - e.x,
      r = n - e.y;
    if ((t.beginPath(), t.moveTo(0, 0), e.kind === "arc"))
      for (let c = 1; c < 8; c++) t.lineTo((c * o) / 8 + Math.sin(c * 4) * 9, (c * r) / 8 + Math.cos(c * 5) * 10);
    t.lineTo(o, r),
      (t.strokeStyle = s + "77"),
      (t.lineWidth = 10),
      t.stroke(),
      (t.lineWidth = 3),
      (t.strokeStyle = "#fffbdd"),
      t.stroke();
  } else if (e.kind === "blast") g(t, 0, 0, e.radius * (1 - (1 - i) ** 3), s + "25", s, 3.8 * (1 - i));
  else if (e.kind === "wind") paintWind(t, e, i);
  else paintBurst(t, e, i);
  t.restore();
}
// 密集时只在显示层筛数字：同一小格优先保留最新暴击，绝不更改效果池与实际伤害。
// 格子固定在世界坐标，镜头跟随时不会反复重选。玩家受伤、治疗等文字不参与抽稀。
function paintBattleText(ctx, run, view, visible) {
  const effects = run.effects, cells = view.damageCells, still = view.motion.matches;
  const compact = effects.length > (view.clearFX ? 12 : 48);
  const step = Math.max(1, .63/view.frame.scale);
  cells.clear();
  if (view.clearFX) ctx.globalAlpha = .72;
  for (let pass=compact ? 1 : 0; pass>=0; --pass) {
    for (let j=effects.length-1; j>=0; --j) {
      const fx=effects[j];
      if (fx.kind!=="text" || typeof fx.text!=="number" || !visible(fx,157)) continue;
      if (compact) {
        if (+!!fx.crit !== pass) continue;
        const key = Math.floor(fx.x/(44*step)) + 65536*Math.floor(fx.y/(26*step));
        if (cells.has(key)) continue;
        cells.add(key);
      }
      Ut(ctx,fx,still);
    }
  }
  ctx.globalAlpha=1;
  for (const fx of effects)
    if (fx.kind==="text" && typeof fx.text!=="number" && visible(fx,157)) Ut(ctx,fx,still);
}
class De {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.motion = matchMedia("(prefers-reduced-motion: reduce)");
    this.shakeOn = true;
    this.clearFX = false;
    this.dangerLines = [];
    this.dangerAreas = [];
    this.damageCells = new Set();
  }
  resize(run) {
    const f = (this.frame = xe(run));
    // 仅高清角色提高画布上限，避免 1080p @2x 等屏幕先缩小再由 CSS 放大。
    const maxPixels = HD_HERO_CROPS[run?.hero?.id] ? 4096 * 4096 : 4300000;
    this.dpr = Math.min(devicePixelRatio || 1, 3, Math.sqrt(maxPixels / (f.width * f.height)));
    this.canvas.width = Math.round(f.width * this.dpr);
    this.canvas.height = Math.round(f.height * this.dpr);
    this.dx = this.canvas.width / f.width;
    this.dy = this.canvas.height / f.height;
    this.vignette = null;
    this.offset = null;
  }
  screenToWorld(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect(),
      f = this.frame;
    return {
      x: (((clientX - r.left) * f.width) / r.width - this.offset.x) / f.scale,
      y: (((clientY - r.top) * f.height) / r.height - this.offset.y) / f.scale,
    };
  }
  paint(e) {
    const i = this.ctx,
      { width, height, scale: a } = this.frame;
    const amp = this.shakeOn && !this.motion.matches ? e.shake * Math.min(1, a) : 0;
    const t = e.elapsed + (e.phase === "collect" ? e.sweepTime : 0);
    const ox = width / 2 - e.camera.x * a + amp * Math.sin(t * 118),
      oy = height / 2 - e.camera.y * a + amp * 0.73 * Math.sin(t * 135 + 0.7);
    this.offset = { x: ox, y: oy };
    const bounds = { left: -ox / a, top: -oy / a, right: (width - ox) / a, bottom: (height - oy) / a };
    const visible = (obj, pad) =>
      obj.x >= bounds.left - pad &&
      obj.x <= bounds.right + pad &&
      obj.y >= bounds.top - pad &&
      obj.y <= bounds.bottom + pad;
    const spec = e.field.spec;
    i.setTransform(this.dx, 0, 0, this.dy, 0, 0);
    i.fillStyle = "#081322";
    i.fillRect(0, 0, width, height);
    i.setTransform(this.dx * a, 0, 0, this.dy * a, this.dx * ox, this.dy * oy);
    i.lineJoin = i.lineCap = "round";
    paintFloor(i, e, bounds, visible);
    i.save();
    i.setTransform(this.dx, 0, 0, this.dy, 0, 0);
    if (!this.vignette || this.map !== spec.id) {
      this.map = spec.id;
      this.vignette = i.createRadialGradient(
        width / 2,
        height / 2,
        height * 0.28,
        width / 2,
        height / 2,
        Math.hypot(width, height) / 2,
      );
      this.vignette.addColorStop(0, "#07152600");
      this.vignette.addColorStop(0.65, "#04101b13");
      this.vignette.addColorStop(1, "#11191e66");
    }
    i.fillStyle = this.vignette;
    i.fillRect(0, 0, width, height);
    if (spec.id === "firewall") {
      const pulse = this.motion.matches ? 0.13 : 0.16 + 0.12 * Math.cos(t * 3.8);
      for (const side of [0, width]) {
        const alarm = i.createLinearGradient(side, 0, side ? width * 0.82 : width * 0.18, 0);
        alarm.addColorStop(0, "#ff4e27");
        alarm.addColorStop(1, "#ff410000");
        i.globalAlpha = pulse;
        i.fillStyle = alarm;
        i.fillRect(side ? width * 0.82 : 0, 0, width * 0.18, height);
      }
    }
    i.restore();
    const reduced = this.motion.matches;
    if (this.clearFX) i.globalAlpha = .53;
    for (const field of e.poisonFields) if (visible(field, field.r * 1.2)) drawPoisonField(i, field);
    for (const r of e.effects) if (r.kind === "sealWax") drawSealWax(i, r);
    if (this.clearFX) i.globalAlpha = 1;
    paintPerformanceGround(i, e, this.motion.matches, this.touchAim);
    paintSignatureGround(i, e, this.motion.matches, this.touchAim);
    if (e.hazard?.kind && e.hazard.age >= HAZARDS[e.hazard.kind].lead - 1e-8)
      paintHazardGround(i, e, reduced);
    for (const seal of e.seals) drawSealLock(i, seal);
    for (const r of e.zones) r.kind ? drawThreat(i,r) : Gt(i, r.x, r.y, r.r, 1 - r.time / 1.2);
    for (const r of e.foes)
      if ((r.fuse && Gt(i, r.x, r.y, 95, 1 - r.fuse / (r.windup || .72)), r.charge > FIREWALL_TIME)) {
        const c = Math.cos(r.heading) * firewallReach(r),
          l = Math.sin(r.heading) * firewallReach(r);
        q(i, r.x, r.y, r.x + c, r.y + l, "#ff5d5246", r.r * 1.86), q(i, r.x, r.y, r.x + c, r.y + l, "#ff7868", 3);
      }
    enemyAuras(i, e);
    for (const r of e.drops) if (visible(r, 40)) Ce(i, r, spec.id === "library");
    for (const r of e.foes) if (visible(r, 88)) {
      qe(i, r, e.elapsed, reduced);
      drawAilments(i, e, r, this.motion.matches, this.clearFX);
      if (e.piano) paintMusicMarks(i, e, r);
      if (e.signature || r.stunUntil > e.elapsed) paintSignatureMark(i, e, r, this.motion.matches);
    }
    for (const r of e.foes)
      if (r.rank && visible(r, 88)) paintRankBadge(i, r, a);
    if (this.clearFX) i.globalAlpha = .55;
    for (const r of e.shots) if (visible(r, 68) || r.signature === "bun") ze(i, r);
    paintPerformance(i, e, this.motion.matches);
    for (const seal of e.seals) drawFallingSeal(i, seal);
    for (const lob of e.eggLobs) drawEggLob(i, lob);
    for (const r of e.effects) if (r.kind === "sealBurst") drawSealBurst(i, r);
    if (this.clearFX) i.globalAlpha = 1;
    paintSpecialHeroes(i, e, this.motion.matches);
    if (!reduced && !this.clearFX) paintGhosts(i, e);
    Ie(i, e);
    paintSignatureActor(i, e, this.motion.matches);
    if(e.p.chillUntil>e.elapsed)drawWeaponSprite(i,"v4_snow",e.p.x,e.p.y+21,74,32,0,.88);
    if(e.p.burning>0)drawWeaponSprite(i,"v4_fire",e.p.x-24,e.p.y,45,57,0,.9);
    if (this.clearFX) i.globalAlpha = .40;
    for (const r of e.effects) if (r.kind !== "text" && r.kind !== "sealWax" && r.kind !== "sealBurst") {
      if ((r.kind==="spark" || r.kind==="pop") && !visible(r, Math.max(70, (r.radius || 0)*5))) continue;
      Ut(i, r, reduced);
    }
    paintBattleText(i, e, this, visible);
    paintHeatLabels(i, e, a);
    if (e.revival) drawRiceRevival(i, e, a);
    // 危险信息最后绘制，不会被高亮的扫击、数字和掉落物吞没。
    for (const r of e.warnings) if (visible(r, 65)) Ae(i, r);
    this.dangerLines.length = this.dangerAreas.length = 0;
    enemySignals(i, e, this);
    paintHazardWarning(i, e, a, reduced, this);
    bossPointer(i, e);
    for (const r of e.hostile) {
      if (!visible(r, 30)) continue;
      if (r.deep) {
        drawHostileBolt(i,r.x,r.y,Math.atan2(r.vy,r.vx),Math.max(r.r * 2 + 5,8/a));
        continue;
      }
      if (r.sniper) {
        const dir = Math.atan2(r.vy, r.vx), tail = A(r, dir, -17);
        drawWeaponSprite(i, "v4_aim", tail.x, tail.y, 42, 13, dir, 0.95);
      }
      const size = Math.max(r.r, 3/a);
      if (!this.clearFX) glow(i, r.x, r.y, "#ff423c", size*3.6, .56);
      g(i,r.x,r.y,size + Math.max(3,1.65/a),"#541027ed");
      g(i,r.x,r.y,size,"#e22e29","#ffe6b2",Math.max(1.8,1/a));
      g(i,r.x-1,r.y-1,Math.max(2.1,1/a),"#fff5cf");
    }
  }
};

/* === ui/input.js === */
"use strict";
const Oe = ["KeyW", "KeyS", "KeyA", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
class Le {
  constructor(e, i, camera, currentRun) {
    this.camera = camera;
    this.currentRun = currentRun;
    (this.keys = new Set()),
      this.reset(),
      window.addEventListener("keydown", (s) => {
        if (!(s.metaKey || s.altKey || s.ctrlKey)) {
          if (s.code === "Escape" || s.code === "KeyP") {
            s.preventDefault();
            s.repeat || i("escape");
            return;
          }
          if (!e()) {
            s.code === "Enter" && !s.repeat && !s.target.closest("button,a,select,input") && i("enter");
            return;
          }
          if (s.code === "KeyE" && !s.isComposing) {
            s.preventDefault();
            if (s.repeat) return;
            if (document.getElementById("tea-power")) this.throwTea = true;
            else if (document.querySelector("#god-power:enabled")) this.god = true;
            return;
          }
          (!Oe.includes(s.code) && s.code !== "Space") ||
            (s.preventDefault(), s.code === "Space" && !s.repeat && (this.dash = !0), this.keys.add(s.code));
        }
      }),
      window.addEventListener("keyup", (s) => this.keys.delete(s.code)),
      window.addEventListener("blur", () => this.reset()),
      document.addEventListener("contextmenu", (s) => {
        if (e()) s.preventDefault();
      }),
      document.addEventListener("pointerdown", (s) => {
        if (!e()) return;
        if (s.button === 2) {
          s.preventDefault();
          this.aim = camera.screenToWorld(s.clientX, s.clientY);
          this.dash = true;
          return;
        }
        if (s.pointerType !== "mouse") this.cursor = null;
        else if (s.button === 0 && !s.target.closest("button") && document.querySelector(".hud.has-bun")) {
          this.cursor = { x:s.clientX, y:s.clientY };
          this.throwBun = true;
        }
        const button = s.target.closest("#tea-power, #bun-power");
        if (button) {
          s.preventDefault();
          if (s.button !== 0 || this.drag) return;
          if (s.pointerType === "mouse") {
            if (button.id === "tea-power") this.throwTea = true;
            else this.autoBun = true;
            return;
          }
          // 左边仍走原移动摇杆。右指独立捕获，拖过冲刺键也不会误触。
          this.drag = { id:s.pointerId, button, tea:button.id === "tea-power",
            x:s.clientX, y:s.clientY, dx:0, dy:0, stick:this.stick, state:"hold" };
          button.dataset.gesture = "hold";
          button.setPointerCapture(s.pointerId);
          return;
        }
        const god = s.target.closest("#god-power");
        if (god) {
          s.preventDefault();
          if (!god.disabled && s.button === 0) this.god = true;
          return;
        }
        if (s.target.closest("#dash")) {
          s.preventDefault();
          this.dash = !0;
          return;
        }
        if (s.target.closest("button") || this.pointer != null) return;
        const a = document.getElementById("pad"),
          n = a.getBoundingClientRect();
        if (s.pointerType === "mouse" || s.button !== 0) return;
        s.preventDefault(), (this.pointer = s.pointerId);
        const o = s.target.closest("#pad"),
          box = a.offsetParent.getBoundingClientRect();
        (this.origin = o ? { x: n.left + n.width / 2, y: n.top + n.height / 2 } : { x: s.clientX, y: s.clientY }),
          (a.style.left = this.origin.x - box.left + "px"),
          (a.style.top = this.origin.y - box.top + "px"),
          a.classList.add("active"),
          a.setPointerCapture(s.pointerId),
          this.track(s);
      }),
      document.addEventListener("pointermove", (s) => {
        if (s.pointerType === "mouse" && e() && document.querySelector("#tea-power, .hud.has-bun")) {
          this.cursor ??= {};
          this.cursor.x = s.clientX;
          this.cursor.y = s.clientY;
        }
        if (this.drag?.id === s.pointerId) this.trackThrow(s);
        else this.track(s);
      });
    for (const s of ["pointerup", "pointercancel", "lostpointercapture"])
      document.addEventListener(s, (a) => {
        if (a.pointerId === this.drag?.id) {
          if (s === "pointerup" && e()) {
            this.trackThrow(a);
            const d = this.drag;
            if (d.state === "aim") {
              this.castPoint = this.landing(d);
              if (this.castPoint) {
                if (d.tea) this.throwTea = true;
                else this.throwBun = true;
              }
            } else if (d.state === "hold") {
              // 短按保留奶茶的摇杆/自动选点；豆沙包则撤掉指定落点、恢复自动。
              if (d.tea) {
                this.throwTea = true;
                // 两指同帧松开也用最后一次非空摇杆方向，不必先停步再选点。
                const move = this.pointer == null ? d.stick : this.stick;
                if (move.x || move.y) {
                  const run = this.currentRun();
                  this.castPoint = A(run.p,Math.atan2(move.y,move.x),Math.min(TEA.stickReach,teaReach(run)));
                }
              } else this.autoBun = true;
            }
          }
          this.clearThrow();
        }
        if (this.pointer === a.pointerId) {
          // 正常先松左指需保留方向；系统取消或捕获丢失不应给后一次投掷借用。
          if (this.drag && s !== "pointerup") this.drag.stick = { x:0, y:0 };
          this.resetPad();
        }
      });
  }
  trackThrow(e) {
    const d = this.drag;
    d.dx = e.clientX - d.x;
    d.dy = e.clientY - d.y;
    const radius = Math.hypot(d.dx,d.dy);
    // 区分轻点和拖回取消，方向切换时保留 4 px 迟滞。
    const state = radius >= 14 ? "aim" :
      radius <= 10 && d.state !== "hold" ? "cancel" : d.state;
    if (d.state !== state) d.button.dataset.gesture = d.state = state;
  }
  landing(d) {
    const run = this.currentRun();
    if (!run || run.phase !== "fight") return null;
    const arm = d.tea ? null : run.kit.find(a => a.id === "v8_bun");
    if (d.tea ? !run.tea : !arm) return null;
    const reach = d.tea ? teaReach(run) : vt(arm,run.stats);
    const r = Math.hypot(d.dx,d.dy);
    // 贴近屏幕底边仍可朝下扔满射程；落点随走位预览，松手才锁定世界坐标。
    const scale = reach * W((r - 8)/30,0,1) / (r || 1);
    return Y(run,{x:run.p.x+d.dx*scale,y:run.p.y+d.dy*scale},d.tea ? 9 : 12);
  }
  clearThrow() {
    if (this.drag) delete this.drag.button.dataset.gesture;
    this.drag = null;
    this.camera.touchAim = null;
  }
  track(e) {
    if (e.pointerId !== this.pointer) return;
    const i = document.getElementById("pad");
    if (!i) return;
    const s = e.clientX - this.origin.x,
      a = e.clientY - this.origin.y,
      n = Math.hypot(s, a),
      radius = i.offsetWidth * 0.31,
      o = Math.min(1, radius / (n || 1)),
      strength = W((n - 4) / Math.max(10, radius * 0.84 - 4), 0, 1);
    (i.firstChild.style.transform = `translate(${s * o}px,${a * o}px)`),
      (this.stick = n > 4 ? { x: (strength * s) / n, y: (strength * a) / n } : { x: 0, y: 0 });
    // 输入事件可能在相邻逻辑帧间完成换向、松指。用实际摇杆事件更新，
    // 不能在 read() 中用松手复位后的零向量覆盖最后一次有效方向。
    if (this.drag) this.drag.stick = this.stick; // 主动拖回死区视为取消定向。
  }
  resetPad() {
    const e = document.getElementById("pad");
    e && (e.classList.remove("active"), (e.style.left = e.style.top = e.firstChild.style.transform = "")),
      (this.pointer = null),
      (this.stick = { x: 0, y: 0 });
  }
  reset() {
    this.clearThrow();
    this.autoBun = false;
    this.castPoint = null;
    this.aim = null;
    this.cursor = null;
    this.throwTea = this.throwBun = false;
    this.god = false;
    this.keys.clear(), (this.dash = !1), this.resetPad();
  }
  read() {
    const e = (n, o) => Number(this.keys.has(n) || this.keys.has(o)),
      i = e("KeyD", "ArrowRight") - e("KeyA", "ArrowLeft") + this.stick.x,
      s = e("KeyS", "ArrowDown") - e("KeyW", "ArrowUp") + this.stick.y,
      a = this.dash,
      god = this.god,
      throwTea = this.throwTea, throwBun = this.throwBun, autoBun = this.autoBun,
      cursor = this.castPoint || (this.cursor && this.camera.offset ? this.camera.screenToWorld(this.cursor.x, this.cursor.y) : null),
      aim = this.aim;
    this.camera.touchAim = this.drag?.state === "aim" ? this.landing(this.drag) : null;
    this.castPoint = null;
    this.autoBun = false;
    this.aim = null;
    this.god = false;
    this.throwTea = this.throwBun = false;
    return (this.dash = !1), { x: i, y: s, dash: a, aim, god, throwTea, throwBun, autoBun, cursor };
  }
};

/* === engine/pool.js === */
"use strict";

// 池归单局所有，离开对局即可整体回收。标记不可枚举，复制伤害快照不会复制对象所有权。
const POOL_OWNER = Symbol("poolOwner");
const POOL_SCRATCH = Symbol("poolScratch");
const POOL_BOUNDS = Object.freeze({
  text: 240, effects: 256, hostile: 1024, foe: 384, shots: 768, volley: 256, drops: 2048,
  seals: 64, eggLobs: 64, poisonFields: 256, ghosts: 16, zones: 128, hazardBolts: 9,
  sauce: 96, phantoms: 12, herd: 12,
  cups: 4, stains: 6, fragments: 48,
});
function poolTake(run, kind) {
  const table = run.pools || (run.pools = Object.create(null));
  const bucket = table[kind] || (table[kind] = {
    kind, free: [], active: 0, peak: 0, created: 0, reused: 0, released: 0, discarded: 0,
  });
  let obj = bucket.free.pop();
  if (obj) bucket.reused++;
  else {
    obj = kind === "volley" ? new Map() : {};
    Object.defineProperty(obj, POOL_OWNER, { value: null, writable: true });
    if (kind === "shots" || kind === "eggLobs" || kind === "hazardBolts" || kind === "cups") {
      Object.defineProperty(obj, POOL_SCRATCH, { value: { to: { x: 0, y: 0 } } });
    }
    bucket.created++;
  }
  obj[POOL_OWNER] = bucket;
  bucket.active++;
  if (bucket.active > bucket.peak) bucket.peak = bucket.active;
  return obj;
}
function poolGive(run, kind, obj) {
  const bucket = run.pools?.[kind];
  // 测试夹具、跨局误传及重复归还都不会混入可用池。
  if (!bucket || !obj || obj[POOL_OWNER] !== bucket) return false;
  if (kind === "shots") {
    // 散弹同轮共享一张分伤表，最后一颗离场才清。穿透、回旋和脉冲去重集每弹独享。
    if (obj.volley && --obj.volley.users === 0) poolGive(run, "volley", obj.volley);
    const scratch = obj[POOL_SCRATCH];
    scratch.hits?.clear();
    scratch.resolved?.clear();
  } else if (kind === "volley") obj.clear();
  else if (kind === "eggLobs") poolGive(run, "lobHit", obj.hit);
  // 不用 delete，保留热对象的隐藏类；所有关联对象、可选布尔开关和计时器均要断开。
  for (const key in obj) obj[key] = undefined;
  obj[POOL_OWNER] = null;
  bucket.active--;
  bucket.released++;
  if (bucket.free.length < (POOL_BOUNDS[kind] ?? 128)) bucket.free.push(obj);
  else bucket.discarded++;
  return true;
}
function releaseListed(run, name, obj) {
  poolGive(run, name === "effects" && obj.kind === "text" ? "text" : name, obj);
}
function poolClear(run, name) {
  const list = run[name];
  if (!list) return (run[name] = []);
  for (let i = 0; i < list.length; i++) releaseListed(run, name, list[i]);
  list.length = 0;
  return list;
}
// 保持绘制和命中次序，不为每一帧创建 filter 结果数组。
function poolFilter(run, name, keep, dt) {
  const list = run[name];
  let write = 0;
  for (let i = 0; i < list.length; i++) {
    const obj = list[i];
    if (keep(obj, run, dt)) list[write++] = obj;
    else releaseListed(run, name, obj);
  }
  list.length = write;
}
const keepShot = shot => shot.left > 0;
const keepEnemyShot = (b, run) => b.life > 0 && b.x > -10 && b.x < run.w + 10 && b.y > -10 && b.y < run.h + 10;
const keepEgg = lob => lob.age + 1e-9 < lob.flight;
const keepCloud = field => field.age + 1e-9 < field.life;
const keepZone = zone => zone.time > 0;
const keepDrop = drop => !drop.done;
const keepEffect = (fx, run, dt) => (fx.age += dt) < fx.life;
const keepGhost = (ghost, run, dt) => (ghost.age += dt) < 0.28;
function spawnDrop(run, kind, x, y, amount = 0, large = false, margin = 16) {
  const drop = poolTake(run, "drops");
  drop.kind = kind;
  drop.x = x;
  drop.y = y;
  drop.age = 0;
  drop.amount = amount;
  drop.large = large;
  drop.done = drop.magnet = false;
  run.drops.push(Y(run, drop, margin));
  return drop;
}
function poolPoint(entity, point) {
  const pos = entity[POOL_SCRATCH].to;
  pos.x = point.x;
  pos.y = point.y;
  return pos;
}
function spawnShot(run, hit, x, y, dir, speed, radius, left) {
  const shot = poolTake(run, "shots");
  shot.id = hit.id;
  shot.core = hit.core;
  shot.power = hit.power;
  shot.tier = hit.tier;
  shot.color = hit.color;
  shot.affix = hit.affix;
  shot.x = x;
  shot.y = y;
  shot.dir = dir;
  shot.r = radius;
  shot.speed = speed;
  shot.left = left;
  shot.age = 0;
  const scratch = shot[POOL_SCRATCH];
  shot.hits = scratch.hits || (scratch.hits = new Set());
  if (hit.volley) {
    shot.volley = hit.volley;
    hit.volley.users++;
  }
  if (hit.id === "pulse") shot.resolved = scratch.resolved || (scratch.resolved = new Set());
  run.shots.push(shot);
  return shot;
}
function spawnVFX(run, kind, x, y) {
  const items = run.effects;
  // 达到画面预算时复用最老一项；特效不负责战斗计时或碰撞。
  if (items.length >= 220) releaseListed(run, "effects", items.shift());
  const fx = poolTake(run, kind === "text" ? "text" : "effects");
  fx.kind = kind;
  fx.x = x;
  fx.y = y;
  fx.age = 0;
  items.push(fx);
  return fx;
}
function spawnHitFX(run, foe, hit, direction, amount, crit, permanent) {
  if (!permanent && amount > 0) {
    const text = spawnVFX(run, "text", foe.x, foe.y);
    text.text = Math.round(amount * 10) / 10;
    text.damage = true;
    text.crit = crit;
    text.dir = direction;
    text.lane = foe.numberLane = ((foe.numberLane ?? 1) + 1) % 3;
    text.color = crit ? "#ffdc72" : "#fff8eb";
    text.life = crit ? 0.56 : 0.44;
  }
  const spark = spawnVFX(run, "spark", foe.x, foe.y);
  spark.color = hit.color;
  spark.life = 0.21;
  spark.crit = crit;
  spark.dir = hit.dir ?? direction;
}
// 只报实回量，过量治疗仍照常给法则蓄能。小额连续再生攒到 1 点再报，连吸在同一行合计
function showHealing(run, gained, requested) {
  const p = run.p;
  p.healed = (p.healed || 0) + gained;
  if (p.healed < .05 || (requested < 1 && p.healed < 1-1e-8)) return;
  let fx = p.healText;
  // 目标被短效预算挤出后不可改写复用的对象
  if (!fx?.healing || fx.age >= .39) {
    fx = p.healText = spawnVFX(run,"text",p.x+29,p.y-21);
    fx.life=.59;
    fx.color="#80ffb0";
    fx.healing=0;
  }
  fx.healing += p.healed;
  fx.text="+" + Number(fx.healing.toFixed(1));
  p.healed = 0;
}
function spawnTick(run, x, y, value, color, life) {
  const text = spawnVFX(run, "text", x, y);
  text.text = value;
  text.color = color;
  text.life = life;
};

/* === engine/spatial.js === */
"use strict";

// 桶只存下标。中心只注册一次；查询矩形按本批次最大的实体半径外扩，
// 因而跨桶的首领、穿越多桶的飞轮都不会漏检，也不用额外 Set 去重。
const HASH_SIDE = 64;
const bucketKey = (x, y) => y * 1048576 + x;
const inCreationOrder = (a, b) => a - b;
class CombatGrid {
  constructor() {
    this.table = new Map();
    this.used = [];
    this.indices = [];
    this.output = [[], [], [], [], []];
    this.queries = this.candidates = this.possible = this.rebuilds = 0;
    this.invalidate();
  }
  invalidate(keepSlots = false) {
    for (const bucket of this.used) bucket.length = 0;
    this.used.length = 0;
    if (this.table.size > 4096) this.table.clear();
    if (!keepSlots) for (const result of this.output) result.length = 0;
    this.source = null;
    this.count = this.maxRadius = 0;
  }
  begin(source) {
    this.invalidate(true);
    this.source = source;
    this.count = source.length;
    this.rebuilds++;
  }
  insert(index, cell) {
    const f = this.source[index];
    const key = cell ?? bucketKey(Math.floor(f.x / HASH_SIDE), Math.floor(f.y / HASH_SIDE));
    let bucket = this.table.get(key);
    if (!bucket) this.table.set(key, bucket = []);
    if (!bucket.length) this.used.push(bucket);
    bucket.push(index);
    if (f.r > this.maxRadius) this.maxRadius = f.r;
  }
  rebuild(source) {
    this.begin(source);
    for (let i = 0; i < source.length; i++) this.insert(i);
  }
  // 返回借用缓冲区，不能跨帧保存。各槽给弹道、爆炸、近战、附加效果和击杀传染，避免嵌套覆盖。
  query(from, to, radius, slot = 0) {
    const out = this.output[slot], indices = this.indices;
    indices.length = out.length = 0;
    const growth = radius + this.maxRadius + 1e-7;
    const x0 = Math.floor((Math.min(from.x, to.x) - growth) / HASH_SIDE);
    const y0 = Math.floor((Math.min(from.y, to.y) - growth) / HASH_SIDE);
    const x1 = Math.floor((Math.max(from.x, to.x) + growth) / HASH_SIDE);
    const y1 = Math.floor((Math.max(from.y, to.y) + growth) / HASH_SIDE);
    this.queries++;
    this.possible += this.count;
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 4096) {
      // 超大半径的全图技能不遍历一大片空桶。
      for (let j = 0; j < this.count; j++) out.push(this.source[j]);
    } else {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const bucket = this.table.get(bucketKey(x, y));
        if (bucket) for (let j = 0; j < bucket.length; j++) indices.push(bucket[j]);
      }
      // 同时命中时仍与原来数组遍历顺序一致；穿透、击杀、选靶和随机数序列不变。
      if (indices.length > 1) indices.sort(inCreationOrder);
      for (let j = 0; j < indices.length; j++) out.push(this.source[indices[j]]);
    }
    this.candidates += out.length;
    return out;
  }
}
function invalidateFoeGrid(run) {
  // 这里只标脏；区域技或事件在迭代中触发位移时，不截断外层借用的候选列表。
  // 下次查询重建桶，只复用自己这一槽。生命回收边界才清空所有临时引用。
  if (run.foeGrid) run.foeGrid.source = null;
}
function foeCandidates(run, from, to, radius, slot = 0) {
  const grid = run.foeGrid ??= new CombatGrid();
  if (grid.source !== run.foes || grid.count !== run.foes.length) grid.rebuild(run.foes);
  return grid.query(from, to, radius, slot);
}
function clearEncounterGrids(run) {
  run.foeGrid?.invalidate();
  run.hostileGrid?.invalidate();
  run.separationGrid?.invalidate();
}

// 邻近排斥保持原来的逐个插入、相同遍历顺序；半径大于格宽时再多取一圈。
function separateFoes(run, foes) {
  const grid = run.separationGrid ??= new CombatGrid();
  grid.begin(foes);
  for (let index = 0; index < foes.length; index++) {
    const s = foes[index];
    if (!foeReady(s)) continue;
    const cx = Math.floor(s.x / HASH_SIDE), cy = Math.floor(s.y / HASH_SIDE);
    const span = Math.ceil((s.r + grid.maxRadius) * 0.84 / HASH_SIDE);
    for (let y = cy - span; y <= cy + span; y++) for (let x = cx - span; x <= cx + span; x++) {
      const nearby = grid.table.get(bucketKey(x, y));
      if (!nearby) continue;
      for (let j = 0; j < nearby.length; j++) {
        const h = foes[nearby[j]], min = (s.r + h.r) * 0.84;
        if (M(s, h) >= min * min) continue;
        let dx = s.x - h.x, dy = s.y - h.y;
        let distance = Math.hypot(dx, dy);
        // 召唤或聚怪可能把两个中心压到同一点。给它们一个稳定的分离方向，不消耗掉落随机数。
        if (distance < 1e-7) {
          const angle = (index + nearby[j] * .5) * 2.399963;
          dx = Math.cos(angle); dy = Math.sin(angle); distance = 1;
        }
        const amount = (min - distance) * 0.38 / distance;
        if (!s.staged) { s.x += amount * dx; s.y += amount * dy; }
        // 早先入桶的敌人可能被后一个重新推过边界，不等到下一帧再回收。
        if (!h.staged) { h.x -= amount * dx; h.y -= amount * dy; Y(run,h); }
      }
    }
    Y(run, s);
    grid.insert(index);
  }
}

function advanceHostileGrid(run, dt) {
  const shots = run.hostile, p = run.p;
  if (!shots.length) { run.hostileGrid?.invalidate(); return; }
  const grid = run.hostileGrid ??= new CombatGrid();
  grid.begin(shots);
  let padding = 0;
  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    if (shot.life <= 0) continue;
    // 寿命决定射程。最后不足一帧也要判定，但只扫到预警线终点。
    const span = Math.min(dt, shot.life);
    const dx = shot.vx * span, dy = shot.vy * span;
    shot.prevX = shot.x;
    shot.prevY = shot.y;
    shot.x += dx;
    shot.y += dy;
    shot.life -= dt;
    padding = Math.max(padding, Math.abs(dx), Math.abs(dy));
    grid.insert(i);
  }
  // 敌弹按终点入桶。先补齐本帧最大位移，再按线段最近点判定命中/擦弹。
  for (const s of grid.query(p, p, p.r + 10 + padding)) {
    const dx = s.x - s.prevX, dy = s.y - s.prevY;
    const q = W(((p.x - s.prevX) * dx + (p.y - s.prevY) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    const distance2 = (p.x - s.prevX - q * dx) ** 2 + (p.y - s.prevY - q * dy) ** 2;
    if (distance2 < (p.r + s.r) ** 2) {
      s.life = 0;
      run.hurt(s.damage, s.hitSource, s.sniper ? "狙击" : s.hitAttack);
      // 白米饭复活同步清屏，后面的借用对象此时都已归还弹池。
      if (!shots.length) break;
    } else if (!s.near && distance2 < (p.r + s.r + 10) ** 2) {
      s.near = true;
      run.talk.say("graze", run.elapsed);
    }
  }
  grid.invalidate();
}

const chargeRate = foe => (foe.moveRate ?? 1) * (foe.rushRate ?? 1);

function enemyFacing(foe, right) {
  const base = foe.spriteFace ?? (foe.move ? -1 : 1);
  return base === 0 ? 1 : right ? base : -base;
}

// 生命 ID 只供诊断/事件识别。持续命中仍依赖对象身份，所以死者先隔离，
// 等所有追踪弹、裁决、弹组、挥击和冲锋都不再引用它，才真正归池。
function acquireEnemy(run, id, x, y, def, cfg, extra, health, wave) {
  const foe = poolTake(run, "foe");
  Object.assign(foe, def);
  run.nextFoeId = (run.nextFoeId || 0) + 1;
  foe.lifeId = run.nextFoeId;
  foe.id = id;
  foe.name = def.boss && extra > 0 ? def.name + "（无尽）" : def.name;
  foe.x = x; foe.y = y;
  foe.hp = foe.max = health;
  foe.age = 0;
  foe.arrival = FOE_ARRIVAL;
  foe.shield = id === "guard" ? Math.ceil(health * 0.6) : 0;
  foe.face = enemyFacing(foe, x < run.p.x);
  foe.phase = 1;
  foe.attack = id === "lancer" || id === "sniper" ? 0.35 : id === "bloom" || id === "warden" ? 0.05 : 1.1;
  foe.skill = 3.9;
  foe.speed = def.speed * cfg.spd;
  foe.damage = Math.max(1, def.damage + Math.floor((wave - 1) * 0.39) - (wave === 1 ? 1 : 0));
  // 在基础攻击及波次加值之后乘一次。敌弹、冲锋和首领落点引用同一个面板。
  foe.damage *= (cfg.factor ?? 1) * (cfg.damageScale ?? 1);
  // 冲刺不用普攻时钟或步行速度，预警和实冲共用同一倍率，不加快弹速和瞬移
  foe.rushRate = cfg.rushRate ?? 1;
  if (def.rushSpeed) foe.rushSpeed = def.rushSpeed * foe.rushRate;
  if (cfg.twin === id) {
    foe.elite = undefined;
    foe.boss = true;
  }
  if (cfg.trial === "elite" && cfg.encounter === id) foe.chest = "rare_chest";
  foe.flash = foe.freeze = foe.slowTime = foe.slow = foe.sealTime = 0;
  foe.riceTime = foe.riceSlow = foe.kx = foe.ky = 0;
  return foe;
}
// 一次清场可能同时杀死大量敌人。批量回收只遍历一次当前弹幕的引用边，
// 不为每个死者都做一次完整扫描；少量死者仍以 Set.has / Map.has 作常数时间判定。
function pinEnemy(foe, epoch) {
  if (foe?.lifeId && foe.hp <= 0) foe.pinnedAtEpoch = epoch;
}
function pinAttack(hit, epoch) {
  if (!hit) return;
  pinEnemy(hit.target, epoch);
  pinEnemy(hit.origin, epoch);
  if (hit.hits) for (const f of hit.hits) pinEnemy(f, epoch);
  if (hit.resolved) for (const f of hit.resolved) pinEnemy(f, epoch);
  if (hit.volley) for (const f of hit.volley.keys()) pinEnemy(f, epoch);
}
function pinActiveAttacks(run) {
  const epoch = run.retirementEpoch = (run.retirementEpoch || 0) + 1;
  for (const shot of run.shots) pinAttack(shot, epoch);
  for (const seal of run.seals) pinEnemy(seal.target, epoch);
  for (const entry of run.kit) pinAttack(entry.swing?.hit, epoch);
  pinAttack(run.rocketCharge?.hit, epoch);
  return epoch;
}
function pinsFoe(hit, foe) {
  return hit && (hit.target === foe || hit.origin === foe || hit.hits?.has(foe) ||
    hit.resolved?.has(foe) || hit.volley?.has(foe));
}
function foePinned(run, foe) {
  for (const shot of run.shots) if (pinsFoe(shot, foe)) return true;
  for (const seal of run.seals) if (seal.target === foe) return true;
  for (const entry of run.kit) if (pinsFoe(entry.swing?.hit, foe)) return true;
  return pinsFoe(run.rocketCharge?.hit, foe);
}
function retireFoes(run, endWave = false) {
  const foes = run.foes;
  if (!foes) return;
  run.foeGrid?.invalidate();
  const held = run.quarantinedFoes ??= [];
  let live = 0;
  for (let i = 0; i < foes.length; i++) {
    const f = foes[i];
    if (endWave || f.hp <= 0) held.push(f);
    else foes[live++] = f;
  }
  foes.length = live;
  const epoch = !endWave && held.length > 4 ? pinActiveAttacks(run) : 0;
  let pending = 0;
  for (let j = 0; j < held.length; j++) {
    const f = held[j];
    if (!endWave && (epoch ? f.pinnedAtEpoch === epoch : foePinned(run, f))) held[pending++] = f;
    else poolGive(run, "foe", f);
  }
  held.length = pending;
  if (endWave) clearEncounterGrids(run);
};

/* === engine/simulation.js === */
"use strict";
function getWaveCfg(wave) {
  if (wave <= CLEAR_WAVE) return WAVE_CFG[wave - 1];
  const ex = wave - CLEAR_WAVE;
  const last = WAVE_CFG.at(-1);
  const extra = Math.min(3, Math.floor(ex / 2));
  const endlessTide = (ex - 1) / (ex + 17);
  const late = Math.max(0, ex - 10);
  const reinforcements = ENDLESS_REINFORCEMENTS.find(chunk => wave >= chunk.from)?.slots ?? [];
  return {
    ...last,
    init: 6 + Math.min(2, Math.floor(ex / 12)),
    bMin: 4 + extra,
    bMax: 7 + extra,
    spMin: 0.5 - 0.10 * endlessTide,
    spMax: 0.76 - 0.15 * endlessTide,
    cap: ENDLESS_CAP - reinforcements.length,
    hp: last.hp + ex * 0.32 + ex * ex * 0.045,
    spd: Math.min(1.85, last.spd + ex * 0.045) + 0.12 * late / (late + 18),
    endlessTide,
    reinforcements,
    slime: 0.16,
    encounter: wave % 10 === 0 ? "abyss" : wave % 5 === 0 ? "firewall" : null,
  };
}
const At = (wave) => getWaveCfg(wave).encounter;

function rollTrials(danger, rng) {
  const schedule = [];
  let eliteIndex = 0;
  // 先按波次排好再分配精英种类，前期不会提前遭遇高血量首领。
  const windows = TRIAL_WINDOWS.slice(0, DANGER_RULES[danger].trials).sort((a,b)=>a.first-b.first);
  for (const { first, horde } of windows) {
    const wave = first + Number(rng() >= .5);
    const swarm = horde > 0 && rng() < horde;
    schedule.push(Object.freeze({
      wave, kind: swarm ? "horde" : "elite",
      encounter: swarm ? null : (first < 11 || eliteIndex++ % 2 === 0 ? "elite" : "firewall"),
    }));
  }
  return Object.freeze(schedule);
}
function dangerWave(run) {
  const rules = DANGER_RULES[run.danger];
  const trial = run.trials.find(event => event.wave === run.wave);
  const cfg = {
    ...getWaveCfg(run.wave),
    factor: 1 + rules.bonus / 100,
    trial: trial?.kind, supply: WAVE_SUPPLIES[run.wave],
    twin: run.wave === CLEAR_WAVE ? rules.twin : null,
  };
  const tuning = run.enemyTuning || DEFAULT_ENEMY_TUNING;
  cfg.hpScale = tuning.hp / 100;
  cfg.damageScale = tuning.damage / 100 * (1 + 0.28 * (cfg.endlessTide ?? 0));
  cfg.rushRate = tuning.speed / 100;
  cfg.spd *= (1 + rules.speed / 100) * cfg.rushRate;
  if (rules.king && cfg.encounter === "abyss") cfg.encounter = rules.king;
  const named=TRENCH_ENCOUNTERS[run.wave] || shoalEncounter(run.danger,run.wave,run.trials);
  if (named && !(_t[named].minDanger>run.danger)) cfg.encounter=named;
  if (trial?.encounter) cfg.encounter = trial.encounter;
  if (trial?.kind === "horde") {
    cfg.init += HORDE_RULES.extraBatch;
    cfg.bMin += HORDE_RULES.extraBatch;
    cfg.bMax += HORDE_RULES.extraBatch;
    cfg.cap += HORDE_RULES.extraCap;
    cfg.spMin *= HORDE_RULES.interval;
    cfg.spMax *= HORDE_RULES.interval;
  }
  return cfg;
}
function spawnEncounter(run) {
  const { encounter, twin } = run.waveCfg;
  if (!encounter) return;
  if (!twin) return B(run, encounter);
  // 对角分列，两个首领在同一帧预告、同一帧解除保护，窄屏也能同时看到。
  const dx = run.viewW * .28, dy = run.viewH * .16;
  B(run, encounter, { x: run.p.x - dx, y: run.p.y - dy });
  B(run, twin,      { x: run.p.x + dx, y: run.p.y + dy });
}
function dropIncome(run, foe) {
  if (run.waveCfg.trial !== "horde") return foe.value;
  // 细分到百分之一枚，避免 1 Token 的小怪在逐只向下取整时颗粒无收。
  const units = run.hordeCarry + foe.value * HORDE_RULES.tokenPercent;
  run.hordeCarry = units % 100;
  return Math.floor(units / 100);
}

// 同场上限要把正在预告的怪也算进去
function activeFoeCounts(t) {
  // 一批最多九只。只扫一遍存活与预警队列，同批后续抽取复用计数。
  const counts = t.spawnCounts ??= new Map();
  counts.clear();
  for (const f of t.foes) if (f.hp > 0) counts.set(f.id, (counts.get(f.id) || 0) + 1);
  for (const f of t.warnings) counts.set(f.id, (counts.get(f.id) || 0) + 1);
  return counts;
}
class Re {
  constructor(hero) {
    this.quotes = hero?.quotes || {};
    (this.readyAt = {}),
      (this.queue = []),
      (this.current = null),
      (this.nextAt = 0),
      (this.pickups = []),
      this.say("start", 0);
  }
  say(e, i) {
    if (i < this.readyAt[e] || this.queue.some((r) => r.event === e)) return;
    const s = Object.hasOwn(j.bossLines, e),
      local = s ? this.quotes.bossLines?.[e] : this.quotes[e],
      a = Array.isArray(local) && local.length ? local : (s ? j.bossLines : j.battleQuotes)[e];
    if (!a?.length) return;
    if (s) (this.queue.length = 0), (this.nextAt = i);
    else if (!nt.has(e) && this.queue.length) return;
    const n = a[Math.floor(Math.random() * a.length)],
      o = { event: e, boss: s, text: n, expires: i + (nt.has(e) ? 6 : 3.5) };
    nt.has(e) && (this.queue = this.queue.filter((r) => nt.has(r.event))),
      this.queue.push(o),
      (this.readyAt[e] = i + (je[e] ?? 0)),
      this.update(i);
  }
  pickup(e) {
    for (this.pickups.push(e); e - this.pickups[0] > 1.5; ) this.pickups.shift();
    this.pickups.length >= 8 && ((this.pickups.length = 0), this.say("tokenRich", e));
  }
  update(e) {
    if ((this.current && e >= this.current.until && (this.current = null), !(e < this.nextAt))) {
      for (; this.queue.length && this.queue[0].expires < e; ) this.queue.shift();
      this.queue.length &&
        ((this.current = this.queue.shift()),
        (this.current.until = e + (this.current.boss ? 3 : 2.15)),
        (this.nextAt = this.current.until + 0.55));
    }
  }
}
const BASIC_FOE = Object.freeze({rank:0,traits:Object.freeze([])});
const LORD_FOE = Object.freeze({rank:4,traits:Object.freeze(["phases"])});

function makeRankCycle(run) {
  // 同一波重进能复现阶位，不额外消耗地图、商店、掉落的随机序列。
  const seed = run.rng.cursor?.() ?? Math.floor(run.rng() * 4294967296);
  const random = runRandom(seed ^ Math.imul(run.wave, 0x9e3779b1));
  const frequency = W(run.enemyTuning?.frequency ?? 100, 50, 200) / 100 * (1 + 1.30 * (run.waveCfg.endlessTide ?? 0));
  const start = 2.5, end = run.duration - 5;
  const slots = [];
  for (const {rank, from, perWave, perDanger} of RANK_SCHEDULE) {
    if (run.wave < from) continue;
    const gap = (end-start) / ((perWave + perDanger * run.danger) * frequency);
    slots.push({rank, gap, next:start + random() * gap});
  }
  return {random, slots, end};
}
function planFoeRank(run,id,natural) {
  const species = _t[id];
  if (species.boss || run.waveCfg.twin === id) return LORD_FOE;
  // 召唤物、分裂体和会自行引爆的敌人不晋阶，防止套娃或精英自爆吞箱子。
  if (!species.elite && (!natural || run.wave < 2 || id === "mini" || id === "bomb" ||
      species.move === "tideBurst" || species.move === "seedMine")) return BASIC_FOE;
  const {random, slots, end} = run.rankCycle;
  let rank = species.elite ? 2 : 0;
  if (!rank) {
    if (run.elapsed < end) for (const slot of slots) {
      if (run.elapsed < slot.next) continue;
      rank = slot.rank;
      // 满场时错过的名额不补刷，避免清场后精英扎堆
      slot.next = run.elapsed + slot.gap;
      break;
    }
    if (!rank && random() < .045 + run.danger * .002) rank = 1;
    if (!rank) return BASIC_FOE;
  }
  return rollRankTraits(species,id,rank,random);
}
function rollRankTraits(species,id,rank,random) {
  // 不给原本带盾、会分裂的物种再抽同一种词条。
  const pool = ["haste"];
  if (!species.barrier && id !== "guard") pool.push("shield");
  if (rank === 2) pool.push("rage");
  if (rank > 1 && id !== "slime" && !species.deathSpawn) pool.push("split");
  const rolled = pool[Math.floor(random() * pool.length)];
  return {rank,traits:rank === 3 ? ["rage",rolled] : [rolled]};
}
function applyFoeRank(foe, warning) {
  foe.rank = warning.rank ?? (foe.boss ? 4 : foe.elite ? 2 : 0);
  foe.traits = warning.traits ?? BASIC_FOE.traits;
  // 弹体、地面残留、灼烧都只带走文字，绝不保留会被复用的怪物引用
  foe.hitSource = HIT_RANK_PREFIX[foe.rank] + (_t[foe.id]?.name || foe.name);
  if (!foe.rank) return;
  const spec = FOE_RANKS[foe.rank];
  if (!foe.boss && !foe.elite) {
    foe.r = warning.r;
    foe.hp = foe.max = Math.max(1, Math.round(foe.max * spec.hp));
    foe.damage *= spec.damage;
    foe.value *= spec.loot;
    if (foe.id === "guard") foe.shield = Math.ceil(foe.max * .6);
    if (foe.rank === 2) foe.elite = "promoted";
  }
  let badge = spec.mark;
  for (const id of foe.traits) {
    const trait = FOE_AFFIXES[id];
    badge += trait.mark;
    if (id === "shield") foe.shield += Math.ceil(foe.max * trait.shield);
    if (id === "haste") foe.speed *= trait.speed;
    if (id === "rage") foe.rageReady = true;
    if (id === "split") foe.splitCount = trait.count;
  }
  foe.rankBadge = badge;
}
function B(t, e, i, plan = planFoeRank(t,e,!i)) {
  const def = _t[e];
  const s = def.r * (def.boss || def.elite ? 1 : FOE_RANKS[plan.rank].size);
  let a = i;
  if (!a) {
    // 从玩家附近的可见区域采样，保留完整落点和预警时间。显式召唤位置仍按世界坐标结算。
    const margin = Math.max(42, s + 19);
    const dx = t.viewW / 2 - margin,
      dy = t.viewH / 2 - margin;
    const safe = Math.max(180, Math.min(t.viewW, t.viewH) * 0.35);
    let best = -1;
    for (let attempt = 0; attempt < 24; attempt++) {
      const candidate = { x: t.camera.x + (2 * t.rng() - 1) * dx, y: t.camera.y + (2 * t.rng() - 1) * dy };
      const dist = M(t.p, candidate);
      const clear = t.warnings.every((other) => M(other, candidate) > (s + other.r + 20) ** 2);
      if (dist > best) {
        a = candidate;
        best = dist;
      }
      if (clear && dist > safe ** 2 && dist < (safe + 310) ** 2) {
        a = candidate;
        break;
      }
    }
  }
  t.warnings.push(Y(t, { id: e, ...a, r: s, rank: plan.rank, traits: plan.traits, wait: 1 }, s + 9));
}
function admitEndlessReinforcement(run) {
  const cfg = run.waveCfg, cycle = run.rankCycle;
  const next = cycle.reinforced ?? 0;
  const slot = cfg.reinforcements?.[next];
  if (!slot || run.elapsed + 1e-8 < slot[0] || run.left < 1.1 + FOE_ARRIVAL) return;
  const counts = activeFoeCounts(run);
  // 普通怪和召唤共用 cap，尚未亮起的增援位不让它们挤占。
  if ([...counts.values()].reduce((sum,n) => sum+n,0) > cfg.cap) return;
  const table = run.field.spawns ??= localSpawnTable(run);
  const eligible = id => id !== "mini" && id !== "bomb" &&
    _t[id].move !== "tideBurst" && _t[id].move !== "seedMine";
  const experts = table.specialists.filter(d => eligible(d.id) && (counts.get(d.id) ?? 0) < d.cap);
  const choices = experts.length ? experts.map(d => d.id) : table.basic.filter(eligible);
  if (!choices.length) return;
  const id = wt(choices,cycle.random);
  const plan = rollRankTraits(_t[id],id,slot[1],cycle.random);
  B(run,id,undefined,plan);
  cycle.reinforced = next + 1;
  cfg.cap++;
}
function Zt(t, e) {
  const { wave: i, elapsed: s } = t;
  let pending = 0;
  for (const o of t.warnings) {
    if ((o.wait -= e) > 1e-8) { t.warnings[pending++] = o; continue; }
    const { id: r, x: c, y: l } = o,
      h = _t[r],
      cfg = t.waveCfg,
      f = Math.max(0, i - CLEAR_WAVE),
      d = h.elite || h.boss ? 1 + 0.32 * f : cfg.hp,
      // 原早期精英移到中后期后按波次成长；首领和普通敌人复用各自原有基准。
      growth = cfg.trial === "elite" && r === "elite" ? 2.6 * cfg.hp : 1,
      b = Math.max(1, Math.round(Math.round(h.hp * d * growth) * cfg.factor * (cfg.hpScale ?? 1)));
    invalidateFoeGrid(t);
    t.foes.push(acquireEnemy(t, r, c, l, h, cfg, f, b, i));
    applyFoeRank(t.foes.at(-1),o);
    t.events.emit("onSpawn", t.foes.at(-1), null, 0, r, !!o.debut);
  }
  const cfg = t.waveCfg;
  t.warnings.length = pending;
  if (cfg.reinforcements?.length) admitEndlessReinforcement(t);
  t.spawnIn -= e;
  if (t.left < 1.1 + FOE_ARRIVAL || t.spawnIn > 0 || t.foes.length + t.warnings.length >= cfg.cap) return;
  const a = s === 0;
  const prog = s / Math.max(1, t.duration);
  const n = a ? cfg.init : Math.round(cfg.bMin + (cfg.bMax - cfg.bMin) * (prog * 0.7 + t.rng() * 0.3));
  const room = Math.max(0, cfg.cap - t.foes.length - t.warnings.length);
  const counts = activeFoeCounts(t);
  // 只给本地首发留位，换地图时优先亮出一只已解锁的招牌怪
  const slots = Math.min(9, n, room);
  let used = 0;
  if(a) {
    const table=t.field.spawns??=localSpawnTable(t);
    for(const d of table.specialists) {
      if(used===slots)break;
      if(d.first!==i || counts.has(d.id))continue;
      B(t,d.id);
      t.warnings.at(-1).debut=true;
      counts.set(d.id,1);
      used++;
    }
    if(!used && slots) {
      const id=table.specialists.find(d=>!counts.has(d.id))?.id || table.basic[0];
      B(t,id);
      counts.set(id,(counts.get(id)||0)+1);
      used++;
    }
  }
  for (; used < slots; used++) {
    const id = waveFoe(t, false, counts);
    counts.set(id, (counts.get(id) || 0) + 1);
    B(t, id);
  }
  t.spawnIn = W(cfg.spMax - (cfg.spMax - cfg.spMin) * prog, cfg.spMin, cfg.spMax);
}
const HIT_RANK_PREFIX = ["", "强化·", "精英·", "变异·", ""];
const VOLLEY_LABELS = {
  doubleSpiral: "螺旋弹幕", mirrorShell: "反弹", wheelRush: "侧刺", tideBurst: "自爆尖刺",
  crossClaws: "交叉弹", drumRoll: "环形弹幕", gateLock: "盾后齐射", cloakFan: "闪现散射",
};
function ot(t, e, i, s, a, n) {
  const attack = VOLLEY_LABELS[e.move] || (e.move === "foldFan" ? (e.center ? "补射" : "扇形弹幕")
    : e.id === "sting" ? "环形尖刺" : s === 1 ? "射击"
    : Math.abs(a*s - $) < 1e-6 ? "环形弹幕" : "扇形弹幕");
  for (let o = 0; o < s; o++) {
    const r = i + a * (o - (s - 1) / 2);
    const shot = poolTake(t, "hostile");
    const x = Math.cos(r), y = Math.sin(r);
    shot.x = e.x + x * e.r * 0.8;
    shot.y = e.y + y * e.r * 0.8;
    shot.vx = x * n * (e.attackRate ?? 1);
    shot.vy = y * n * (e.attackRate ?? 1);
    shot.r = e.staged ? 7 : 6;
    shot.damage = e.damage * (e.staged ? 0.68 : 1);
    shot.hitSource = e.hitSource || e.name;
    shot.hitAttack = attack;
    shot.life = 6;
    t.hostile.push(shot);
  }
}
function phaseForHealth(foe) {
  const d = BOSS_PHASES[foe.move] || BOSS_PHASES.standard;
  const hp = foe.hp, max = foe.max;
  if (d.inclusive) return hp <= max*d.third ? 3 : hp <= max*d.second ? 2 : 1;
  return hp < max*d.third ? 3 : hp < max*d.second ? 2 : 1;
}
function sealFloor(foe) {
  const d = BOSS_PHASES[foe.move] || BOSS_PHASES.standard;
  const boundary = foe.max * (foe.phase === 2 ? d.third : d.second);
  return d.inclusive ? Math.floor(boundary) : Math.ceil(boundary) - 1;
}
function Fe(t, e, i, s) {
  const a = e.id === "abyss",
    n = phaseForHealth(e);
  if (e.phase !== n) {
    (e.phase = n), t.talk.say("enrage", t.elapsed), t.sound("warn"), (e.skill = 0.6);
    const room = reinforcementRoom(t);
    for (let o = 0; o < Math.min(room,n); o++) B(t, a ? "slime" : "crawler", A(e, (o * $) / n, 120));
  }
  if (e.attack <= 0) {
    const o = 6 + 2 * n + (a ? 3 : 0);
    ot(t, e, e.age * 1.4, o, $ / o, 105 + n * 14), n > 1 && ot(t, e, i, 3, 0.22, 186), (e.attack = 2.2 - n * 0.32);
  }
  if (((e.skill -= s), e.skill <= 0)) {
    if (a)
      for (let o = 0; o <= n; o++) {
        const r = o ? A(t.p, ($ * o) / n + e.age, 135) : t.p;
        const zone = poolTake(t, "zones");
        zone.x = r.x; zone.y = r.y; zone.r = 74; zone.time = 1.2; zone.damage = e.damage;
        zone.hitSource = e.hitSource || e.name;
        t.zones.push(zone);
      }
    else (e.charge = 0.88), (e.heading = i);
    e.skill = 5 - n * 0.64;
  }
  if (!(e.charge > 0)) return [i, e.speed * n * 0.7];
  // 蓄力使用攻击时钟，冲撞使用世界时钟；跨过预警边界时只移动本帧剩余的部分。
  const rate = e.attackRate || 1, dt = s / rate;
  const locked = Math.min(s, Math.max(0, e.charge - FIREWALL_TIME));
  const travel = Math.min((s - locked) / rate, FIREWALL_TIME, e.charge);
  e.charge = Math.max(0, e.charge - locked - travel);
  return [e.heading, FIREWALL_SPEED * chargeRate(e) * (dt ? travel / dt : 0)];
}
// 伤害扣减集中结算。百分比毒场与强制封禁保留自身语义；持续伤害不逐帧取整。
function foeDamage(run, foe, amount, options = {}) {
  if (!foeReady(foe) || !(amount > 0)) return 0;
  if (options.trueDamage) return amount;
  let dealt = amount * (foe.shockTime > 0 ? 1.2 : 1);
  if (foe.armor && !(foe.breakTime > 0)) dealt *= 1 - foe.armor * (1 - (options.pierce || 0));
  if (options.direct) dealt = Math.max(1, Math.round(dealt));
  if (foe.shield > 0) {
    const blocked = Math.min(foe.shield, dealt);
    foe.shield -= blocked;
    dealt = Math.max(0, dealt - blocked);
    if (foe.shield <= 1e-8) {
      foe.shield = 0;
      run.sound("shieldBlock");
      run.effect("wardBreak", foe, { radius: foe.r, life: 0.3 });
      run.effect("text", { x: foe.x, y: foe.y - 18 }, { text: "破盾", life: 0.58, color: "#98f3ff" });
    } else if (run.elapsed >= (foe.wardPing || 0)) {
      foe.wardPing = run.elapsed + 0.32;
      run.effect("text", foe, { text: "吸收", life: 0.42, color: "#98f3ff" });
    }
  }
  return dealt;
}
function pulseShoal(run, source) {
  if (source.id === "bloom") {
    let patient;
    for (const other of run.foes) {
      if (!foeReady(other) || other.elite || other.boss || other.id === "bloom" ||
        other.hp >= other.max || M(source, other) > 190 ** 2) continue;
      if (!patient || other.hp / other.max < patient.hp / patient.max) patient = other;
    }
    source.attack = patient ? 2.65 : 0.34;
    if (!patient) return;
    const amount = Math.min(patient.max - patient.hp, Math.max(3, Math.ceil(patient.max * 0.18)));
    patient.hp += amount;
    run.effect("foeMend", patient, { radius: patient.r, life: 0.62 });
    run.effect("foeMend", source, { radius: source.r, life: 0.46 });
    run.effect("text", patient, { text: "+" + Number(amount.toFixed(1)), life: 0.56, color: "#a8ffce" });
  } else {
    // 同类光环只刷新持续时间，不叠乘；光环来源被击杀后至多残留 0.3 秒。
    source.attack = 0.21;
    for (const other of run.foes) {
      if (!foeReady(other) || other.elite || other.boss || other.id === "warden" ||
        M(source, other) > HASTE_RADIUS ** 2) continue;
      other.rushUntil = Math.max(other.rushUntil || 0, run.elapsed + 0.30);
    }
  }
}
function specialistMove(run, foe, heading, dist, dt) {
  const type = foe.id;
  let velocity = foe.speed;
  if (type === "sting") {
    // 停步鼓气，再朝锁定的八个方向齐射；冰冻会暂停鼓气。
    if (foe.inflateTime > 0) {
      foe.inflateTime = Math.max(0, foe.inflateTime - dt);
      if (!foe.inflateTime) {
        ot(run, foe, foe.heading, foe.burst, $ / foe.burst, 145);
        foe.attack = foe.interval;
      }
      return [heading, 0];
    }
    if (foe.attack <= 0 && dist <= foe.reach &&
      Math.abs(foe.x - run.camera.x) < run.viewW / 2 && Math.abs(foe.y - run.camera.y) < run.viewH / 2) {
      foe.inflateTime = foe.windup;
      foe.heading = heading + Math.PI / foe.burst;
      run.sound("chargeWind");
      velocity = 0;
    }
  } else if (type === "bloom" || type === "warden") {
    if (foe.attack <= 0) pulseShoal(run, foe);
    if (dist < 195) velocity = dist < 98 ? -velocity * 0.55 : 0;
  } else if (type === "lancer" || type === "sniper") {
    const melee = type === "lancer";
    const onScreen = Math.abs(foe.x - run.camera.x) < run.viewW / 2 - 8 &&
      Math.abs(foe.y - run.camera.y) < run.viewH / 2 - 8;
    if (foe.aimTime > 0) {
      // 蓄力开始即锁角，之后不再追踪。冰冻会暂停蓄力倒计时。
      foe.aimTime = Math.max(0, foe.aimTime - dt);
      if (!foe.aimTime) {
        if (melee) foe.lungeTime = LUNGE_TIME;
        else {
          ot(run, foe, foe.heading, 1, 0, SNIPE_SPEED);
          Object.assign(run.hostile.at(-1), {
            sniper: true, r: 7.5, life: (SNIPE_REACH - foe.r * 0.8) / (SNIPE_SPEED * (foe.attackRate ?? 1)),
          });
        }
        foe.attack = melee ? 3.05 : 3.55;
      }
      return [foe.heading, 0];
    }
    if (foe.lungeTime > 0) {
      const realDt = dt / (foe.attackRate || 1);
      velocity = LUNGE_SPEED * chargeRate(foe) * Math.min(1, foe.lungeTime / Math.max(1e-8, realDt));
      foe.lungeTime = Math.max(0, foe.lungeTime - realDt);
      return [foe.heading, velocity];
    }
    if (foe.attack <= 0 && onScreen && dist <= (melee ? 245 : 540) && dist > 38) {
      foe.heading = heading;
      foe.aimTime = foe.aimDuration = melee ? 0.66 : 0.92;
      run.sound(melee ? "chargeWind" : "snipeWind");
      velocity = 0;
    } else if (!melee && onScreen && dist < 415) velocity = dist < 215 ? -velocity : 0;
  }
  return [heading, velocity];
}
function touchPlayer(run, foe, charging = false) {
  const hp = run.p.hp;
  run.hurt(foe.damage, foe.hitSource || foe.name,
    charging ? "冲锋" : foe.cut > 0 ? "突袭" : "碰撞");
  // 近身怪没有独立射击时钟，按原受击间隔应用同样的攻速减益。
  if (foe.attackRate && run.p.hp < hp) foe.touchAt = run.elapsed + run.p.inv / foe.attackRate;
}
function Ve(t, e) {
  invalidateFoeGrid(t);
  const i = t.p;
  for (const s of t.foes) {
    if (s.arrival > 0) {
      s.arrival = s.arrival <= e + 1e-8 ? 0 : s.arrival - e;
      s.age += e;
      continue;
    }
    if (s.sealTime > 0) s.sealTime = Math.max(0, s.sealTime - e);
    if (s.riceTime > 0 && (s.riceTime -= e) <= 1e-8) s.riceTime = s.riceSlow = 0;
    if (s.hp <= 0) continue;
    if (s.rageReady && s.hp <= s.max * FOE_AFFIXES.rage.threshold) {
      s.rageReady = false;
      s.enraged = true;
      s.speed *= FOE_AFFIXES.rage.speed;
      s.damage *= FOE_AFFIXES.rage.damage;
    }
    s.age += e;
    s.flash -= e;
    s.slowTime -= e;
    s.freeze -= e;
    // 眩晕会打断移动、攻击和接触伤害；击飞惯性仍在衰减。
    if (s.stunUntil > t.elapsed) {
      s.x += s.kx * e;
      s.y += s.ky * e;
      s.kx *= Math.exp(-8 * e);
      s.ky *= Math.exp(-8 * e);
      continue;
    }
    if (s.freeze > 0) continue;
    const attackDt = e * (s.attackRate ?? 1);
    const rushing = s.lungeTime > 0 || s.rushLeft > 0 || s.charge > 0;
    // 首领可行动时间。眩晕或冻结时不白白消耗反击窗口；不拦截任何常规伤害。
    if (s.sealRecovery > 0) s.sealRecovery = Math.max(0, s.sealRecovery - attackDt);
    s.attack -= attackDt*(s.boostUntil>t.elapsed?1.5:1);
    const a = Math.sqrt(M(i, s));
    let n = O(s, i),
      o = s.speed;
    if(s.move) {
      s.skill-=attackDt;
      [n,o]=TRENCH_MOVES[s.move](t,s,n,a,attackDt);
      s.face=enemyFacing(s, Math.cos(n)>=0);
    } else if (FOE_DEBUT.has(s.id)) {
      [n, o] = specialistMove(t, s, n, a, attackDt);
      s.face = Math.cos(n) >= 0 ? 1 : -1;
    } else if (s.id === "block")
      s.attack <= 0 && a < 480 && (ot(t, s, n, 3, 0.24, 143), (s.attack = 2.9)),
        a < 225 && (o = a < 140 ? -o * 0.7 : 0);
    else if (s.id === "bomb") {
      if ((a < 76 && !s.fuse && (s.fuse = 0.72), s.fuse && ((o = 0), (s.fuse -= attackDt), s.fuse <= 0))) {
        (s.hp = 0),
          t.effect("pop", s, { id: s.id, radius: s.r, dir: n, grade: 1, life: 0.33 }),
          t.effect("blast", s, { radius: 95, color: "#ff8465", life: 0.4 }),
          a <= 95 + i.r && t.hurt(s.damage, s.hitSource || s.name, "自爆");
        continue;
      }
    } else
      s.staged
        ? ([n, o] = Fe(t, s, n, attackDt))
        : s.id === "elite" && s.attack <= 0 && (ot(t, s, n, 6, $ / 6, 130), (s.attack = 3.1));
    // 减速独立到期，取当前最强的一种。
    const slow = Math.max(s.chillTime > 0 ? 0.4 : 0, s.slowTime > 0 ? s.slow : 0, s.sealTime > 0 ? 0.5 : 0,
      s.riceTime > 0 ? s.riceSlow : 0, s.poisonSlowUntil > t.elapsed ? 0.2 : 0, s.teaUntil > t.elapsed ? TEA.slow : 0,
      s.auraUntil > t.elapsed ? s.auraSlow : 0);
    if (!rushing && s.rushUntil > t.elapsed && o <= s.speed) o *= 1.25;
    // 闪现已在 move 内落地；只扫本次实际移动段，绝不扫闪现前后的连线。
    const prev = rushing && o > 0 ? qt(s) : null;
    slow && (o *= 1 - slow),
      (s.x += (Math.cos(n) * o + s.kx) * e),
      (s.y += (Math.sin(n) * o + s.ky) * e),
      (s.kx *= Math.exp(-8 * e)),
      (s.ky *= Math.exp(-8 * e)),
      !s.fuse && !(s.vanish>0 || s.reveal>0) && !(s.touchAt > t.elapsed) &&
        (a < s.r + i.r || (prev && Nt(prev, s, i, s.r))) && touchPlayer(t, s, !!prev);
  }
  retireFoes(t);
  Me(t, t.foes);
  advanceHostileGrid(t, e);
  poolFilter(t, "hostile", keepEnemyShot);
  for (const s of t.zones) {
    if(s.kind) { updateThreat(t,s,e);continue; }
    (s.time -= e),
      s.time <= 0 &&
        (t.effect("blast", s, { color: "#ff8367", radius: s.r, life: 0.32 }),
        M(s, i) < (s.r + i.r) ** 2 && t.hurt(s.damage, s.hitSource, "落点轰炸"));
  }
  poolFilter(t, "zones", keepZone);
}
const qt = (t) => ({ x: t.x, y: t.y });
function sealTarget(foes, player, range) {
  let best = null,
    distance = Infinity;
  for (const foe of foes) {
    const d = M(foe, player);
    if (!foeReady(foe) || d > (range + foe.r) ** 2) continue;
    if (!best || foe.hp > best.hp || (foe.hp === best.hp && d < distance)) {
      best = foe;
      distance = d;
    }
  }
  return best;
}
// 落印按战斗时间推进，锁定对象随敌人移动。特效截断或屏幕旋转都不会吞掉待结算的命中。
function stepSeals(t, dt) {
  if (!t.seals.length) return;
  poolFilter(t, "seals", (seal) => {
    const foe = seal.target;
    if (foe.hp <= 0) return false;
    const age = seal.age;
    seal.age += dt;
    if (age < SEAL_LOCK && seal.age >= SEAL_LOCK) t.sound("sealFall");
    if (seal.age < SEAL_LOCK + SEAL_DROP) return true;
    J(t, foe, seal, 0);
    return false;
  });
}
function sealImpact(t, foe, permanent, execute, staged) {
  shake(t, permanent ? 3.1 : 1.9, foe);
  const radius = Math.max(foe.r + 9, permanent ? 36 : 25);
  const pos = { x: foe.x, y: foe.y + foe.r * 0.7 };
  t.effect("sealWax", pos, { radius, permanent, life: permanent ? 1.15 : 0.82 });
  t.effect("sealBurst", pos, { radius, foeRadius: foe.r, permanent, life: permanent ? 0.5 : 0.36 });
  t.sound(permanent ? "sealBan" : "sealStrike");
  if (permanent) {
    t.effect(
      "text",
      {
        x: W(foe.x, 134, t.w - 134),
        y: Math.max(98, foe.y - foe.r - 15),
      },
      {
        text: staged ? "封禁 · 换阶段" : execute ? "永久封禁" : "封禁 · 剩 1%",
        crit: true,
        verdict: true,
        color: "#ffdc76",
        life: 0.92,
      },
    );
    t.talk.say("verdict", t.elapsed);
  }
}
function rewardVerdict(t) {
  t.p.cd = Math.max(0, t.p.cd - 0.8);
  t.heal(2);
}
// 同轮对每只敌人分别判定暴击，首粒拿较高份额，余量平均分配且总和精确。
function splitVolley(total, count, index) {
  const first = Math.min(total - count + 1, Math.round(total * 0.6));
  if (index === 0) return first;
  const share = (total - first) / (count - 1);
  return Math.round(share * index) - Math.round(share * (index - 1));
}
function J(t, e, i, s = 20) {
  if (t.events.inHit) return; // 拒绝监听器把同一击再次递进命中管线。
  if (!foeReady(e)) return;
  if (i.resolved?.has(e)) return;
  i.resolved?.add(e);
  const { id: a, power: n, color: o } = i,
    r = i.sourceStats ?? t.stats,
    seal = a === "ban_seal",
    review = seal && i.tier >= SEAL_REVIEW_TIER,
    permanent = seal && i.tier === MAX_TIER && !(e.sealRecovery > 1e-8),
    staged = permanent && e.staged && t.danger >= SEAL_PHASE_DANGER && (e.phase || 1) < 3,
    threshold = staged ? sealFloor(e) : permanent ? Math.ceil(e.max * 0.01) : 0,
    execute = permanent && !staged && e.hp <= threshold,
    verdict = t.hero.id === "claude" && (e.hp === e.max || e.elite || e.boss),
    echo = t.hero.id === "kimi" && M(t.p, e) >= t.hero.trait.distance ** 2 ? t.hero.trait.boost : 1,
    previous = i.volley?.get(e),
    c = i.replay ? false : previous?.crit ?? (review || i.guaranteedCrit || t.rng() * 100 < r.crit + (a === "knife" ? 15 : i.critBonus || 0)),
    // 永久封禁结算绝对血量差，暴击和品质裁决不能再次放大这部分伤害。
    total =
      previous?.total ??
      (permanent ? e.hp - (execute ? 0 : threshold) : Math.round(n * (c ? 1.9 : 1) * (verdict ? 1.2 : 1) * echo));
  // 同一帧的多个印章不能跨过尚未结算的阶段或把血量抬回阈值。
  if (staged && total <= 0) return;
  let l = total;
  if (i.volley) {
    const index = previous?.count || 0;
    l = splitVolley(total, w[a].pellets, index);
    i.volley.set(e, { count: index + 1, total, crit: c });
  }
  l = foeDamage(t, e, l, { direct: true, trueDamage: permanent || i.replay, pierce: i.armorPierce });
  (e.hp -= l), (e.flash = 0.096);
  if (staged && l > 0) e.sealRecovery = SEAL_PHASE_PAUSE;
  if (c && !previous) shake(t, 1.35, e);
  const h = s * (1 + r.knock * 0.01) * (e.staged ? 0.04 : e.id === "shell" && !(e.breakTime > 0) ? 0.44 : 1),
    f = O(i.origin ?? t.p, e);
  e.hitDir = f;
  (e.kx += Math.cos(f) * h),
    (e.ky += Math.sin(f) * h),
    // 暴击只定格受击贴图的弹性形变；坐标、走位、射击与敌人行动仍每帧推进。
    c && !(e.impactReady > t.elapsed) &&
      ((e.impactUntil = t.elapsed + .038), (e.impactReady = t.elapsed + .23)),
    spawnHitFX(t, e, i, f, l, c, permanent),
    r.leech &&
      t.leechTime <= 0 &&
      ((t.siphon += Math.min(1, (l * r.leech) / 100)),
      t.siphon >= 1 && (t.heal(1), t.siphon--, (t.leechTime = 0.13)));
  // 米粒只对实际受伤且存活的目标挂独立减速。先写入再通知命中订阅者；
  // 每次连续命中只续时，不让五粒米各弹一次提示，也不写入霜冻计时器。
  if (a === "white_rice" && l > 0 && e.hp > 0) {
    const percent = riceSlow(i.tier || 1);
    if (!(e.riceTime > 0) && !(t.procAt.riceNotice > t.elapsed)) {
      t.procAt.riceNotice = t.elapsed + 1.5;
      t.effect("text", {x:e.x, y:e.y - e.r - 21}, {text:"减速 " + percent + "%", color:"#ffe6ac", life:0.62});
    }
    e.riceSlow = e.riceTime > 0 ? Math.max(percent / 100, e.riceSlow) : percent / 100;
    e.riceTime = 1.5;
  }
  t.events.emit("onHit", e, i, l, a, c);
  if (seal) {
    e.sealTime = 1;
    sealImpact(t, e, permanent, execute, staged);
  }
  // 同一次命中同时满足两项条件时只结算一次。
  if (t.hero.id === "claude" && (review || (e.elite && e.hp <= 0))) rewardVerdict(t);
  if (!seal) t.sound(c ? "crit" : "hit");
  if (e.hp <= 0) t.kill(e,i);
}
function rt(t, e, i, s, a, n) {
  const o = s * (1 + t.stats.range * 0.01);
  t.effect("blast", e, { radius: o, color: i.color, life: 0.34 });
  for (const r of foeCandidates(t, e, e, o, 1)) r !== n && M(r, e) <= (o + r.r) ** 2 && J(t, r, i, a);
}
function Be(t, e, i, s) {
  const a = e.id,
    n = w[a].tag,
    o = { id: a, tier: e.tier, power: bt(e, t.stats), color: We[n], affix: e.affix, core:e.evolved ? e.original || e : null },
    r = qt(e.station || e),
    c = O(r, i),
    l = t.p,
    h = (d, b, p = "beam") => t.effect(p, d, { to: qt(b), color: o.color, life: 0.15 });
  e.cool = kt(e, t.stats);
  e.recoil = 1;
  if (a === "v8_bun") return throwBuns(t, e, i, o);
  if (a === "v8_bread") return swingBread(t, e, i, s, o);
  if (w[a].style) return castWorkshop(t,e,i,s,o);
  if (castDeepArm(t,e,i,s,o)) return;
  if (castTidalArm(t, e, i, s, o)) return;
  if (castEvolution(t, e, i, s, o)) return;
  if (fireArsenal(t, e, i, s, o)) return;
  if (a === "grok_axe") return beginGrokStrike(t, e, i, s, o);
  if (a === "glm_poison_egg") return throwGLMEgg(t, e, i, o);
  if (w[a].stroke) return castStroke(t, e, i, s, o);
  if (a === "ban_seal") {
    const seal = Object.assign(poolTake(t, "seals"), o);
    seal.color = "#ffad5a"; seal.age = 0; seal.target = i;
    t.seals.push(seal);
    t.sound("sealLock");
    return;
  }
  t.sound(a === "knife" ? "swish" : "shot");
  if (a === "knife") {
    beginSwing(e,O(l,i),s,Math.sqrt(M(l,i)));
    return J(t,i,o,45);
  }
  if (a === "chain") {
    const d = new Set();
    let b = r;
    for (let p = 0; i && p < 4 + t.stats.pierce; p++)
      h(b, i, "arc"), J(t, i, o), d.add(i), (b = i), (i = Tt(t.foes, b, 170, d));
    return;
  }
  if (w[a].pellets) {
    o.volley = poolTake(t, "volley");
    o.volley.users = 0;
  }
  const f = (d, b = 0, p = 510, k = 6) => {
    const shot = spawnShot(t, o, r.x - Math.sin(c) * b, r.y + Math.cos(c) * b, d, p, k, s + 64);
    shot.target = i;
    shot.pierce = w[a].role === "single" ? 0 : t.stats.pierce;
  };
  const fan = (gap, speed, radius) => {
    const count = w[a].pellets;
    for (let k = 0; k < count; k++) f(c + (k - (count - 1) / 2) * gap, 0, speed, radius);
  };
  switch (a) {
    case "white_rice":
      o.color = "#ffe6ac";
      fan(0.17, 520, 5);
      break;
    case "scatter":
      fan(0.155, 568, 4);
      break;
    case "drone":
      f(c - 0.12, -7, 430), f(c + 0.12, 7, 430);
      break;
    case "turret":
      f(c, 0, 665, 5);
      break;
    default:
      f(c, 0, 520, 8);
  }
}
function Ke(t, e, i) {
  if (e.folded) return advanceFoldedVolley(t, e, i);
  if (e.fuseLine) return advanceFuseLine(t, e, i);
  if (e.id === "arcana_bounce") return advanceArcanaBounce(t, e, i);
  if (e.signature) return advanceSignatureShot(t, e, i);
  if (e.id === TEA.id || e.id === PIANO.id) return advanceMusicOrPearl(t, e, i);
  if (e.workshop) return stepWorkshop(t,e,i);
  if (e.deep) return stepDeepArm(t,e,i);
  if (e.tidal) return stepTidalArm(t, e, i);
  if (e.orbit) return stepOrbit(t, e, i);
  if (e.arsenal) return advancePayload(t, e, i);
  const s = qt(e);
  (e.age += i),
    e.id === "drone" &&
      ((e.target?.hp <= 0 || e.hits.has(e.target)) && (e.target = Tt(t.foes, e, e.left, e.hits)),
      e.target && (e.dir = O(e, e.target)));
  const a = Math.min(e.left, i * e.speed);
  Object.assign(e,A(e,e.dir,a));
  e.left-=a;
  for (const n of foeCandidates(t, s, e, e.r))
    if (foeReady(n) && !e.hits.has(n) && Nt(s, e, n, e.r)) {
      e.hits.add(n);
      if (
        (J(t, n, e), e.id === "pulse" && rt(t, e, { ...e, power: e.power * 0.65 }, 59, 45, n), e.pierce-- <= 0)
      ) {
        e.left = 0;
        return;
      }
    }
}
function Qt(t, e, input) {
  stepSurges(t,e);
  stepSeals(t, e);
  stepSignatureWeapons(t, e);
  for (const [i, s] of t.kit.entries()) {
    if (s.id === "v8_bread" && s.swing) advanceBread(t, s, e);
    if (s.id === "grok_axe" && s.swing) stepAxe(t, s.swing, e);
    if (s.swing?.stroke) advanceStroke(t, s.swing, e);
    if (s.swing && (s.swing.age += e) >= s.swing.duration) s.swing = null;
    (s.cool -= e), (s.recoil = Math.max(0, s.recoil - e * 5.9));
    const a = (i * $) / t.kit.length - 0.22 + Math.sin(t.elapsed * 1.7) * 0.15;
    Object.assign(s, A(t.p, a, 51));
    Y(t, s, 3);
    if (s.id === "turret") deployTurret(t,s,a);
    const n = s.station || t.p,
      o = vt(s, t.stats),
      r = s.id === "v8_bun" ? bunTarget(t, input, o) :
        s.id === "v8_bread" ? breadTarget(t, s, o) :
        s.id === "ban_seal" && s.tier >= SEAL_REVIEW_TIER ? sealTarget(t.foes, n, o) :
        s.wing ? crossfireTarget(t,s,o) : Tt(t.foes, n, o);
    (s.aim = r ? O(s, r) : a),
      s.station && (s.station.aim = r ? O(s.station, r) : a),
      r && s.cool <= 0 && !s.swing?.stroke && Be(t, s, r, o);
  }
  for (const i of t.shots) Ke(t, i, e);
  poolFilter(t, "shots", keepShot);
}
function Ne(t) {
  poolClear(t, "hostile"),
    rt(t, t.p, { id: "dash", power: 10 + Math.round(t.wave * 1.55), color: "#7decff" }, 154, 580);
}
const ct = (t, e) => t.id === e.id && t.tier === e.tier && t.tier < MAX_TIER;
function Et(t, e) {
  if (Number.isInteger(e)) {
    const i = t[e];
    if (!i) return null;
    const s = t.findIndex((a, n) => e !== n && ct(i, a));
    return s >= 0 ? [e, s] : null;
  }
  for (let i = 0; i < t.length; i++) {
    const s = t.findIndex((a, n) => n > i && ct(t[i], a));
    if (s >= 0) return [i, s];
  }
  return null;
}
function Yt(t) {
  const base = 4 + t.wave + t.wave ** 2 * 0.15, factor = 1 - t.stats.discount / 100;
  // 和强化刷新一样，即便高额减费也不会因向上取整连续同价。
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(Math.ceil(base * factor) + t.rolls, Math.ceil((base + t.rolls * 3) * factor)));
}
const Jt = (t) => Math.floor((t.cost ?? _(t)) * 0.6),
  Xt = (t, e) =>
    e.type === "special" ? canMergeSpecial(t, e) :
    (e.type==="weapon" ? canUseWeapon(e.id,t.hero,t) : canUse(definition(e),t.hero)) && (t.kit.length < 6 || e.type === "item" || t.kit.some((i) => ct(i, e)));

// 发现位先抽从未上架的基础武器，轮完后只在最早展示的四分之一里抽取。
// 前十波按已经实际展示过的独立武器数补齐五类，先避开同架搭档，再打散最近三把。
function discoveryPool(history, next, other, early) {
  const paired = other && armFamily(other.id);
  const different = next.filter(id=>armFamily(id)!==paired);
  if (different.length) next=different;
  if (early) {
    const counts = new Map(ARM_FAMILIES.map(([key])=>[key,0]));
    for (const id of history) {
      const key=armFamily(id);
      counts.set(key, counts.get(key)+1);
    }
    const least = Math.min(...next.map(id=>counts.get(armFamily(id))));
    next=next.filter(id=>counts.get(armFamily(id))===least);
  }
  const recent = new Set(history.slice(-3).map(armFamily));
  const fresh = next.filter(id=>!recent.has(armFamily(id)));
  return fresh.length ? fresh : next;
}
function rollWeapon(t, slot, other, discovery) {
  // 前三波首次进店会沿用这次抽武器的签，不消耗战斗或后续货架的随机数
  const draw = () => {
    const ticket = t.rng();
    if (discovery?.draws) discovery.draws[slot] = ticket;
    return ticket;
  };
  const tier = xt(t), history = t.shelfHistory || [];
  const pool = Ft.filter(id => !w[id].exclusiveFor && id !== other?.id && canUseWeapon(id,t.hero,t));
  if (!pool.length) return null;
  const held = new Set(t.kit.map(k=>k.id));
  const previous = new Set(t.shop.filter(s=>s?.type==="weapon").map(s=>s.id));
  const candidates = pool.filter(id=>!previous.has(id));
  if (slot===0 && t.kit.length<6 && !held.has(other?.id)) {
    const copies = t.kit.filter(k=>k.tier<MAX_TIER && candidates.includes(k.id));
    const same = copies.filter(k=>k.tier===tier);
    // 先按常规概率抽品质；品质不同只留少量同名副本，不挤占第二个发现位。
    const bias = same.length ? (t.rolls===0 ? .30 : .16) : .04;
    if (copies.length && t.rng()<bias) return it(wt(same.length ? same : copies,draw).id,tier);
  }
  const available = candidates.filter(id=>!held.has(id));
  if (!available.length) return it(wt(candidates.length ? candidates : pool,draw),tier);
  let next = available.filter(id=>!history.includes(id));
  if (!next.length) next = history.filter(id=>available.includes(id)).slice(0,Math.ceil(available.length/4));
  const ticket=draw();
  // 首格可能被锁价补货、专武或满槽保底替换。第二格只保留同一张随机签，不重复扣随机序列。
  if (discovery && slot===1 && t.wave<=10) Object.assign(discovery,{next,ticket,other});
  return it(wt(discoveryPool(history,next,other,t.wave<=10),()=>ticket),tier);
}
// 满六槽时不能直接买新武器。只在当前货架还不能合成时补一件同阶副本。
// 不抢锁卡、专武或保底，不绕过波次品质上限。若可选，避开上一架。
function reserveMerge(run, previous) {
  if (run.kit.length<6 || run.shop.some(o=>o?.type==="weapon" && run.kit.some(k=>ct(k,o)))) return;
  const slot=run.shop.findIndex(o=>o?.type==="weapon" && !o.locked && qualityOf(o)!==EXCLUSIVE && !o.regularPrice);
  if (slot<0) return;
  const choices=run.kit.filter(k=>k.tier<MAX_TIER && k.tier<=unlockedTier(run.wave) &&
    !w[k.id].exclusiveFor && canUseWeapon(k.id,run.hero,run) &&
    !run.shop.some((o,i)=>i!==slot && o?.type==="weapon" && o.id===k.id));
  if (!choices.length) return;
  const different=choices.filter(k=>!previous.some(o=>o?.type==="weapon" && o.id===k.id));
  const k=wt(different.length ? different : choices,run.rng);
  run.shop[slot]={id:k.id,tier:k.tier,type:"weapon",price:Math.floor(_(k)*shopMarkup(run.wave)),locked:false};
}
function rememberShelf(run) {
  // 用最终货架记历史，不记被专武或进化保底覆盖的候选；锁卡留在原位也不会重复计数。
  const shown=run.shop.filter(o=>o?.type==="weapon" && !o.locked).map(o=>o.id);
  if (!shown.length) return;
  run.shelfHistory=(run.shelfHistory||[]).filter(id=>!shown.includes(id)).concat(shown);
}
function rollExclusive(t, slots) {
  // 每次整店刷新只掷一次，锁住的红卡保留，但不会重复投放同一件。
  const pool = [];
  for (const type of ["weapon", "item"]) {
    const first = type === "weapon" ? 0 : 2;
    const open = [first, first + 1].filter((i) => !slots[i]);
    if (!open.length) continue;
    for (const def of type === "weapon" ? Object.values(w) : V) {
      if (!def.exclusiveFor || !canUse(def, t.hero) || (type==='weapon' && !canUseWeapon(def.id,t.hero,t))) continue;
      if (type==="weapon" && t.shop.some(s=>s?.type===type && s.id===def.id)) continue;
      if (!slots.some((s) => s?.type === type && s.id === def.id)) pool.push({ type, def, open });
    }
  }
  if (!pool.length || t.rng() >= EXCLUSIVE_CHANCE) return null;
  const { type, def, open } = wt(pool, t.rng);
  let product = def;
  if (type === "weapon") {
    const copies = t.kit.filter((k) => k.id === def.id && k.tier < MAX_TIER && k.tier <= unlockedTier(t.wave));
    product = it(def.id, copies.length ? wt(copies, t.rng).tier : xt(t));
  }
  return { slot: type==="weapon" ? open[0] : wt(open,t.rng), product };
}
function canMergeSpecial(run, offer) {
  const current = specialTier(run);
  return current > 0 && current < SPECIAL_MAX_TIER && offer.type === "special" &&
    offer.id === run.special.id && offer.tier === current + 1;
}
function stockSpecial(run, slots, exclusive, markup) {
  const tier = specialTier(run);
  if (!tier || tier >= SPECIAL_MAX_TIER || slots.some((s) => s?.type === "special")) return;
  const open = [2, 3].filter((i) => !slots[i] && i !== exclusive?.slot);
  if (!open.length) return;
  const due = run.wave - run.lastSpecialWave >= SPECIAL_PITY_WAVES;
  if (!due && run.rng() >= 1 - (1 - SPECIAL_SLOT_CHANCE) ** open.length) return;
  const def = specialItems.get(run.special.id);
  slots[wt(open, run.rng)] = {
    type: "special", id: def.id, tier: tier + 1, price: Math.floor(def.price * markup), locked: false,
  };
  run.lastSpecialWave = run.wave;
}
function shopMarkup(wave) {
  const age = W(wave - 1, 0, 12);
  return 1 + age * .215 + age ** 2 * .035;
}
function sameStock(a,b) {
  return a?.id === b.id && a.type === b.type && a.tier === b.tier;
}
// 首次进店发放一次补货价。重抽只在同款回架时沿用，不补货、不抽额外随机数。
// 锁货跨波保留成交价；解锁后也能在本波沿用一次，未锁的旧额度则过期。
function applyRestockQuotes(run, reset) {
  if (reset && run.restockPrices?.wave !== run.wave) {
    const coupons = run.shop.filter(e=>e?.locked && e.regularPrice > e.price)
      .map(({id,type,tier,price,regularPrice,issuedWave})=>({id,type,tier,price,regularPrice,issuedWave}));
    run.restockPrices = {wave:run.wave, coupons};
    stockEvolution(run);
  }
  if (run.restockPrices?.wave !== run.wave) return;
  for (const quote of run.restockPrices.coupons) {
    const match = run.shop.find(e=>sameStock(e,quote));
    if (!match || match.locked || match.price <= quote.price) continue;
    match.regularPrice = match.price;
    match.issuedWave = quote.issuedWave;
    match.price = quote.price;
  }
}
// 只调整前三波首次进店的普通武器。锁卡、专属、补货价和满槽合成优先；
// 角色的真实羁绊看 tag，不看选武器时用于浏览的五大类。
function openingPair(run, previous, draws) {
  const arms = run.shop.slice(0,2), held = new Set(run.kit.map(k=>k.id));
  const counts = Object.create(null);
  for (const k of run.kit) {
    const tag = w[k.id].tag;
    counts[tag] = (counts[tag] || 0) + 1;
  }
  const open = arms.map((o,i)=>o?.type==="weapon" && !o.locked && !o.regularPrice &&
    qualityOf(o)!==EXCLUSIVE && draws[i]!==undefined);
  const fits = (id,tier) => held.has(id) ? run.kit.some(k=>ct(k,{id,tier})) : counts[w[id].tag] % 2 === 1;
  // 已保留的一格能合成或正好凑套，另一格不再强塞搭档
  if (arms.some((o,i)=>!open[i] && o && fits(o.id,o.tier))) return;
  const pool = Ft.filter(id=>!w[id].exclusiveFor && canUseWeapon(id,run.hero,run));
  const seen = run.shelfHistory || [], last = new Set(previous.filter(o=>o?.type==="weapon").map(o=>o.id));
  const price = (id,tier) => Math.floor(_({id,tier})*shopMarkup(run.wave));
  // 沿用原阶数和原价。优先能直接凑成 2/4/6 件或同阶合成、且手头买得起的选择。
  // 全部标签都已经成对、又没同阶可合时，留一件不同名的同系武器向下一档过渡。
  let options = [];
  for (const [i,o] of arms.entries()) if (open[i]) {
    for (const id of pool) {
      if (id===arms[i^1]?.id || !counts[w[id].tag]) continue;
      const direct = fits(id,o.tier);
      if (!direct && held.has(id)) continue;
      options.push({i,id,direct,price:price(id,o.tier)});
    }
  }
  if (!options.length) return;
  const prefer = test => {
    const filtered = options.filter(test);
    if (filtered.length) options = filtered;
  };
  prefer(c=>c.direct);
  prefer(c=>c.price<=run.balance);
  prefer(c=>!last.has(c.id));
  prefer(c=>c.id===arms[c.i].id);
  prefer(c=>!seen.includes(c.id));
  prefer(c=>armFamily(c.id)!==armFamily(arms[c.i^1]?.id));
  prefer(c=>c.i===0);
  const chosen = wt(options,()=>draws[options[0].i]);
  const {i,id} = chosen, j = i^1, partner = arms[i], other = arms[j];
  partner.id = id;
  partner.price = chosen.price;
  // 发现位只在撞类或撞到持有武器时重排，仍然优先没见过的新类别
  if (!open[j] || (!held.has(other.id) && armFamily(other.id)!==armFamily(id))) return;
  const diverse = pool.filter(key=>!held.has(key) && !last.has(key) && armFamily(key)!==armFamily(id));
  if (!diverse.length) return;
  const fresh = diverse.filter(key=>!seen.includes(key));
  other.id = wt(discoveryPool(seen,fresh.length ? fresh : diverse,partner,true),()=>draws[j]);
  other.price = price(other.id,other.tier);
}
function te(t, reset = false) {
  if (reset) t.rolls = 0;
  const slots = Array.from({ length: 4 }, (_, i) => {
    const old = t.shop[i];
    if (!old?.locked) return null;
    if (old.type === "special") return canMergeSpecial(t, old) ? old : null;
    return (old.type==="weapon" ? canUseWeapon(old.id,t.hero,t) : canUse(definition(old), t.hero)) ? old : null;
  });
  const exclusive = rollExclusive(t, slots), discovery = {};
  if (reset && t.wave>=1 && t.wave<=3 && t.kit.length<6) discovery.draws = [];
  const markup = shopMarkup(t.wave);
  stockSpecial(t, slots, exclusive, markup);
  for (let i = 0; i < slots.length; i++) {
    if (slots[i]) continue;
    const type = i < 2 ? "weapon" : "item";
    const other = slots[i ^ 1];
    const product =
      exclusive?.slot === i
        ? exclusive.product
        : type === "weapon"
          ? rollWeapon(t, i, other, discovery)
          : $t(t, 1, MAX_TIER, other?.id);
    if (!product) continue;
    const price = Math.floor((type === "weapon" ? _(product) : product.price) * markup);
    slots[i] = { id: product.id, tier: product.tier, type, price, locked: false };
  }
  const previous=t.shop, second=slots[1];
  t.shop = slots;
  trackSignatureOffers(t);
  // 满槽时先保留一次能买的机会；同阶补货价仍由原报价逻辑统一处理。
  reserveMerge(t,previous);
  applyRestockQuotes(t, reset);
  // 第一格临时让给保底时，不让它原本占用的类别从实际货架上消失。价格只重算普通发现位。
  if (discovery.next && t.shop[0]!==discovery.other && t.shop[1]===second && !second.regularPrice) {
    const next=discoveryPool(t.shelfHistory||[],discovery.next,t.shop[0],true);
    const id=wt(next,()=>discovery.ticket);
    second.id=id;
    second.price=Math.floor(_(it(id,second.tier))*markup);
    // 本波若已把原本持有的武器卖掉，重排时它仍可能享受之前发放的同阶补货价。
    applyRestockQuotes(t,false);
  }
  if (discovery.draws) {
    openingPair(t,previous,discovery.draws);
    applyRestockQuotes(t,false);
  }
  rememberShelf(t);
}
function Ge(t, e, i) {
  if (t.phase !== "shop") return !1;
  const s = t.shop[i],
    a = t.kit;
  const merged = e==="merge" || (e==="buy" && s?.type==="weapon" && a.length===6);
  switch (e) {
    case "lock":
      if (!s) return !1;
      s.locked = !s.locked;
      break;
    case "buy": {
      if (!s || t.balance < s.price || !Xt(t, s)) return !1;
      if (s.type === "special") {
        // 同名复制品即买即合；旧报价即使被锁定也失效，不能再扣款或跳阶。
        t.special.tier = s.tier;
        t.shop = t.shop.map((entry) => entry?.type === "special" ? null : entry);
      } else if (s.type === "item") t.items.push(s.id);
      else if (a.length < 6) a.push({ ...it(s.id, s.tier), cost: s.price });
      else {
        const n = a.find((o) => ct(o, s));
        (n.cost = (n.cost ?? _(n)) + s.price), n.tier++;
      }
      if (t.restockPrices?.wave === t.wave)
        t.restockPrices.coupons = t.restockPrices.coupons.filter(q=>!sameStock(s,q));
      (t.balance -= s.price), (t.shop[i] = null);
      break;
    }
    case "sell":
      if (a.length <= 1 || !a[i]) return !1;
      t.balance += Jt(a.splice(i, 1)[0]);
      break;
    case "merge": {
      const n = Et(a, i);
      if (!n) return !1;
      const [o, r] = n.map((c) => a[c]);
      mergeAffixes(t, o, r);
      (o.cost = (o.cost ?? _(o)) + (r.cost ?? _(r))), o.tier++, a.splice(n[1], 1);
      break;
    }
    case "roll": {
      const n = Yt(t);
      if (t.balance < n || t.shop.every((o) => o?.locked)) return !1;
      (t.balance -= n), t.rolls++, te(t);
      break;
    }
    default:
      return !1;
  }
  Mt(t);
  if(e!=="roll" && e!=="lock") t.events.emit("onLoadout",null,null,0,merged?"merge":e);
  return true;
}
function rollChest(t, kind, previous = null) {
  const spec = CHESTS[kind];
  let item = $t(t, spec.minTier, spec.maxTier);
  if (!item) return null;
  // 保留原稀有度曲线，连开时同档还有其它道具就不重复。
  if (previous?.some(draw => draw.id === item.id)) {
    const alternatives = itemPools[item.tier - 1].filter(d=>!previous.some(r=>r.id===d.id));
    if (alternatives.length) item = wt(alternatives,t.rng);
  }
  return { kind, id: item.id, recycle: Math.floor(item.price * 0.6) + spec.bonus };
}
function xpForLevel(level) {
  const gained = level - 1;
  return 12 + 6 * gained + Math.floor(0.22 * gained * gained);
}
const formatXP = (value) => Number(value.toFixed(2));
const dashCooldown = (t) => (t.hero.id === "tide" ? 4 : 5) * (1 - t.stats.dashReduction / 100);
function upgradePrice(t) {
  const factor = 1 - t.stats.discount / 100,
    base = 4 + t.wave;
  // 高减费与整数取整也应保证下一次比本次至少贵一枚。
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(Math.ceil(base * factor) + t.upgradeRolls, Math.ceil((base + 3 * t.upgradeRolls) * factor)));
}
// 仅用于选跑姿。屏幕坐标从右起顺时针编号 0..7，沿墙时以实际位移为准。
function runDirection(p, vx, vy) {
  const angle = (Math.atan2(vy, vx) * 180 / Math.PI + 360) % 360;
  if (p.moving) {
    // 取最短角距，让跨过 0° 的两个边界同样保留 8° 迟滞。
    const delta = Math.abs(angle - p.runDir * 45);
    if (Math.min(delta, 360 - delta) <= 22.5 + 8) return p.runDir;
  }
  return Math.floor((angle + 22.5) / 45) % 8;
}

class Ue {
  constructor(e = 0, i = () => {}, s = Math.random, sw = null, openingMap = rollArena(s), danger = 0, book = collection) {
    this.book=book;
    this.trial=book.trial;
    this.enemyTuning=DEFAULT_ENEMY_TUNING;
    this.pools = Object.create(null);
    this.hero = gt[e];
    this.defeated = new WeakSet();
    this.events = subscribeCombat(this);
    this.arcana = createArcana(this.events);
    this.closedWave = -1;
    this.deathCause = null;
    this.arenaRoute = makeArenaRoute(openingMap, s());
    this.danger = Number.isInteger(danger) && DANGER_RULES[danger] ? danger : 0;
    this.trials = rollTrials(this.danger, s);
    const initW = canUseWeapon(sw, this.hero,this) ? sw : starterId(this.hero);
    (this.kit = [it(initW)]),
      (this.rng = s),
      (this.sound = i),
      (this.tideBuff = 0),
      (this.godTime = 0),
      (this.cloudClock = 1),
      (this.godUsed = false),
      (this.divineActive = false),
      (this.kimis = []),
      (this.viewW = 1152),
      (this.viewH = 562),
      (this.w = this.viewW * WORLD_SCALE),
      (this.h = this.viewH * WORLD_SCALE),
      (this.upgradeRolls = 0),
      (this.wave = this.kills = this.bossKills = this.balance = this.total = this.survived = 0),
      (this.level = 1),
      (this.xp = 0),
      (this.xpNext = xpForLevel(this.level)),
      (this.pendingLevelUps = 0),
      (this.choices = []),
      (this.items = []),
      (this.special = initialSpecial(this.hero)),
      (this.lastSpecialWave = 0),
      (this.shop = []),
      (this.bonus = {}),
      (this.forge = initForge()),
      (this.synergy = createSynergy()),
      (this.phase = "ready"),
      Mt(this);
  }
  resize(width, height, safeW, safeH) {
    resizeWorld(this, width, height, safeW, safeH);
  }
  startWave() {
    if (!(this.phase !== "ready" && this.phase !== "shop")) {
      (this.phase = "fight"),
        this.wave++,
        (this.waveCfg = dangerWave(this)),
        (this.hordeCarry = 0),
        (this.procAt = {}),
        initField(this),
        poolClear(this, "ghosts"),
        (this.shake = 0),
        (this.shakeGate = 0),
        (this.duration = this.left = this.waveCfg.dur),
        (this.finalDefeated = false),
        (this.finalTargets = this.wave === CLEAR_WAVE
          ? new Set([this.waveCfg.encounter, this.waveCfg.twin].filter(Boolean)) : null),
        (this.revival = this.deathCause = null),
        (this.waveStart = this.total),
        (this.groundSalvage = null),
        (this.elapsed = this.siphon = this.leechTime = this.tideBuff = 0),
        Mt(this),
        (this.spawnIn = 0),
        poolClear(this, "shots"),
        poolClear(this, "seals"),
        (this.foes ??= []),
        poolClear(this, "effects"),
        (this.warnings = []),
        (this.rocketCharge = null),
        poolClear(this, "eggLobs"),
        poolClear(this, "poisonFields"),
        poolClear(this, "hostile"),
        poolClear(this, "drops"),
        (this.chests = []),
        poolClear(this, "zones"),
        (this.talk = new Re(this.hero)),
        (this.p = {
          x: this.w / 2,
          y: this.h / 2,
          r: 14,
          hp: this.stats.hp,
          inv: 0,
          hurt: 0,
          cd: 0,
          dash: 0,
          walk: 0,
          stride: 0,
          runDir: 0,
          moving: false,
          face: 1,
        });
      this.camera = qt(this.p);
      recallTurrets(this);
      for (const e of this.kit) Object.assign(e, { cool: 0, recoil: 0, swing: null });
      retireFoes(this, true);
      resetArsenal(this);
      stepField(this, 0);
      resetKimis(this);
      startPerformance(this);
      this.events.emit("onWaveStart");
      this.rankCycle = makeRankCycle(this);
      spawnEncounter(this);
      Qt(this, 0);
      Zt(this, 0);
    }
  }
  effect(e, i, s) {
    if (e === "blast" && s.radius >= 50) shake(this, Math.min(2.6, s.radius / 47), i);
    Object.assign(spawnVFX(this, e, i.x, i.y), s);
  }
  heal(e) {
    captureExcess(this, e);
    const p = this.p, hp = p.hp;
    if (hp <= 0) return;
    p.hp = Math.min(this.stats.hp, hp + e);
    if (p.hp > hp && (this.phase === "fight" || this.phase === "collect"))
      showHealing(this, p.hp - hp, e);
  }
  reviveWithRice() {
    const bowl = this.kit.find((weapon) => weapon.id === "white_rice" && weapon.tier === MAX_TIER);
    if (!bowl) return false;
    // 唯一的消耗是本次触发的这一碗降一阶。合并或装备另一碗即可再次使用。
    bowl.tier--;
    bowl.evolved = false;
    Mt(this);
    const p = this.p;
    p.hp = this.stats.hp;
    p.burning = p.chillUntil = p.chill = p.frostLock = 0;
    p.burnSource = this.deathCause = null;
    p.inv = 1.5;
    p.hurt = 0;
    poolClear(this, "hostile");
    for (const foe of this.foes) {
      if (!foeReady(foe) || M(p, foe) > (185 + foe.r) ** 2) continue;
      const angle = O(p, foe),
        push = foe.staged ? 200 : 660;
      invalidateFoeGrid(this);
      Object.assign(foe, A(foe, angle, foe.staged ? 9 : 26));
      Y(this, foe);
      foe.kx = Math.cos(angle) * push;
      foe.ky = Math.sin(angle) * push;
    }
    this.revival = { ...qt(p), age: 0 };
    this.onKitChange?.();
    this.sound("revive");
    return true;
  }
  hurt(e, source, attack) {
    const i = this.p,
      s = this.stats;
    if (this.phase !== "fight" || i.inv > 0 || i.hp <= 0) return;
    if (this.rng() * 100 < s.dodge) {
      (i.inv = 0.25), this.effect("text", i, { text: "闪避", color: "#89e9ff", life: 0.58 });
      return;
    }
    if (this.signature?.dreamUntil > this.elapsed) e *= SIGNATURE_TIMING.muse.damage;
    const a = Math.max(1, Math.round(e * (s.armor < 0 ? 1 - 0.06 * s.armor : 1 / (1 + 0.075 * s.armor))));
    this.events.emit("onGuard",null,null,a);
    if (i.inv > 0) return;
    if (i.hp <= a && this.reviveWithRice()) return;
    // 只记录实扣生命；闪避、盾挡和白米饭复活都已在上面返回
    if (i.hp <= a && source && attack)
      this.deathCause = Object.freeze({wave: this.wave, source, attack, amount: i.hp});
    shake(this, 2.9, i);
    (i.hp = Math.max(0, i.hp - a)),
      (i.inv = 0.72),
      (i.hurt = 0.25),
      this.effect("text", i, { text: "−" + a, crit: !0, color: "#ff967f", life: 0.68 }),
      this.sound("hurt"),
      i.hp < s.hp * 0.34 && this.talk.say("lowHp", this.elapsed);
  }
  kill(e, source=null) {
    if (this.defeated.has(e)) return;
    this.defeated.add(e);
    if (
      (this.kills++,
      this.effect("pop", e, {
        id: e.id, dir: e.hitDir ?? O(this.p, e), face: e.face,
        radius: e.r,
        color: e.elite || e.boss ? "#ffbf50" : "#ffdf9e",
        grade: e.boss ? 3 : e.elite ? 2 : e.value > 1 ? 1 : 0,
        life: e.elite || e.boss ? 0.62 : 0.33,
      }),
      this.sound(e.elite || e.boss ? "heavyKill" : "kill"),
      e.id === "slime")
    ) {
      const i = this.rng() * Math.PI;
      const room = reinforcementRoom(this);
      if (room > 0) B(this, "mini", A(e, i, 34));
      if (room > 1) B(this, "mini", A(e, i + Math.PI, 34));
    }
    if (e.splitCount && this.phase === "fight") tideHatch(this,e,"mini",e.splitCount,44);
    if (e.staged) this.talk.say("defeat", this.elapsed);
    if (e.boss) {
      this.bossKills++;
      if (this.wave === CLEAR_WAVE && this.finalTargets?.delete(e.id)) {
        // 首领仍在预警队列、同帧双杀、重复击杀回调都不以场上活怪数误判。
        this.finalDefeated = this.finalTargets.size === 0;
      }
    }
    const amount = dropIncome(this, e);
    if (amount > 0) spawnDrop(this, "coin", e.x, e.y, amount, !!(e.elite || e.boss || amount > 5));
    this.events.emit("onKill", e, source, 0, e.id);
    if (this.rng() < W(0.05 + this.stats.luck * 0.0018, 0.015, 0.2))
      spawnDrop(this, "medkit", e.x - 13, e.y);
  }
  dropEliteChest(e) {
    if (e.elite || e.boss) {
      const endless = this.wave > CLEAR_WAVE && e.elite !== "promoted";
      const kind = endless ? "rare_chest" : e.chest || (e.boss ? "rare_chest" : "gold_chest");
      if (kind) {
        const offsets = endless ? [-25, 25] : [0];
        for (const offset of offsets) {
          const box = spawnDrop(this, kind, e.x + offset, e.y + 18, 0, false, 23);
          box.chestSource = e.boss ? "boss" : "elite";
          if (e.elite === "promoted") box.promoted = true;
        }
      }
    }
  }
  gainXP(amount) {
    // 以百分之一经验为单位累加，避免单枚晶体取整吞掉经验加成。
    let units = Math.round(this.xp * 100) + Math.round(amount * (100 + this.stats.xpGain));
    let gained = 0;
    while (units >= this.xpNext * 100) {
      units -= this.xpNext * 100;
      this.level++;
      this.pendingLevelUps++;
      this.xpNext = xpForLevel(this.level);
      gained++;
      this.sound("level");
    }
    this.xp = units / 100;
    if (gained) {
      if (this.hero.id === "dragon_girl") Mt(this);
      this.effect(
        "text",
        { x: W(this.p.x, 80, this.w - 80), y: Math.max(65, this.p.y - 32) },
        { text: "LEVEL UP!" + (gained > 1 ? " ×" + gained : ""), color: "#ffdf71", crit: true, life: 1.15 },
      );
    }
  }
  pickups(dt, sweep = false) {
    const player = this.p;
    const radius = Math.max(58, 112 * (1 + this.stats.pickup / 100));
    for (const drop of this.drops) {
      drop.age += dt;
      if (drop.kind === "v8_snack" && drop.age >= SIGNATURE_TIMING.bun.pickupLife) { drop.done = true; continue; }
      const distance = Math.sqrt(M(player, drop));
      const healing = drop.kind === "medkit";
      const fullHealthKit = healing && player.hp >= this.stats.hp;
      // 满血时只消耗贴身的补给。已经吸附的掉落不会因回血或冲刺而悬停。
      const reach = fullHealthKit ? 42 : 28;
      if (!sweep && !drop.magnet && distance > (fullHealthKit ? reach : radius)) continue;
      drop.magnet = true;
      const travel = (sweep ? Math.max(850, distance * 8) : 960) * dt;
      if (distance > travel + (sweep ? 15 : reach) && (!sweep || this.sweepTime < 0.84)) {
        drop.x += ((player.x - drop.x) * travel) / distance;
        drop.y += ((player.y - drop.y) * travel) / distance;
        continue;
      }
      drop.done = true;
      if (healing) this.events.emit("onPickup",null,null,1,"kits");
      if (drop.kind === "coin") {
        Kt(this, drop.amount);
        if (this.tea && !sweep) stampTeaCard(this, drop.amount);
        this.events.emit("onPickup",null,null,drop.amount,"tokens");
        this.gainXP(drop.amount);
        this.sound("token");
        this.talk.pickup(this.elapsed);
      } else if (CHESTS[drop.kind]) {
        const chest = CHESTS[drop.kind];
        const reward = rollChest(this, drop.kind);
        if (!reward) continue;
        reward.source = drop.chestSource || "supply";
        if (drop.promoted) reward.promoted = true;
        this.chests.push(reward);
        this.sound("ready");
        this.effect("text", player, { text: chest.name + " +1", color: chest.color, life: 0.85 });
      } else if (drop.kind === "v8_snack") {
        this.heal(drop.amount);
        if (drop.shield) {
          player.inv = Math.max(player.inv, drop.shield);
          weaponFX(this, player, "v8_guard", 98, drop.shield);
        }
        this.sound("heal");
      } else if (fullHealthKit) {
        Kt(this, 3);
        this.sound("token");
        this.effect("text", player, { text: "+3 Token", color: "#ffdf71", life: 0.8 });
      } else {
        this.heal(8);
        this.sound("heal");
        this.talk.say("medkit", this.elapsed);
      }
    }
    poolFilter(this, "drops", keepDrop);
  }
  move(e, i) {
    const s = this.p;
    (s.hurt -= e), (s.inv -= e), (s.cd = Math.max(0, s.cd - e)), (s.dash -= e);
    if(s.burning>0 && this.elapsed>=s.burnAt) {
      s.burning--;s.burnAt+=.86;
      this.hurt(2 * this.enemyTuning.damage / 100, s.burnSource, "持续灼烧");
      if (!s.burning) s.burnSource = null;
      if(s.hp<=0)return;
    }
    if (this.noSlow) s.chillUntil = s.frostLock = 0;
    if (s.frostLock > 0) {
      s.frostLock = s.frostLock > e + 1e-8 ? s.frostLock - e : 0;
      i = FROZEN_INPUT;
    }
    let { x: a = 0, y: n = 0 } = i;
    const o = Math.hypot(a, n);
    const strength = Math.min(1, o);
    o && ((a /= o), (n /= o));
    if (o) {
      s.lastX = a;
      s.lastY = n;
    }
    if (i.dash && !s.cd) {
      // 原地按键沿上次移动方向冲刺。右键静止时优先朝指针冲刺。
      if (!o && i.aim && M(i.aim, s) > 1) {
        const angle = O(s, i.aim);
        a = Math.cos(angle);
        n = Math.sin(angle);
      } else if (!o) {
        a = s.lastX ?? s.face;
        n = s.lastY ?? 0;
      }
      poolClear(this, "ghosts");
      s.traces = 0;
      this.effect("wind", s, { life: 0.38, dir: Math.atan2(n, a), color: "#87faff" });
      shake(this, 2.4, s);
      const cdMax = dashCooldown(this);
      (s.cd = cdMax),
        (s.dash = 0.16),
        (s.inv = Math.max(s.inv, 0.48)),
        (s.dx = a),
        (s.dy = n),
        Ne(this),
        this.sound("ult"),
        this.talk.say("ult", this.elapsed);
      this.events.emit("onDash");
      onWeaponHeroDash(this);
      if (this.hero.id === "dragon_girl") cloudBurst(this, false);
      if (this.hero.id === "tide") {
        this.heal(4);
        this.tideBuff = 2.5;
        Mt(this);
        spawnTick(this,s.x,s.y-45,"攻速 +25%","#73e7ec",.67);
      }
    }
    if (s.dash > 0) {
      a = s.dx;
      n = s.dy;
      if (0.16 - s.dash >= s.traces * 0.039 && s.traces < 4) {
        const ghost = poolTake(this, "ghosts");
        ghost.x = s.x; ghost.y = s.y;
        ghost.pose = heroPose(this); ghost.age = 0;
        this.ghosts.push(ghost);
        s.traces++;
      }
    }
    const charge = this.rocketCharge;
    if (charge) {
      a = charge.dx;
      n = charge.dy;
    }
    const r = charge ? Math.min(charge.speed, charge.left / Math.max(e, 1e-8)) :
      s.dash > 0 ? 760 : 184 * (1 + this.stats.speed / 100) * strength * (s.chillUntil>this.elapsed ? 1-s.chill : 1);
    const x = s.x,
      y = s.y;
    s.x += r * a * e;
    s.y += r * n * e;
    Y(this, s, 36);
    if (charge) stepRocket(this, { x, y }, e);
    follow(this, e);
    const vx = s.x - x, vy = s.y - y;
    const distance = Math.hypot(vx, vy);
    const moving = distance > 0.001;
    if (moving) s.runDir = runDirection(s, vx, vy);
    s.moving = moving;
    // 从双脚靠近的姿势起步。松开输入后让重心在 0.13 秒内回落，碰撞中心立即停止。
    if (s.moving) {
      if (!s.stride) s.walk = 1;
      s.walk = (s.walk + Math.min(14 * e, distance / 21)) % 4;
      s.stride = Math.min(1, s.stride + e / 0.105);
    } else {
      s.stride = Math.max(0, s.stride - e / 0.13);
      if (!s.stride) s.walk = s.runDir = 0;
    }
    if (Math.abs(a) > 0.05) s.face = Math.sign(a);
    this.heal(this.stats.regen * e);
    arcanaStep(this, e, distance);
  }
  // 仅以当前波的战斗时钟（非 HUD 倒数）或最终战全部首领的死亡为准。
  waveCleared() {
    return this.wave === CLEAR_WAVE
      ? this.finalDefeated === true && !this.finalTargets?.size
      : this.duration > 0 && Number.isFinite(this.elapsed) && this.elapsed + 1e-8 >= this.duration;
  }
  resolveWaveBoundary() {
    if (this.phase !== "fight") return true;
    // hurt() 通常已同步复活；直接扣血也必须先处理保命，再处理同帧超时/首领倒下。
    if (this.p.hp <= 0) this.endWave("lost");
    if (this.phase === "fight" && this.waveCleared()) this.beginCollect();
    return this.phase !== "fight";
  }
  endWave(outcome) {
    if (this.phase !== "fight" || this.closedWave === this.wave) return;
    if (outcome === "cleared") {
      if (!(this.p.hp > 0) || !this.waveCleared()) return;
    } else if (outcome === "lost") {
      if (this.p.hp > 0 || this.reviveWithRice()) return;
    } else if (outcome !== "abandoned") return;
    // 先封口再广播：监听器重入时无法清场、发奖、开店或启动下一波。
    this.closedWave = this.wave;
    this.phase = "closing";
    endPerformance(this);
    this.events.emit("onWaveEnd", null, null, 0, outcome);
    recallTurrets(this);
    poolClear(this,"kimis");
    poolClear(this, "terrainZones");
    this.field.active = false;
    if (outcome === "cleared") this.#startSweep();
    else {
      this.finishReason = outcome;
      this.phase = "lost";
      if (outcome === "lost") this.sound("over");
    }
    return this.groundSalvage;
  }
  settleGroundTokens(reward = true) {
    if (this.groundSalvage) return this.groundSalvage;
    if (this.phase !== "closing" || this.closedWave !== this.wave) return;
    if (reward) this.onSweepStart?.(this);
    let left = 0;
    poolFilter(this, "drops", (drop) => {
      if (drop.kind !== "coin") return true;
      if (!drop.done) left += drop.amount;
      return false;
    });
    // 先合计后折半：两枚 1 Token 晶体合计返还 1，而不是每枚都舍掉。
    const returned = reward ? Math.floor(left * GROUND_TOKEN_RATE) : 0;
    this.groundSalvage = Object.freeze({ left, returned, lost: left - returned });
    Kt(this, returned);
    return this.groundSalvage;
  }
  beginCollect() {
    return this.endWave("cleared");
  }
  #startSweep() {
    this.phase = "collect";
    if (this.wave !== CLEAR_WAVE) this.left = 0;
    this.dashTempo = 0;
    this.rocketCharge = null;
    poolClear(this, "eggLobs");
    poolClear(this, "poisonFields");
    this.tideBuff = 0;
    this.p.moving = false;
    this.p.hurt = this.p.inv = this.p.dash = this.p.walk = this.p.stride = this.p.runDir = 0;
    Mt(this);
    for (const entry of this.kit) entry.swing = null;
    this.sweepTime = 0;
    poolClear(this, "hostile");
    poolClear(this, "zones");
    this.warnings = [];
    poolClear(this, "shots");
    poolClear(this, "seals");
    retireFoes(this, true);
  }
  step(e, i = {}) {
    if (this.arcana?.offer) return;
    // 只接受固定时钟的小步进。丢弃异常长帧，不把挂起/切后台时间当作战斗。
    if (!Number.isFinite(e) || !(e > 0 && e <= 0.2)) return;
    if (this.phase !== "fight" || this.hero.id !== "dragon_girl") return this.stepFrame(e, i);
    if (i.god && (this.wave === CLEAR_WAVE || this.left > e + 1e-8)) activateDivinity(this);
    this.stepFrame(e, i);
    tickDivinity(this, e);
  }
  stepFrame(e, i) {
    if (this.phase !== "fight" && this.phase !== "collect") return;
    this.shake = Math.max(0, this.shake - 18 * e);
    this.shakeGate = Math.max(0, this.shakeGate - e);
    if (this.ghosts.length) poolFilter(this, "ghosts", keepGhost, e);
    if (this.revival && (this.revival.age += e) >= 1.5) this.revival = null;
    poolFilter(this, "effects", keepEffect, e);
    if (this.phase === "collect") {
      follow(this, e);
      this.sweepTime += e;
      this.pickups(e, true);
      if (this.sweepTime > 0.9 && this.paidWave !== this.wave) {
        this.paidWave = this.wave;
        we(this);
        this.nextReward();
      }
      return;
    }
    this.elapsed += e;
    this.survived += e;
    this.left = Math.max(0, this.duration - this.elapsed);
    this.leechTime -= e;
    if (this.tideBuff > 0 && (this.tideBuff = Math.max(0, this.tideBuff - e)) === 0) Mt(this);
    this.talk.update(this.elapsed);
    if (this.divineActive) stepCloud(this, e);
    if (this.resolveWaveBoundary()) return;
    if (this.dashTempo > 0 && (this.dashTempo = Math.max(0, this.dashTempo - e)) <= 1e-8) {
      this.dashTempo = 0;
      Mt(this);
    }
    stepArsenal(this, e);
    stepGLM(this, e);
    if (!this.finalDefeated && this.p.hp > 0 && (this.tea || this.piano)) stepPerformance(this, e, i);
    if (this.resolveWaveBoundary()) return;
    // 在武器更新前锁定落点，队列只保留最近一次指令。
    if (i.throwBun && i.cursor && this.hero.id === "doubao") this.bunAim = qt(i.cursor);
    this.move(e, i);
    if(this.p.hp<=0 && this.resolveWaveBoundary())return;
    stepField(this, e);
    if (this.resolveWaveBoundary()) return;
    Zt(this, e);
    stepKimis(this, e);
    if (this.signature) stepSignature(this, e);
    Qt(this, e, i);
    if (this.resolveWaveBoundary()) return;
    Ve(this, e);
    // 接触伤害可能在敌群遍历中途触发复活，一并清掉本帧余下敌人发射的弹幕。
    if (this.revival?.age === 0) poolClear(this, "hostile");
    if (this.resolveWaveBoundary()) return;
    this.pickups(e);
  }
  rerollUpgrade() {
    if (this.phase !== "upgrade" || !this.pendingLevelUps) return false;
    const cost = upgradePrice(this);
    if (cost > this.balance) return false;
    this.choices = ge(this, this.choices);
    this.balance -= cost;
    this.upgradeRolls++;
    return true;
  }
  choose(index) {
    if (this.phase !== "upgrade" || this.pendingLevelUps <= 0 || !this.choices[index]) return;
    const { key, value, duo } = this.choices[index];
    if (duo) {
      if (!duoReady(this,duo) || this.synergy.learned.has(duo)) return;
      this.synergy.learned.add(duo);
      this.events.emit("onLoadout",null,null,0,"duo");
    } else Q(this.bonus, { [key]: value });
    this.pendingLevelUps--;
    this.nextReward();
  }
  openChest(recycle = false) {
    settleChest(this,recycle);
  }
  nextReward() {
    if (this.phase !== "upgrade" && this.phase !== "chest" &&
        !(this.phase === "collect" && this.paidWave === this.wave)) return;
    Mt(this);
    this.choices = [];
    if (this.pendingLevelUps > 0) {
      this.upgradeRolls = 0;
      this.choices = ge(this);
      this.phase = "upgrade";
    } else if (this.chests.length) {
      this.phase = "chest";
      revealChest(this);
    }
    else if (this.wave === CLEAR_WAVE && this.finalDefeated) this.phase = "won";
    else this.enterShop();
  }
  enterShop() {
    if (this.phase === "fight" || this.phase === "closing" || this.phase === "lost" ||
        (this.phase === "collect" && this.paidWave !== this.wave) ||
        (this.phase === "won" && (this.wave !== CLEAR_WAVE || !this.finalDefeated)) ||
        (this.phase === "shop" && this.forge.wave === this.wave) ||
        this.pendingLevelUps > 0 || this.chests?.length) return;
    (this.phase = "shop"), te(this, !0);
    stockForge(this);
  }
};

/* === systems/special-heroes.js === */
"use strict";

function specialHeroStats(run, stats) {
  if (run.hero.id !== "dragon_girl") return;
  const growth = Math.max(0, run.level - 1);
  Q(stats, { hp: growth, damage: growth * 2 });
  Q(stats, ASTAR_SEAL[specialTier(run)] || {});
  const active = run.phase === "fight" && run.godTime > 0;
  if (active) {
    for (const [key, cap] of Object.entries(DIVINE_CAPS)) stats[key] = Math.max(stats[key], cap);
  }
  // 只在形态切换时按比例换算生命与正在进行的冷却。场地或升级触发重算时不重复换算。
  if (run.divineActive !== active) {
    run.divineActive = active;
    if (run.p && run.stats) {
      run.p.hp = W((run.p.hp / run.stats.hp) * stats.hp, 0, stats.hp);
      run.p.cd *= (100 - W(stats.dashReduction, 0, 60)) / (100 - run.stats.dashReduction);
      for (const arm of run.kit) if (arm.cool > 0) arm.cool *= kt(arm, stats) / kt(arm, run.stats);
    }
  }
}
function canAscend(run) {
  return run.hero.id === "dragon_girl" && run.phase === "fight" && !run.finalDefeated &&
    run.p?.hp > 0 && specialTier(run) === 4 && !run.godUsed && !(run.godTime > 0);
}
function activateDivinity(run) {
  if (!canAscend(run)) return false;
  run.godUsed = true; // 在按下时消耗次数，避免同帧多指或键盘连发。
  run.onDivinitySpent?.();
  run.godTime = DIVINE_DURATION;
  Mt(run);
  run.sound("ult");
  run.talk.say("ascend", run.elapsed);
  run.effect("text", run.p, { text: "神化 5 秒", color: "#ffdc72", crit: true, life: 0.9 });
  return true;
}
// 只结算战斗帧，含暴击停顿。暂停、结算、升级与商店不耗时，也不带神化属性；
// 波末未用完的时间随下一波继续。神化状态不能充能，只有新开一局才能重置。
function tickDivinity(run, dt) {
  if (!(run.godTime > 0)) return;
  run.godTime -= dt;
  if (run.godTime < 1e-8 || run.phase === "lost") {
    run.godTime = 0;
    Mt(run);
  }
}

function inheritKimi(pet, stats) {
  for (const key of KIMI_STAT_KEYS) pet.stats[key] = stats[key] * pet.ratio;
}
function resetKimis(run) {
  poolClear(run,"kimis");
  run.kimiAidReady = 0;
  if (run.hero.id !== "jiqi_cat" || run.phase !== "fight") return;
  const tier = specialTier(run);
  for (const [index, species] of KIMI_SPECIES.entries()) {
    if (tier !== 4 && tier !== index + 1) continue;
    const angle = -2.55 + (index * $) / 3;
    const pet = Object.assign(poolTake(run,"kimis"), species, {
      ...Y(run, A(run.p, angle, 85), 25),
      stats: {},
      angle,
      face: 1,
      cool: 0,
      kick: 0,
      aim: 0,
    });
    inheritKimi(pet, run.stats);
    run.kimis.push(pet);
  }
  run.kimiTier = tier;
}
function kimiHit(run, pet, foe, power, knock) {
  if (!foeReady(foe)) return;
  // 走原有命中、击杀、掉落和首领逻辑，但暴击、击退、吸血等只读取这只基米继承的数值。
  J(run, foe, {
    id: pet.id, power, color: pet.color, sourceStats: pet.stats, origin: pet, dir: O(pet, foe),
  }, knock);
  if (run.elapsed >= run.kimiAidReady && run.p.hp > 0 && run.p.hp < run.stats.hp) {
    run.heal(1);
    run.kimiAidReady = run.elapsed + 1.5;
  }
}
function fireKimi(run, pet, target) {
  const s = pet.stats;
  const carbon = pet.id === "kimi_carbon";
  const flat = s.engineering + (carbon ? s.melee : s.ranged) * 0.4;
  const power = Math.max(1, (pet.base + flat) * (1 + s.damage / 100));
  pet.cool = pet.delay / W(1 + (s.haste + s.drone) / 100, 0.3, 5);
  pet.kick = 1;
  pet.aim = O(pet, target);
  if (carbon) {
    // 碳：向近处目标扑击，释放高击退冲击波。
    const radius = 68 * (1 + W(s.range / 100, -0.32, 0.75));
    run.effect("blast", target, { color: pet.color, radius, life: 0.32 });
    for (const enemy of run.foes)
      if (M(target, enemy) <= (radius + enemy.r) ** 2) kimiHit(run, pet, enemy, power, 235);
  } else if (pet.id === "kimi_neon") {
    // 氖：至多三段电弧，不重复命中同一敌人。
    const struck = new Set();
    let source = pet;
    for (let hop = 0; target && hop < 3; hop++) {
      run.effect("arc", source, { to: qt(target), color: pet.color, life: 0.18 });
      kimiHit(run, pet, target, Math.max(1, power * 0.8 ** hop), 42);
      struck.add(target);
      source = target;
      target = Tt(run.foes, source, 154, struck);
    }
  } else {
    // 氦：冷色单束，优先压住最靠近的威胁。
    run.effect("beam", pet, { to: qt(target), color: pet.color, life: 0.14 });
    kimiHit(run, pet, target, power, 28);
  }
}
function stepKimis(run, dt) {
  if (run.hero.id !== "jiqi_cat") return;
  if (specialTier(run) !== run.kimiTier) resetKimis(run);
  for (const pet of run.kimis) {
    inheritKimi(pet, run.stats);
    pet.cool = Math.max(0, pet.cool - dt);
    pet.kick = Math.max(0, pet.kick - dt * 4.8);
    const reach = pet.reach * (1 + W(pet.stats.range / 100, -0.55, 1.5));
    // 以主人周围的威胁为活动范围，追击时保持各自的射程和侧翼位置，落单则加速归队。
    const home = A(run.p, pet.angle + run.elapsed * 0.58, 86);
    const leash = Math.min(350, Math.min(run.viewW, run.viewH) * 0.5);
    const foe = Tt(run.foes, pet, leash + reach) || Tt(run.foes, run.p, leash + reach);
    let goal = home;
    if (foe && M(foe, run.p) <= (leash + reach + foe.r) ** 2) {
      const back = O(foe, run.p) + Math.sin(pet.angle + run.elapsed * 1.4) * 0.34;
      goal = A(foe, back, Math.min(reach * 0.64, 146) + foe.r);
      if (M(goal, run.p) > leash ** 2) goal = A(run.p, O(run.p, goal), leash);
    }
    const distance = Math.sqrt(M(pet, goal));
    const following = M(pet, run.p) > (leash + 44) ** 2;
    const speed = following ? 680 : (pet.id === "kimi_carbon" ? 294 : 239) * (1 + pet.stats.speed / 100);
    if (distance > 0.01) {
      const move = Math.min(1, (speed * dt) / distance);
      pet.x += (goal.x - pet.x) * move;
      pet.y += (goal.y - pet.y) * move;
      Y(run, pet, pet.size * 0.5);
    }
    const lookAt = foe || goal;
    if (Math.abs(lookAt.x - pet.x) > 1) pet.face = Math.sign(lookAt.x - pet.x);
    if (pet.cool > 0 || following) continue;
    const target = Tt(run.foes, pet, reach);
    if (target) fireKimi(run, pet, target);
  }
}

// 所有新增角色、伙伴和光环均为预生成的透明 PNG；这里只调整位置和朝向。
function paintSpecialHeroes(ctx, run, reducedMotion) {
  if (run.divineActive) {
    ctx.save();
    ctx.translate(run.p.x, run.p.y - 4);
    if (!reducedMotion) ctx.rotate(run.elapsed * 1.47);
    L(ctx, "divinity_aura", 0, 0, 142 + (reducedMotion ? 0 : 6 * Math.sin(run.elapsed * 9)));
    ctx.restore();
  }
  for (const pet of run.kimis) {
    const wave = run.elapsed * 4.3 + pet.angle;
    const kick = reducedMotion ? 0 : Math.sin(pet.kick * Math.PI);
    const leap = pet.id === "kimi_carbon" ? 25 * kick : -6 * kick;
    const bob = reducedMotion ? 0 : (pet.id === "kimi_helium" ? 5 : 2.5) * Math.sin(wave);
    ctx.save();
    ctx.translate(pet.x + Math.cos(pet.aim) * leap, pet.y + Math.sin(pet.aim) * leap + bob - kick * 4);
    // 基米是正面立绘，不翻转异色瞳和星形发夹。索敌时向目标稍稍倾身。
    if (!reducedMotion)
      ctx.rotate(0.045 * Math.sin(wave * 1.4) + pet.face * (0.04 + 0.07 * kick));
    if (M(run.p, pet) < 48 ** 2) ctx.globalAlpha = 0.65;
    ctx.imageSmoothingQuality = "high";
    L(ctx, pet.id, 0, 0, pet.size + 5 * kick);
    ctx.restore();
  }
}
function divinityButton(run) {
  if (run.hero.id !== "dragon_girl") return "";
  return '<button id="god-power" data-action="god" type="button" aria-keyshortcuts="E" disabled>' +
    '<strong>神力</strong><small></small></button>';
}
function refreshDivinityButton(run) {
  const button = document.getElementById("god-power");
  if (!button) return;
  const ready = canAscend(run);
  const state = run.divineActive ? "active" : run.godUsed ? "spent" : ready ? "ready" : "locked";
  const label = {
    locked: "Ⅳ阶解锁",
    ready: "E · 5s",
    active: (Math.ceil(run.godTime * 10 - 1e-8) / 10).toFixed(1) + "s",
    spent: "已使用",
  }[state];
  if (button.dataset.state !== state) {
    button.dataset.state = state;
    button.disabled = !ready;
    const hint = {
      locked: "神力升到Ⅳ阶就能开启五秒真神",
      ready: "按 E 或点这里开五秒真神，每局一次",
      active: "五秒真神生效中",
      spent: "这局已经开过神力啦",
    }[state];
    button.setAttribute("aria-label", hint);
    button.title = hint;
  }
  R(button.lastElementChild, label);
};

/* === systems/tea-piano.js === */
"use strict";

// 两件专属道具不注册到武器池。抛物和落琴用战斗时钟，命中走 J，弹体走通用 shots 池。
const TEA = specialItems.get("milk_tea"), PIANO = specialItems.get("piano");

function startPerformance(run) {
  if (run.special?.id === TEA.id) {
    run.tea = { cool: 0, series: 0, hintAt: 0, aim: { x: run.p.x, y: run.p.y } };
    run.teaPoints ??= 0;
    poolClear(run, "cups");
    poolClear(run, "stains");
  } else if (run.special?.id === PIANO.id) {
    const origin = { x: 0, y: 0 };
    run.piano = { x: 0, y: 0, cool: 0, beat: 0, remaining: 0, next: 0, tempoUntil: 0,
      slamCool: 0, age: -1, serial: 0, glow: 0,
      note: { id: PIANO.id }, pulse: { id: "resonance", color: "#c9aaff" },
      smash: { id: "piano_slam", color: "#ffe6b2", origin }, echo: { id: "piano_wave", color: "#ccbaff", origin } };
  } else return;
  poolClear(run, "fragments");
}

function endPerformance(run) {
  if (!run.tea && !run.piano) return;
  if (run.tea) {
    poolClear(run, "cups");
    poolClear(run, "stains");
  }
  poolClear(run, "fragments");
  poolClear(run, "shots");
  run.tea = run.piano = null;
}

function stampTeaCard(run, amount) {
  const trait = run.hero.trait;
  run.teaPoints += amount;
  const bonus = Math.floor(run.teaPoints / trait.threshold) * trait.bonus;
  if (!bonus) return;
  run.teaPoints %= trait.threshold;
  run.extraTea = true;
  Kt(run, bonus);
  spawnTick(run, run.p.x, run.p.y - 40, "加料！+" + bonus + " Token", "#ffe592", 0.82);
}

function performancePower(run, base) {
  return Math.max(1, (base + run.stats.ranged * 0.32) * (1 + run.stats.damage / 100));
}

// 只在就绪选点时统计，避免每个预览帧查询整群。优先级相同时以距离打破平局。
function crowdTarget(run, reach, radius, piano) {
  const p = run.p, dx = p.lastX ?? p.face, dy = p.lastY ?? 0;
  let best = null, high = -Infinity;
  for (const f of run.foes) {
    const d = M(p, f);
    if (!foeReady(f) || f.vanish > 0 || d > reach * reach) continue;
    const front = (f.x - p.x) * dx + (f.y - p.y) * dy >= 0;
    const rank = f.boss ? 3 : f.elite ? 2 : front ? 1 : 0;
    let score = piano ? rank * (run.foes.length + 1) : 0;
    score -= Math.sqrt(d) / reach * (piano ? 1 : 3);
    for (const other of foeCandidates(run, f, f, radius, 2))
      if (foeReady(other) && !(other.vanish > 0) && M(f, other) <= (radius + other.r) ** 2) score++;
    if (score > high) { best = f; high = score; }
  }
  return best;
}

function teaReach(run) {
  return TEA.reach * W(1 + run.stats.range / 100, 0.65, 1.35);
}
function aimTea(run, input, stage) {
  const { tea, p } = run, aim = tea.aim;
  const reach = teaReach(run);
  let dx = input.x || 0, dy = input.y || 0;
  if (input.cursor) {
    dx = input.cursor.x - p.x;
    dy = input.cursor.y - p.y;
    const scale = Math.min(1, reach / (Math.hypot(dx, dy) || 1));
    aim.x = p.x + dx * scale;
    aim.y = p.y + dy * scale;
  } else {
    const strength = Math.hypot(dx, dy);
    if (!strength && (input.throwTea || run.elapsed >= (tea.refreshAt || 0))) {
      const target = crowdTarget(run, reach, stage.radius, false);
      tea.refreshAt = run.elapsed + 0.15;
      if (target) {
        aim.x = target.x;
        aim.y = target.y;
        return;
      }
    } else if (!strength) return;
    const distance = Math.min(TEA.stickReach, reach);
    aim.x = p.x + distance * (strength ? dx / strength : p.lastX ?? p.face);
    aim.y = p.y + distance * (strength ? dy / strength : p.lastY ?? 0);
  }
  Y(run, aim, 9);
}

function throwTea(run, stage) {
  const tea = run.tea;
  if (run.balance < stage.cost) {
    if (run.elapsed >= tea.hintAt) {
      spawnTick(run, run.p.x, run.p.y - 44, "还差 1 Token", "#ffdda0", 0.78);
      tea.hintAt = run.elapsed + 0.5;
    }
    return;
  }
  if (tea.cool > 1e-8) return;
  // 先验证，再一次性扣款并锁定落点和加料。累计收入、经验和拾取成就保持独立。
  run.balance -= stage.cost;
  tea.cool = stage.delay;
  const cup = poolTake(run, "cups");
  cup.x = run.p.x;
  cup.y = run.p.y;
  cup.to = poolPoint(cup, tea.aim);
  cup.age = 0;
  cup.flight = 0.23 + Math.sqrt(M(cup, cup.to)) / 1550;
  cup.tier = run.special.tier;
  cup.serial = ++tea.series;
  cup.boost = run.extraTea ? run.hero.trait.boost : 1;
  run.extraTea = false;
  run.cups.push(cup);
  run.sound("swish");
}

function advanceCup(cup, run, dt) {
  if ((cup.age += dt) + 1e-8 < cup.flight) return true;
  const stage = TEA.stages[cup.tier - 1], spot = cup.to, full = cup.tier === SPECIAL_MAX_TIER;
  const stain = poolTake(run, "stains");
  stain.x = spot.x;
  stain.y = spot.y;
  stain.r = stage.radius;
  stain.time = TEA.stainTime;
  run.stains.push(stain);
  cup.id = TEA.id;
  cup.origin = spot;
  cup.color = "#ffcd83";
  cup.power = performancePower(run, stage.impact) * cup.boost;
  for (const foe of foeCandidates(run, spot, spot, stage.radius, 1))
    if (foeReady(foe) && M(spot, foe) <= (stage.radius + foe.r) ** 2) J(run, foe, cup, full ? 110 : 58);
  cup.power = performancePower(run, stage.power) * cup.boost;
  const angle = O(cup, spot);
  for (let i = 0; i < stage.count; i++) {
    const shot = spawnShot(run, cup, spot.x, spot.y, angle + i * $ / stage.count,
      stage.speed, full ? 8 : 6, stage.travel);
    shot.serial = cup.serial;
    shot.pierce = stage.pierce;
    shot.bounces = stage.bounce;
  }
  weaponFX(run, spot, "v7_splash", stage.radius * 2.25, 0.38);
  scatterFragments(run, spot, full ? 16 : 7, false);
  shake(run, full ? 2.4 : 1.25, spot);
  run.sound("teaSplash");
  return false;
}

function advanceStain(stain, run, dt) {
  for (const f of foeCandidates(run, stain, stain, stain.r, 1)) {
    if (!foeReady(f) || M(stain, f) > (stain.r + f.r) ** 2) continue;
    if (!(f.teaUntil >= run.elapsed)) run.events.emit("onStatusApply", f, null, 0, "slow");
    f.teaUntil = run.elapsed + dt + 1e-6;
  }
  return (stain.time -= dt) > 0;
}

function playNote(run, piano, stage, target, reach) {
  const tone = stage.notes - piano.remaining;
  piano.remaining--;
  piano.next = PIANO.interval;
  piano.glow = 0.24;
  // 已起奏的三连即使首个目标倒下也会奏完。空拍沿用上次朝向，飞行中可重新追踪。
  if (target) piano.direction = O(run.p, target);
  const note = piano.note;
  note.tier = run.special.tier;
  note.color = tone === 1 ? "#f1acff" : "#a0efff";
  note.power = performancePower(run, stage.power);
  const shot = spawnShot(run, note, run.p.x, run.p.y, piano.direction, stage.speed,
    stage.notes === 1 ? 7 : 11, reach + 75);
  shot.target = target;
  shot.pierce = stage.pierce;
  shot.tone = tone;
  run.sound(tone === 0 ? "noteLow" : tone === 1 ? "noteMid" : "noteHigh");
}

function resonate(run, target) {
  const spec = PIANO.resonance;
  target.marks = (target.markUntil > run.elapsed ? target.marks : 0) + 1;
  target.markUntil = run.elapsed + spec.life;
  if (target.marks < spec.stacks) return;
  target.marks = 0;
  const hit = run.piano.pulse;
  hit.power = performancePower(run, spec.power);
  hit.origin = target;
  weaponFX(run, target, "v7_wave", 2 * spec.radius, 0.32);
  for (const f of foeCandidates(run, target, target, spec.radius, 1)) {
    if (!foeReady(f) || M(target, f) > (spec.radius + f.r) ** 2) continue;
    J(run, f, hit, 86);
    if (!foeReady(f)) continue;
    stunWithMusic(run, f, spec.stun);
    markStatus(run, f, "shock", hit.power, spec.vulnerable);
  }
  hit.origin = null;
}

function stunWithMusic(run, f, duration) {
  const time = f.boss || f.elite ? Math.min(0.22, duration) : duration;
  f.stunUntil = Math.max(f.stunUntil || 0, run.elapsed + time);
}

function stepPiano(run, dt) {
  const piano = run.piano, tier = run.special.tier, stage = PIANO.stages[tier - 1];
  const reach = PIANO.reach * W(1 + run.stats.range / 100, 0.55, 2.5);
  piano.cool -= dt;
  piano.next -= dt;
  piano.glow = Math.max(0, piano.glow - dt);
  if (piano.tempoUntil && piano.tempoUntil <= run.elapsed) {
    piano.tempoUntil = 0;
    Mt(run);
  }
  if (piano.remaining ? piano.next <= 0 : piano.cool <= 0) {
    const target = Tt(run.foes, run.p, reach);
    if (target || piano.remaining) {
      if (!piano.remaining) {
        piano.remaining = stage.notes;
        if (tier >= 2 && ++piano.beat === 3) {
          piano.beat = 0;
          piano.tempoUntil = run.elapsed + PIANO.tempoTime;
          Mt(run);
          weaponFX(run,run.p,"v4_haste",59,.3,{lift:22});
        }
        piano.cool = stage.delay / W(1 + run.stats.haste / 100, 0.45, 2);
      }
      playNote(run, piano, stage, target, reach);
    }
  }
  if (tier === SPECIAL_MAX_TIER) stepGrandPiano(run, piano, reach, dt);
}

function stepGrandPiano(run, piano, reach, dt) {
  const spec = PIANO.slam;
  if ((piano.slamCool -= dt) <= 0) {
    const target = crowdTarget(run, reach, spec.radius, true);
    if (target) {
      piano.slamCool = spec.delay;
      piano.x = target.x;
      piano.y = target.y;
      piano.age = 0;
      piano.serial++;
      run.sound("pianoLift");
      run.talk.say("finale", run.elapsed);
    }
  }
  if (piano.age < 0) return;
  const before = piano.age;
  piano.age += dt;
  const impact = spec.warning + spec.fall;
  if (piano.age < impact) return;
  // 砸落与余震共享原点，横竖屏切换后按最新世界位置结算。
  piano.smash.origin.x = piano.x;
  piano.smash.origin.y = piano.y;
  if (before < impact) {
    const hit = piano.smash;
    hit.power = performancePower(run, spec.power);
    for (const f of foeCandidates(run, piano, piano, spec.radius, 1)) {
      if (!foeReady(f) || M(piano, f) > (spec.radius + f.r) ** 2) continue;
      J(run, f, hit, spec.knock);
      stunWithMusic(run, f, spec.stun);
      f.crushedAt = run.elapsed;
    }
    scatterFragments(run, piano, spec.shards, true);
    shake(run, 3.1, piano);
    run.sound("pianoImpact");
  }
  // 冲击波逐圈命中，每条生命每次砸琴只受一次余震，和粒子预算无关。
  piano.wave = Math.min(1, (piano.age - impact) / spec.waveTime);
  const radius = spec.waveRadius * piano.wave;
  const previous = Math.max(0, (before - impact) / spec.waveTime) * spec.waveRadius;
  const echo = piano.echo;
  echo.power = performancePower(run, spec.wavePower);
  for (const f of foeCandidates(run, piano, piano, radius, 1)) {
    if (!foeReady(f) || f.lastWave === piano.serial) continue;
    const d = M(piano, f);
    if (d > (radius + f.r) ** 2 || d < Math.max(0, previous - f.r) ** 2) continue;
    f.lastWave = piano.serial;
    J(run, f, echo, 195);
  }
  if (piano.wave >= 1) piano.age = -1;
}

// 线段扫掠防止高速穿靶。每杯每个敌人只结算一颗珍珠，避免贴脸时 16 倍叠伤。
function advanceMusicOrPearl(run, shot, dt) {
  const tea = shot.id === TEA.id;
  const start = poolPoint(shot, shot);
  if (!tea && !shot.hits.size) {
    if (!foeReady(shot.target) || shot.target.vanish > 0) shot.target = Tt(run.foes, shot, shot.left);
    if (shot.target) shot.dir = O(shot, shot.target);
  }
  shot.age += dt;
  const distance = Math.min(shot.left, dt * shot.speed);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir) * distance;
  shot.y += Math.sin(shot.dir) * distance;
  if (tea) {
    const wallX = shot.x < shot.r || shot.x > run.w - shot.r;
    const wallY = shot.y < shot.r || shot.y > run.h - shot.r;
    if (wallX || wallY) {
      Y(run, shot);
      if (shot.bounces) {
        shot.bounces--;
        if (wallX) shot.dir = Math.PI - shot.dir;
        if (wallY) shot.dir = -shot.dir;
        weaponFX(run, shot, "v7_drop", 25, 0.18);
      } else shot.left = 0;
    }
  }
  const candidates = foeCandidates(run, start, shot, shot.r);
  for (const f of candidates) {
    if (!foeReady(f) || f.vanish > 0 || shot.hits.has(f) || !Nt(start, shot, f, shot.r)) continue;
    if (tea && f.lastCup === shot.serial) continue;
    shot.hits.add(f);
    if (tea) f.lastCup = shot.serial;
    const hp = f.hp;
    shot.origin = start;
    J(run, f, shot, tea ? 70 : 38);
    shot.origin = null;
    if (!tea && shot.tier >= 3 && f.hp < hp) resonate(run, f);
    if (shot.bounces) {
      shot.bounces--;
      const next = Tt(run.foes, shot, shot.left, shot.hits);
      shot.dir = next ? O(shot, next) : shot.dir + Math.PI;
      weaponFX(run, shot, "v7_splash", 30, 0.16);
      return;
    }
    if (shot.pierce-- <= 0) { shot.left = 0; return; }
  }
}

const KEY_FRAGMENTS = ["v7_ivory", "v7_ebony", "v7_note", "v7_chord"];
function scatterFragments(run, point, count, piano) {
  for (let i = 0; i < count; i++) {
    const piece = poolTake(run, "fragments");
    const angle = i * $ / count + run.elapsed, spread = 0.65 + (i * 7 % 11) / 17;
    const velocity = (piano ? 230 : 165) * spread;
    piece.sprite = piano ? KEY_FRAGMENTS[i % 4] : "v7_drop";
    piece.x = point.x;
    piece.y = point.y;
    piece.vx = Math.cos(angle) * velocity;
    piece.vy = Math.sin(angle) * velocity * 0.74;
    piece.z = 6;
    piece.vz = (piano ? 275 : 160) * spread;
    piece.angle = angle;
    piece.spin = (i % 2 ? -1 : 1) * spread * 11;
    piece.size = (piano ? 26 : 13) * spread;
    piece.life = piano ? 0.84 : 0.47;
    piece.age = 0;
    run.fragments.push(piece);
  }
}
function flyFragment(piece, run, dt) {
  piece.x += piece.vx * dt;
  piece.y += piece.vy * dt;
  piece.z += (piece.vz -= 1120 * dt) * dt;
  piece.angle += piece.spin * dt;
  if (piece.z <= 0) {
    piece.z = 0;
    piece.vz *= -0.34;
    piece.vx *= 0.64;
    piece.vy *= 0.64;
  }
  return (piece.age += dt) < piece.life;
}

function stepPerformance(run, dt, input) {
  if (run.fragments.length) poolFilter(run, "fragments", flyFragment, dt);
  if (run.tea) {
    const stage = TEA.stages[run.special.tier - 1];
    run.tea.cool = Math.max(0, run.tea.cool - dt);
    aimTea(run, input, stage);
    if (input.throwTea) throwTea(run, stage);
    poolFilter(run, "cups", advanceCup, dt);
    poolFilter(run, "stains", advanceStain, dt);
  } else stepPiano(run, dt);
};

/* === engine/tea-piano-render.js === */
"use strict";

// 预览和实投共用同一条轨迹。所有点、落点和碎片均复用预解码的透明贴图。
function teaArcY(from, to, t) {
  const apex = Math.min(112, 46 + Math.sqrt(M(from, to)) * 0.15);
  return from.y + (to.y - from.y) * t - 16 * (1 - t) - 4 * apex * t * (1 - t);
}

function paintPerformanceGround(ctx, run, reduced, preview) {
  if (run.tea) {
    for (const stain of run.stains)
      drawWeaponSprite(ctx, "v7_stain", stain.x, stain.y, stain.r * 2.12, stain.r * 1.85,
        0, Math.min(0.64, stain.time * 1.8));
    const stage = TEA.stages[run.special.tier - 1], aim = preview || run.tea.aim, p = run.p;
    if (!preview && run.tea.cool > 0.3) return;
    const alpha = run.balance < stage.cost ? 0.39 : 0.94;
    const size = stage.radius * 2;
    drawWeaponSprite(ctx, "v7_aim", aim.x, aim.y, size, size, reduced ? 0 : run.elapsed * 0.6, alpha);
    const steps = Math.min(22, 5 + Math.floor(Math.sqrt(M(p, aim)) / 23));
    for (let i = 0; i < steps; i++) {
      const t = (i + (reduced ? 0.5 : (run.elapsed * 3) % 1)) / steps;
      drawWeaponSprite(ctx, "v7_drop", p.x + (aim.x - p.x) * t, teaArcY(p, aim, t),
        6 + t * 2, 8 + t * 2, 0, alpha);
    }
  } else if (run.piano?.age >= 0) {
    const { x, y, age, wave } = run.piano, s = PIANO.slam;
    const descent = age / (s.warning + s.fall);
    if (descent < 1) {
      const size = s.radius * (1.3 + descent * 0.62);
      drawWeaponSprite(ctx, "pianoShadow", x, y, size, size * 0.69, 0, 0.36 + 0.5 * descent);
      drawWeaponSprite(ctx, "v7_wave", x, y, s.radius * 2.7, s.radius * 2.7,
        reduced ? 0 : descent, 0.52 + 0.4 * descent);
    } else {
      const size = wave * s.waveRadius * 2.7;
      drawWeaponSprite(ctx, "v7_wave", x, y, size, size, 0, Math.min(1, (1 - wave) * 3));
    }
  }
}

function paintPerformance(ctx, run, reduced) {
  if (run.tea) {
    for (const cup of run.cups) {
      const t = cup.age / cup.flight, dst = cup.to, full = cup.tier === SPECIAL_MAX_TIER;
      const size = TEA.stages[cup.tier - 1].radius * 2;
      drawWeaponSprite(ctx, "v7_aim", dst.x, dst.y, size, size, 0, 0.56 + 0.4 * t);
      const x = cup.x + (dst.x - cup.x) * t;
      drawWeaponSprite(ctx, full ? "v7_royal" : "v7_cup", x, teaArcY(cup, dst, t),
        full ? 50 : 35, null, reduced ? 0 : (dst.x < cup.x ? -1 : 1) * (t * $ - 0.3));
    }
  } else if (run.piano) {
    const { age, x, y, glow, tempoUntil } = run.piano, s = PIANO.slam;
    const beat = reduced ? 0 : glow / 0.24;
    if (tempoUntil > run.elapsed)
      drawWeaponSprite(ctx, "v7_wave", run.p.x, run.p.y + 24, 118, 50, 0, 0.72);
    drawWeaponSprite(ctx, "v7_keys", run.p.x, run.p.y + 28 - beat * 6, 60 + 15 * beat, null,
      0, 0.72 + beat * 0.28);
    if (age >= s.warning) {
      const t = (age - s.warning) / s.fall, landed = t >= 1;
      const flight = landed ? 0 : 1 - t * t;
      const alpha = landed ? W(1 - (age - s.warning - s.fall - 0.12) / 0.24, 0, 1) : 1;
      const width = 212 + 23 * flight, height = width * (landed && t < 1.28 ? 0.82 : 1.03);
      drawWeaponSprite(ctx, "v7_grand", x, y - height * 0.31 - flight * (reduced ? 65 : 284),
        width, height, reduced ? 0 : -flight * 0.21, alpha);
    }
  } else return;
  for (const f of run.fragments) {
    const art = v[f.sprite];
    const size = f.size * Math.min(1, 1.4 - f.age / f.life);
    drawWeaponSprite(ctx, f.sprite, f.x, f.y - f.z, size * art.width / art.height, size,
      reduced ? 0 : f.angle, 1 - (f.age / f.life) ** 3);
  }
}

function paintMusicMarks(ctx, run, foe) {
  const y = foe.y - foe.r - 24;
  if (foe.stunUntil > run.elapsed) L(ctx, "v7_moon", foe.x, y, 29);
  else if (foe.markUntil > run.elapsed && foe.marks)
    for (let i = 0; i < foe.marks; i++)
      L(ctx, "v7_note", foe.x + (i - (foe.marks - 1) * 0.5) * 14, y, 18);
}

function paintSpecialShot(ctx, shot) {
  if (shot.id === TEA.id) {
    const hot = shot.tier === SPECIAL_MAX_TIER, size = hot ? 26 : 14 + shot.tier;
    drawWeaponSprite(ctx, hot ? "v7_burst" : "v7_pearl", shot.x, shot.y, size, null,
      hot ? shot.dir - 2.08 : shot.age * 4);
  } else {
    if (shot.tier > 1)
      drawWeaponSprite(ctx, "v7_wave", shot.x, shot.y, 16, 46, shot.dir, 0.68);
    L(ctx, shot.tone === 1 ? "v7_chord" : "v7_note", shot.x, shot.y, shot.tier > 1 ? 32 : 26);
  }
};

/* === systems/weapon-heroes.js === */
"use strict";

const isGrokRocket = (entry) => entry.id === "grok_axe" && entry.tier === MAX_TIER;
const weaponArtId = (entry) => evolvedForm(entry)?.art || (isGrokRocket(entry) ? "grok_rocket" : w[entry.id]?.art || entry.id);
const payloadArtId = hit => hit.core ? weaponArtId(hit.core) : w[hit.id]?.art || hit.id;
const weaponDisplayName = (entry) => evolvedForm(entry)?.name || (isGrokRocket(entry) ? "火箭冲撞" : w[entry.id].name);
function eggDescription(tier) {
  const { rate, life } = POISON_TIERS[tier - 1];
  return `毒场每秒扣最大生命的 ${Math.round(rate * 100)}%，持续 ${life} 秒，可叠加`;
}

// 加成来自角色而不是装备；换用普通武器时仍然有效。
function weaponHeroStats(run, stats) {
  if (run.hero.id === "grok") {
    Q(stats, { dashReduction: 30 });
    if (run.dashTempo > 0) Q(stats, { melee: 10, crit: 15 });
  } else if (run.hero.id === "glm") {
    Q(stats, { slow: 20 });
    if (run.dashTempo > 0) Q(stats, { speed: 25 });
  }
}
function onWeaponHeroDash(run) {
  if (run.hero.id !== "grok" && run.hero.id !== "glm") return;
  // 玩家主动冲刺优先于自动突进，绝不吃掉方向键或消耗第二份冷却。
  run.rocketCharge = null;
  run.dashTempo = run.hero.id === "grok" ? 1.8 : 2;
  Mt(run);
  spawnTick(run, run.p.x, run.p.y-27, run.hero.id==="grok" ? "近战 +10  暴击 +15%" : "移速 +25%", run.hero.color, .7);
}

function beginGrokStrike(run, weapon, target, radius, hit) {
  const p = run.p, dir = O(p, target);
  if (!isGrokRocket(weapon)) {
    beginSwing(weapon, dir, radius, Math.sqrt(M(p, target)));
    Object.assign(weapon.swing, { hit: { ...hit, dir, resolved: new Set() } });
    run.sound("swish");
    return;
  }
  // 多把满阶战斧轮流推进；冲刺期间不抢夺手动方向，也不白白进入冷却。
  if (run.rocketCharge || p.dash > 0 || p.frostLock > 0) {
    weapon.cool = weapon.recoil = 0;
    return;
  }
  weapon.swing = null;
  const distance = Math.min(radius + 54, Math.max(150, Math.sqrt(M(p, target)) + 68));
  run.rocketCharge = {
    weapon, dir, dx: Math.cos(dir), dy: Math.sin(dir), left: distance,
    speed: Math.max(1240, distance / 0.26), age: 0,
    hit: { ...hit, dir, resolved: new Set() },
  };
  p.inv = Math.max(p.inv, 0.1);
  if (!run.rocketAnnounced) {
    run.rocketAnnounced = true;
    run.talk.say("ignition", run.elapsed);
  }
  run.sound("ult");
}

// 判定与贴图共用角度曲线：每个时间片覆盖完整扫过的扇面，只伤害同一目标一次。
function axeProgress(swing, age = swing.age) {
  return smooth01((age / swing.duration - 0.06) / 0.78);
}
function stepAxe(run, swing, dt) {
  const from = axeProgress(swing), to = axeProgress(swing, swing.age + dt);
  if (to <= from) return;
  const middle = swing.dir + ((from + to) * 0.5 - 0.5) * AXE_ARC * swing.turn;
  for (const foe of foeCandidates(run, run.p, run.p, swing.radius, 2)) {
    if (!foeReady(foe) || swing.hit.resolved.has(foe)) continue;
    const distance = Math.sqrt(M(run.p, foe));
    if (distance > swing.radius + foe.r) continue;
    const half = (to - from) * AXE_ARC / 2 + Math.asin(Math.min(1, foe.r / (distance || 1)));
    if (distance <= foe.r || Math.cos(O(run.p, foe) - middle) >= Math.cos(Math.min(Math.PI, half)))
      J(run, foe, swing.hit, 460);
  }
}

function stepRocket(run, prev, dt) {
  const p = run.p, charge = run.rocketCharge;
  const travel = Math.min(charge.left, charge.speed * dt);
  charge.left -= travel;
  charge.age += dt;
  p.inv = Math.max(p.inv, 0.12);
  const tip = A(p, charge.dir, 54);
  // 从上一帧的玩家位置扫到本帧火箭头，快速跨越小怪或贴墙时也不会漏判。
  for (const foe of foeCandidates(run, prev, tip, 34, 2)) {
    if (!foeReady(foe) || charge.hit.resolved.has(foe) || !Nt(prev, tip, foe, 34)) continue;
    J(run, foe, charge.hit, 0);
    const force = (foe.staged ? 130 : 1280) * (1 + run.stats.knock / 100);
    foe.kx += charge.dx * force;
    foe.ky += charge.dy * force;
    run.effect("rocketImpact", foe, { dir: charge.dir, life: 0.27 });
    shake(run, 2.7, foe);
  }
  if (charge.left <= 1e-8 || M(prev, p) + 1e-6 < travel * travel) {
    run.effect("rocketImpact", Y(run, tip, 6), { dir: charge.dir, life: 0.32 });
    run.rocketCharge = null;
  }
}

function throwGLMEgg(run, weapon, target, hit) {
  // 固定落点，不在半空改为追踪。起落点都是可随窗口缩放的独立坐标。
  const lob = poolTake(run, "eggLobs");
  lob.x = weapon.x; lob.y = weapon.y;
  lob.to = poolPoint(lob, target);
  lob.age = 0;
  lob.flight = W(Math.sqrt(M(weapon, target)) / 890, 0.23, 0.52);
  lob.hit = Object.assign(poolTake(run, "lobHit"), hit);
  lob.hit.color = "#b8ff76";
  run.eggLobs.push(lob);
  run.sound("shot");
}

function makePoisonField(point, tier, stats, run = null) {
  const field = run ? poolTake(run, "poisonFields") : {};
  const spec = POISON_TIERS[tier - 1];
  field.x = point.x; field.y = point.y; field.age = 0;
  field.rate = spec.rate; field.life = spec.life;
  field.r = (94 + 4 * (tier - 1)) * (1 + stats.range / 100);
  return field;
}

function tickPoisonField(run, field, dt) {
  const delta = Math.max(0, Math.min(dt, field.life - field.age));
  if (delta <= 0) return;
  field.age += delta;
  for (const foe of foeCandidates(run, field, field, field.r, 3)) {
    if (!foeReady(foe) || M(field, foe) > field.r ** 2) continue;
    // 每个场独立按实际停留秒数积分。绝不逐帧取整，也不让暴击、吸血重复结算。
    const amount = foe.max * field.rate * delta * (foe.boss ? POISON_BOSS_SCALE : 1);
    foe.hp -= amount;
    foe.poisonSlowUntil = run.elapsed + 0.12;
    if (foe.hp > 0 && !(foe.mistUntil > run.elapsed)) run.events.emit("onStatusApply",foe,null,0,"poisonField");
    foe.mistUntil = run.elapsed + 0.22;
    if (foe.hp <= 1e-8) foe.hp = 0;
    run.events.emit("onStatusTick", foe, null, amount, "poisonField");
    if (foe.hp === 0) run.kill(foe,w.glm_poison_egg);
  }
}

function stepGLM(run, dt) {
  if (run.poisonFields.length === 0 && run.eggLobs.length === 0) return;
  for (const field of run.poisonFields) tickPoisonField(run, field, dt);
  for (const lob of run.eggLobs) {
    lob.age += dt;
    if (lob.age + 1e-9 < lob.flight) continue;
    const field = makePoisonField(lob.to, lob.hit.tier, run.stats, run);
    run.poisonFields.push(field);
    // 碎壳的瞬间伤害单独计算，前几波低血量目标也可被有效击杀。
    for (const foe of foeCandidates(run, lob.to, lob.to, field.r * 0.52, 1))
      if (foe.hp > 0 && M(lob.to, foe) <= (field.r * 0.52 + foe.r) ** 2) J(run, foe, lob.hit, 0);
    tickPoisonField(run, field, Math.max(0, lob.age - lob.flight));
  }
  poolFilter(run, "eggLobs", keepEgg);
  poolFilter(run, "poisonFields", keepCloud);
}

// 以下只对图像模型生成的透明贴图进行缩放、旋转及透明度动画；没有程序绘制的替身。
function drawWeaponSprite(ctx, id, x, y, width, height, angle = 0, opacity = 1) {
  const art = v[id];
  if (!art || opacity <= 0) return;
  const h = height ?? width * art.height / art.width;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (id === "grok_rocket" && Math.cos(angle) < 0) ctx.scale(1, -1);
  ctx.globalAlpha *= W(opacity, 0, 1);
  ctx.drawImage(art, -width / 2, -h / 2, width, h);
  ctx.restore();
}

function drawRocketRide(ctx, run) {
  const c = run.rocketCharge;
  if (!c) return;
  const p = run.p, trail = A(p, c.dir, -108);
  drawWeaponSprite(ctx, "rocket_flame", trail.x, trail.y + 13, 121 + 14 * Math.sin(c.age * 99), 49, c.dir);
  drawWeaponSprite(ctx, weaponArtId(c.weapon), p.x, p.y + 13, 148, c.weapon.evolved ? null : 65, c.dir + (c.weapon.evolved ? .75 : 0));
}
function drawRocketImpact(ctx, fx) {
  const progress = fx.age / fx.life;
  const size = 58 + 84 * Math.sqrt(progress);
  drawWeaponSprite(ctx, "rocket_sparks", fx.x, fx.y, size, size, fx.dir, 1 - progress ** 2);
}
function drawSignatureWeapon(ctx, run, weapon) {
  if (weapon.id === "glm_poison_egg") {
    drawWeaponSprite(ctx, weaponArtId(weapon), weapon.x, weapon.y - weapon.recoil * 9, 40, 40, Math.sin(run.elapsed * 3) * 0.16);
    return true;
  }
  if (weapon.id !== "grok_axe") return false;
  const s = weapon.swing;
  if (isGrokRocket(weapon)) {
    if (run.rocketCharge?.weapon !== weapon)
      drawWeaponSprite(ctx, weaponArtId(weapon), weapon.x, weapon.y, 69, weapon.evolved ? null : 32, weapon.aim + (weapon.evolved ? .75 : 0));
  } else if (s) {
    const progress = axeProgress(s), angle = s.dir + (progress - 0.5) * AXE_ARC * s.turn;
    const size = W(s.radius * 0.74, 70, 116);
    const reach = Math.max(38, s.radius - size * 0.44);
    const point = A(run.p, angle, reach);
    const arc = A(run.p, angle - s.turn * 0.74, s.radius * 0.53);
    drawWeaponSprite(ctx, "axe_slash", arc.x, arc.y, 1.15 * s.radius, 1.9 * s.radius,
      angle - s.turn * 0.74, 0.95 * Math.sin(progress * Math.PI));
    drawWeaponSprite(ctx, "grok_axe", point.x, point.y, size, size, angle + Math.PI / 4);
  } else {
    drawWeaponSprite(ctx, "grok_axe", weapon.x, weapon.y, 55, 55, weapon.aim + Math.PI / 4);
  }
  return true;
}

function drawEggLob(ctx, lob) {
  const pct = W(lob.age / lob.flight, 0, 1);
  const lift = Math.sin(pct * Math.PI), size = 34 + 12 * lift;
  const x = lob.x + (lob.to.x - lob.x) * pct;
  const y = lob.y + (lob.to.y - lob.y) * pct - 82 * lift;
  drawWeaponSprite(ctx, payloadArtId(lob.hit), x, y, size, size, pct * $);
}

function drawPoisonField(ctx, field) {
  const { age, life, x, y, r } = field;
  const opacity = Math.min(1, (life - age) * 4), swell = 1 + Math.sin(age * 5) * 0.025;
  const size = 2.16 * r * swell;
  drawWeaponSprite(ctx, "poison_field", x, y, size, size, 0, opacity * 0.83);
  // 将原始毒蛋贴图的上下两半向两侧弹开，避免小屏上碎裂与绿雾出现脱节。
  const egg = v.glm_poison_egg;
  if (egg && age < 0.32) {
    const progress = age / 0.32, size = 42 - 9 * progress;
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.translate(x + dir * progress * r * 0.53, y - Math.sin(progress * Math.PI) * 28 + dir * 7 * progress);
      ctx.rotate(dir * progress * 2.3);
      ctx.globalAlpha *= 1 - progress * progress;
      ctx.drawImage(egg, 0, dir < 0 ? 0 : egg.height / 2, egg.width, egg.height / 2,
        -size / 2, dir < 0 ? -size / 2 : 0, size, size / 2);
      ctx.restore();
    }
  }
  // 绿雾起伏、气泡上浮；在同一坐标重叠的毒场有各自独立的时钟。
  for (let n = 0; n < 4; n++) {
    const t = (age * (0.8 + n * 0.16) + n * 0.37) % 1;
    const a = n * 2.4 + 0.12 * Math.sin(age * 3), bubble = A(field, a, r * (0.24 + 0.13 * n));
    const d = (0.08 + 0.18 * t) * r;
    drawWeaponSprite(ctx, "poison_bubble", bubble.x, bubble.y - r * t * 0.32, d, d, 0, opacity * Math.sin(Math.PI * t));
  }
}

// 六把角色专武共用保底，不改变原四格商店的红卡随机抽取，不覆盖锁定卡。
// 四波未见本人专武，优先补一份当前最高可合成阶。仍需花 Token 并合成。
function trackSignatureOffers(run) {
  if (!w[run.hero.defaultWeapon]?.exclusiveFor) return;
  const id = run.hero.defaultWeapon;
  // 新专武的随机与保底报价完全一致；锁卡跨波保留原价。
  const priceOf = (entry) => Math.floor(_(entry) * (1 + W(run.wave - 1, 0, 12) * 0.06));
  const offered = run.shop.find((entry) => entry?.type === "weapon" && entry.id === id);
  if (offered) {
    if (!offered.locked) offered.price = priceOf(offered);
    run.lastSignatureWave = run.wave;
    return;
  }
  if (run.wave - (run.lastSignatureWave || 0) < 4) return;
  const owned = run.kit.filter((entry) => entry.id === id);
  if (owned.some((entry) => entry.tier === MAX_TIER)) return;
  const slot = run.shop.findIndex((item, i) => i < 2 && !item?.locked && (!item || qualityOf(item) !== EXCLUSIVE));
  if (slot < 0) return;
  const tier = Math.max(1, ...owned.map((entry) => entry.tier).filter((tier) => tier <= unlockedTier(run.wave)));
  const entry = { id, tier, type: "weapon", locked: false };
  entry.price = priceOf(entry);
  run.shop[slot] = entry;
  run.lastSignatureWave = run.wave;
};

/* === systems/arsenal.js === */
"use strict";

// 只复用实际战斗时钟和现有命中/掉落管线。特效与结算分开：220 个短效的预算不会吞掉命中。
function weaponFX(run, point, sprite, size, life = 0.26, extras = null) {
  const fx = spawnVFX(run, "weaponVFX", point.x, point.y);
  fx.sprite = sprite; fx.size = size; fx.life = life;
  if (extras) Object.assign(fx, extras);
}
function statusInRange(run, point, radius, kind, time) {
  for (const foe of run.foes)
    if (foeReady(foe) && M(point, foe) <= (radius + foe.r) ** 2) markStatus(run, foe, kind, 0, time);
}

// 直接伤害、套装、词条及伙伴共用状态入口。原有 GLM 毒场独立积分，
// 与毒瓶中毒可同时生效；普通同种持续伤害只续时，绝不重置下次跳伤。
function breakVisible(foe) {
  return foe.armor>0 || foe.reflect || foe.id==="shell";
}
function markStatus(run, foe, kind, power = 8, seconds = 1.6, allowTriggers = true, source=run.events?.source) {
  if (!foeReady(foe) || !(seconds > 0)) return;
  if (kind === "slow") {
    foe.chillTime = Math.max(foe.chillTime || 0, seconds);
    foe.slow = Math.max(foe.slowTime > 0 ? foe.slow : 0, 0.4);
    foe.slowTime = Math.max(foe.slowTime || 0, seconds);
  } else if (kind === "freeze") {
    const duration = foe.staged || foe.elite ? Math.min(0.22, seconds) : seconds;
    if (!(foe.freeze > 0)) weaponFX(run, foe, "v4_snow", 3.3 * foe.r, 0.22, { shards: 3 });
    foe.freeze = Math.max(foe.freeze || 0, duration);
    foe.hasIce = true;
  } else if (kind === "shock" || kind === "break") {
    const key = kind + "Time";
    if (!(foe[key] > 0) && (kind!=="break" || breakVisible(foe)))
      weaponFX(run, foe, "v4_" + kind, 3.2 * foe.r, 0.19);
    foe[key] = Math.max(foe[key] || 0, seconds);
  } else if (kind === "burn" || kind === "venom") {
    const key = kind + "Time";
    const timed = kind + "Pulse";
    if (!(foe[key] > 0)) {
      foe[timed] = { delay: 0.5, beats: [], sources: [] };
      weaponFX(run, foe, kind === "burn" ? "v4_fire" : "v4_venom", 3.5 * foe.r);
    }
    // 每个 0.5 秒的跳伤槽只保留能覆盖它的最高伤害。弱攻击续时不会把临时神力永久续下去。
    const pulse = foe[timed], amount = Math.max(1, power * 0.25);
    const covered = Math.max(0, Math.floor((seconds - pulse.delay + 1e-8) * 2) + 1);
    for (let n=0; n<covered; n++) if (!(pulse.beats[n] >= amount)) {
      pulse.beats[n]=amount;
      pulse.sources[n]=source;
    }
    foe[key] = Math.max(foe[key] || 0, seconds);
  } else return;
  if (allowTriggers) run.events.emit("onStatusApply", foe, null, 0, kind);
}
function dotStep(run, foe, dt, kind) {
  const key = kind + "Time", pulse = foe[kind + "Pulse"];
  if (!pulse || !(foe[key] > 0)) return;
  pulse.delay -= Math.min(dt, foe[key]);
  foe[key] = Math.max(0, foe[key] - dt);
  if (foe[key] < 1e-8) foe[key] = 0;
  while (pulse.delay <= 1e-8 && foeReady(foe)) {
    pulse.delay += 0.5;
    const source = pulse.sources.shift();
    const damage = foeDamage(run, foe, pulse.beats.shift() || 0);
    if (!(damage > 0)) continue;
    foe.hp -= damage;
    run.events.emit("onStatusTick", foe, null, damage, kind);
    if (foe.hp <= 1e-8) {
      foe.hp = 0;
      run.kill(foe,source ? {id:source} : null);
    }
  }
}
function resetArsenal(run) {
  run.synergy.pending.length = 0;
  run.heliumHits = 0;
  for (const wp of run.kit) {
    wp.volleyIndex = wp.heat = 0;
    wp.lastFire = -Infinity;
  }
}
function stepArsenal(run, dt) {
  resolveLinks(run);
  for (const foe of run.foes) {
    if (!foeReady(foe)) continue;
    if (foe.freeze > 0) foe.hasIce = true;
    else if (foe.hasIce) {
      foe.hasIce = false;
      weaponFX(run, foe, "v4_snow", 3.7 * foe.r, 0.31, { shards: 5 });
    }
    if (foe.chillTime > 0) foe.chillTime = Math.max(0, foe.chillTime - dt);
    if (foe.shockTime > 0) foe.shockTime = Math.max(0, foe.shockTime - dt);
    if (foe.breakTime > 0) foe.breakTime = Math.max(0, foe.breakTime - dt);
    if (foe.burnTime > 0) dotStep(run, foe, dt, "burn");
    if (foe.venomTime > 0 && foe.hp > 0) dotStep(run, foe, dt, "venom");
  }
}
function stepCloud(run, dt) {
  // 恰好在第 1、2、3、4、5 秒各落一次。剩余冷却随神化保留，跨波不白送一次。
  run.cloudClock -= Math.min(dt, run.godTime);
  while (run.cloudClock <= 1e-8) {
    cloudBurst(run, true);
    run.cloudClock += 1;
  }
}
function cloudBurst(run, divine) {
  const p = run.p, radius = divine ? 224 : 160;
  statusInRange(run, p, radius, "shock", 1.5);
  if (divine) poolFilter(run, "hostile", b => M(b, p) > radius ** 2);
  weaponFX(run, p, "v4_shock", 2 * radius, 0.36, { opacity: 0.64 });
  run.sound("shock");
}

// 只在首次命中后进入。直接伤害走 J，持续伤害不产生二次命中、吸血或循环触发。
function onArsenalHit(run, foe, hit, damage) {
  const id = hit.id, power = hit.power;
  // 仍按命中次数掷一次，致命一击不改变后续随机序列。冰冻不能缩短更长的冻结，
  // 并且要把真实的「冰冻」而非「减速」广播给霜雷。米粒本身只会挂独立减速。
  const stats = hit.sourceStats ?? run.stats;
  const chill = stats.slow > 0 || id === "ice";
  const freeze = chill && run.rng() * 100 < stats.freeze;
  if (foeReady(foe)) {
    if (chill) {
      foe.slowTime = Math.max(foe.slowTime, 1.2);
      foe.slow = Math.max(stats.slow, id === "ice" ? 40 : 0) / 100;
    }
    if (id === "kimi_helium") {
      foe.slow = Math.max(foe.slowTime > 0 ? foe.slow : 0, .24);
      foe.slowTime = Math.max(foe.slowTime, .65);
    }
    if (freeze) markStatus(run, foe, "freeze", 0, foe.staged ? .18 : .7, damage > 0);
    else if (damage > 0 && (chill || id === "kimi_helium" || id === "white_rice" && foe.riceTime > 0 || id === "ban_seal"))
      run.events.emit("onStatusApply", foe, null, 0, "slow");
  }
  switch (id) {
    case "grok_axe":
      markStatus(run, foe, "burn", power, hit.tier === MAX_TIER ? 3 : 1.5);
      break;
    case "glm_poison_egg":
      markStatus(run, foe, "break", 0, 1.5);
      if (hit.tier === MAX_TIER) markStatus(run, foe, "freeze", 0, 0.8);
      break;
    case "ban_seal":
      if (hit.tier === MAX_TIER) {
        statusInRange(run, foe, 136, "break", 2);
        statusInRange(run, foe, 136, "shock", 2);
        weaponFX(run, foe, "v4_shock", 224, 0.3);
      } else markStatus(run, foe, "break", 0, 2);
      break;
    case "kimi_helium":
      if (++run.heliumHits % 3 === 0) markStatus(run, foe, "freeze", 0, 0.6);
      break;
    case "kimi_neon":
      markStatus(run, foe, "shock", 0, 1);
      break;
    case "kimi_carbon":
      markStatus(run, foe, "break", 0, 1.5);
      if (specialTier(run) === 4) markStatus(run, foe, "burn", power, 2);
      break;
    case "v13_venom": markStatus(run, foe, "venom", power, w[id].time); break;
    case "v4_flare": markStatus(run, foe, "burn", power, 2); break;
    case "v4_frost":
      markStatus(run, foe, "slow", 0, 1.2);
      if (hit.crystallize) markStatus(run, foe, "freeze", 0, 0.65);
      break;
    case "v4_coil": markStatus(run, foe, "shock", 0, 2); break;
    case "v4_drill": markStatus(run, foe, "break", 0, 2.5); break;
    case "v4_anchor": markStatus(run, foe, "slow", 0, 1.2); break;
    case "chain": markStatus(run, foe, "shock", 0, 0.9); break;
    case "pliers": markStatus(run, foe, "break", 0, 1.3); break;
    case "ice": weaponFX(run, foe, "v4_snow", 40, 0.19, { shards: 3 }); break;
    case "knife": weaponFX(run, foe, "v4_trail", 79, 0.14, { thin: true, angle: O(run.p, foe) }); break;
    case "ram": weaponFX(run, foe, "v4_icebolt", 54, 0.18, { thin: true, angle: O(run.p, foe) }); break;
    case "turret": weaponFX(run, foe, "v4_trail", 48, 0.12, { thin: true, angle: hit.dir }); break;
    case "beam": weaponFX(run, foe, "rocket_sparks", 64, 0.21); break;
    case "mine": case "bubble":
      weaponFX(run, foe, id === "mine" ? "rocket_sparks" : "v4_disc_slash", 48, 0.19);
      break;
  }
  if (foe.hp <= 0 && (foe.hasIce || foe.freeze > 0))
    weaponFX(run, foe, "v4_snow", 3.8 * foe.r, 0.3, { shards: 4 });
}

function fireArsenal(run, wp, target, range, hit) {
  const id = wp.id;
  if (TIDE_TRAPS[id]) {
    TIDE_TRAPS[id].cast(run, wp, target, hit, w[id].trap);
    return true;
  }
  const family = ARM_FX[id];
  if (!family) return false;
  const p = run.p, origin = qt(wp), dir = O(p, target);
  wp.volleyIndex = (wp.volleyIndex || 0) + 1;
  hit.color = family[0];
  run.sound(family[1]);
  if (id === "v4_frost") {
    const empowered = wp.volleyIndex % 2 === 0;
    beginSwing(wp, dir, range, Math.sqrt(M(p, target)));
    wp.swing.crystallize = empowered;
    hit.crystallize = empowered;
    for (const foe of run.foes)
      if (foeReady(foe) && M(p, foe) <= (range + foe.r) ** 2 && Math.cos(O(p, foe) - dir) >= -0.5)
        J(run, foe, hit, 108);
    return true;
  }
  if (id === "v4_coil") {
    let bolts = 0;
    for (const foe of run.foes) {
      if (!foeReady(foe) || M(p, foe) > (range + foe.r) ** 2) continue;
      const boost = foe.shockTime > 0;
      if (bolts++ < 6) weaponFX(run, origin, "v4_trail", 13, 0.16, { to: qt(foe) });
      J(run, foe, boost ? { ...hit, power: hit.power * 1.5 } : hit, 92);
    }
    weaponFX(run, p, "v4_shock", range * 2, 0.24, { opacity: 0.62 });
    return true;
  }
  return false;
}

function advancePayload(run, shot, dt) {
  shot.age += dt;
  if (TIDE_TRAPS[shot.id]) return TIDE_TRAPS[shot.id].step(run, shot, dt, w[shot.id].trap);
  // 双月飞轮进化仍保留双程碰撞。基础弩箭由 v14-edge 独立推进。
  if (shot.id === "v4_disc") {
    const from = qt(shot);
    if (shot.returning) {
      shot.left = Math.sqrt(M(run.p, shot));
      shot.dir = O(shot, run.p);
    }
    const dist = Math.min(shot.speed * dt, shot.left);
    Object.assign(shot, A(shot, shot.dir, dist));
    shot.left -= dist;
    for (const foe of foeCandidates(run, from, shot, shot.r)) {
      if (!foeReady(foe) || shot.hits.has(foe) || !Nt(from, shot, foe, shot.r)) continue;
      shot.hits.add(foe);
      J(run, foe, shot, 42);
    }
    if (shot.age > 2.75) shot.left = 0;
    else if (!shot.returning && (shot.left < 1 || shot.x < 8 || shot.y < 8 || shot.x > run.w - 8 || shot.y > run.h - 8)) {
      shot.returning = true;
      shot.speed = 852;
      shot.hits.clear();
      shot.left = 1;
      weaponFX(run, shot, "v4_disc_slash", 70, 0.23, { angle: shot.dir + Math.PI });
    } else if (shot.returning && shot.left < 8) shot.left = 0;
    return;
  }

}

// 所有新增视觉均来自透明 PNG。引擎只变换和混合实际图片，没有缺图时代绘的几何体。
function drawAilments(ctx, run, foe, reduced, clear=false) {
  if (foe.hp <= 0) return;
  const { x, y, r } = foe;
  const t = reduced ? 0 : foe.age;
  const pulse = Math.sin(t * 6 + x * 0.72);
  const size = Math.max(39, r * 2.68);
  // 多重状态时局部显示：毒在脚下、火在左侧、电在右侧、碎甲在血条旁，不遮住怪物本体。
  const toxin = foe.venomTime > 0 || foe.mistUntil > run.elapsed;
  const lit = foe.burnTime > 0;
  const chilled = foe.freeze > 0 || foe.slowTime > 0 || foe.sealTime > 0 || foe.riceTime>0 || foe.poisonSlowUntil>run.elapsed;
  const charged = foe.shockTime > 0;
  const crowded = clear || Number(toxin) + Number(lit) + Number(chilled) + Number(charged) >= 2;
  if (toxin) {
    drawWeaponSprite(ctx, "v4_venom", x, y + r * (crowded ? 1.05 : 0.35), size * 1.25,
      size * ((crowded ? 0.63 : 1.03) + 0.05 * pulse), pulse * 0.13, 0.94);
    const cycle = (t * 1.9 + x * 0.11) % 1;
    if (!clear) drawWeaponSprite(ctx, "poison_bubble", x - 0.72 * r, y - r * cycle, 11 + 5 * cycle, null, 0, 0.93);
  }
  if (foe.freeze > 0) {
    drawWeaponSprite(ctx, "v4_frozen", x, y - 1, size * 1.12, size * 1.15, 0, 0.96);
  } else if (foe.chillTime>0 || foe.slowTime>0 && !(foe.riceTime>0) && !(foe.poisonSlowUntil>run.elapsed)) {
    drawWeaponSprite(ctx, "v4_snow", x, y + r * 0.72, size, size * 0.41, 0, 0.8);
    if (!clear) drawWeaponSprite(ctx, "v4_snow", x - 0.76 * r, y + 0.4 * r, 15 + r * 0.26, null, 0.27 * t);
  }
  if(chilled && !(foe.freeze>0 || foe.chillTime>0) && (foe.riceTime>0 || foe.poisonSlowUntil>run.elapsed || foe.sealTime>0))
    drawWeaponSprite(ctx,"v6_vortex",x,y+r*.88,size*.88,size*.35,.04*pulse,.82);
  if (foe.burnTime > 0) {
    const h = size * ((crowded ? 0.73 : 1.08) + 0.11 * Math.sin(t * 22));
    drawWeaponSprite(ctx, "v4_fire", x + r * (crowded ? -1.1 : 0.13), y + r * 0.96 - h / 2,
      size * (crowded ? 0.72 : 1.19), h, pulse * 0.12);
  }
  if (foe.shockTime > 0) {
    const side = crowded ? 1 : 0;
    const diameter = size * (crowded ? 0.68 : 1.24);
    drawWeaponSprite(ctx, "v4_shock", x + r * 1.2 * side, y + r * 0.33 * side, diameter, diameter, t * 2.6,
      0.9 + 0.09 * Math.sin(t * 21));
  }
  if (foe.breakTime > 0 && breakVisible(foe)) {
    drawWeaponSprite(ctx, "v4_break", x + r * 1.31, y - r * 1.08, Math.max(28, r * 0.9), null, 0.04 * pulse);
  }
}
function beamSprite(ctx, from, to, key, width, alpha) {
  const distance = Math.sqrt(M(from, to));
  if (distance < 1) return;
  drawWeaponSprite(ctx, key, (from.x + to.x) / 2, (from.y + to.y) / 2, distance, width, O(from, to), alpha);
}
function drawArsenalFX(ctx, fx) {
  const p = W(fx.age / fx.life, 0, 1);
  const fade = (fx.opacity ?? 1) * (1 - p * p);
  if (fx.to) return beamSprite(ctx, fx, fx.to, fx.sprite, fx.size, fade);
  if (fx.shards) {
    const inward = fx.inward;
    for (let i = 0; i < fx.shards; i++) {
      const angle = i * $ / fx.shards + fx.x * 0.21;
      const point = A(fx, angle, fx.size * ((inward ? 1 - p : Math.sqrt(p) * 0.67) + 0.08));
      const width = fx.size * (inward ? 0.62 : 0.36) * (1 - 0.35 * p);
      drawWeaponSprite(ctx, fx.sprite, point.x, point.y - (fx.lift || 0) * p, width,
        inward ? 21 : width, angle + (inward ? Math.PI : p * 2), fade);
    }
    return;
  }
  const width = fx.size * (0.35 + 0.65 * (1 - (1 - p) ** 3));
  drawWeaponSprite(ctx, fx.sprite, fx.x, fx.y, width, fx.thin ? 19 : null, fx.angle || 0, fade);
}
function drawArsenalWeapon(ctx, run, wp) {
  const id = wp.id;
  if (!ARM_FX[id] && !TIDE_TRAPS[id]) return false;
  if (id === "v4_frost" && wp.swing) {
    const s = wp.swing;
    const progress = smooth01(s.age / s.duration);
    const angle = s.dir + s.turn * (progress - 0.5) * 4.19;
    const tip = A(run.p, angle, s.radius * 0.72);
    const follow = angle - s.turn * 0.57;
    const trail = A(run.p, follow, s.radius * 0.55);
    drawWeaponSprite(ctx, "v4_icebolt", trail.x, trail.y, s.radius * 1.25, 41,
      follow + s.turn * Math.PI / 2, Math.sin(Math.PI * progress));
    if (s.crystallize) drawWeaponSprite(ctx, "v4_snow", tip.x, tip.y, 85, null, angle, 0.7);
    drawWeaponSprite(ctx, weaponArtId(wp), tip.x, tip.y, 68, 68, angle + Math.PI / 2);
    return true;
  }
  const shift = -6 * wp.recoil;
  const point = A(wp, wp.aim, shift);
  drawWeaponSprite(ctx,weaponArtId(wp),point.x,point.y,44,44,0);
  return true;
}
function drawPayload(ctx, shot) {
  const {x, y, dir, age, id} = shot;
  if (TIDE_TRAPS[id]) {
    TIDE_TRAPS[id].draw(ctx, shot, w[id].trap);
    return true;
  }
  if (!shot.arsenal) {
    // 老武器保留米粒、碎晶等弹头，统一补一条沿实际弹道的短尾迹。
    const d = Math.min(52, shot.speed * age);
    if (d > 4) {
      const point = A(shot, dir, -d / 2);
      const cold = id === "drone" || id === "pulse";
      drawWeaponSprite(ctx, cold ? "v4_icebolt" : "v4_trail", point.x, point.y, d, Math.min(22, shot.r * 2.6), dir, 0.89);
    }
    return false;
  }
  if (id === "v4_disc") {
    drawWeaponSprite(ctx, "v4_disc_slash", x, y, 62, 57, age * 20);
    drawWeaponSprite(ctx, payloadArtId(shot), x, y, 42, 42, age * 20);
  }
  return true;
};

/* === systems/v5-weapons-evo.js === */
"use strict";
// 这些弹体沿用 shots 对象池。只有牵电叉借用两只敌人作端点，放到池已追踪的 target / origin 字段。
const TIDAL_ACTIONS = {
  v5_tesla: {
    start(run, shot, victim, def) {
      shot.target = victim;
      shot.origin = Tt(run.foes, victim, def.linkRange, new Set([victim])) || run.p;
      shot.to = poolPoint(shot, victim);
      shot.width = def.width;
      shot.beat = 0;
    },
    step(run, shot, dt, def) {
      // 端点死亡后，最后一次落点原地放完剩下的电，不突跳到下一只怪身上。
      if (foeReady(shot.origin) || shot.origin === run.p || !shot.anchored) {
        shot.x = shot.origin.x; shot.y = shot.origin.y; shot.anchored = true;
      }
      if (foeReady(shot.target)) poolPoint(shot, shot.target);
      while (shot.beat < 3 && shot.age >= shot.beat * def.interval - 1e-8) {
        shot.beat++;
        for (const f of foeCandidates(run, shot, shot.to, shot.width)) {
          if (!foeReady(f) || !Nt(shot, shot.to, f, shot.width)) continue;
          J(run, f, { ...shot, power: shot.power * 0.54 }, 8);
          markStatus(run, f, "shock", 0, 1.1);
        }
      }
      if (shot.age >= def.interval * 2 + 0.13) shot.left = 0;
    },
    paint(ctx, shot, def) {
      const flash = 1 - (shot.age % def.interval) / def.interval;
      beamSprite(ctx, shot, shot.to, "v4_trail", 15 + 9 * flash, 0.4 + 0.58 * flash);
      for (const point of [shot, shot.to])
        drawWeaponSprite(ctx, "v4_shock", point.x, point.y, 34 + 20 * flash, null, shot.age * 11);
    },
  },
  v5_manta: {
    start(run, shot, victim, def) {
      const dx = Math.sqrt(M(shot, victim));
      // 始终把第二枚投在出手时的目标点，首尾各偏移一格；贴身时从身后进入，不额外偷伤。
      const start = A(victim, shot.dir, -Math.max(dx, def.spacing + 34));
      shot.x = start.x; shot.y = start.y;
      shot.to = poolPoint(shot, A(victim, shot.dir, def.spacing + 58));
      shot.count = 0;
      shot.blast = def.blast * (1 + run.stats.range / 100);
      shot.duration = Math.sqrt(M(shot, shot.to)) / def.speed;
      shot.interval = def.spacing / def.speed;
      shot.next = shot.duration - (def.spacing * 2 + 58) / def.speed;
    },
    step(run, shot, dt) {
      const d = W(dt / Math.max(1e-8, shot.duration - (shot.age - dt)), 0, 1);
      shot.x += (shot.to.x - shot.x) * d;
      shot.y += (shot.to.y - shot.y) * d;
      while (shot.count < 3 && shot.age >= shot.next - 1e-8) {
        const point = qt(shot);
        weaponFX(run, point, "v4_splash", 2 * shot.blast, 0.32);
        weaponFX(run, point, "rocket_sparks", 1.4 * shot.blast, 0.23);
        const strike = { ...shot, origin: point };
        for (const f of foeCandidates(run, point, point, shot.blast, 1))
          if (foeReady(f) && M(f, point) <= (shot.blast + f.r) ** 2) J(run, f, strike, 41);
        shot.next += shot.interval;
        shot.count++;
      }
      if (shot.age >= shot.duration) shot.left = 0;
    },
    paint(ctx, shot) {
      const dir = O(shot, shot.to), back = A(shot, dir, -39);
      drawWeaponSprite(ctx, "v4_icebolt", back.x, back.y, 85, 19, dir);
      drawWeaponSprite(ctx, payloadArtId(shot), shot.x, shot.y, 72, null, dir + Math.PI / 2);
    },
  },
  v5_bell: {
    start(run, shot, victim, def, range) {
      shot.x = run.p.x; shot.y = run.p.y;
      shot.maxRadius = range;
      shot.ring = 0;
      shot.to = shot.origin = poolPoint(shot, run.p); // 旋转时跟随世界缩放，只变换一次。
    },
    step(run, shot, dt, def) {
      const from = shot.ring;
      const fraction = Math.min(1, shot.age / def.duration);
      const reach = shot.ring = shot.maxRadius * fraction;
      // 只命中扫到的环带；波前已经经过的安全区不反复补伤。
      for (const f of foeCandidates(run, shot, shot, reach)) {
        if (!foeReady(f) || shot.hits.has(f)) continue;
        const distance = Math.sqrt(M(shot, f));
        if (distance > reach + f.r || distance + f.r < from - 5) continue;
        shot.hits.add(f);
        markStatus(run, f, "break", 0, 2);
        J(run, f, shot, 128 + 330 * fraction);
      }
      if (fraction >= 1) shot.left = 0;
    },
    paint(ctx, shot, def) {
      const size = 2.2 * shot.ring;
      drawWeaponSprite(ctx, "v5_evo_fx_2", shot.x, shot.y, size, size, shot.age * 1.2,
        0.79 - 0.56 * shot.age / def.duration);
    },
  },
  v5_viper: {
    start(run, shot, victim, def, range) {
      shot.speed = def.speed;
      shot.left = range + 70;
      shot.blast = def.blast * (1 + run.stats.range / 100);
    },
    step(run, shot, dt, def) {
      const prev = qt(shot), travel = Math.min(shot.left, dt * shot.speed);
      Object.assign(shot, A(prev, shot.dir, travel));
      shot.left -= travel;
      let victim, nearest = Infinity;
      for (const f of foeCandidates(run, prev, shot, shot.r)) {
        if (!foeReady(f) || !Nt(prev, shot, f, shot.r)) continue;
        const distance = M(prev, f);
        if (distance < nearest) { victim = f; nearest = distance; }
      }
      if (!victim) return;
      shot.left = 0;
      if (!(victim.viperUntil >= run.elapsed)) {
        victim.viperUntil = run.elapsed + def.mark;
        victim.viperHits = 0;
      }
      const detonate = ++victim.viperHits >= 3;
      if (detonate) { victim.viperHits = 0; victim.viperUntil = -1; }
      J(run, victim, shot, 21);
      markStatus(run, victim, "venom", shot.power, 1.5,true,shot.id);
      if (!detonate) {
        if (foeReady(victim)) weaponFX(run, victim, "poison_bubble", 30, 0.34, { shards: victim.viperHits, lift: 10 });
        return;
      }
      weaponFX(run, victim, "v4_venom", 2 * shot.blast, 0.52);
      weaponFX(run, victim, "poison_bubble", shot.blast, 0.39, { shards: 7, lift: 15 });
      const burst = { ...shot, origin: qt(victim), power: shot.power * 1.32 };
      for (const f of foeCandidates(run, victim, victim, shot.blast, 1)) {
        if (!foeReady(f) || M(f, victim) > (shot.blast + f.r) ** 2) continue;
        J(run, f, burst, 48);
        markStatus(run, f, "venom", shot.power, 2,true,shot.id);
      }
    },
    paint(ctx, shot) {
      const tail = A(shot, shot.dir, -16);
      drawWeaponSprite(ctx, "v4_trail", tail.x, tail.y, 59, 13, shot.dir);
      drawWeaponSprite(ctx, "poison_bubble", shot.x, shot.y, 19, null, shot.dir);
    },
  },
};
function castTidalArm(run, wp, victim, range, hit) {
  const spec = TIDAL_ARMS[wp.id];
  if (!spec) return false;
  hit.color = spec.color;
  run.sound(spec.cue);
  const shot = spawnShot(run, hit, wp.x, wp.y, O(wp, victim), 0, 7, 1);
  shot.tidal = true;
  shot.sourceWeapon = wp;
  TIDAL_ACTIONS[wp.id].start(run, shot, victim, spec, range);
  return true;
}
function stepTidalArm(run, shot, dt) {
  shot.age += dt;
  TIDAL_ACTIONS[shot.id].step(run, shot, dt, TIDAL_ARMS[shot.id]);
}
function drawTidalArm(ctx, run, wp) {
  if (!TIDAL_ARMS[wp.id]) return false;
  if (wp.id === "v5_manta" && run.shots.some(s => s.sourceWeapon === wp)) return true;
  const angle = wp.id === "v5_bell" ? 0.32 * Math.sin(wp.recoil * $) : wp.id === "v5_viper" ? wp.aim - 2.46 : 0;
  drawWeaponSprite(ctx, weaponArtId(wp), wp.x, wp.y - 4 * wp.recoil, 46, null, angle);
  return true;
};

/* === systems/deep-arms.js === */
"use strict";
// 扩展武器只调度动作。伤害、暴击、反应、掉落统一经过 J 与事件总线。
function nearbyArc(run,point,reach,angle,halfArc,fn) {
  const cutoff=Math.cos(halfArc);
  for(const foe of foeCandidates(run,point,point,reach,2)) {
    if(foeReady(foe) && M(point,foe)<=(reach+foe.r)**2 &&
      Math.cos(O(point,foe)-angle)>=cutoff) fn(foe);
  }
}
function pierceRay(run,from,dir,range,width,hit,sprite) {
  const end=A(from,dir,range);
  weaponFX(run,from,sprite,width*3,.21,{to:end});
  for(const f of foeCandidates(run,from,end,width,2))
    if(foeReady(f) && Nt(from,end,f,width)) J(run,f,hit,42);
}
function castDeepArm(run,wp,target,range,hit) {
  const def=DEEP_ARMS[wp.id];
  if (!def) return false;
  hit.color=def.color;
  run.sound(def.cue);
  const dir=O(run.p,target);
  const action=DEEP_CASTS[def.action];
  if(action) action(run,wp,target,range,hit,def,dir);
  else {
    const s=spawnShot(run,hit,run.p.x,run.p.y,dir,def.speed||0,10,1);
    s.deep=def.action;
    s.sourceWeapon=wp;
    s.reach=range;
    s.count=0;
    s.next=0;
    s.interval=wp.cool;
    DEEP_STEPS[def.action].start?.(run,s,target,def);
  }
  return true;
}
const DEEP_CASTS = {
  execute(run,wp,target,reach,hit,def,dir) {
    weaponFX(run,A(run.p,dir,reach*.42),"v6_whirl",reach*1.63,.3,{angle:dir});
    nearbyArc(run,run.p,reach,dir,def.arc,f=>{
      const weak=f.hp<=f.max*def.threshold && !(f.shield>0);
      const execute=weak && !f.elite && !f.boss;
      const power=execute?Math.ceil(f.hp*2.1):weak?hit.power*def.bossScale:hit.power;
      J(run,f,{...hit,power},102);
      if(execute && f.hp<=0) spawnTick(run,f.x,f.y-f.r-12,"处决",def.color,.57);
    });
  },
  parry(run,wp,target,reach,hit,def,dir) {
    weaponFX(run,A(run.p,dir,reach*.46),weaponArtId(wp),73,.21,{angle:dir+1.57});
    nearbyArc(run,run.p,reach,dir,1.2,f=>J(run,f,hit,180));
  },
  bounty(run,wp,target,reach,hit) {
    weaponFX(run,wp,"v6_laser",13,.16,{to:qt(target)});
    weaponFX(run,target,"v6_coin",31,.23,{lift:10});
    J(run,target,hit,-108);
  },
  fury(run,wp,target,reach,hit,def,dir) {
    const ratio=W(run.p.hp/run.stats.hp,0,1);
    if(ratio<def.threshold) wp.cool*=.5;
    hit.power*=1+(1-ratio)*def.bonus;
    weaponFX(run,target,"rocket_sparks",78,.23,{angle:dir});
    weaponFX(run,target,weaponArtId(wp),67,.16,{angle:dir+.85});
    J(run,target,hit,67);
  },
};
function roundPart(power,count,index) {
  return Math.max(1,Math.round(power*(index+1)/count)-Math.round(power*index/count));
}
const DEEP_STEPS = {
  ricochet:{
    start(run,s,target) {s.target=target;s.left=s.reach+52;},
    step(run,s,dt,d) {
      if(foeReady(s.target)) s.dir=O(s,s.target);
      const prev=qt(s),dist=Math.min(s.left,dt*d.speed);
      Object.assign(s,A(s,s.dir,dist));
      s.left-=dist;
      for(const foe of foeCandidates(run,prev,s,s.r)) {
        if(!foeReady(foe) || s.hits.has(foe) || !Nt(prev,s,foe,s.r))continue;
        s.hits.add(foe);
        J(run,foe,s,47);
        s.target=s.count++<d.jumps ? Tt(run.foes,s,d.bounce,s.hits) : null;
        s.left=s.target ? d.bounce+54 : 0;
        if(s.target)weaponFX(run,s,"v4_hit",42,.15);
        break;
      }
    },
    paint(ctx,s){drawWeaponSprite(ctx,payloadArtId(s),s.x,s.y,37,null,s.age*21);}
  },
  satellite:{
    start(run,s,target,d){s.r=d.width;s.duration=s.interval*.97;},
    step(run,s,dt) {
      const t=W(s.age/s.duration,0,1), prev=qt(s);
      const radius=s.reach*Math.min(t*6,(1-t)*6,1);
      s.angle=s.dir+$*W((t-1/6)*1.5,0,1);
      Object.assign(s,A(run.p,s.angle,radius));
      for(const f of foeCandidates(run,prev,s,s.r))
        if(foeReady(f)&&!s.hits.has(f)&&Nt(prev,s,f,s.r)){s.hits.add(f);J(run,f,s,101);}
      if(run.hostile.length) poolFilter(run,"hostile",b=>!Nt(prev,s,b,s.r));
      if(t>=1) s.left=0;
    },
    paint(ctx,s){
      drawWeaponSprite(ctx,"v4_icebolt",s.x,s.y,83,21,s.angle+1.57,.87);
      drawWeaponSprite(ctx,payloadArtId(s),s.x,s.y,54,null,s.angle+.78);
    }
  },
  mirror:{
    start(run,s,target,d){
      Object.assign(s,Y(run,A(target,s.dir,d.offset),24));
      s.portrait=run.hero.id+"Idle";
      s.next=.085;
    },
    step(run,s,dt,d) {
      if(s.age<s.next) return;
      const target=Tt(run.foes,s,s.reach);
      if(target) {
        s.dir=O(s,target);
        pierceRay(run,s,s.dir,s.reach,6,{...s,power:roundPart(s.power,d.count,s.count),origin:qt(s)},"v5_evo_fx_1");
      }
      s.next+=Math.min(d.beat,s.interval*.3);
      if(++s.count===d.count) {
        s.left=0;
        weaponFX(run,s,"v6_whirl",75,.26);
      }
    },
    paint(ctx,s){
      drawWeaponSprite(ctx,"v6_whirl",s.x,s.y+20,76,27,s.age*.2,.84);
      drawWeaponSprite(ctx,s.portrait,s.x,s.y-6,71,null,0,.71);
    }
  },
  charge:{
    start(run,s,target,d){s.next=Math.min(d.windup,s.interval*.77);},
    step(run,s,dt,d) {
      Object.assign(s,qt(run.p));
      if(s.age<s.next) return;
      s.left=0;
      s.power*=1+Math.min(d.cap,Math.floor(run.balance/d.per))*.01;
      pierceRay(run,s,s.dir,s.reach,d.width,s,"v6_laser");
      shake(run,2.6,s);
      run.sound("laser");
    },
    paint(ctx,s){
      const t=W(s.age/s.next,0,1),pos=A(s,s.dir,38);
      beamSprite(ctx,s,A(s,s.dir,s.reach),"v6_laser",6,.55);
      drawWeaponSprite(ctx,"v6_crystal",pos.x,pos.y,15+30*t,null,s.age*12);
    }
  },
  torch:{
    step(run,s,dt,d) {
      Object.assign(s,qt(run.p));
      while(s.count<d.beats && s.age>=s.next) {
        const hit={...s,power:roundPart(s.power,d.beats,s.count)};
        nearbyArc(run,s,s.reach,s.dir,d.arc,f=>{
          J(run,f,hit,12);
          markStatus(run,f,"burn",s.power,d.burn,true,s.id);
        });
        s.next+=s.interval/d.beats;
        s.count++;
      }
      if(s.age>=s.interval*.91)s.left=0;
    },
    paint(ctx,s) {
      const pos=A(s,s.dir,s.reach*.51);
      drawWeaponSprite(ctx,"v6_plume",pos.x,pos.y,s.reach,s.reach*(.78+.1*Math.sin(s.age*56)),s.dir,.78);
    }
  }
};
function stepDeepArm(run,s,dt) {
  s.age+=dt;
  DEEP_STEPS[s.deep].step(run,s,dt,DEEP_ARMS[s.id]);
}
function drawDeepShot(ctx,s) {
  DEEP_STEPS[s.deep].paint?.(ctx,s);
}
function drawDeepArm(ctx,run,wp) {
  const def=DEEP_ARMS[wp.id];
  if (!def) return false;
  if(def.action==="satellite" && run.shots.some(s=>s.sourceWeapon===wp)) return true;
  const off=wp.recoil*8;
  let dir=0;
  if(def.action==="torch") dir=wp.aim+(wp.evolved?3.58:.44);
  if(def.action==="charge") dir=wp.aim+(wp.evolved?Math.PI:.37);
  if(def.action==="execute") dir=wp.aim+1.51+wp.recoil*2;
  if(def.action==="ricochet") dir=run.elapsed*4;
  if(def.action==="parry" && wp.guardAt<=run.elapsed)
    drawWeaponSprite(ctx,"v4_shield",wp.x,wp.y,60,60,0,.78);
  if(def.action==="fury" && run.p.hp<run.stats.hp*def.threshold)
    drawWeaponSprite(ctx,"v4_fire",wp.x,wp.y,55,null,0,.85);
  drawWeaponSprite(ctx,weaponArtId(wp),wp.x,wp.y-off*.5,43+off*.55,null,dir);
  return true;
}
function subscribeDeepArms(bus) {
  bus.on("onWaveStart",({run})=>{
    poolClear(run,"surges");
    for(const wp of run.kit) wp.guardAt=wp.surgeAt=0;
  });
  bus.on("onWaveEnd",({run})=>poolClear(run,"surges"));
  bus.on("onGuard",({run})=>{
    const wp=run.kit.find(k=>DEEP_ARMS[k.id]?.guard && run.elapsed>=k.guardAt);
    if(!wp)return;
    const d=w[wp.id], reach=vt(wp,run.stats);
    wp.guardAt=run.elapsed+d.guard;
    run.p.inv=.38;
    run.sound(d.cue);
    spawnTick(run,run.p.x,run.p.y-30,"反击",d.color,.53);
    weaponFX(run,run.p,"v4_shield",reach*1.67,.27);
    const hit={id:wp.id,tier:wp.tier,affix:wp.affix,core:wp.evolved?wp:null,color:d.color,power:bt(wp,run.stats)*d.multiplier};
    nearbyArc(run,run.p,reach,0,Math.PI,f=>J(run,f,hit,355));
  });
  bus.on("onKill",({run,foe,hit})=>{
    const amount=DEEP_ARMS[hit?.id]?.extra;
    if(amount) spawnDrop(run,"coin",foe.x+12,foe.y,amount,true);
  });
  bus.on("onHit",({run,foe,hit})=>{
    const wp=hit.core, recipe=wp && evolvedForm(wp);
    if(!recipe?.surge || wp.surgeAt>run.elapsed) return;
    wp.surgeAt=run.elapsed+recipe.cd;
    const pulse=poolTake(run,"surges");
    pulse.x=foe.x; pulse.y=foe.y; pulse.id=wp.id;
    pulse.power=bt(wp,run.stats)*recipe.surge.scale;
    run.surges.push(pulse);
  });
}
// 延后一帧，避免嵌套命中再次激活接线、吸血和进化。只存坐标与标量，不保留敌人引用。
function stepSurges(run) {
  if(!run.surges?.length) return;
  for(const pulse of run.surges) {
    const s=w[pulse.id].recipe.surge;
    weaponFX(run,pulse,s.sprite,s.radius*(s.coins || s.heal ? .7 : 2),.39,{opacity:.83});
    if(s.clear) poolFilter(run,"hostile",b=>M(b,pulse)>s.radius**2);
    if(s.coins) spawnDrop(run,"coin",pulse.x,pulse.y,s.coins,true);
    if(s.heal) run.heal(s.heal);
    for(const f of foeCandidates(run,pulse,pulse,s.radius,1)) {
      if(!foeReady(f)||M(f,pulse)>(f.r+s.radius)**2)continue;
      const scale=s.execute && f.hp<f.max*s.execute?3:1;
      const damage=foeDamage(run,f,pulse.power*scale,{direct:true});
      f.hp=Math.max(0,f.hp-damage);
      f.flash=.085;
      if(damage)spawnTick(run,f.x,f.y-16,damage,"#ffd69b",.48);
      if(!f.hp){run.kill(f,pulse);continue;}
      if(s.kind)markStatus(run,f,s.kind,pulse.power,s.seconds,false,pulse.id);
      if(s.pull && !f.staged) {
        const dir=O(f,pulse);
        f.kx+=Math.cos(dir)*s.pull; f.ky+=Math.sin(dir)*s.pull;
      }
    }
  }
  poolClear(run,"surges");
};

/* === systems/v13-arms.js === */
"use strict";
// 出招和命中都使用游戏时钟。即时结算的光束不伪造弹体；有实体的动作共用原 shots 池、
// 空间哈希和回收路径，命中交给 J，词条、法则、羁绊和开箱后的效果仍按原槽位结算。
function castWorkshop(run, wp, target, reach, hit) {
  const def = w[wp.id], kind = def.style, p = run.p;
  const dir = O(p, target);
  run.sound(ARM_FX[wp.id]?.[1] || (def.tag==="近战" ? "swish" :
    kind==="ice" || kind==="sniper" ? "laser" : kind==="venom" ? "poison" : "shot"));
  const cast = WORKSHOP_CAST[kind];
  if (cast) return cast(run,wp,target,reach,hit,def,dir);

  // 每个槽位各自保存弹仓、预热计数和上次开火时间；复制的幻影也有独立的状态。
  const origin = def.tag==="近战" ? p : wp;
  const s = spawnShot(run, hit, origin.x, origin.y, O(origin,target), 0, 7, 1);
  s.workshop = kind;
  s.sourceWeapon = wp;
  s.reach = reach;
  s.span = Math.min(def.time || wp.cool, wp.cool * .98);
  s.count = s.next = 0;
  s.from = qt(origin);
  s.to = poolPoint(s,target);
  s.radius = def.radius && def.radius * reach / def.range;
  WORKSHOP_START[kind]?.(run,s,wp,target,def);
}
function stepWorkshop(run,s,dt) {
  s.age += dt;
  WORKSHOP_STEP[s.workshop](run,s,dt,w[s.id]);
}
function workshopLine(run,from,to,width,hit,ignore=null,knock=30) {
  for (const f of foeCandidates(run,from,to,width,2)) {
    if (!foeReady(f) || ignore?.has(f) || !Nt(from,to,f,width)) continue;
    ignore?.add(f);
    J(run,f,hit,knock);
  }
}
function workshopBlast(run,s,radius,knock,scale=1) {
  const power = s.power;
  s.origin = qt(s);
  s.power = power * scale;
  for (const f of foeCandidates(run,s,s,radius,1))
    if (foeReady(f) && M(s,f)<=(radius+f.r)**2) J(run,f,s,knock);
  s.power = power;
}
const WORKSHOP_CAST = {
  sniper(run,wp,target,reach,hit,d,dir) {
    // 贯穿与分光使用一张去重表，射线已经穿过的后排不会再额外挨一次折射。
    const spec = evolvedForm(wp);
    const end = A(run.p,dir,reach), used = spec ? new Set() : null;
    weaponFX(run,run.p,d.fx,18,.16,{to:end});
    workshopLine(run,run.p,end,d.width,hit,used);
    if (!spec) return;
    const center = qt(target);
    weaponFX(run,run.p,spec.fx,25,.21,{to:end});
    const split = {...hit,power:hit.power*spec.scale,origin:center};
    for (let n=0;n<spec.branches;n++) {
      const next = Tt(run.foes,center,spec.radius,used);
      if (!next) break;
      used.add(next);
      weaponFX(run,center,spec.fx,15,.28,{to:qt(next)});
      J(run,next,split);
    }
  },
  ice(run,wp,target,reach,hit,d,dir) {
    const start = qt(target), used = new Set([target]);
    weaponFX(run,run.p,d.fx,25,.21,{to:start});
    J(run,target,hit);
    // 两束分别瞄准未受击的目标，并沿该方向继续穿行。只有一只时也能看见折射。
    const radius = d.refract * reach / d.range;
    for (let i=0;i<d.split;i++) {
      const next = Tt(run.foes,start,radius,used);
      const end = A(start,next ? O(start,next) : dir+(i?1:-1)*.58,radius);
      weaponFX(run,start,d.fx,18,.24,{to:end});
      workshopLine(run,start,end,6,hit,used);
    }
  },
  blood(run,wp,target,reach,hit,d,dir) {
    const before = target.hp;
    weaponFX(run, target, d.art, 71, .16, {angle:dir+d.mount});
    J(run,target,hit,52);
    if (target.hp >= before) return; // 打在盾上不能偷血。
    const drop = spawnShot(run,hit,target.x,target.y,dir+Math.PI,0,9,1);
    drop.workshop="drain";
    weaponFX(run,drop,d.fx,33,.18,{angle:dir+Math.PI});
  }
};
function startRound(run,s,wp,target,d) {
  s.pierce = run.stats.pierce;
  s.speed = d.speed;
  s.left = s.reach + 75;
  if (d.style==="revolver") {
    wp.volleyIndex=(wp.volleyIndex||0)+1;
    s.critBonus=d.bonus;
    s.guaranteedCrit=wp.volleyIndex%d.chamber===0;
    weaponFX(run,target,d.fx,s.guaranteedCrit?88:47,.26,{opacity:s.guaranteedCrit?1:.68});
  } else {
    const firing = run.elapsed-wp.lastFire < Math.max(d.reset,wp.cool+.04);
    wp.heat = firing ? Math.min(d.ramp,(wp.heat||0)+1) : 0;
    wp.lastFire = run.elapsed;
    wp.cool /= 1+wp.heat/d.ramp;
    s.hot = wp.heat/d.ramp;
    weaponFX(run,wp,d.fx,8+7*s.hot,.1,{to:A(wp,s.dir,62)});
  }
}
function startSwing(run,s,wp) {
  s.turn = wp.turn = -(wp.turn || -1);
  s.angle = s.dir;
}
const WORKSHOP_START = {
  greatsword:startSwing, whirlaxe:startSwing, whip:startSwing,
  sickle(run,s,wp) {
    startSwing(run,s,wp);
    s.r=21; s.speed=2*s.reach/s.span;
  },
  revolver:startRound, gatling:startRound,
  meteor(run,s) { Object.assign(s,s.to); },
  hive(run,s,wp,target,d) {
    // 先定巢位，虫子各自移动。换目标时巢不跟着玩家或武器图标漂移。
    Object.assign(s,Y(run,A(run.p,O(run.p,target),Math.min(112,Math.sqrt(M(target,run.p))*.43)),16));
    s.span = Math.min(.77,wp.cool*.88);
  },
  missile(run,s,wp,target,d) {
    s.target=target;
    s.dir+=.42;
    s.speed=d.speed;
    s.left=s.reach*1.48+116;
    s.r=12;
  },
  blackhole(run,s) { s.flight=W(Math.sqrt(M(s,s.to))/895,.1,.34); },
  saw(run,s) { s.span=Math.max(.05,s.sourceWeapon.cool*.99); }
};
function workshopSweep(run,s,dt,d) {
  const axe = s.workshop==="whirlaxe", arc = axe ? $ : d.arc;
  const prev=W((s.age-dt)/s.span,0,1), next=W(s.age/s.span,0,1);
  const from = smooth01(prev), to = smooth01(next);
  const base = s.dir - (axe ? .12 : .5)*arc*s.turn;
  s.angle=base+arc*to*s.turn;
  Object.assign(s,qt(run.p));
  // 对片段扫过的整个扇区判定，防止高攻速跳过小怪。
  const mid=base+arc*(from+to)*.5*s.turn, half=arc*(to-from)*.5;
  const swept = f => {
    const r=f.r||0, dist=Math.sqrt(M(s,f));
    return dist<=r || dist<=s.reach+r &&
      Math.cos(O(s,f)-mid)>=Math.cos(Math.min(Math.PI,half+Math.asin(r/dist)));
  };
  for (const f of foeCandidates(run,s,s,s.reach,2)) {
    if (!foeReady(f) || s.hits.has(f) || !swept(f)) continue;
    s.hits.add(f);
    J(run,f,s,axe?154:310);
  }
  if (axe && run.hostile.length) poolFilter(run,"hostile",b=>!swept(b));
  if (next===1) s.left=0;
}
function stepReach(run,s,dt,d) {
  const whip=s.workshop==="whip";
  const t=W(s.age/s.span,0,1);
  // 高攻速时单步可能跨过折返点。先走到尖端，再清去重集，最后走剩余回程。
  function travel(u) {
    const prev=qt(s), along=s.reach*Math.sin(Math.PI*u);
    Object.assign(s,A(run.p,s.dir,along));
    if (!whip) Object.assign(s,A(s,s.dir+Math.PI/2,s.turn*s.reach*.14*Math.sin($*u)));
    Object.assign(s.from,qt(run.p));
    if (whip) workshopLine(run,prev,s,d.width,s,s.hits,s.returning?-208:8);
    else workshopLine(run,prev,s,s.r,s,s.hits,30);
  }
  if (!s.returning && t>=.5) {
    travel(.5);
    s.returning=true;
    s.hits.clear();
  }
  travel(t);
  if (t>=1) s.left=0;
}
function travelRound(run,s,dt,d) {
  const prev=qt(s),distance=Math.min(s.speed*dt,s.left);
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
    s.hits.add(f);
    J(run,f,s,s.guaranteedCrit?112:15);
    if (s.pierce--<=0) { s.left=0; break; }
  }
}
function workshopFall(run,s,dt,d) {
  const t=W(s.age/d.flight,0,1);
  if (s.workshop!=="meteor") {
    s.x=s.from.x+(s.to.x-s.from.x)*t;
    s.y=s.from.y+(s.to.y-s.from.y)*t;
  }
  if (t<1) return;
  if (s.workshop==="venom") {
    // 毒液沿投掷方向泼出，落点内圈必吃，背后不算扇区。
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      if (!foeReady(f) || M(s,f)>(s.radius+f.r)**2) continue;
      if (M(s,f)<=(29+f.r)**2 || Math.cos(O(s,f)-s.dir)>=Math.cos(d.arc)) J(run,f,s,27);
    }
    weaponFX(run,A(s,s.dir,s.radius*.36),d.fx,s.radius*1.65,.4,{angle:s.dir});
    s.left=0;
  } else if (!s.count) {
    workshopBlast(run,s,s.radius,d.second?88:202);
    weaponFX(run,s,"rocket_sparks",s.radius*2,.22);
    weaponFX(run,s,d.second?"v4_splash":"v4_fire",s.radius*2.17,.37);
    shake(run,2.3,s);
    s.count++;
    if (!d.second) s.left=0;
  } else if (s.age>=d.flight+d.second) {
    workshopBlast(run,s,s.radius*.55,180);
    weaponFX(run,s,"rocket_sparks",s.radius*1.2,.23);
    s.left=0;
  }
}
function stepHunter(run,s,dt,d) {
  const isBug=s.workshop==="bug";
  if (!foeReady(s.target) || s.target.vanish>0) s.target=Tt(run.foes,s,s.left);
  const prev=qt(s), distance=Math.min(s.left,dt*s.speed);
  if (s.target) {
    const diff=O(s,s.target)-s.dir, turn=isBug?Math.PI:dt*10;
    s.dir+=W(Math.atan2(Math.sin(diff),Math.cos(diff)),-turn,turn);
  }
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  // 机械虫优先分头找敌人，不会全被挡在前排同一只怪身上。
  let detonate=s.left<=0 || s.target && Nt(prev,s,s.target,s.r);
  if (!isBug && !detonate) for (const f of foeCandidates(run,prev,s,s.r)) {
    if (foeReady(f) && Nt(prev,s,f,s.r)) { detonate=true; break; }
  }
  if (!detonate) return;
  workshopBlast(run,s,s.radius,isBug?49:134);
  weaponFX(run,s,"rocket_sparks",s.radius*2,.24);
  weaponFX(run,s,d.fx,isBug?41:54,.15,{angle:s.dir+(isBug?-2.8:0)});
  s.left=0;
}
const WORKSHOP_STEP = {
  greatsword:workshopSweep, whirlaxe:workshopSweep,
  sickle:stepReach, whip:stepReach,
  revolver:travelRound, gatling:travelRound,
  venom:workshopFall, meteor:workshopFall, mortar:workshopFall,
  missile:stepHunter, bug:stepHunter,
  saw(run,s,dt,d) {
    Object.assign(s,qt(run.p));
    while (s.count<d.ticks && s.age+1e-8>=s.next) {
      const f = Tt(run.foes,s,s.reach);
      if (f) {
        s.streak=s.target===f ? s.streak+1 : 0;
        s.target=f;
        s.dir=O(s,f);
        const power=Math.max(1, s.power/d.ticks*(1+s.streak*.25));
        J(run,f,{...s,power},5);
        weaponFX(run,f,d.fx,55+9*s.streak,.14,{angle:s.dir});
      } else s.target=null;
      s.next=++s.count*s.span/d.ticks;
    }
    if (s.age>=s.span) s.left=0;
  },
  drain(run,s,dt,d) {
    s.dir=O(s,run.p);
    const dist=dt*d.speed;
    if (M(s,run.p)<=(dist+11)**2) {
      run.heal(1); s.left=0;
      weaponFX(run,run.p,d.fx,43,.17,{angle:s.dir});
    } else if (s.age>2) s.left=0;
    else Object.assign(s,A(s,s.dir,dist));
  },
  hive(run,s,dt,d) {
    while (s.count<d.count && s.age+1e-8>=s.next) {
      const target=Tt(run.foes,s,s.reach+125,s.hits) || Tt(run.foes,s,s.reach+125);
      if (target) {
        s.hits.add(target);
        const bug=spawnShot(run,s,s.x,s.y,O(s,target),d.speed,9,s.reach+180);
        bug.power=roundPart(s.power*2,d.count,s.count);
        bug.workshop="bug"; bug.target=target; bug.radius=s.radius;
      }
      s.next=++s.count*s.span/d.count;
    }
    if (s.age>=s.span) s.left=0;
  },
  blackhole(run,s,dt,d) {
    const t=W(s.age/s.flight,0,1);
    s.x=s.from.x+(s.to.x-s.from.x)*t;
    s.y=s.from.y+(s.to.y-s.from.y)*t;
    if (t<1) return;
    if (!s.count) {
      s.count=1;
      s.origin=qt(s);
      for (const f of foeCandidates(run,s,s,s.radius,1))
        if (foeReady(f) && M(s,f)<=(s.radius+f.r)**2)
          J(run,f,s,-Math.min(615,Math.sqrt(M(s,f))*7));
    }
    // 只施加速度，不直接改坐标；首领受 4% 吸力，拉力随距离收敛。
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      const dist=M(s,f);
      if (!foeReady(f) || dist>(s.radius+f.r)**2 || dist<4) continue;
      const kick=dt*(f.staged ? .04 : 1)*Math.min(1600/Math.sqrt(dist),27);
      f.kx+=(s.x-f.x)*kick; f.ky+=(s.y-f.y)*kick;
    }
    if (s.age>=s.flight+d.life) {
      workshopBlast(run,s,s.radius*.65,72,.7);
      weaponFX(run,s,d.fx,s.radius*1.4,.2);
      s.left=0;
    }
  }
};

// 仅旋转、缩放已解码的透明原画，不用几何图形代替武器或特效。
const WORKSHOP_DRAW_EXT = Object.create(null);
function drawWorkshopArm(ctx,run,wp) {
  const d=w[wp.id], k=d.style;
  if (["greatsword","whirlaxe","sickle","whip","saw","hive","flail"].includes(k) &&
      run.shots.some(s=>s.sourceWeapon===wp)) return;
  const offset=wp.recoil*5;
  const aim=wp.aim || 0, dir=d.mount==null ? 0 : aim+d.mount;
  const pos=A(wp,aim,-offset);
  drawWeaponSprite(ctx,weaponArtId(wp),pos.x,pos.y,(k==="sniper"?61:46)+offset,null,dir);
}
function drawWorkshopShot(ctx,s) {
  const d=w[s.id], k=s.workshop;
  if (WORKSHOP_DRAW_EXT[k]) return WORKSHOP_DRAW_EXT[k](ctx,s,d);
  const icon=payloadArtId(s), fx=d.fx;
  if (k==="greatsword" || k==="whirlaxe") {
    const t=W(s.age/s.span,0,1), tip=A(s,s.angle,s.reach*.68);
    if (k==="greatsword") {
      const mid=A(s,s.dir,s.reach*.31);
      drawWeaponSprite(ctx,fx,mid.x,mid.y,1.6*s.reach,null,s.dir,.76*Math.sin(Math.PI*t));
    } else drawWeaponSprite(ctx,fx,s.x,s.y,s.reach*2.15,null,s.angle,.7*Math.sin(Math.PI*t));
    drawWeaponSprite(ctx,icon,tip.x,tip.y,Math.min(99,s.reach*.7),null,s.angle+d.mount);
  } else if (k==="whip") {
    beamSprite(ctx,s.from,s,fx,33,.98);
    const grip=A(s.from,s.dir,25);
    drawWeaponSprite(ctx,icon,grip.x,grip.y,37,null,s.dir);
  } else if (k==="sickle") {
    drawWeaponSprite(ctx,fx,s.x,s.y,77,null,s.dir+s.age*19,.88);
    drawWeaponSprite(ctx,icon,s.x,s.y,54,null,s.dir+s.age*19+d.mount);
  } else if (k==="saw") {
    const tip=A(s,s.dir,Math.min(s.reach*.64,s.target ? Math.sqrt(M(s,s.target))*.68 : 51));
    drawWeaponSprite(ctx,icon,tip.x,tip.y,75+2*Math.sin(s.age*130),null,s.dir+d.mount+Math.sin(s.age*89)*.05);
  } else if (k==="meteor") {
    const t=W(s.age/d.flight,0,1);
    drawWeaponSprite(ctx,"v4_fire",s.x,s.y,s.radius*(.5+.8*t),s.radius*.55,0,.52);
    drawWeaponSprite(ctx,fx,s.x,s.y-295*(1-t*t)-29,138,null,-Math.PI/2);
  } else if (k==="venom" || k==="mortar") {
    const t=W(s.age/d.flight,0,1);
    if (t>=1) return;
    const lift=(k==="mortar"?99:70)*4*t*(1-t);
    const angle=k==="venom" ? t*$ : Math.atan2(s.to.y-s.from.y+396*(2*t-1),s.to.x-s.from.x);
    drawWeaponSprite(ctx,k==="venom"?icon:fx,s.x,s.y-lift,k==="venom"?35:54,null,angle);
  } else if (k==="blackhole") {
    const active=s.age>=s.flight;
    const diameter=active ? s.radius*(1.91+.18*Math.sin(s.age*14)) : 55;
    drawWeaponSprite(ctx,fx,s.x,s.y,diameter,null,s.age*7,active ? .72 : 1);
  } else if (k==="hive") {
    drawWeaponSprite(ctx,icon,s.x,s.y,55+4*Math.sin(s.age*30),null,0);
  } else if (k==="revolver") {
    drawWeaponSprite(ctx,"v6_bolt",s.x,s.y,s.guaranteedCrit?69:45,null,s.dir);
  } else {
    const size=k==="missile"?65:k==="drain"?34:k==="bug"?39:47+24*s.hot;
    drawWeaponSprite(ctx,fx,s.x,s.y,size,null,k==="bug" ? s.dir-2.8 : s.dir);
  }
};

/* === systems/v14-edge.js === */
"use strict";
// v14 重制：沿用原 ID、装备槽、伤害来源和超武。实体含蓄力器、弹片都由 shots 池托管。
// 范围击借用哈希槽 1，弹道扫描用槽 0，防止范围、法则等嵌套命中覆盖外层迭代。
Object.assign(WORKSHOP_CAST, {
  flail(run,wp,target,reach,hit,d,dir) {
    const c=d.edge, p=run.p;
    const s=spawnShot(run,hit,p.x,p.y,dir,0,c.width,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.from=qt(p);
    s.to=poolPoint(s,target);
    s.radius=c.radius*reach/d.range;
    s.span=Math.min(1,.94*wp.cool/(c.wind+c.flight+c.returnTime));
  },
  burst(run,wp,target,reach,hit,d) {
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),0,0,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.count=0;
    s.reach=reach;
    s.beat=Math.min(d.edge.beat,wp.cool*.84/d.edge.count);
  },
  pinball(run,wp,target,reach,hit,d) {
    const c=d.edge;
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),c.speed,9,1);
    s.workshop=d.style;
    s.count=0;
    s.basePower=s.power;
    // 首程必须够到锁定目标；小场地靠边无需等待，直接镜面反射。
    s.left=Math.max(c.wallRadius,Math.sqrt(M(wp,target))+32);
  },
  cluster(run,wp,target,reach,hit,d) {
    if (evolvedForm(wp)) return castEvolution(run,wp,target,reach,hit);
    const s=spawnShot(run,hit,wp.x,wp.y,O(wp,target),d.edge.speed,8,reach+92);
    s.workshop=d.style;
    s.reach=reach;
  },
  focus(run,wp,target,reach,hit,d,dir) {
    const c=d.edge,p=run.p;
    const s=spawnShot(run,hit,p.x,p.y,dir,0,0,1);
    s.workshop=d.style;
    s.sourceWeapon=wp;
    s.reach=reach;
    s.count=0;
    s.span=Math.min(1,.94*wp.cool/(c.charge+c.beat*(c.pulses-1)));
    s.next=s.span*c.charge;
    s.to=poolPoint(s,A(p,dir,reach));
    run.sound("armWind");
  }
});

function edgeFlail(run,s,dt,d) {
  const c=d.edge,t=s.age/s.span;
  Object.assign(s.from,qt(run.p));
  if (t<c.wind) {
    Object.assign(s,A(s.from,s.dir-(1-t/c.wind)*4.9,41));
    return;
  }
  if (t<c.wind+c.flight) {
    const f=smooth01((t-c.wind)/c.flight);
    const p=A(s.from,s.dir,41);
    s.x=p.x+(s.to.x-p.x)*f;
    s.y=p.y+(s.to.y-p.y)*f;
    return;
  }
  if (!s.returning) {
    s.returning=true;
    Object.assign(s,s.to);
    workshopBlast(run,s,s.radius,155);
    weaponFX(run,s,"rocket_sparks",s.radius*1.9,.26);
    run.sound("armorBreak");
    s.power*=c.returnFactor;
  }
  // 飞出去时只按落点破甲，绞回时整段扫掠，按实体去重。
  const u=smooth01((t-c.wind-c.flight)/c.returnTime), prev=qt(s);
  s.x=s.to.x+(s.from.x-s.to.x)*u;
  s.y=s.to.y+(s.from.y-s.to.y)*u;
  s.origin=s.from;
  workshopLine(run,prev,s,c.width,s,s.hits,65);
  if (u>=1) s.left=0;
}
function edgeBurst(run,s,dt,d) {
  const c=d.edge, wp=s.sourceWeapon;
  while (s.count<c.count && s.age+1e-8>=s.count*s.beat) {
    const f=Tt(run.foes,run.p,s.reach);
    if (!f) { s.left=0;break; }
    const b=spawnShot(run,s,wp.x,wp.y,O(wp,f),c.speed,6,s.reach+96);
    b.workshop="pulseRound";
    b.power=roundPart(s.power,c.count,s.count++);
    b.last=s.count===c.count;
    b.pierce=b.last ? Infinity : run.stats.pierce;
    b.radius=c.blast*s.reach/d.range;
    wp.recoil=1;
    if (s.count>1) run.sound("shot");
    if (b.last) s.left=0;
  }
}
function edgeRound(run,s,dt,d) {
  const prev=poolPoint(s,s), u=Math.min(s.left,dt*s.speed);
  Object.assign(s,A(s,s.dir,u));
  s.left-=u;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
    s.hits.add(f);
    J(run,f,s,s.last?58:14);
    if (s.last) {
      markStatus(run,f,"break",0,d.edge.armor,true,s.id);
      if (!s.pulsed) {
        s.pulsed=true;
        // 每轮只震一次；后排在贯穿线上吃尾弹全伤，不重复吃溅射。
        const origin=qt(f), end=A(s,s.dir,s.left);
        const wave={id:s.id,tier:s.tier,affix:s.affix,core:s.core,color:s.color,power:s.power*d.edge.splash,origin};
        weaponFX(run,f,"v8_wave",2*s.radius,.24);
        for (const g of foeCandidates(run,f,f,s.radius,1)) {
          if (!foeReady(g)||s.hits.has(g)||M(f,g)>(s.radius+g.r)**2||Nt(prev,end,g,s.r)) continue;
          J(run,g,wave,44);
          s.hits.add(g);
        }
      }
    }
    if (s.pierce--<=0) { s.left=0; break; }
  }
}
function edgeMarble(run,s,dt,d) {
  const c=d.edge;
  // 弹珠没有锁敌和自动转弯。撞到世界边缘按法线反射；空旷地走满行程则原路反弹。
  // 在每个折点分段扫掠，保留这一帧剩余路程，避免墙边穿透和高攻速漏段。
  let remaining=dt*c.speed;
  while (remaining>1e-8) {
    const x=Math.cos(s.dir),y=Math.sin(s.dir);
    s.x=W(s.x,s.r,run.w-s.r);
    s.y=W(s.y,s.r,run.h-s.r);
    const dx=Math.abs(x)<1e-9?Infinity:((x>0?run.w-s.r:s.r)-s.x)/x;
    const dy=Math.abs(y)<1e-9?Infinity:((y>0?run.h-s.r:s.r)-s.y)/y;
    const contact=Math.min(dx,dy,s.left);
    const u=Math.min(remaining,contact), prev=poolPoint(s,s);
    s.x+=x*u;
    s.y+=y*u;
    s.left-=u;
    remaining-=u;
    for (const f of foeCandidates(run,prev,s,s.r)) {
      if (!foeReady(f)||s.hits.has(f)||!Nt(prev,s,f,s.r)) continue;
      s.hits.add(f);
      J(run,f,s,26);
    }
    if (u+1e-8<contact) break;
    if (s.count>=c.bounces) { s.left=0;break; }
    const reflectX=dx<=contact+1e-8, reflectY=dy<=contact+1e-8;
    s.dir=reflectX||reflectY ? Math.atan2(reflectY?-y:y,reflectX?-x:x) : s.dir+Math.PI;
    s.hits.clear();
    s.resolved.clear();
    s.left=c.wallRadius;
    s.power=s.basePower*(1+c.bonus*++s.count);
    weaponFX(run,s,d.fx,54,.16);
  }
}
function edgeCluster(run,s,dt,d) {
  const prev=poolPoint(s,s), u=Math.min(s.left,dt*s.speed);
  Object.assign(s,A(s,s.dir,u));
  s.left-=u;
  let closest=null, min=Infinity;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f)||!Nt(prev,s,f,s.r)) continue;
    const dist=M(prev,f);
    if (dist<min) { closest=f; min=dist; }
  }
  if (!closest) return;
  J(run,closest,s,37);
  s.hits.add(closest);
  const c=d.edge, spread=c.reach*s.reach/d.range;
  // 锁定发生在箭体分裂时。每根小箭走直线，能被走位躲开，也能穿过新进场的目标。
  for (let i=0;i<c.split;i++) {
    const victim=Tt(run.foes,closest,spread,s.hits);
    if (victim) s.hits.add(victim);
    const dir=victim?O(closest,victim):s.dir+(i-(c.split-1)*.5)*c.fan;
    const b=spawnShot(run,s,closest.x,closest.y,dir,c.speed*.85,5,spread);
    b.workshop="clusterShard";
    b.power*=c.power;
    b.hits.add(closest);
    b.pierce=Infinity;
  }
  weaponFX(run,closest,"rocket_sparks",61,.18);
  s.left=0;
}
function edgeFocus(run,s,dt,d) {
  const c=d.edge;
  Object.assign(s,qt(run.p));
  Object.assign(s.to,A(s,s.dir,s.reach));
  while (s.count<c.pulses && s.age+1e-8>=s.next) {
    const width=c.width+c.widthStep*s.count;
    const beam={...s,power:s.power*(s.count+1)/2,origin:qt(s)};
    workshopLine(run,s,s.to,width,beam,null,8);
    weaponFX(run,s,d.fx,width*2.35,.135,{to:qt(s.to)});
    if (!s.count) run.sound("laser");
    if (++s.count===c.pulses) s.left=0;
    s.next+=s.span*c.beat;
  }
}
Object.assign(WORKSHOP_STEP,{
  flail:edgeFlail, burst:edgeBurst, pulseRound:edgeRound, pinball:edgeMarble,
  cluster:edgeCluster, clusterShard:edgeRound, focus:edgeFocus
});
Object.assign(WORKSHOP_DRAW_EXT,{
  flail(ctx,s,d) {
    // 原画是横向一条链和一只铁球。链节只按长度拉伸，球心与命中点对齐；
    // 两段都从同一张透明 PNG 采样，不把近身的球头挤扁或远端的球头拉长。
    const img=v[d.fx];
    if (!img) return;
    const h=49, split=img.width*.62, head=(img.width-split)*h/img.height;
    const length=Math.sqrt(M(s.from,s)), chain=length-head*.42;
    ctx.save();
    ctx.translate(s.from.x,s.from.y);
    ctx.rotate(O(s.from,s));
    if (chain>0) ctx.drawImage(img,0,0,split,img.height,0,-h*.55,chain,h);
    ctx.drawImage(img,split,0,img.width-split,img.height,length-head*.5,-h*.55,head,h);
    ctx.restore();
  },
  burst() {}, // 三连发计时器；每枚实体子弹单独绘制。
  pulseRound(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.last?64:41,null,s.dir);
  },
  pinball(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,26+4*s.count,null,s.age*12);
  },
  cluster(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,57,null,s.dir);
  },
  clusterShard(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,36,null,s.dir);
  },
  focus(ctx,s,d) {
    if (!s.count) {
      const t=W(s.age/s.next,0,1);
      beamSprite(ctx,s,s.to,d.fx,4+5*t,.4+.35*t);
      const muzzle=A(s,s.dir,35);
      drawWeaponSprite(ctx,d.fx,muzzle.x,muzzle.y,21+39*t,null,s.dir,.5+t*.5);
    }
  }
});;

/* === systems/v14-element.js === */
"use strict";
// 新武器共用工坊发射、命中、绘制和清场路径。下列注册表只保存行为，数值见 data/。
// 每只火环、骰子、轮盘和魔典都是独立的 shots 池对象。特效丢帧不改变战斗结果。
function ringStep(run,s,dt,d) {
  Object.assign(s,qt(run.p));
  while (s.count<d.beats && s.age+1e-8>=s.next) {
    const half=s.reach/(2*d.beats), spread=Math.max(half,d.band*s.reach/d.range);
    s.ring=half*(2*s.count+1);
    // 圈心随玩家走。内、中、外三次各自采样，擦过两道火边可受两次伤害。
    for (const f of foeCandidates(run,s,s,s.ring+spread,2)) {
      if (!foeReady(f) || Math.abs(Math.sqrt(M(s,f))-s.ring)>spread+f.r) continue;
      J(run,f,s,12);
      markStatus(run,f,"burn",s.power,d.burn,true,s.id);
    }
    s.next=++s.count*s.span/d.beats;
  }
  if (s.age+1e-8>=s.span) s.left=0;
}
function startDice(run,s,wp,target,d) {
  // 同一个局内随机源，幸运只改变所掷点数的分布，不单独重掷伤害。
  const skew=1+W(run.stats.luck*.01,-.35,.8);
  const face=1+Math.min(5,Math.floor(6*Math.pow(run.rng(),1/skew)));
  const count=Math.max(1,face-3), angle=s.dir;
  for (let i=0;i<count;i++) {
    const offset=(i-(count-1)/2)*18;
    const p=A(wp,angle+Math.PI*.5,offset);
    const die=i ? spawnShot(run,s,p.x,p.y,O(p,target),d.speed,7,s.left) : s;
    die.x=p.x; die.y=p.y; die.dir=O(p,target);
    die.workshop="dice"; die.face=face;
    die.speed=d.speed; die.left=s.reach+100;
    die.pierce=face<=2 ? Infinity : run.stats.pierce;
  }
}
function diceStep(run,s,dt,d) {
  if (s.face!==3 && s.face!==4) return travelRound(run,s,dt,d);
  const prev=qt(s), distance=Math.min(s.speed*dt,s.left);
  Object.assign(s,A(s,s.dir,distance));
  s.left-=distance;
  for (const f of foeCandidates(run,prev,s,s.r)) {
    if (!foeReady(f) || !Nt(prev,s,f,s.r)) continue;
    weaponFX(run,s,d.fx,72,.22,{angle:s.dir});
    weaponFX(run,s,"rocket_sparks",s.radius*2,.25);
    // 保留原弹的命中标记，整次爆破只能触发一次「折光」。
    workshopBlast(run,s,s.radius,112);
    s.left=0;
    break;
  }
}
function startRoulette(run,s,wp,target,d) {
  Object.assign(s,s.to);
  if (run.rouletteWave!==run.wave) {
    run.rouletteWave=run.wave;
    run.rouletteSpent=0;
  }
  // 幻影复制照常爆炸，但没有代替玩家扣钱的权利。
  wp.volleyIndex=(wp.volleyIndex||0)+1;
  s.ante=!wp.original && wp.volleyIndex%d.cycle===0 && run.balance>=1 && run.rouletteSpent<d.cap;
  s.span=Math.min(d.spin,s.span);
}
function rouletteStep(run,s,dt,d) {
  if (s.age+1e-8<s.span) return;
  // 只在落点结算时扣款，离场的弹体不扣；同一帧的多把武器共用限额。
  const paid=s.ante && run.balance>=1 && run.rouletteSpent<d.cap;
  if (paid) {
    run.balance--;
    run.rouletteSpent++;
    const won=run.rng()<d.jackpot;
    if (won) {
      s.power*=2;
      spawnDrop(run,"coin",s.x,s.y,d.prize,true);
      weaponFX(run,s,"v6_coin",58,.42,{lift:21});
      run.sound("chip");
    }
    spawnTick(run,s.x,s.y-38,won?"押 1 · 掉 "+d.prize:"押 1 · 未中",won?"#ffe08c":"#ffc9ae",.72);
  }
  workshopBlast(run,s,s.radius,136);
  weaponFX(run,s,d.fx,s.radius*2,.24,{angle:s.dir});
  weaponFX(run,s,"rocket_sparks",s.radius*1.76,.26);
  s.left=0;
}
// 试玩和正式局都只读本局的击败计数，读档后继续累计。
function startTome(run,s,wp,target,d) {
  s.target=target;
  Object.assign(s,qt(target));
  const souls=s.souls=W(run.progress.kills[s.id]||0,0,d.cap);
  s.power*=1+d.bonus*souls;
  s.bites=1+Math.floor(souls/10);
  s.next=.085;
}
function tomeStep(run,s,dt,d) {
  if (foeReady(s.target)) Object.assign(s,qt(s.target));
  while (s.count<s.bites && s.age+1e-8>=s.next) {
    // 追加吞咬只发生在最初的吞噬区附近，不无限往屏外跳。空咬不加层数。
    const f=s.count===0 && foeReady(s.target) ? s.target :
      Tt(foeCandidates(run,s,s,s.radius,2),s,s.radius,s.hits);
    if (!f) { s.left=0; return; }
    s.hits.add(f);
    const before=run.progress.kills[s.id]||0;
    const power=s.power;
    if (s.count) s.power*=.5;
    J(run,f,s,18);
    s.power=power;
    weaponFX(run,f,d.fx,s.count?54:84,.26,{angle:s.dir});
    const after=run.progress.kills[s.id]||0;
    if (after>before && after<=d.cap && after%10===0)
      spawnTick(run,f.x,f.y-33,"魔典伤害 +"+Math.round(100*d.bonus*after)+"%","#e4bcff",.72);
    s.target=null;
    s.count++;
    s.next+=.055;
  }
  if (s.count>=s.bites) s.left=0;
}
Object.assign(WORKSHOP_START,{dice:startDice, roulette:startRoulette, tome:startTome});
Object.assign(WORKSHOP_STEP,{ring:ringStep,dice:diceStep,roulette:rouletteStep,tome:tomeStep});
Object.assign(WORKSHOP_DRAW_EXT,{
  ring(ctx,s,d) {
    const wave=s.age*d.beats/s.span;
    drawWeaponSprite(ctx,d.fx,s.x,s.y,2.15*(s.ring||s.reach/(d.beats*2)),null,s.age*4,.72+.16*Math.cos(wave*$));
  },
  dice(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.face<3?39:s.face<5?48:32,null,s.dir+s.age*14);
  },
  roulette(ctx,s,d) {
    const t=W(s.age/s.span,0,1);
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*(1.14+t*.85),null,2.8*$*(2*t-t*t),s.ante ? .96 : .74);
    if (s.ante) drawWeaponSprite(ctx,"v6_coin",s.x,s.y,32,null,0,.91);
  },
  tome(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,53+26*s.souls/d.cap,null,-s.age*7,.91);
  }
});;

/* === systems/v14-summons.js === */
"use strict";

// 新部署物和黄蜂都挂在 shots 上，使用原有的对象池、移除、暂停和旋屏坐标管线。
// 连线的端点只是同一组浮标的位置，不产生额外索敌、伤害或状态。
function towerPosition(run,s,wp,target) {
  s.x=target.x; s.y=target.y;
  Y(run,s,12);
  s.origin=poolPoint(s,s);
  s.dir=O(run.p,s);
}
function buoyPosition(s,d,pass,t) {
  const offset=d.offset*s.reach/d.range;
  const shift=(t*2-1)*(pass%2?-1:1)*offset*.6;
  const a=Math.cos(s.dir), b=Math.sin(s.dir);
  s.from.x=s.x+a*shift-b*offset;
  s.from.y=s.y+b*shift+a*offset;
  s.to.x=s.x+a*shift+b*offset;
  s.to.y=s.y+b*shift-a*offset;
}
Object.assign(WORKSHOP_START, {
  buoy(run,s,wp,target,d) {
    towerPosition(run,s,wp,target);
    s.origin=undefined;
    buoyPosition(s,d,0,0);
  },
  guard(run,s) {
    s.x=run.p.x; s.y=run.p.y;
    s.origin=poolPoint(s,s);
    s.blocks=0;
    workshopBlast(run,s,s.reach,80);
    weaponFX(run,s,w[s.id].fx,s.reach*2,.24,{opacity:.58});
  },
  frosttower:towerPosition,
  emptower(run,s,wp,target) {
    towerPosition(run,s,wp,target);
    s.ring=0;
  },
  beehive(run,s,wp,target) {
    const a=O(run.p,target);
    Object.assign(s,Y(run,A(run.p,a,Math.min(111,Math.sqrt(M(target,run.p))*.46)),16));
    s.target=target;
  }
});

// 在两个逻辑帧之间也检查横扫的完整矩形；越过折返点时更换命中集，避免攻速太高漏扫。
function sweepBuoys(run,s,dt,d) {
  const at=W(s.age/s.span,0,1)*d.pulses;
  const width=d.width, offset=d.offset*s.reach/d.range;
  const cos=Math.cos(s.dir), sin=Math.sin(s.dir);
  while (s.count<d.pulses && s.count<at) {
    const end=Math.min(1,at-s.count);
    const low=Math.min(s.next,end), high=Math.max(s.next,end);
    const sign=s.count%2?-1:1;
    const mid=(low+high-1)*sign*offset*.6, half=(high-low)*offset*.6;
    buoyPosition(s,d,s.count,end);
    for (const f of foeCandidates(run,s,s,offset+width,2)) {
      if (!foeReady(f) || s.hits.has(f)) continue;
      const dx=f.x-s.x, dy=f.y-s.y;
      const side=Math.max(0,Math.abs(dx*sin-dy*cos)-offset);
      const along=Math.max(0,Math.abs(dx*cos+dy*sin-mid)-half);
      if (side*side+along*along>(f.r+width)**2) continue;
      s.hits.add(f);
      const power=s.power;
      s.power=roundPart(power*2,d.pulses,s.count);
      J(run,f,s,9);
      s.power=power;
    }
    if (end<1) {s.next=end; break;}
    s.next=0;
    s.count++;
    s.hits.clear();
  }
  if (s.count>=d.pulses) s.left=0;
}
function shieldPulse(run,s,dt,d) {
  // 盾不跟随角色；破掉两发就提前收束，剩下的敌弹按原规则推进。
  if (run.hostile.length) poolFilter(run,"hostile",b=>{
    if (s.blocks>=d.blocks || b.life<=0) return true;
    const x=s.x-b.x, y=s.y-b.y, vx=(b.vx||0)*dt, vy=(b.vy||0)*dt;
    const u=W((x*vx+y*vy)/(vx*vx+vy*vy||1),0,1);
    if ((x-u*vx)**2+(y-u*vy)**2>(s.radius+(b.r||0))**2) return true;
    ++s.blocks;
    weaponFX(run,b,d.fx,58,.2);
    run.sound("shieldBlock");
    return false;
  });
  if (s.blocks<d.blocks && s.age<s.span) return;
  workshopBlast(run,s,s.reach,136,1+d.bonus*s.blocks);
  weaponFX(run,s,d.fx,s.reach*2,.32);
  s.left=0;
}
function chillPulse(run,s,dt,d) {
  while (s.count<d.pulses && s.age+1e-8>=s.next) {
    const final=++s.count===d.pulses;
    const power=s.power;
    s.power=roundPart(2*power,d.pulses,s.count-1);
    for (const f of foeCandidates(run,s,s,s.radius,1)) {
      if (!foeReady(f) || M(s,f)>(s.radius+f.r)**2) continue;
      J(run,f,s,final?154:0);
      markStatus(run,f,"slow",0,d.chill,true,s.id);
    }
    s.power=power;
    weaponFX(run,s,d.fx,s.radius*2,.29,{opacity:.76});
    s.next=s.span*s.count/d.pulses;
  }
  if (s.age>=s.span) s.left=0;
}
function sweepEMP(run,s,dt,d) {
  const phase=W(s.age/s.span,0,1)*2;
  // 同一只怪可在外放、回收时各命中一次，回收时重新检查实际感电状态。
  while (s.count<2 && s.count<phase) {
    const returning=s.count===1, t=Math.min(1,phase-s.count);
    const ring=(returning?1-t:t)*s.radius;
    const min=Math.min(s.ring,ring), max=Math.max(s.ring,ring);
    for (const f of foeCandidates(run,s,s,max,1)) {
      if (!foeReady(f) || s.hits.has(f)) continue;
      const dist=Math.sqrt(M(s,f));
      if (dist>max+f.r || dist<min-f.r) continue;
      s.hits.add(f);
      const power=s.power;
      if (returning && f.shockTime>0) s.power*=1+d.bonus;
      J(run,f,s,returning?45:12);
      s.power=power;
      if (!returning) markStatus(run,f,"shock",0,d.shock,true,s.id);
    }
    s.ring=ring;
    if (t<1) break;
    s.count++;
    s.hits.clear();
  }
  if (s.count===2) s.left=0;
}
function launchBees(run,s,dt,d) {
  while (s.count<d.count && s.age+1e-8>=s.next) {
    const target=foeReady(s.target) && !(s.target.vanish>0)?s.target:Tt(run.foes,s,s.reach);
    if (target) {
      const bee=spawnShot(run,s,s.x,s.y,O(s,target),d.speed,6,s.reach*2.3);
      bee.workshop="warbee";
      bee.target=target;
      bee.reach=s.reach;
      bee.count=0; bee.index=s.count;
      bee.offset=s.count*$/d.count;
      bee.recover=0;
    }
    s.next=(++s.count)*s.span*.33/d.count;
  }
  if (s.age>=s.span) s.left=0;
}
function stingBee(run,s,dt,d) {
  s.left-=s.speed*dt;
  if (s.left<=0) return;
  if (!foeReady(s.target) || s.target.vanish>0) s.target=Tt(run.foes,s,s.reach);
  if (!s.target) {s.left=0;return;}
  // 先扑向目标。命中后绕到不同方位，稍作停顿，再各自二次突刺。
  s.recover=Math.max(0,s.recover-dt);
  const t=s.target, a=s.offset+s.age*5;
  const dist=s.recover>0?d.hover+t.r:0;
  const x=t.x+Math.cos(a)*dist, y=t.y+Math.sin(a)*dist;
  const dx=x-s.x, dy=y-s.y;
  s.dir=Math.atan2(dy,dx);
  const step=Math.min(1,dt*s.speed/(Math.hypot(dx,dy)||1));
  s.x+=dx*step; s.y+=dy*step;
  if (s.recover>0 || M(t,s)>(t.r+s.r)**2) return;
  const power=s.power;
  s.power=roundPart(power*3,d.count*d.stings,s.index+s.count*d.count);
  J(run,t,s,12);
  s.power=power;
  if (++s.count>=d.stings) s.left=0;
  else s.recover=.165;
}
Object.assign(WORKSHOP_STEP, {
  buoy:sweepBuoys,guard:shieldPulse,frosttower:chillPulse,emptower:sweepEMP,
  beehive:launchBees,warbee:stingBee,
});

// 仅使用已加载的独立原画；FX 和图标均按游戏世界坐标换算。
function drawDevice14(ctx,s,d) {
  drawWeaponSprite(ctx,d.art,s.x,s.y-8,50,null,0,.97);
}
Object.assign(WORKSHOP_DRAW_EXT, {
  buoy(ctx,s,d) {
    beamSprite(ctx,s.from,s.to,d.fx,d.width*2.2,.94);
    for (const p of [s.from,s.to]) drawWeaponSprite(ctx,d.art,p.x,p.y-5,46,null,0);
  },
  guard(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*2,s.radius*2,0,s.blocks ? .58 : .81);
    drawWeaponSprite(ctx,d.art,s.x,s.y+36,40,null,0,.9);
  },
  frosttower(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,s.radius*2,s.radius*2,s.age*.3,.42);
    drawDevice14(ctx,s,d);
  },
  emptower(ctx,s,d) {
    const diam=Math.max(12,s.ring*2);
    drawWeaponSprite(ctx,d.fx,s.x,s.y,diam,diam,s.age*1.75,.89);
    drawDevice14(ctx,s,d);
  },
  beehive:drawDevice14,
  warbee(ctx,s,d) {
    drawWeaponSprite(ctx,d.fx,s.x,s.y,32,null,s.dir,.95);
  }
});;

/* === systems/deep-foes.js === */
"use strict";
const THREAT_LABELS = {
  lob:"抛射爆弹", frost:"冰地", ember:"余火", whirlpool:"漩涡",
  firePot:"燃烧弹", shellShock:"震地", sporePot:"毒液", iceSpike:"冰柱",
  bellCore:"内圈震击", bellRim:"外圈震击", springJet:"连环水柱", thunderFork:"落雷", seedFlame:"自爆火坑",
};
// 延迟攻击只记录快照，敌人死亡归池也不会串名
function placeThreat(run,source,kind,point) {
  const d=THREAT_ZONES[kind], z=poolTake(run,"zones");
  z.kind=kind;
  z.x=point.x; z.y=point.y;
  z.r=d.radius;
  z.time=d.lead+d.life;
  z.age=0; z.from=qt(source); z.next=d.lead;
  z.damage=source.damage*d.scale;
  z.hitSource=source.hitSource || source.name;
  run.zones.push(Y(run,z,z.r*.5));
  return z;
}
function updateThreat(run,z,dt) {
  const d=THREAT_ZONES[z.kind], p=run.p;
  z.age+=dt;
  z.time-=dt;
  if(z.age+1e-8<d.lead) return;
  const distance2=M(p,z);
  const inside=distance2<=(z.r+p.r*.25)**2 && (!d.inner || distance2>=d.inner**2);
  if(!z.landed) {
    z.landed=true;
    weaponFX(run,z,z.kind==="ember"?"v4_fire":d.fx,z.r*2,.33);
    shake(run,1.4,z);
  }
  if(inside && p.dash<=0) {
    if(d.pull) {
      const dist=Math.sqrt(M(p,z))||1, n=Math.min(1,d.pull*dt/dist);
      p.x+=(z.x-p.x)*n; p.y+=(z.y-p.y)*n; Y(run,p,36);
    }
    if(d.slow && !run.noSlow && p.inv<=0) {p.chillUntil=run.elapsed+.28;p.chill=d.slow;}
  }
  if(z.age+1e-8<z.next)return;
  z.next+=.96;
  if(inside) {
    const before=p.hp;
    run.hurt(z.damage,z.hitSource,THREAT_LABELS[z.kind]);
    if(d.ignite && p.hp<before && p.hp>0) {
      p.burning=d.ignite;
      p.burnSource=z.hitSource;
      p.burnAt=run.elapsed+.86;
    }
  }
}
function drawThreat(ctx,z) {
  const d=THREAT_ZONES[z.kind], t=Math.min(1,z.age/d.lead),size=z.r*2.13;
  if(t<1) {
    if(d.missile) {
      const x=z.from.x+(z.x-z.from.x)*t, y=z.from.y+(z.y-z.from.y)*t-145*Math.sin(Math.PI*t);
      drawWeaponSprite(ctx,d.missile,x,y,58,35,O(z.from,z)+t*1.7);
    }
    drawWeaponSprite(ctx,d.fx,z.x,z.y,32+20*t,null,t*3,.78);
  } else {
    drawWeaponSprite(ctx,d.fx,z.x,z.y,size,size,z.age*1.72,Math.min(.85,z.time*2));
    if(z.kind==="sporePot")drawWeaponSprite(ctx,"poison_bubble",z.x,z.y-10,91,null,z.age*.54,.81);
  }
}
function subscribeDeepFoes(bus) {
  subscribeTideFoes(bus);
  bus.on("onSpawn",({foe})=>{
    if(!foe.move)return;
    foe.side=foe.lifeId%2?1:-1;
    foe.attack=.88;
    foe.skill=2.05;
  });
  bus.on("onKill",({run,foe})=>{
    if(foe.move==="ember" && run.phase==="fight") placeThreat(run,foe,foe.zone,foe);
  });
}
// 同帧击杀的尸体尚未归池。先扣除全部预告，再按活体总数与该种上限同时留位。
function reinforcementRoom(run,id) {
  let room=run.waveCfg.cap-run.warnings.length;
  let own=FOE_DEBUT.get(id)?.[2] ?? Infinity;
  for (const f of run.foes) if (f.hp>0) {
    room--;
    if (f.id===id) own--;
  }
  if (own!==Infinity) for (const w of run.warnings) if (w.id===id) own--;
  return Math.max(0,Math.min(room,own));
}
function hatchShoal(run,f,id,n) {
  const room=reinforcementRoom(run,id);
  for(let i=0;i<Math.min(room,n);i++)B(run,id,A(f,f.age+i*$ / n,78));
  if(room>0) weaponFX(run,f,"v4_splash",f.r*4,.42);
}
function shoalVolley(run,f,heading,count,gap,speed) {
  ot(run,f,heading,count,gap,speed);
  for(let j=run.hostile.length-count;j<run.hostile.length;j++) run.hostile[j].deep=true;
}
const TRENCH_MOVES={
  feint(run,f,dir,dist,dt) {
    if(f.attack<=0 && dist<120) { f.attack=f.interval;f.cut=.72;f.heading=dir;f.side*=-1; }
    if(f.cut>0) {f.cut-=dt;return [f.heading+f.side*.27,f.speed*1.52];}
    if(f.attack>1.2)return [dir+f.side*2.35,f.speed];
    return [dir+Math.sin(f.age*5)*.65,f.speed];
  },
  artillery(run,f,dir,dist) {
    if(dist<470 && f.attack<=0) {
      placeThreat(run,f,f.zone,run.p);
      f.attack=f.interval;
      run.sound("mortarWind");
    }
    return [dir,dist<170 ? -f.speed*.68 : dist>330 ? f.speed : 0];
  },
  blink(run,f,dir,dist,dt) {
    if(f.vanish>0) {
      f.vanish-=dt;
      if(f.vanish<=0) {
        f.x=f.blinkTo.x;
        f.y=f.blinkTo.y;
        f.blinkTo=null;
        f.attack=f.interval;
        f.reveal=.28;
        weaponFX(run,f,"v6_whirl",97,.27);
      }
      return [dir,0];
    }
    if(f.reveal>0){ f.reveal-=dt; return [dir,0]; }
    if(f.attack<=0 && dist<355) {
      f.vanish=f.windup;
      // 与螳螂虾一致，在预告时就结算位移减益，现身时直接使用锁定点。
      const p=Y(run,A(run.p,dir+f.side*.66,50),30), rate=f.moveRate??1;
      f.blinkTo={x:f.x+(p.x-f.x)*rate, y:f.y+(p.y-f.y)*rate};
      run.sound("chargeWind");
      return [dir,0];
    }
    return [dir,f.speed];
  },
  incubate(run,f,dir,dist) {
    if(f.attack<=0){hatchShoal(run,f,f.spawn,f.count);f.attack=f.interval;}
    return [dir, dist<150?-f.speed*.7:dist<245?0:f.speed];
  },
  ember(run,f,dir,dist) {
    if(f.attack<=0 && dist<210) {placeThreat(run,f,f.zone,run.p);f.attack=f.interval;}
    return [dir+Math.sin(f.age*2)*.36,f.speed];
  },
  overdrive(run,f,dir,dist) {
    if(f.skill<=0) {
      for(const g of run.foes)if(foeReady(g) && !g.boss && !g.elite && g.move!=="overdrive" && M(f,g)<f.reach**2)
        g.boostUntil=run.elapsed+.36;
      f.skill=.24;
    }
    if(f.attack<=0 && dist<425) {
      f.side*=-1;
      shoalVolley(run,f,dir+.25*f.side,4,.32,166);
      f.attack=f.interval;
    }
    return [dir+(dist<220?1.73:.32)*f.side, f.speed];
  },
  typhoon(run,f,dir,dist) {
    if(f.attack<=0 && dist<550) {
      placeThreat(run,f,f.zone,run.p);
      if(f.hp<f.max*.5)placeThreat(run,f,f.zone,A(run.p,dir,174));
      f.attack=f.interval;
    }
    if(f.skill<=0) {shoalVolley(run,f,dir,5,.31,154);f.skill=2.97;}
    return [dir+f.side*(dist<242?1.54:.12), f.speed];
  },
  devour(run,f,dir) {
    const phase=phaseForHealth(f);
    if(phase!==f.phase) {
      f.phase=phase;f.skill=.61;
      run.talk.say("enrage",run.elapsed);
      run.sound("warn");
      hatchShoal(run,f,"swift",phase+1);
    }
    if(f.attack<=0) {
      shoalVolley(run,f,dir,3+phase*2,.245,144+phase*10);
      f.attack=2.38-phase*.28;
    }
    if(f.skill<=0) {
      placeThreat(run,f,"ember",run.p);
      if(phase>1)placeThreat(run,f,"frost",A(run.p,dir+1.48,143));
      if(phase>2)placeThreat(run,f,"whirlpool",A(run.p,dir-1.48,143));
      f.skill=f.interval-phase*.39;
    }
    return [dir,f.speed*(.78+phase*.21)];
  }
};
function drawTrenchSignal(ctx,run,f) {
  if(f.move==="tideMend" && f.freeze<=0 && !(f.stunUntil>run.elapsed))
    drawWeaponSprite(ctx,"v4_heal",f.x,f.y,2*f.reach,2*f.reach,f.age*.35,.21);
  if(f.rushLeft>0)tideLine(ctx,f,f.heading+Math.PI,92,25,.84,null,"v4_trail");
  if(f.blinkTo)drawWeaponSprite(ctx,"v6_whirl",f.blinkTo.x,f.blinkTo.y,96,96,f.age*5,.9);
  if(f.boostUntil>run.elapsed)drawWeaponSprite(ctx,"v4_shock",f.x+f.r,f.y-f.r,24,null,f.age*2,.91);
  if(f.move==="overdrive")drawWeaponSprite(ctx,"v4_shock",f.x,f.y,f.reach*2,null,f.age*.9,.22);
};

/* === systems/v9-foes.js === */
"use strict";
// 复用出场信号、分桶弹幕、落区和角色受伤入口。计时器位于池化怪物上，退场即停止蓄力。
// 炮弹一旦抛出，落地由 zones 独立结算，不再持有施法者。
function subscribeTideFoes(bus) {
  bus.on("onSpawn",({foe:f})=>{
    if (f.barrier) f.shield=Math.ceil(f.max*f.barrier);
    if (f.move==="tideBurst") f.touchAt=Infinity;
  });
  bus.on("onKill",({run,foe:f})=>{
    if(f.move==="tideBurst" && run.phase==="fight")
      tideHatch(run,f,"mini",2,46);
  });
}
function tideHatch(run,f,id,count,radius) {
  const room=reinforcementRoom(run,id);
  for(let i=0;i<Math.min(room,count);i++)
    B(run,id,A(f,f.age+i*$ / count,radius));
}
function tideVisible(run,f,distance) {
  return distance <= f.reach && Math.abs(f.x-run.camera.x)<run.viewW/2-7 &&
    Math.abs(f.y-run.camera.y)<run.viewH/2-7;
}
function tideCast(run,f,dir,delay,sound="chargeWind") {
  f.heading=dir;
  f.cast=f.castSpan=delay;
  run.sound(sound);
}
function tideDone(f,dt) {
  f.cast=f.cast<=dt+1e-8?0:f.cast-dt;
  return !f.cast;
}
function tideKeep(run,f,dir,dist,range) {
  return [dir,dist>range || !tideVisible(run,f,dist) ? f.speed : dist<range*.48 ? -f.speed*.64 : 0];
}
// 起点、方向和角速度与预警共用。使用到有限射段的最近距离，不会击中延长线上的玩家。
function tideLaserContact(run,f) {
  if(f.laserHit || run.p.inv>0 || run.p.dash>0) return;
  const dx=run.p.x-f.x,dy=run.p.y-f.y;
  for(let j=0;j<f.beams;j++) {
    const angle=f.heading+j*$/f.beams;
    const c=Math.cos(angle),s=Math.sin(angle),proj=W(dx*c+dy*s,0,f.reach);
    if((dx-c*proj)**2+(dy-s*proj)**2>(run.p.r+6)**2)continue;
    f.laserHit=true;
    run.hurt(f.damage*(f.boss?.84:1),f.hitSource || f.name,f.turn===0?"十字激光":"激光扫射");
    weaponFX(run,run.p,"v8_impact",65,.22);
    return;
  }
}
function tideSweep(run,f,dir,dist,dt) {
  if(f.cast>0) {
    if(tideDone(f,dt)){
      f.laser=f.sweep;
      f.laserHit=false;
      run.sound("warn");
    }
    return [f.heading,0];
  }
  if(f.laser>0) {
    f.heading+=f.turn*Math.min(f.laser,dt)/f.sweep;
    f.laser=Math.max(0,f.laser-dt);
    tideLaserContact(run,f);
    if(!f.laser) f.skill=f.interval;
    return [f.heading,0];
  }
  if(f.skill<=0 && tideVisible(run,f,dist)) {
    f.side*=-1;
    f.beams=f.boss?4:run.danger>=7?2:1;
    f.turn=f.boss && f.phase===2 ? 0 : f.arc*f.side;
    tideCast(run,f,dir-f.turn*.5,f.windup,"sweepWind");
    return [f.heading,0];
  }
  return tideKeep(run,f,dir,dist,f.boss?265:248);
}
function tideRush(run,f,dir,dist,dt) {
  if(f.cast>0) {
    if(tideDone(f,dt)){
      f.rushLeft=f.rushTime;
      if(f.move==="tideBlink")f.touchAt=run.elapsed+1e-6;
    }
    return [f.heading,0];
  }
  if(f.rushLeft>0) {
    // 移速、攻速减益分开计。不能因为攻速减半而让冲刺距离翻倍。
    const realDt=dt/(f.attackRate||1);
    const speed=f.rushSpeed*(f.moveRate??1)*Math.min(1,f.rushLeft/realDt);
    f.rushLeft=Math.max(0,f.rushLeft-realDt);
    if(!f.rushLeft)f.attack=f.returnRush?.10:f.interval;
    return [f.heading,speed];
  }
  const blink=f.move==="tideBlink";
  if(blink && f.vanish>0) {
    f.vanish=Math.max(0,f.vanish-dt);
    if(!f.vanish) {
      f.x=f.blinkTo.x; f.y=f.blinkTo.y; f.blinkTo=null;
      f.touchAt=Infinity;
      weaponFX(run,f,"v6_whirl",99,.3);
      tideCast(run,f,O(f,run.p),.45);
    }
    return [dir,0];
  }
  if(f.attack<=0) {
    if(!tideVisible(run,f,dist)) {
      if(f.returnRush){ f.returnRush=false; f.attack=f.interval; }
      return [dir,f.speed];
    }
    if(blink) {
      f.vanish=f.windup;
      const pos=Y(run,A(run.p,dir+f.side*.86,130),f.r+15);
      const rate=f.moveRate??1;
      f.blinkTo={x:f.x+(pos.x-f.x)*rate,y:f.y+(pos.y-f.y)*rate};
      f.side*=-1;
      run.sound("chargeWind");
    } else {
      tideCast(run,f,dir,f.returnRush?.60:f.windup);
      f.returnRush=run.danger>=7 && !f.returnRush;
    }
    return [dir,0];
  }
  return [dir,f.returnRush ? 0 : f.speed];
}
Object.assign(TRENCH_MOVES,{
  tideFan(run,f,dir,dist,dt){
    if(f.cast>0) {
      if(tideDone(f,dt)){
        const count=f.burst+(run.danger>=6?2:0);
        shoalVolley(run,f,f.heading,count,f.gap,155);
        f.followUp=.32;
      }
      return [f.heading,0];
    }
    if(f.followUp>0) {
      f.followUp=Math.max(0,f.followUp-dt);
      if(!f.followUp) {
        shoalVolley(run,f,f.heading,f.burst-1+(run.danger>=6?2:0),f.gap,172);
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,265);
  },
  tideSight(run,f,dir,dist,dt){
    if(f.cast>0) {
      if(tideDone(f,dt)) {
        const n=run.danger>=6?3:1;
        ot(run,f,f.heading,n,f.gap,546);
        for(let i=run.hostile.length-n;i<run.hostile.length;i++) {
          const shot=run.hostile[i];
          shot.sniper=true;shot.r=7.5;shot.life=(f.reach-f.r*.8)/(546*(f.attackRate||1));
        }
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      tideCast(run,f,dir,f.windup,"snipeWind");
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,388);
  },
  tideLob(run,f,dir,dist,dt){
    if(f.followUp>0) {
      f.followUp=Math.max(0,f.followUp-dt);
      if(!f.followUp)placeThreat(run,f,f.zone,A(run.p,dir+f.side*Math.PI*.5,100));
    } else if(f.attack<=0 && tideVisible(run,f,dist)) {
      placeThreat(run,f,f.zone,run.p);
      if(run.danger>=6)f.followUp=.36;
      f.side*=-1; f.attack=f.interval;
      run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,319);
  },
  tideSweep,
  tidePlate(run,f,dir,dist,dt) {
    if(f.cast>0){tideDone(f,dt);return [dir,0];}
    if(f.attack<=0 && dist<f.reach) {
      tideCast(run,f,dir,f.windup);
      placeThreat(run,f,"shellShock",f);
      f.attack=f.interval;
      return [dir,0];
    }
    return [dir,f.speed];
  },
  tideRush,
  tideBlink:tideRush,
  tideMend(run,f,dir,dist) {
    if(f.attack<=0) {
      let n=0;
      for(const other of run.foes){
        if(!foeReady(other) || other.boss || other.elite || other.move===f.move || M(f,other)>f.reach**2)continue;
        other.hp=Math.min(other.max,other.hp+Math.ceil(other.max*f.healRate));
        other.shield=Math.max(other.shield||0,Math.ceil(other.max*f.giftRate));
        other.rushUntil=Math.max(other.rushUntil||0,run.elapsed+1.8);
        run.effect("foeMend",other,{radius:other.r,life:.56});
        n++;
      }
      if(n)weaponFX(run,f,"v4_heal",f.reach*1.6,.37);
      f.attack=n?f.interval:.6;
    }
    return tideKeep(run,f,dir,dist,194);
  },
  tideBurst(run,f,dir,dist,dt) {
    if(f.fuse>0){
      f.fuse=Math.max(0,f.fuse-dt);
      if(!f.fuse){
        f.hp=0;
        run.effect("pop",f,{id:f.id,dir,grade:1,radius:f.r,life:.34});
        weaponFX(run,f,"v8_burst",196,.35);
        shoalVolley(run,f,dir+Math.PI/6,6,$/6,137);
        if(dist<95+run.p.r)run.hurt(f.damage,f.hitSource || f.name,"自爆");
      }
      return [dir,0];
    }
    if(dist<=f.reach) {f.fuse=f.windup;run.sound("chargeWind");return [dir,0];}
    return [dir,f.speed];
  },
  tideNest(run,f,dir,dist,dt) {
    if(f.cast>0) {
      if(tideDone(f,dt)){
        tideHatch(run,f,"swift",1,76);
        tideHatch(run,f,"mini",1,-76);
        if(run.danger>=7)tideHatch(run,f,"v9_fan",1,142);
        weaponFX(run,f,"v4_splash",110,.44);
        f.attack=f.interval;
      }
      return [dir,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return tideKeep(run,f,dir,dist,246);
  },
  tideKing(run,f,dir,dist,dt) {
    const phase=phaseForHealth(f);
    if(phase>f.phase) {
      f.phase=phase; f.skill=.58;
      f.cast=f.laser=0;
      run.talk.say("enrage",run.elapsed);run.sound("warn");
      spawnTick(run,f.x,f.y-f.r-16,phase===2?"十字封锁":"护卫集结","#ffe59c",1.15);
      if(phase===3)f.guardIn=0;
    }
    if(phase===3 && (f.guardIn-=dt)<=0) {
      tideHatch(run,f,"v9_bulwark",run.danger>=9?3:2,127);
      f.guardIn=9.6;
    }
    if(f.attack<=0) {
      const burst=8+phase*2+(run.danger>=9?3:0);
      shoalVolley(run,f,f.age*.66,burst,$/burst,107+phase*13);
      f.attack=2.62-phase*.32;
    }
    return phase===1 ? [dir,f.speed*.88] : tideSweep(run,f,dir,dist,dt);
  }
});
function tideLine(ctx,f,angle,reach,height,opacity,view,sprite="v4_aim"){
  // 高度按 CSS 像素兜底，长轴始终为游戏内实际射程。HUD 沿相同向量避让。
  const dx = Math.cos(angle)*reach, dy = Math.sin(angle)*reach;
  if (view) {
    const min = sprite === "v8_laser" ? 9 : opacity < .5 ? 4 : 6;
    height = Math.max(height, min/view.frame.scale);
    // 实弹激光的两层贴图共用同一直线，HUD 只需采样一次。
    const lines = view.dangerLines, i = lines.length - 4;
    if (i < 0 || lines[i]!==f.x || lines[i+1]!==f.y || lines[i+2]!==dx || lines[i+3]!==dy)
      lines.push(f.x, f.y, dx, dy);
  }
  drawWeaponSprite(ctx,sprite,f.x+dx*.5,f.y+dy*.5,reach,height,angle,opacity);
}
// 警告和攻击均用同一组向量。危险线与粒子只合成项目现有透明素材。
function drawTideFoe(ctx,run,f,view) {
  if(!(f.laser>0 || f.cast>0))return;
  const t=1-f.cast/f.castSpan;
  switch(f.move) {
    case "clockBeam":
    case "solarWheel":
    case "tideKing":
    case "tideSweep":
      for(let j=0;j<f.beams;j++) {
        const angle=f.heading+j*$/f.beams;
        if(f.cast>0){
          tideLine(ctx,f,angle,f.reach,10,.7+.28*t,view);
          if(f.turn) {
            tideLine(ctx,f,angle+f.turn,f.reach,7,.35,view);
            tideLine(ctx,f,angle+f.turn*t,f.reach,5,.49,view);
          }
        } else {
          const on=f.freeze<=0 && !(f.stunUntil>run.elapsed);
          tideLine(ctx,f,angle,f.reach,17,on?.94:.3,view);
          tideLine(ctx,f,angle,f.reach,25,on?.94:.22,view,"v8_laser");
        }
      }
      break;
    case "tideSight":
    case "tideFan":{
      const count=f.move==="tideSight"?(run.danger>=6?3:1):f.burst+(run.danger>=6?2:0);
      for(let i=0;i<count;i++)
        tideLine(ctx,f,f.heading+(i-(count-1)*.5)*f.gap,f.move==="tideFan"?153:f.reach,7,.68+.3*t,view);
      break;
    }
    case "tideRush":
    case "tideBlink":
      tideLine(ctx,f,f.heading,f.rushTime*f.rushSpeed*(f.moveRate??1),15,.62+.36*t,view);break;
    case "tideNest":
      drawWeaponSprite(ctx,"v6_whirl",f.x,f.y,98+38*t,null,f.age*3,.78);break;
  }
};

/* === systems/v12-foes.js === */
"use strict";
// 试炼窗口只有一轮，具名对手使用空出来的另一轮。预告和实战查同一张表，
// 不掷新随机数，不改变第 20 波胜负条件或无尽原有的整五、整十波遭遇。
function shoalEncounter(danger,wave,trials) {
  if(wave>CLEAR_WAVE) {
    if((wave-CLEAR_WAVE)%5!==3)return null;
    const pool=V12_NAMED.filter(id=>_t[id].minDanger<=danger);
    return pool.length ? pool[Math.floor((wave-CLEAR_WAVE)/5)%pool.length] : null;
  }
  for(const id of V12_NAMED){
    const d=_t[id];
    if(d.minDanger<=danger && d.windows.includes(wave) &&
      wave===d.windows.find(n=>!trials.some(t=>t.wave===n)))return id;
  }
  return null;
}
function subscribeShoal(bus) {
  bus.on("onHit",({run,foe:f,damage,hit})=>{
    // 仅实伤直击可触发，不再调玩家攻击函数。先给锁定线，击杀/破甲/控制可避免反击。
    if(!f.reflect || !foeReady(f) || damage<=0 || !hit || hit.replay || f.breakTime>0 ||
      f.cast>0 || f.freeze>0 || f.stunUntil>run.elapsed || f.reflectAt>run.elapsed ||
      !tideVisible(run,f,Math.sqrt(M(f,run.p))))return;
    f.reflectPower=Math.min(f.damage,damage*f.reflect*((run.enemyTuning?.damage ?? 100)/100));
    f.reflectAt=run.elapsed+f.interval;
    aimVolley(run,f,O(f,run.p),1,0,f.windup,f.reach);
    weaponFX(run,f,"v8_reflect",f.r*4,.32);
  });
  bus.on("onKill",({run,foe:f})=>{
    if(run.phase!=="fight")return;
    if(f.deathZone)placeThreat(run,f,f.deathZone,f);
    if(f.deathSpawn)tideHatch(run,f,f.deathSpawn,1,40);
  });
}
// 预告与实弹调用同一组射线。左右钳会从独立发射点向锁定的交点收束。
function aimVolley(run,f,dir,n,gap,delay,length=143,focus=null){
  f.lines=n; f.spacing=gap; f.lineLength=length; f.focus=focus;
  tideCast(run,f,dir,delay);
}
function volleyRays(f,fn) {
  for(let i=0;i<f.lines;i++){
    const src=f.focus?A(f,f.heading+Math.PI/2,i?f.span:-f.span):f;
    const a=f.focus?O(src,f.focus):f.heading+(i-(f.lines-1)/2)*f.spacing;
    fn(src,a);
  }
}
function fireVolley(run,f,speed,multiplier=1){
  volleyRays(f,(src,a)=>{
    ot(run,f,a,1,0,speed);
    const bullet=run.hostile.at(-1);
    bullet.x+=src.x-f.x; bullet.y+=src.y-f.y; bullet.deep=true;
    bullet.damage*=multiplier;
  });
  f.lines=0;f.focus=null;
}
function shoalRush(run,f,dir,dist,dt){
  if(f.cast>0){
    if(tideDone(f,dt)){
      f.rushLeft=f.rushTime;
      f.spines=0;
    }
    return [f.heading,0];
  }
  if(f.rushLeft>0){
    const delta=dt/(f.attackRate||1);
    const speed=f.rushSpeed*(f.moveRate??1)*Math.min(1,f.rushLeft/delta);
    f.rushLeft=Math.max(0,f.rushLeft-delta);
    if(f.move==="wheelRush" && f.rushTime-f.rushLeft >= (f.spines+.5)*f.rushTime/3 && f.spines<3) {
      f.spines++;
      shoalVolley(run,f,f.heading,2,Math.PI,154);
    }
    return [f.heading,speed];
  }
  if(f.charging) {
    f.charging=false;
    if(f.move==="stingDash")placeThreat(run,f,"sporePot",f);
    if(f.move==="knightLeap" && !f.turned){
      f.turned=f.charging=true;
      const cross=(run.p.y-f.y)*Math.cos(f.heading)-(run.p.x-f.x)*Math.sin(f.heading);
      tideCast(run,f,f.heading+(cross>=0?1:-1)*Math.PI/2,.59);
      return [f.heading,0];
    }
    f.attack=f.interval;
  }
  if(f.attack<=0 && tideVisible(run,f,dist)) {
    f.side*=-1;f.turned=false;f.charging=true;
    tideCast(run,f,dir+f.side*(f.angle??0),f.windup);
    return [f.heading,0];
  }
  if(f.move==="skateCut" && f.attack>f.interval-.49)return [dir+f.side*1.98,f.speed];
  return [dir,f.speed];
}
function shoalBlink(run,f,dir,dist,dt){
  if(f.cast>0){
    if(tideDone(f,dt))fireVolley(run,f,179);
    return [f.heading,0];
  }
  if(f.vanish>0){
    f.vanish=Math.max(0,f.vanish-dt);
    if(!f.vanish){
      f.x=f.blinkTo.x;f.y=f.blinkTo.y;f.blinkTo=null;
      f.touchAt=run.elapsed+.42;f.attack=f.interval;
      weaponFX(run,f,"v6_whirl",101,.26);
      if(f.move==="cloakFan")aimVolley(run,f,O(f,run.p),5,f.gap,.58,176);
    }
    return [dir,0];
  }
  if(f.attack<=0 && tideVisible(run,f,dist)){
    if(f.move==="ghostWell")placeThreat(run,f,"whirlpool",f);
    f.vanish=f.windup;
    const p=Y(run,A(run.p,dir+f.side*.96,127),f.r+12),rate=f.moveRate??1;
    f.blinkTo={x:f.x+(p.x-f.x)*rate,y:f.y+(p.y-f.y)*rate};
    f.side*=-1;run.sound("chargeWind");
    return [dir,0];
  }
  return [dir,f.speed];
}
function shoalFriends(run,f){
  // 只在实际光环脉冲时查邻域。队友可能在本帧前半段移动/瞬移，不能复用上一脉冲的桶。
  invalidateFoeGrid(run);
  let weakest=null,buffed=0;
  for(const other of foeCandidates(run,f,f,f.reach,3)){
    if(!foeReady(other)||other===f||other.elite||other.boss||other.id===f.id||M(f,other)>f.reach**2)continue;
    if(f.giftRate){
      if(!other.shield && (!weakest||other.hp/other.max<weakest.hp/weakest.max))weakest=other;
      continue;
    }
    if(f.healRate){
      if(other.hp>=other.max && !(other.venomTime>0||other.burnTime>0))continue;
      other.venomTime=other.burnTime=0;
      other.hp=Math.min(other.max,other.hp+Math.ceil(other.max*f.healRate));
      run.effect("foeMend",other,{radius:other.r,life:.53});
    } else {
      other.rushUntil=Math.max(other.rushUntil||0,run.elapsed+2);
      other.boostUntil=Math.max(other.boostUntil||0,run.elapsed+2);
    }
    buffed++;
  }
  if(weakest){
    weakest.shield=Math.ceil(weakest.max*f.giftRate);
    weaponFX(run,weakest,"v4_shield",weakest.r*4,.34);buffed++;
  }
  if(buffed)weaponFX(run,f,f.healRate?"v4_heal":f.giftRate?"v4_shield":"v4_haste",f.reach*1.9,.4);
  return buffed;
}
function shoalSupport(run,f,dir,dist){
  if(f.attack<=0)f.attack=shoalFriends(run,f)?f.interval:.58;
  return tideKeep(run,f,dir,dist,186);
}
// 先快照锁定点，再依次投放；各段都有独立的完整落点提示，不会跟踪玩家。
function shoalGround(run,f,dir,dist,dt){
  if(f.chain>0){
    f.delay-=dt;
    if(f.delay<=0){
      if(f.move==="forkStorm"){
        for(const side of [-1,1])placeThreat(run,f,"thunderFork",A(f.ground,f.heading+side*.94,126));
      } else placeThreat(run,f,"springJet",A(f.ground,f.heading,(f.burst-f.chain)*103));
      f.delay=.4; f.chain--;
      if(!f.chain)f.ground=null;
    }
  }else if(f.attack<=0 && tideVisible(run,f,dist)){
    f.attack=f.interval;f.heading=dir;run.sound("mortarWind");
    if(f.move==="iceWall"){
      for(let i=-1;i<=1;i++)placeThreat(run,f,"iceSpike",A(run.p,dir+Math.PI/2,i*113));
    }else{
      f.ground=qt(run.p);
      const storm=f.move==="forkStorm";
      placeThreat(run,f,storm?"thunderFork":"springJet",f.ground);
      f.chain=storm?1:f.burst-1;f.delay=storm?.65:.4;
    }
  }
  return tideKeep(run,f,dir,dist,263);
}
function shoalBeam(run,f,dir,dist,dt) {
  if(f.cast>0){
    if(tideDone(f,dt)){f.laser=f.sweep;f.laserHit=false;run.sound("warn");}
    return [f.heading,0];
  }
  if(f.laser>0){
    f.laser=Math.max(0,f.laser-dt);
    const t=1-f.laser/f.sweep;
    const progress=f.boss?t:Math.min(1,t/.42,(1-t)/.42);
    f.heading=f.startAngle+f.turn*progress;
    tideLaserContact(run,f);
    if(!f.laser)f.skill=f.interval;
    return [f.heading,0];
  }
  if(f.skill<=0 && tideVisible(run,f,dist)) {
    f.beams=f.boss?f.phase+1:3;
    f.turn=f.arc*f.side;
    if(!f.boss)f.side*=-1;
    f.startAngle=dir-f.turn*.5;
    tideCast(run,f,f.startAngle,f.windup,"sweepWind");
    return [f.heading,0];
  }
  return tideKeep(run,f,dir,dist,229);
}
function shoalStage(run,f) {
  const stage=phaseForHealth(f);
  if(stage<=f.phase)return;
  f.phase=stage;f.skill=.68;f.attack=.51;f.cast=f.laser=0;
  f.side*=-1;
  run.talk.say("enrage",run.elapsed);run.sound("warn");
  weaponFX(run,f,"v8_clang",f.r*3.4,.39);
  if(f.move==="sandFort"){
    tideHatch(run,f,"shell",stage,115);
    if(stage===3)f.shield=Math.ceil(f.max*f.barrier);
  }
}
Object.assign(TRENCH_MOVES,{
  skateCut:shoalRush,stingDash:shoalRush,wheelRush:shoalRush,knightLeap:shoalRush,
  ghostWell:shoalBlink,cloakFan:shoalBlink,wardGift:shoalSupport,saltMend:shoalSupport,
  iceWall:shoalGround,geyserTrain:shoalGround,forkStorm:shoalGround,clockBeam:shoalBeam,
  foldFan(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        fireVolley(run,f,f.center?304:157);
        if(f.center){f.attack=f.interval;f.center=false;}
        else {f.center=true;aimVolley(run,f,f.heading,1,0,.5,218);}
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,4,f.gap,f.windup);
    return tideKeep(run,f,dir,dist,275);
  },
  doubleSpiral(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        fireVolley(run,f,132);
        if(--f.rounds>0)aimVolley(run,f,f.heading+f.side*f.gap,2,Math.PI,.22,89);
        else f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      f.rounds=f.burst; f.side*=-1;
      aimVolley(run,f,dir+Math.PI/2,2,Math.PI,f.windup);
    }
    return tideKeep(run,f,dir,dist,239);
  },
  toxicArc(run,f,dir,dist){
    if(f.attack<=0 && tideVisible(run,f,dist)){
      placeThreat(run,f,f.zone,run.p);
      f.attack=f.interval;run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,309);
  },
  mirrorShell(run,f,dir,dist,dt){
    if(f.cast>0){
      if(f.breakTime>0){f.cast=f.lines=0;}
      else if(tideDone(f,dt))fireVolley(run,f,242,f.reflectPower/f.damage);
      return [f.heading,0];
    }
    return [dir,f.speed];
  },
  toll(run,f,dir,dist){
    if(f.attack<=0 && dist<f.reach){
      placeThreat(run,f,"bellCore",f);placeThreat(run,f,"bellRim",f);
      f.attack=f.interval;run.sound("chargeWind");
    }
    return [dir,f.attack>f.interval-2?0:f.speed];
  },
  sporeNest(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        tideHatch(run,f,f.spawn,f.count,82);
        weaponFX(run,f,"v4_splash",111,.36);
        f.attack=f.interval;
      }
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))tideCast(run,f,dir,f.windup);
    return tideKeep(run,f,dir,dist,264);
  },
  gateLock(run,f,dir,dist,dt){
    if(f.cast>0){
      if(!f.shield){f.cast=f.lines=0;f.attack=f.interval;}
      else if(tideDone(f,dt)){fireVolley(run,f,212);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist)){
      if(f.firstRaise)f.shield=Math.max(f.shield,Math.ceil(f.max*f.barrier));
      f.firstRaise=true;
      if(f.shield)aimVolley(run,f,dir,4,f.gap,f.windup,170);
      else f.attack=f.interval;
    }
    return [dir,f.speed];
  },
  crossClaws(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){fireVolley(run,f,339);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,2,0,f.windup,f.reach,qt(run.p));
    return tideKeep(run,f,dir,dist,290);
  },
  seedMine(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){
        f.hp=0;weaponFX(run,f,"v8_burst",195,.32);
        const z=placeThreat(run,f,"seedFlame",f);
        // 扎根时的红圈就是预告；自爆后仅留下独立的池化余火，抢先击败则不爆。
        z.age=z.next=THREAT_ZONES[z.kind].lead;z.time=THREAT_ZONES[z.kind].life;
      }
      return [f.heading,0];
    }
    if(dist<f.reach){
      f.touchAt=Infinity;
      tideCast(run,f,dir,f.windup);
      return [dir,0];
    }
    return [dir,f.speed];
  },
  drumRoll(run,f,dir,dist,dt){
    if(f.cast>0){
      if(tideDone(f,dt)){shoalFriends(run,f);fireVolley(run,f,143);f.attack=f.interval;}
      return [f.heading,0];
    }
    if(f.attack<=0 && tideVisible(run,f,dist))aimVolley(run,f,dir,8,$/8,f.windup,103);
    return [dir,f.speed];
  },
  hydraHeads(run,f,dir,dist){
    shoalStage(run,f);
    if(f.attack<=0 && tideVisible(run,f,dist)){
      shoalVolley(run,f,dir,1+f.phase*2,.26,138+f.phase*10);
      f.attack=3.2-f.phase*.39;
    }
    if(f.skill<=0 && tideVisible(run,f,dist)){
      f.hot=!f.hot;
      placeThreat(run,f,f.hot?"ember":"sporePot",run.p);
      if(f.phase>=2)placeThreat(run,f,"iceSpike",A(run.p,dir+1.56,124));
      if(f.phase>=3)placeThreat(run,f,f.hot?"sporePot":"ember",A(run.p,dir-1.56,124));
      f.skill=f.interval;run.sound("mortarWind");
    }
    return tideKeep(run,f,dir,dist,230);
  },
  sandFort(run,f,dir,dist){
    shoalStage(run,f);
    if(f.attack<=0 && tideVisible(run,f,dist)) {
      f.lob=!f.lob;
      if(f.lob)for(let j=0;j<f.phase;j++)placeThreat(run,f,"lob",A(run.p,dir+1.57,(j-(f.phase-1)/2)*129));
      else {
        const n=6+2*f.phase;
        shoalVolley(run,f,f.age,n,$/n,137);
        if(f.phase===3)placeThreat(run,f,"bellRim",f);
      }
      f.attack=f.interval*.49;
    }
    return tideKeep(run,f,dir,dist,172);
  },
  solarWheel(run,f,dir,dist,dt){
    shoalStage(run,f);
    if(f.phase===3 && f.attack<=0 && tideVisible(run,f,dist)){
      placeThreat(run,f,"whirlpool",run.p);
      shoalVolley(run,f,f.age,9,$/9,131);
      f.attack=5.9;
    }
    return shoalBeam(run,f,dir,dist,dt);
  }
});
function drawShoalSignal(ctx,run,f,view){
  if(f.cast>0 && f.lines) {
    const alpha=.58+.4*(1-f.cast/f.castSpan);
    volleyRays(f,(src,a)=>tideLine(ctx,src,a,f.lineLength,8,alpha,view));
  }else if(f.cast>0 && f.rushSpeed){
    tideLine(ctx,f,f.heading,f.rushSpeed*f.rushTime*(f.moveRate??1),14,.86,view);
  }else if(f.cast>0 && f.move==="sporeNest"){
    drawWeaponSprite(ctx,"v6_whirl",f.x,f.y,112,null,f.age*3,.85);
  }else if(f.cast>0 && f.move==="seedMine"){
    const d=THREAT_ZONES.seedFlame;
    drawWeaponSprite(ctx,d.mark,f.x,f.y,d.radius*2.13,null,0,.73+.24*(1-f.cast/f.castSpan));
  }else if(f.sweep){
    drawTideFoe(ctx,run,f,view);
  }
};

/* === systems/ecology.js === */
"use strict";
// 只在当前地图的原生池里抽，不向其他生态借怪补位
// 通用怪最多占随机槽位的 23%，其余由本地基础种、未满员的专家怪分摊
function localSpawnTable(run) {
  const eco=ecologyForMap(run.field.spec.id), cfg=run.waveCfg;
  const specialists=eco.specialists.filter(d=>d.first<=run.wave && d.min<=run.danger);
  const candidates=[];
  let total=0;
  for(const id of eco.common) {
    const weight=id==="crawler"?.095:cfg[id];
    if(weight>0)candidates.push({id,end:total+=weight});
  }
  return {basic:eco.basic,specialists,candidates,total,share:Math.min(.23,total)};
}
function waveFoe(run, debutSlot, counts=activeFoeCounts(run)) {
  const table=run.field.spawns??=localSpawnTable(run);
  let available=0;
  for(const d of table.specialists) {
    if(counts.get(d.id)>=d.cap)continue;
    if(debutSlot && d.first===run.wave && !counts.has(d.id))return d.id;
    available+=d.weight;
  }
  let roll=run.rng();
  if(roll<table.share) {
    const target=roll*table.total/table.share;
    for(const item of table.candidates)if(target<item.end)return item.id;
    return "crawler";
  }
  roll-=table.share;
  const experts=Math.min(.54,available*3.2);
  if(roll<experts) {
    let pick=roll*available/experts;
    for(const d of table.specialists) {
      if(counts.get(d.id)>=d.cap)continue;
      if((pick-=d.weight)<0)return d.id;
    }
  }
  const index=Math.floor((roll-experts)*table.basic.length/(1-table.share-experts));
  return table.basic[index]||table.basic[0];
}

// 近身小怪各走各的路，不另起攻击或碰撞计时器，也不消耗随机流
// 弧线、变速只修正当前移动，护盾、急速、减速和自定义倍率仍由公共管线结算
const ECO_STEPS={
  v18_hermit:(f,d,t,s)=>[d+.67*s*Math.sign(Math.sin(f.age*3)),f.speed],
  v18_magma:(f,d)=>[d,f.speed*(f.hp*2<=f.max?1.32:1)],
  v18_fox:(f,d,t,s)=>[d+.81*s*W((t-50)/200,0,1),f.speed],
  v18_chip:(f,d,t,s,dt)=>{
    if(!(f.gridStep>0)){ f.gridStep=.44; f.gridHeading=d; }
    f.gridStep-=dt;
    return [f.gridHeading,f.speed];
  },
  v18_cap:(f,d)=>[d,f.age%1.48<1.11?f.speed*1.25:0],
  v18_helm:(f,d,t)=>[d,f.speed*(t<154?1.19:1)],
  v18_planet:(f,d,t,s)=>[d+s*.91*W((200-t)/92,0,1),f.speed],
  v18_lizard:(f,d)=>[d,f.speed*(.83+Math.min(.35,f.age*.06))],
  v18_panda:(f,d,t,s)=>[d+s*Math.sin(f.age*4.1)*.64,f.speed],
  v18_clown:(f,d)=>[d,f.speed*(1+.64*Math.sin(f.age*7.3))],
  v18_cloud:(f,d,t,s)=>[d+s*(f.hp<f.max?-.42:.42),f.speed],
  v18_scarab:(f,d,t,s)=>[d+(t<139?-.6*s:0),f.speed]
};
TRENCH_MOVES.nativePursuit=(run,f,d,t,dt)=>
  ECO_STEPS[f.id](f,d,t,(f.side||1)*W((t-36)/48,0,1),dt);;

/* === systems/evolutions.js === */
"use strict";

// 一箱只进化一把。先结算开箱前已经凑齐的配方；若没有，收下箱中最后一件材料也算。
function evolvedForm(entry) {
  return entry.evolved === true && entry.tier === MAX_TIER ? EVOLUTION_RECIPES[entry.id] : null;
}
// 同一被动可供多把武器进化，背包内已有材料比本次新开出的优先。
function recipeReady(wp, items) {
  return !wp.evolved && wp.tier === MAX_TIER && items.includes(EVOLUTION_RECIPES[wp.id]?.passive);
}
function nextEvolution(run, extra = null) {
  const ready = run.kit.find(wp => recipeReady(wp, run.items));
  if (ready || extra == null) return ready || null;
  const ids = Array.isArray(extra) ? extra : [extra];
  return run.kit.find(wp => recipeReady(wp, ids)) || null;
}

// 只在结算阶段分配一次，UI 重绘、旋屏或勾选都不会重新抽奖。
function revealChest(run) {
  const box = run.chests[0];
  if (!box || box.loot) return box;
  // 旧断点没有晋阶标记，沿用原奖池；已翻牌的不再掷骰
  const odds = box.promoted && box.source === "elite" && box.kind === "gold_chest" &&
    run.wave >= FIELD_GOLD_COMBOS.from && run.wave < FIELD_GOLD_COMBOS.until ? FIELD_GOLD_COMBOS : CHEST_COMBOS[box.kind];
  const combo = box.source === "elite" || box.source === "boss";
  const ticket = combo && !nextEvolution(run) ? run.rng() : 1;
  const count = ticket < odds.five ? 5 : ticket < odds.five + odds.three ? 3 : 1;
  box.loot = [{id:box.id, recycle:box.recycle, keep:true}];
  box.serial = run.chestSerial = (run.chestSerial || 0) + 1;
  for (let i = 1; i < count; i++) {
    const draw = rollChest(run, box.kind, box.loot);
    if (draw) box.loot.push({id:draw.id, recycle:draw.recycle, keep:true});
  }
  run.sound(box.loot.length > 1 ? "chestCombo" : "chest");
  return box;
}

function chestPayout(run, box, recycleAll = false) {
  const kept = [];
  let refund = 0, total = 0;
  for (const draw of box.loot) {
    total += draw.recycle;
    if (recycleAll || !draw.keep) refund += draw.recycle;
    else kept.push(draw.id);
  }
  return {kept, refund, total, chosen:nextEvolution(run, kept)};
}

function settleChest(run, recycleAll) {
  if (run.phase !== "chest" || !run.chests.length || run.payingChest) return;
  run.payingChest = true;
  try {
    const box = revealChest(run);
    const {kept, refund, chosen} = chestPayout(run, box, recycleAll);
    run.chests.shift();
    run.forge.charges += forgeLoot(box.kind);
    run.balance += refund;
    run.items.push(...kept);
    if (chosen) {
      chosen.evolved = true;
      run.events.emit("onLoadout", null, chosen, 0, "evolve");
      run.sound("evolve");
    }
    run.nextReward();
  } finally {
    run.payingChest = false;
  }
}

// 每三波给一份同阶合成机会。优先最高阶、同阶取前槽。不会顶掉锁定或专属商品。
// Ⅴ 阶缺材料时，下次进店优先补一件；只是货架提示，仍然要花钱买，不因刷新重复保底。
function stockEvolution(run) {
  const { first, interval, markup } = EVOLUTION_STOCK;
  const factor = 1 + W(run.wave - 1, 0, 12) * markup;
  const held = run.kit.filter(k => !k.evolved && EVOLUTION_RECIPES[k.id] && canUseWeapon(k.id,run.hero,run)).sort((a, b) => b.tier - a.tier);
  function offer(type, id, tier, price) {
    const same = e => e?.type === type && e.id === id;
    if (run.shop.some(e => same(e) && e.locked)) return;
    const open = e => e?.type === type && !e.locked && qualityOf(e) !== EXCLUSIVE;
    let slot = run.shop.findIndex(e => same(e) && open(e));
    if (slot < 0) slot = run.shop.findIndex(open);
    if (slot < 0) return;
    const old = run.shop[slot];
    // 随机出现的同名高阶商品不能被降阶；原价较低也不涨价。
    if (same(old) && old.tier > tier) return;
    const ask = Math.floor(factor * price);
    const regularPrice = Math.floor(price * shopMarkup(run.wave));
    const entry = { type, id, tier, price: same(old) && old.tier === tier ? Math.min(ask, old.price) : ask, locked:false };
    if (entry.price < regularPrice) {
      entry.regularPrice = regularPrice;
      entry.issuedWave = run.wave;
      if (run.restockPrices?.wave === run.wave)
        run.restockPrices.coupons.push({type,id,tier,price:entry.price,regularPrice,issuedWave:run.wave});
    }
    run.shop[slot] = entry;
  }
  const needs = held.find(k => k.tier === MAX_TIER && !run.items.includes(EVOLUTION_RECIPES[k.id].passive));
  if (needs) {
    const item = itemsById.get(EVOLUTION_RECIPES[needs.id].passive);
    if (item.tier <= unlockedTier(run.wave)) offer("item", item.id, item.tier, item.price);
  }
  if (run.wave < first || (run.wave - first) % interval !== 0) return;
  const copy = held.find(k => !w[k.id].exclusiveFor && k.tier < MAX_TIER && k.tier <= unlockedTier(run.wave) &&
    !held.some(other => other !== k && ct(k, other)));
  if (copy) offer("weapon", copy.id, copy.tier, _(copy));
}

function stingPower(weapon, stats) {
  return Math.max(1, Math.round(bt(weapon, stats) * EVOLUTION_RECIPES.drone.scale));
}
// 把两座炮台当作同一槽位的两个发射口。未进化仍按原来的单塔位置和牵引半径部署。
function recallTurrets(run) {
  for (const arm of run.kit) {
    if (arm.station) poolGive(run,"towers",arm.station);
    if (arm.wing) poolGive(run,"towers",arm.wing);
    arm.station = arm.wing = null;
  }
}
function deployTurret(run, arm, angle) {
  const spec = EVOLUTION_RECIPES.turret;
  const twin = !!evolvedForm(arm);
  if (arm.station && M(arm.station,run.p) <= spec.tether**2 &&
      (twin ? arm.wing && M(arm.wing,run.p) <= spec.tether**2 : !arm.wing)) return;
  // 超出牵引距离就移动已有塔体，双塔只占两个池对象。
  Object.assign(arm.station ??= poolTake(run,"towers"),Y(run,A(run.p,angle,spec.offset),22));
  if (twin) Object.assign(arm.wing ??= poolTake(run,"towers"),Y(run,A(run.p,angle+Math.PI,spec.offset),22));
  else if (arm.wing) { poolGive(run,"towers",arm.wing); arm.wing=null; }
}
function crossfireTarget(run, arm, range) {
  let best = Infinity, target = null;
  for (const foe of run.foes) {
    if (!foeReady(foe) || foe.vanish > 0) continue;
    const a = M(foe,arm.station), b = M(foe,arm.wing), limit = (range + foe.r)**2;
    if (Math.min(a,b) > limit) continue;
    // 优先可夹击的敌人；单塔射程内的敌人按最近距离排序。
    const score = Math.max(a,b) <= limit ? Math.max(a,b) : 1e9 + Math.min(a,b);
    if (score < best) { best = score; target = foe; }
  }
  return target;
}

// 同轮五弹等速到达扇面末端。首枚开始回程时整轮的去程已全结束，分伤表可原地复用。
// 命中过的弹片依然飞到折返点；只有回程才能再次击中同一目标，折光次数不重置。
function advanceFoldedVolley(run, s, dt) {
  const spec = EVOLUTION_RECIPES.scatter, prev = poolPoint(s,s);
  s.age += dt;
  if (s.returning) {
    if (!s.volley.foldedBack) { s.volley.clear(); s.volley.foldedBack = true; }
    s.dir = O(s,run.p);
  }
  const reach = s.returning ? Math.sqrt(M(s,run.p)) : s.left;
  const step = Math.min(reach, s.left, dt*s.speed);
  s.x += Math.cos(s.dir)*step;
  s.y += Math.sin(s.dir)*step;
  s.left -= step;
  if (s.pierce >= 0) {
    for (const f of foeCandidates(run,prev,s,s.r)) {
      if (!foeReady(f) || s.hits.has(f) || !Nt(prev,s,f,s.r)) continue;
      s.hits.add(f);
      J(run,f,s,s.returning ? -26 : 20);
      if (--s.pierce < 0) break;
    }
  }
  if (s.returning) {
    if (reach <= step+1e-8) s.left = 0;
  } else if (s.left <= 1e-8) {
    s.returning = true;
    s.speed = spec.recall;
    s.left = s.reach*2 + 140; // 冲刺或传送后追不上，也不会留下一颗永久弹。
    s.hits.clear();
    s.pierce = s.initialPierce;
    s.power *= spec.factor;
    weaponFX(run,s,"v8_reflect",30,.14);
  }
}

// 两个端点同属一颗池化弹。命中检测与绘制共用坐标，旋屏时跟随世界缩放。
// 弹池原地复用敌人对象，因此命中记生命编号而非对象，新的敌人仍可触线。
function advanceFuseLine(run, line, dt) {
  const spec = EVOLUTION_RECIPES.v5_mine;
  line.age += dt;
  const t = W(dt / Math.max(1e-8,line.flight-line.age+dt),0,1);
  line.x += ((line.from.x+line.to.x)/2-line.x)*t;
  line.y += ((line.from.y+line.to.y)/2-line.y)*t;
  if (line.age+1e-8 < line.flight) return;
  for (const f of foeCandidates(run,line.from,line.to,spec.width,1)) {
    if (!foeReady(f) || !Nt(line.from,line.to,f,spec.width)) continue;
    const key = f.lifeId ?? f;
    if (line.hits.has(key)) continue;
    line.hits.add(key);
    J(run,f,line,16);
    markStatus(run,f,"slow",0,spec.slow,true,line.id);
    markStatus(run,f,"burn",line.power,spec.burn,true,line.id);
  }
  if (line.age+1e-8 < line.flight + spec.duration) return;
  const radius = w[line.id].trap.radius * (1 + run.stats.range/100);
  line.power *= spec.blast/spec.link;
  for (const end of [line.from,line.to]) {
    line.origin = end;
    for (const f of foeCandidates(run,end,end,radius,1)) {
      if (!foeReady(f) || M(end,f) > (radius + f.r)**2) continue;
      J(run,f,line,63);
      markStatus(run,f,"burn",line.power,spec.burn,true,line.id);
    }
    weaponFX(run,end,"rocket_sparks",radius*2,.28);
    weaponFX(run,end,"v4_fire",radius*1.36,.32);
  }
  run.sound("flame");
  line.left = 0;
}
function paintFuseLine(ctx, s, spec) {
  const t = Math.min(1,s.age/s.flight), lift = Math.sin(t*Math.PI)*48;
  if (t >= 1) {
    beamSprite(ctx,s.from,s.to,spec.fx,spec.width*2,.87);
    drawWeaponSprite(ctx,"v4_fire",s.x,s.y,36,38,0,.7);
  }
  for (const end of [s.from,s.to]) {
    const x = s.x + (end.x-(s.from.x+s.to.x)/2)*t;
    const y = s.y + (end.y-(s.from.y+s.to.y)/2)*t-lift;
    drawWeaponSprite(ctx,spec.art,x,y,39+3*Math.sin(s.age*18),null,0);
  }
}
const EVOLVED_CASTS = {
  scatter(run,wp,target,range,hit,spec) {
    run.sound("shot");
    const count = w.scatter.pellets, dir = O(wp,target);
    hit.volley = poolTake(run,"volley");
    hit.volley.users = 0;
    for (let k=0;k<count;k++) {
      const a = dir + (k-(count-1)/2)*spec.spread;
      const pellet = spawnShot(run,hit,wp.x,wp.y,a,spec.speed,5,range+64);
      pellet.pierce = pellet.initialPierce = run.stats.pierce;
      pellet.reach = pellet.left;
      pellet.evolved = pellet.folded = true;
    }
  },
  turret(run,wp,target,range,hit,spec) {
    // Seed 的分镜复制有自己的起点，不借用本体的部署坐标或冷却。
    const dir = O(wp,target)+Math.PI/2;
    const a = wp.station || Y(run,A(wp,dir,38),22);
    const b = wp.wing || Y(run,A(wp,dir,-38),22);
    const limit = (range+target.r)**2;
    const paired = wp.original || Math.max(M(a,target),M(b,target)) <= limit;
    for (const tower of [a,b]) {
      if (!paired && M(tower,target) > limit) continue;
      const shot = spawnShot(run,hit,tower.x,tower.y,O(tower,target),spec.speed,6,range+64);
      shot.pierce = 0;
      shot.evolved = true;
      if (paired) shot.power *= spec.factor;
      if (wp.original) weaponFX(run,tower,spec.art,37,.22);
    }
    run.sound("shot");
  },
  v5_mine(run,wp,target,range,hit,spec) {
    const a = O(run.p,target)+Math.PI/2;
    const line = spawnShot(run,hit,wp.x,wp.y,a,0,spec.width,1);
    line.evolved = line.fuseLine = true;
    line.flight = w[wp.id].trap.flight;
    line.power *= spec.link;
    line.from = Y(run,A(target,a,-spec.half),16);
    line.to = poolPoint(line,Y(run,A(target,a,spec.half),16));
    run.sound("shot");
  },
  // 贯穿狙击在 WORKSHOP_CAST.sniper 对主线与分光统一去重。
  beam(run,wp,target,range,hit) {
    WORKSHOP_CAST.sniper(run,wp,target,range,hit,w[wp.id],O(run.p,target));
  },
  v4_disc(run, wp, target, range, hit, spec) {
    const dir = O(run.p, target);
    run.sound("swish");
    const disc = spawnShot(run, hit, run.p.x, run.p.y, dir, 690, 14, range + 38);
    disc.arsenal = disc.evolved = true;
    disc.returning = false;
    disc.sourceWeapon = wp;
    const blade = spawnShot(run, hit, run.p.x, run.p.y, dir + Math.PI, 0, 19, 1);
    blade.evolved = blade.orbit = true;
    blade.duration = spec.duration;
    blade.radius = Math.min(spec.radius, range);
    blade.sourceWeapon = wp;
  },
  drone(run, wp, target, range, hit, spec) {
    run.sound("shot");
    // 每枚蜂刺独立寻敌与判暴；目标少于蜂刺时，再按距离轮一遍。
    const assigned = new Set();
    const sting = { ...hit, power: stingPower(wp, run.stats) };
    for (let i = 0; i < spec.count; ++i) {
      let victim = Tt(run.foes, run.p, range, assigned);
      if (!victim) { assigned.clear(); victim = target; }
      assigned.add(victim);
      const origin = A(wp, (i / spec.count) * $, 18);
      const bolt = spawnShot(run, sting, origin.x, origin.y, O(origin, victim), spec.speed, 6, range + 94);
      bolt.evolved = true;
      bolt.target = victim;
      bolt.pierce = run.stats.pierce;
    }
  },
};
function castEvolution(run, wp, target, range, hit) {
  const spec = evolvedForm(wp);
  if (!spec || spec.surge) return false;
  hit.color = spec.color;
  EVOLVED_CASTS[wp.id](run, wp, target, range, hit, spec);
  return true;
}

function stepOrbit(run, blade, dt) {
  const prev = qt(blade);
  blade.age += dt;
  const t = W(blade.age / blade.duration, 0, 1);
  // 甩出 → 跟身公转一周 → 收回。只砍扫过的敌弹，不会抹掉环境灾害。
  const reach = blade.radius * Math.min(1, t * 10, (1 - t) * 10);
  Object.assign(blade, A(run.p, blade.dir + $ * W((t - 0.1) / 0.8, 0, 1), reach));
  for (const foe of foeCandidates(run, prev, blade, blade.r)) {
    if (!foeReady(foe) || blade.hits.has(foe) || !Nt(prev, blade, foe, blade.r)) continue;
    blade.hits.add(foe);
    J(run, foe, blade, 80);
  }
  if (run.hostile.length) poolFilter(run, "hostile", bullet => {
    if (!Nt(prev, blade, bullet, blade.r)) return true;
    weaponFX(run, bullet, "v5_evo_fx_2", 39, 0.15);
    return false;
  });
  if (t >= 1) blade.left = 0;
}

function drawEvolvedWeapon(ctx, run, wp) {
  const spec = evolvedForm(wp);
  if (!spec || spec.surge) return false;
  if (wp.id === "turret" && wp.wing) {
    for (const tower of [wp.station,wp.wing])
      drawWeaponSprite(ctx,spec.art,tower.x,tower.y-4*wp.recoil,49,null,0);
    return true;
  }
  if (wp.id === "v4_disc" && run.shots.some(s => s.sourceWeapon === wp)) return true;
  drawWeaponSprite(ctx, spec.art, wp.x, wp.y - wp.recoil * 4, 48 + wp.recoil * 3, null,
    wp.id === "v4_disc" ? run.elapsed * 4 : wp.id === "beam" || wp.id === "scatter" ? wp.aim : 0);
  return true;
}
function drawEvolvedShot(ctx, shot) {
  const { x, y, dir, age } = shot;
  const spec = EVOLUTION_RECIPES[shot.id];
  if (shot.fuseLine) return paintFuseLine(ctx,shot,spec);
  if (shot.folded || shot.id === "turret") {
    drawWeaponSprite(ctx,shot.returning ? "v4_icebolt" : spec.fx,x,y,shot.folded ? 38 : 46,
      shot.folded ? 13 : 16,dir,shot.pierce < 0 ? .45 : 1);
    return;
  }
  if (shot.id === "drone") {
    const tail = A(shot, dir, -13);
    drawWeaponSprite(ctx, spec.fx, tail.x, tail.y, 46, 14, dir);
  } else {
    drawWeaponSprite(ctx, spec.fx, x, y, 67, 67, age * 19);
    drawWeaponSprite(ctx, spec.art, x, y, 45, 45, age * 19);
  }
};

/* === engine/audio.js === */
"use strict";
// 每小节 16 格。主旋律为 MIDI 音高，0 休止，-1 延音。低音与鼓组独立编排。
const chords = {
  D: [38, 57, 62, 66, 73],
  A: [33, 57, 61, 64, 71],
  G: [31, 55, 59, 62, 69],
  Bm: [35, 54, 59, 62, 69],
  Em: [40, 55, 59, 64, 71],
  C: [36, 55, 60, 64, 71],
  Am: [33, 55, 60, 64, 69],
  F: [41, 57, 60, 65, 72],
  Bb: [34, 53, 58, 62, 69],
  Dm: [38, 57, 62, 65, 72],
  E: [40, 56, 59, 64, 71],
  B: [35, 54, 59, 63, 69],
  Gm: [31, 55, 58, 62, 69],
  Eb: [39, 55, 58, 63, 70],
  Ab: [32, 56, 60, 63, 70],
  Cm: [36, 55, 60, 63, 70],
};
const scores = {
  menu: {
    bpm: 82,
    lead: "sine",
    gain: 0.098,
    steps: [0, 2, 4, 6, 8, 10, 12, 14],
    bass: [0, 10],
    kick: [],
    snare: [],
    hat: [],
    bars: [
      ["D", 74, -1, 78, 81, -1, 0, 76, -1],
      ["A", 73, -1, 76, -1, 71, -1, 69, 0],
      ["Bm", 71, 74, 78, -1, -1, 76, 74, 0],
      ["G", 71, -1, 69, -1, -1, 0, 66, 69],
      ["D", 74, -1, 81, -1, 85, 83, 81, 0],
      ["Em", 79, -1, 78, 76, -1, 71, 74, 0],
      ["G", 71, 74, 79, -1, 78, -1, 74, 0],
      ["A", 76, -1, 73, -1, 69, -1, 0, 73],
    ],
  },
  shop: {
    bpm: 103,
    lead: "triangle",
    gain: 0.093,
    steps: [0, 3, 4, 7, 8, 10, 12, 15],
    bass: [0, 6, 8, 14],
    kick: [0, 10],
    snare: [4, 12],
    hat: [2, 6, 11, 14],
    bars: [
      ["F", 69, 72, 76, 0, 74, 72, 69, 0],
      ["Dm", 65, 69, 72, 74, -1, 0, 69, 72],
      ["Gm", 70, 0, 74, 77, 76, 74, 70, 0],
      ["C", 67, 0, 71, 72, -1, 0, 64, 67],
      ["Am", 69, 72, 76, 79, 81, -1, 76, 0],
      ["Dm", 77, 76, 74, 69, 72, 74, 69, 0],
      ["Gm", 70, 74, 77, 0, 74, 72, 70, 67],
      ["C", 64, 67, 72, 76, 74, 0, 72, 67],
    ],
  },
  play: {
    bpm: 126,
    lead: "triangle",
    gain: 0.107,
    steps: [0, 2, 3, 5, 7, 8, 10, 12, 14],
    bass: [0, 4, 6, 8, 12, 14],
    kick: [0, 6, 8, 10],
    snare: [4, 12],
    hat: [2, 6, 10, 14],
    bars: [
      ["Am", 69, 72, 76, 81, 0, 79, 76, 72, 76],
      ["F", 77, 76, 72, 69, 0, 72, -1, 77, 76],
      ["C", 76, 79, 84, 83, 0, 79, 76, 72, 74],
      ["G", 71, 74, 79, 76, 74, 71, -1, 67, 0],
      ["Am", 69, 0, 76, 81, 83, 84, 81, 79, 76],
      ["F", 77, 81, 84, 81, 0, 77, 76, 72, 69],
      ["Dm", 74, 77, 81, 79, 77, 74, 0, 72, 69],
      ["E", 68, 71, 76, 80, 0, 83, 80, 76, 71],
    ],
  },
  late: {
    bpm: 149,
    lead: "pulse",
    gain: 0.072,
    steps: [0, 1, 3, 4, 6, 8, 9, 11, 12, 14],
    bass: [0, 2, 4, 7, 8, 10, 12, 15],
    kick: [0, 3, 6, 8, 11, 14],
    snare: [4, 12],
    hat: [1, 2, 5, 6, 9, 10, 13, 14, 15],
    bars: [
      ["Em", 76, 71, 76, 79, 83, 88, -1, 83, 79, 76],
      ["C", 72, 67, 72, 76, 79, 84, 83, 79, 76, 72],
      ["G", 67, 71, 74, 79, 83, 86, -1, 83, 79, 74],
      ["D", 74, 69, 74, 78, 81, 86, 85, 81, 78, 74],
      ["Em", 76, 79, 83, 88, -1, 86, 83, 79, 76, 71],
      ["Am", 72, 69, 72, 76, 81, 84, 83, 81, 79, 76],
      ["C", 72, 76, 79, 84, 86, 88, -1, 86, 84, 79],
      ["B", 75, 71, 75, 78, 83, 87, 83, 78, 75, 71],
    ],
  },
  boss: {
    bpm: 156,
    lead: "sawtooth",
    gain: 0.047,
    steps: [0, 2, 4, 5, 7, 8, 11, 12, 14, 15],
    bass: [0, 1, 3, 6, 8, 9, 11, 14],
    kick: [0, 1, 3, 6, 8, 10, 11, 14],
    snare: [4, 12, 15],
    hat: [2, 5, 7, 9, 13],
    bars: [
      ["Cm", 60, -1, 67, 72, 0, 75, 74, 72, 67, 0],
      ["Ab", 56, -1, 63, 68, 0, 72, -1, 68, 63, 67],
      ["Eb", 63, -1, 70, 75, 0, 79, 77, 75, 70, 0],
      ["G", 55, -1, 62, 67, 71, 74, -1, 71, 67, 62],
      ["Cm", 60, 60, 67, 72, 75, 79, -1, 75, 72, 67],
      ["Bb", 58, 58, 65, 70, 74, 77, 75, 74, 70, 65],
      ["Ab", 56, -1, 63, 68, 72, 75, -1, 72, 68, 63],
      ["G", 55, 55, 62, 67, 71, 74, 71, 67, 62, 59],
    ],
  },
};
const Qe = { bounce: .12, clang: .07, clap: .12, shoot: 0.075, token: 0.055, hit: 0.065, crit: 0.09, kill: 0.12, shieldBlock: 0.18, chargeWind: 0.45, snipeWind: 0.28, mortarWind: .28, sweepWind: .4, barrageWind: .5, heavyKill: 0.25, arrival: 0.35, flame: 0.16, freeze: 0.18, shock: 0.18, poison: 0.22, armorBreak: 0.22, evolve: 0.45, graze: 0.09, hover: 0.08 },
  E = (t) => 440 * 2 ** ((t - 69) / 12);
Object.assign(Qe, {armWind:.19, warn:.36, boss:.6, chest:.2, chestCombo:.35, hurt:.15});
const THREAT_AUDIO = new Set(["snipeWind","mortarWind","sweepWind","barrageWind","chargeWind","warn","boss"]);
class Ye {
  constructor() {
    (this.muted = !1),
      (this.scene = this.track = "menu"),
      (this.step = 0),
      (this.last = new Map()),
      (this.streak = 0);
  }
  unlock() {
    if (!this.ctx) {
      const e = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!e) return;
      try {
        this.ctx = new e({ latencyHint: "interactive" });
      } catch {
        return;
      }
      const i = this.ctx,
        s = i.createDynamicsCompressor();
      (s.threshold.value = -13),
        (s.ratio.value = 6),
        (s.attack.value = 0.003),
        (s.release.value = 0.16),
        s.connect(i.destination),
        (this.master = i.createGain()),
        (this.master.gain.value = this.muted ? 0 : 0.72),
        this.master.connect(s),
        (this.background = i.createGain()),
        this.background.connect(this.master),
        (this.music = null),
        (this.noise = i.createBuffer(1, Math.ceil(i.sampleRate * 0.6), i.sampleRate));
      const a = this.noise.getChannelData(0);
      let n = 23155;
      for (let r = 0; r < a.length; r++)
        r % 4 === 0 && (n = (n >> 1) ^ (-(n & 1) & 46080)), (a[r] = n & 1 ? 0.8 : -0.8);
      const o = Float32Array.from({ length: 25 }, (r, c) => (c ? Math.sin((c * Math.PI) / 4) / c : 0));
      (this.pulse = i.createPeriodicWave(new Float32Array(o.length), o)),
        (i.onstatechange = () => {
          (i.state !== "running" || !this.timer) && this.sync();
        }),
        this.sync();
    }
    this.ctx.state !== "running" && this.ctx.resume().catch(() => {});
  }
  setMuted(e) {
    this.muted !== e &&
      ((this.muted = e),
      this.ctx && (this.master.gain.setTargetAtTime(e ? 0 : 0.72, this.ctx.currentTime, 0.004), this.sync()));
  }
  setScene(scene) {
    if (scene === this.scene) return;
    this.scene = scene;
    if (scores[scene] && scene !== this.track) {
      this.track = scene;
      this.step = 0;
    }
    this.sync();
  }
  sync() {
    if (!this.ctx) return;
    clearInterval(this.timer);
    this.timer = null;
    const now = this.ctx.currentTime,
      old = this.music;
    // 预排的旧音符留在独立总线上淡出，新曲从静音渐入，避免切歌时误放旧曲尾音。
    if (old) {
      old.gain.cancelScheduledValues(now);
      old.gain.setTargetAtTime(0, now, 0.084);
      setTimeout(() => old.disconnect(), 600);
      this.music = null;
    }
    if (this.muted || this.ctx.state !== "running" || !scores[this.scene]) return;
    this.music = this.ctx.createGain();
    this.music.gain.value = 0;
    this.music.connect(this.background);
    this.music.gain.setTargetAtTime(0.87, now, 0.125);
    this.nextNote = now + 0.02;
    this.schedule();
    this.timer = setInterval(() => this.schedule(), 32);
  }
  schedule() {
    const now = this.ctx.currentTime,
      score = scores[this.track],
      stepTime = 15 / score.bpm;
    if (this.nextNote < now) this.nextNote = now + 0.005;
    while (this.nextNote < now + 0.115) {
      this.playStep(this.nextNote, stepTime);
      this.step = (this.step + 1) % (score.bars.length * 32);
      this.nextNote += stepTime;
    }
  }
  tone(e, i, s, a, n, o, r = a) {
    const c = this.ctx,
      l = i === "noise" ? c.createBufferSource() : c.createOscillator();
    i === "noise"
      ? ((l.buffer = this.noise), (l.playbackRate.value = a))
      : (i === "pulse" ? l.setPeriodicWave(this.pulse) : (l.type = i),
        l.frequency.setValueAtTime(a, s),
        a !== r && l.frequency.exponentialRampToValueAtTime(r, s + n));
    const h = c.createGain(),
      f = h.gain;
    f.setValueAtTime(0, s),
      f.linearRampToValueAtTime(o, s + 0.003),
      f.exponentialRampToValueAtTime(o * 0.42, s + n * 0.6),
      f.linearRampToValueAtTime(0, s + n),
      l.connect(h),
      h.connect(e),
      l.start(s),
      l.stop(s + n + 0.002);
  }
  playStep(time, unit) {
    const mode = this.track,
      score = scores[mode];
    const menu = mode === "menu",
      shop = mode === "shop",
      boss = mode === "boss",
      late = mode === "late";
    const bar = (this.step >> 4) % score.bars.length,
      n = this.step % 16;
    const second = this.step >= score.bars.length * 16;
    const row = score.bars[bar],
      chord = chords[row[0]];
    const play = (type, hz, len, gain, end = hz, delay = 0) =>
      this.tone(this.music, type, time + delay, hz, len, gain, end);
    const index = score.steps.indexOf(n),
      pitch = index >= 0 && row[index + 1];
    if (pitch > 0) {
      let stop = index + 1;
      while (row[stop + 1] === -1) stop++;
      const length = ((score.steps[stop] ?? 16) - n) * unit;
      const freq = E(pitch);
      play(score.lead, freq, length * (shop ? 0.7 : 0.95), score.gain);
      if (menu) {
        play("sine", freq * 2.003, length * 1.25, 0.023);
        play("triangle", freq, length, 0.021, freq, unit * 3);
      } else if (shop) play("sine", freq * 2, length * 0.47, 0.033);
      else play("triangle", freq * (boss ? 0.5 : 1.003), length * 0.89, boss ? 0.088 : 0.05);
      if (second && n % 4 === 0) play("sine", E(chord[3] + 12), unit * 2, 0.037);
    }
    if (menu && n === 0) {
      for (let k = 1; k < 5; k++) play("sine", E(chord[k]), unit * 14, 0.034, undefined, (k - 1) * unit * 0.65);
    } else if (shop && (n === 3 || n === 7 || n === 12)) {
      for (let k = 1; k < 4; k++) play("triangle", E(chord[k]), unit * 1.8, 0.043);
    } else if (!shop && !menu && (late || !(n % 2))) {
      const order = boss ? [1, 1, 2, 1, 4, 3, 2, 1] : [1, 2, 3, 4, 3, 2, 4, 3];
      play(
        boss ? "pulse" : "triangle",
        E(chord[order[late ? n % 8 : n >> 1]] + (boss ? 0 : 12)),
        unit * 0.84,
        boss ? 0.03 : 0.046,
      );
    }
    if (score.bass.includes(n)) {
      const root = E(chord[0] + (n === 6 || n === 14 ? (shop ? 7 : 12) : 0));
      play("triangle", root, unit * (menu ? 5 : shop ? 2.4 : 1.84), menu ? 0.085 : 0.155);
      if (late || boss) play("sine", root * 0.996, unit * 2.1, 0.105);
      if (boss) play("sawtooth", root * 2, unit * 1.43, 0.03);
    }
    if (score.kick.includes(n))
      play("sine", boss ? 156 : 183, shop ? 0.075 : 0.136, shop ? 0.1 : late || boss ? 0.245 : 0.19, 43);
    if (score.snare.includes(n)) {
      play("noise", shop ? 1.64 : 0.8, shop ? 0.046 : 0.099, shop ? 0.029 : 0.067);
      play("triangle", 223, 0.072, shop ? 0.052 : 0.092, 143);
    }
    if (score.hat.includes(n)) play("noise", 2.25, n === 14 ? 0.072 : 0.033, shop ? 0.013 : 0.022);
    if (boss && n === 0) play("triangle", 106, 0.38, 0.148, 39);
  }
  sfx(e) {
    if (!this.ctx || this.muted || this.ctx.state !== "running") return;
    e === "shot" && (e = "shoot");
    const i = this.ctx.currentTime,
      s = i - (this.last.get(e) ?? -1 / 0);
    if (s < (Qe[e] ?? 0.04)) return;
    // 一次暴击击杀只保留一记低频重音。连击期间普通命中不盖过暴击或受伤。
    const recent = (id, duration) => i - (this.last.get(id) ?? -Infinity) < duration;
    if (e === "hit" && (recent("crit",.06) || recent("hurt",.08) || recent("heavyKill",.09))) return;
    if (e === "kill" && recent("heavyKill",.11)) return;
    if ((e === "chest" || e === "chestCombo") && recent("evolve",.25)) return;
    this.last.set(e, i);
    const urgent = THREAT_AUDIO.has(e);
    if (urgent && this.background) {
      // 预警直通主总线；普通命中和音乐仅短暂让位，连响时重设同一次回升。
      const gain = this.background.gain;
      gain.cancelScheduledValues(i);
      gain.setTargetAtTime(.53, i, .015);
      gain.setTargetAtTime(1, i + .24, .078);
    }
    const bus = urgent || e === "hurt" ? this.master : this.background || this.master;
    const a = (o, r, c, l, h, f = 0) => this.tone(bus, o, i + f, r, c, l, h),
      n = (o, r, c, l = "pulse") => {
        o.forEach((h, f) => a(l, E(h), r * (f === o.length - 1 ? 2.2 : 1.1), c, void 0, f * r));
      };
    switch (e) {
      case "teaSplash":
        a("noise", 1.38, 0.09, 0.085);
        a("sine", 235, 0.085, 0.13, 610);
        a("sine", 320, 0.09, 0.09, 870, 0.05);
        break;
      case "noteLow":
      case "noteMid":
      case "noteHigh": {
        const pitch = E(e === "noteLow" ? 69 : e === "noteMid" ? 72 : 76);
        a("triangle", pitch, 0.32, 0.1);
        a("sine", pitch * 2.003, 0.16, 0.055);
        break;
      }
      case "pianoLift":
        a("triangle", 330, 0.38, 0.07, 990);
        break;
      case "pianoImpact":
        a("noise", 0.66, 0.14, 0.16);
        a("sine", 156, 0.38, 0.35, 32);
        n([45, 52, 57, 64, 72], 0.046, 0.13, "triangle");
        break;
      case "revive":
        a("sine", 170, 0.34, 0.19, 510);
        n([67, 74, 79, 83, 86, 91], 0.073, 0.14, "triangle");
        a("sine", 1568, 0.54, 0.09, 1580, 0.36);
        break;
      case "sealLock":
        a("sine", 1244, 0.082, 0.08, 932);
        a("triangle", 622, 0.096, 0.057, 466, 0.012);
        break;
      case "sealFall":
        a("noise", 0.83, 0.133, 0.056);
        a("triangle", 395, 0.14, 0.084, 80);
        break;
      case "sealStrike":
      case "sealBan":
        // 短促木击、下沉的低频与金属余音都经过原有的静音和压缩器。
        a("noise", 0.69, 0.056, 0.15);
        a("triangle", 590, 0.047, 0.16, 112);
        a("sine", 176, 0.225, 0.4, 43);
        a("triangle", 112, 0.17, 0.17, 54, 0.015);
        a("sine", 1175, 0.24, 0.041, 1162, 0.012);
        if (e === "sealBan") {
          a("sine", 93, 0.34, 0.31, 32, 0.04);
          a("triangle", 880, 0.36, 0.076, 877, 0.052);
          a("sine", 1320, 0.45, 0.052, 1314, 0.08);
        }
        break;
      case "shoot":
        a("triangle", 620, 0.085, 0.074, 155);
        break;
      case "swish":
        a("noise", 1.45, 0.092, 0.048), a("sine", 405, 0.1, 0.07, 107);
        break;
      case "merge":
        n([62, 69, 74, 78, 81, 86], 0.059, 0.14, "triangle"), a("sine", 1174, 0.43, 0.074, 1180, 0.28);
        break;
      case "hit":
        a("triangle", 218, 0.048, 0.095, 95);
        a("noise", 1.31, 0.027, 0.064);
        break;
      case "crit":
        a("sine", 164, .11, .174, 55);
        a("triangle", 1397, .046, .094, 587);
        a("sine", 1760, .093, .042, 1661, .014);
        break;
      case "kill":
        if (recent("crit",.045)) {
          a("noise", .72, .064, .081);
          a("triangle", 523, .075, .066, 261, .028);
          break;
        }
        a("noise", 0.63, 0.085, 0.09);
        a("sine", 157, 0.153, 0.20, 43);
        a("triangle", 492, 0.065, 0.056, 243, 0.03);
        break;
      case "shieldBlock":
        a("triangle", 912, 0.075, 0.12, 490);
        a("sine", 1480, 0.057, 0.066, 1370, 0.018);
        break;
      case "armWind":
        // 自己的蓄能用轻短双音，不占敌方预警的节流窗口，也不压低背景声。
        a("sine", 330, .14, .062, 494);
        a("sine", 494, .13, .043, 660, .08);
        break;
      case "chargeWind":
        a("triangle", 91, 0.24, 0.17, 315);
        a("noise", 0.54, 0.11, 0.065, undefined, 0.12);
        break;
      case "mortarWind":
        a("triangle", 445, .27, .18, 119);
        a("sine", 173, .16, .12, 75, .14);
        break;
      case "sweepWind":
        a("triangle", 285, .36, .13, 1035);
        a("sine", 908, .17, .07, 542, .23);
        break;
      case "barrageWind":
        n([79, 79, 79], .069, .08, "triangle");
        break;
      case "snipeWind":
        a("sine", 1045, 0.11, 0.09, 1490);
        a("triangle", 784, 0.16, 0.062, 1568, 0.11);
        break;
      case "heavyKill":
        a("sine", 112, 0.33, 0.29, 32);
        a("noise", 0.52, 0.17, 0.13);
        a("triangle", 693, 0.16, 0.087, 113, 0.032);
        break;
      case "arrival":
        a("sine", 700, 0.078, 0.053, 485);
        break;
      case "flame":
        a("noise", 0.77, 0.143, 0.097);
        a("sine", 120, 0.124, 0.12, 54);
        break;
      case "freeze":
        a("triangle", 2134, 0.074, 0.054, 795);
        a("noise", 2.13, 0.038, 0.064);
        break;
      case "shock":
        a("pulse", 773, 0.09, 0.106, 229);
        a("noise", 1.75, 0.029, 0.055);
        break;
      case "poison":
        a("sine", 265, 0.12, 0.103, 443);
        a("triangle", 165, 0.089, 0.062, 252, 0.031);
        break;
      case "clap":
        a("noise", 1.95, .027, .19);
        a("triangle", 1540, .044, .11, 530);
        a("noise", 1.3, .067, .084, undefined, .024);
        break;
      case "bounce":
        a("sine", 287, .105, .18, 76);
        a("triangle", 87, .155, .087, 382, .072);
        a("sine", 308, .165, .047, 126, .171);
        break;
      case "clang":
        a("triangle", 292, .12, .14, 135);
        a("sine", 1180, .21, .084, 1150, .008);
        a("sine", 2350, .13, .048, 2190, .01);
        break;
      case "armorBreak":
        a("triangle", 690, 0.14, 0.10, 204);
        a("noise", 0.97, 0.13, 0.075, undefined, 0.018);
        break;
      case "chest":
      case "chestCombo":
        a("noise", 1.35, .037, .069);
        a("triangle", 277, .079, .116, 147);
        a("sine", 988, .21, .076, 995, .073);
        if (e === "chestCombo") n([76, 79, 83, 88], .085, .081, "triangle");
        break;
      case "evolve":
        n([60, 67, 72, 76, 84], 0.053, 0.107, "triangle");
        a("sine", 85, 0.31, 0.177, 166);
        break;
      case "hurt":
        a("noise", .53, .09, .095);
        a("triangle", 279, .145, .16, 86);
        a("sine", 137, .18, .18, 62, .03);
        break;
      case "token": {
        this.streak = s < 0.36 ? (this.streak + 1) % 6 : 0;
        const o = [74, 77, 81, 84, 86, 89][this.streak];
        a("triangle", E(o), 0.1, 0.15), a("pulse", E(o + 12), 0.052, 0.036, void 0, 0.031);
        break;
      }
      case "graze":
        a("triangle", 880, 0.079, 0.105, 1661);
        break;
      case "ult":
        a("noise", 0.57, 0.47, 0.16),
          a("triangle", 52, 0.72, 0.3, 510),
          n([50, 57, 62, 65, 69, 74, 77, 81, 86, 89], 0.058, 0.14);
        break;
      case "level":
        n([62, 65, 69, 74, 81, 77, 86], 0.085, 0.14);
        break;
      case "select":
        n([69, 74, 81], 0.058, 0.113);
        break;
      case "click":
        n([69, 76], 0.041, 0.085);
        break;
      case "hover":
        a("triangle", 698, 0.05, 0.07);
        break;
      case "heal":
        n([74, 77, 81, 86], 0.072, 0.14, "triangle");
        break;
      case "shield":
        a("triangle", 310, 0.32, 0.16, 1230);
        break;
      case "chip":
        n([62, 74, 77], 0.052, 0.09);
        break;
      case "ready":
        n([74, 81, 86, 81, 86], 0.075, 0.12);
        break;
      case "warn":
      case "boss":
        for (let o = 0; o < 3; o++) a("square", 220, 0.16, 0.105, 330, o * 0.25);
        break;
      case "laser":
        a("pulse", 1160, 0.27, 0.117, 72), a("noise", 1.6, 0.12, 0.1);
        break;
      case "over":
        n([74, 72, 69, 65, 64, 61, 50], 0.167, 0.14);
        break;
    }
  }
};

/* === systems/builds.js === */
"use strict";
// 所有改造与契约都只属于当前局；没有全局持久状态。红品道具不会进入六个武器槽。

function initForge() {
  return { wave: -1, charges: 0, cards: [], event: null, lastEvent: null, deals: [], used: 0 };
}
function forgeHand(run) {
  const safe = Object.keys(V4_AFFIX).filter(id => !V4_AFFIX[id].curse);
  const pick = wt(safe, run.rng), second = wt(safe.filter(id => id !== pick), run.rng);
  run.forge.cards = [pick, second, wt(["haste", "reach"], run.rng)];
}
function stockForge(run) {
  const forge = run.forge;
  if (forge.wave === run.wave) return;
  forge.wave = run.wave;
  if (run.wave === 1) forge.charges++;
  forgeHand(run);
  forge.event = null;
  if (run.wave >= 2 && (run.wave - 2) % 3 === 0) {
    forge.event = wt(V4_EVENTS.filter(e => e.id !== forge.lastEvent), run.rng);
    forge.lastEvent = forge.event.id;
  }
}
function forgeLoot(kind) { return kind === "rare_chest" ? 2 : 1; }
function forgeCost(run) { return 10 + 3 * run.wave + 5 * run.forge.used; }
function signDeal(run, index) {
  const forge = run.forge, event = forge?.event;
  if (run.phase !== "shop" || forge?.wave !== run.wave || !event || (index !== 0 && index !== 1)) return false;
  const choice = event.choices[index];
  if (choice.mods) Q(run.bonus, choice.mods);
  forge.charges += choice.charges || 0;
  forge.deals.push({ wave: run.wave, name: event.name, choice, risky: index === 1 });
  forge.event = null;
  Mt(run);
  return true;
}
function imprintWeapon(run, index, card) {
  const forge = run.forge, weapon = run.kit[index];
  if (run.phase !== "shop" || !weapon || forge?.wave !== run.wave || !Number.isInteger(index) ||
      !Number.isInteger(card) || !forge.cards[card] || weapon.affix === forge.cards[card]) return false;
  if (forge.charges > 0) forge.charges--;
  else {
    const cost = forgeCost(run);
    if (run.balance < cost) return false;
    run.balance -= cost;
  }
  weapon.affix = forge.cards[card];
  forge.used++;
  forgeHand(run);
  Mt(run);
  return true;
}
// 词条随武器走，清掉后不残留扣甲/扣血。两个带词条的武器合并，保留主件，副件返一份改造材料。
function mergeAffixes(run, left, right) {
  if (run.synergy.wire?.weapon === right) run.synergy.wire.weapon = left;
  if (!right.affix) return;
  if (left.affix) run.forge.charges++;
  else left.affix = right.affix;
}
function forgeStats(run, stats) {
  for (const weapon of run.kit) {
    const mods = V4_AFFIX[weapon.affix]?.mods;
    if (mods) Q(stats, mods);
  }
}

function linkActive(run, pair) { return run.counts[pair[0]] >= 2 && run.counts[pair[1]] >= 2; }
function buildHit(run, target, hit) {
  const tag = w[hit.id]?.tag;
  if (!tag || run.phase !== "fight") return;
  const power = Math.min(60, Math.max(8, hit.power || 8));
  const affix = V4_AFFIX[hit.affix];
  if (affix?.kind && foeReady(target)) markStatus(run, target, affix.kind, power, 2);
  const level = Math.floor(run.counts[tag] / 2);
  if (!level || run.elapsed < (run.procAt[tag] ?? 0)) return;
  run.procAt[tag] = run.elapsed + V4_COOLDOWNS[level];
  const proc = V4_TAGS[tag], radius = 125, inArea = f => M(target, f) <= (radius + (f.r || 0)) ** 2;
  const crowd = run.foes.filter(f => foeReady(f) && inArea(f));
  function spread(kind, time) {
    for (const foe of crowd) markStatus(run, foe, kind, power, time);
  }
  spread(proc.kind, proc.time);
  if (tag === "近战") run.p.cd = Math.max(0, run.p.cd - 0.4);
  if (tag === "召唤") for (const item of run.kit)
    if (w[item.id].tag !== "召唤") item.cool = Math.max(0, item.cool - 0.3);
  for (const pair of V4_LINKS) {
    if (!pair.includes(tag) || !linkActive(run, pair)) continue;
    const kind = pair[4];
    if (kind === "clear") {
      // 让清掉的弹在原位置碎开，不在角色头顶报招式名
      let sparks = 0;
      poolFilter(run, "hostile", shot => {
        if (!inArea(shot)) return true;
        if (++sparks <= 5) weaponFX(run,shot,"v4_hit",34,.16);
        return false;
      });
    }
    else if (kind === "heal") run.heal(1);
    else spread(kind, kind === "freeze" ? 0.5 : kind === "burn" ? 2 : 1.5);
  }
};

/* === systems/synergy.js === */
"use strict";
// 接线和融合卡属于本局。只保存武器本体（不会进对象池），不保存敌人、事件帧或弹体引用。
function createSynergy() {
  return { wire:null, cores:{}, learned:new Set(), active:{}, pending:[], resolving:false, casts:{} };
}
// 预览和实战都从相同来源判断核心；新武器只需在配置里声明 elements。
function hasElement(spec, id) {
  return !!(spec.weapons?.includes(id) || w[id].elements?.some(el=>spec.elements?.includes(el)));
}
function isCoreWeapon(spec, item) {
  return hasElement(spec,item.id) || (spec.affix && item.affix === spec.affix);
}
function hasCore(run, spec, kit, counts, crit) {
  return !!((spec.crit && crit >= spec.crit) ||
    (spec.tag && counts[spec.tag] >= (spec.count || 2)) ||
    (spec.special && run.special?.id === spec.special) ||
    kit.some(k => isCoreWeapon(spec, k)));
}
function refreshSynergy(run, counts, crit) {
  const syn = run.synergy;
  if (!syn) return;
  syn.rawCrit = crit;
  if (syn.wire && !run.kit.includes(syn.wire.weapon)) syn.wire = null;
  for (const [name, spec] of Object.entries(DUO_CORES))
    syn.cores[name] = hasCore(run,spec,run.kit,counts,crit);
  for (const id of Object.keys(DUO_TABLE))
    syn.active[id] = syn.learned.has(id) && duoReady(run, id);
}
function duoReady(run, id) {
  return !!DUO_TABLE[id]?.cores.every(name => run.synergy.cores[name]);
}
function duoReward(run, choices, previous) {
  if (!run.synergy) return choices;
  // 达标后四选一中有一个融合位。花钱重抽不再出现刚丢掉的那张，下一次升级仍有机会。
  const options = Object.keys(DUO_TABLE).filter(id => duoReady(run,id) && !run.synergy.learned.has(id) &&
    !previous.some(card => card.duo === id));
  if (options.length) {
    const duo = wt(options, run.rng);
    choices[3] = { key: "duo_" + duo, duo };
  }
  return choices;
}
function connectWire(run, index, trigger) {
  if (run.phase !== "shop") return false;
  if (trigger === null) { run.synergy.wire = null; return true; }
  if (!Object.hasOwn(WIRE_TRIGGERS, trigger) || !Number.isInteger(index) || !run.kit[index]) return false;
  run.synergy.wire = { weapon:run.kit[index], trigger };
  return true;
}
function wirePower(run, weapon, trigger) {
  return Math.max(1, Math.round(bt(weapon, run.stats) * WIRE_TRIGGERS[trigger].rate));
}
function duoPower(run, id, wave=run.wave) {
  const entry = DUO_TABLE[id];
  const bonus = id === "crit" ? run.stats.engineering : 0;
  return Math.max(1, Math.round((entry.base + entry.growth * wave + bonus) * (1 + run.stats.damage / 100)));
}
function subscribeSynergy(bus) {
  bus.on("onHit", ({run, foe, hit, crit}) => {
    if (!w[hit.id] && !hit.id?.startsWith("kimi_")) return;
    triggerLink(run, foe, "hit");
    if (crit) triggerLink(run, foe, "crit", "crit");
  });
  bus.on("onKill", ({run, foe}) => triggerLink(run, foe, "kill"));
  bus.on("onStatusApply", ({run, foe, kind}) =>
    triggerLink(run, foe, "status", kind === "shock" || kind === "freeze" ? "ice" : null));
  bus.on("onStatusTick", ({run, foe, kind, damage}) => {
    if (damage > 0 && (kind === "venom" || kind === "poisonField" || kind === "burn"))
      triggerLink(run, foe, null, "fire");
  });
  bus.on("onWaveEnd", ({run}) => { run.synergy.pending.length = 0; });
}
// 仅截取回调当下的坐标与数值，下一逻辑帧执行。一次接线、三组祝福各有自己的锁。
// 锁在排队前写入；同帧多个弹片、重复续毒及多只怪物同时死亡都不会绕过冷却。
function triggerLink(run, foe, condition, duo) {
  const syn = run.synergy;
  if (syn.resolving || run.phase !== "fight" || !foe || !(run.p?.hp > 0)) return;
  if (condition && syn.wire?.trigger === condition && !(run.procAt.wire > run.elapsed + 1e-8)) {
    const {weapon, trigger} = syn.wire;
    const tag = w[weapon.id].tag;
    run.procAt.wire = run.elapsed + WIRE_CD;
    syn.pending.push({ id:"wire", source:weapon, x:foe.x, y:foe.y, tag, power:wirePower(run, weapon, trigger), at:run.elapsed });
  }
  if (duo && syn.active[duo] && !(run.procAt[duo] > run.elapsed + 1e-8)) {
    run.procAt[duo] = run.elapsed + DUO_TABLE[duo].cooldown;
    syn.pending.push({id:duo, x:foe.x, y:foe.y, power:duoPower(run,duo), at:run.elapsed, index:0});
  }
}
function resolveLinks(run) {
  const syn = run.synergy;
  if (!syn.pending.length || syn.resolving || run.phase !== "fight") return;
  syn.resolving = true;
  try {
    let keep = 0;
    for (const rec of syn.pending) {
      if (rec.at <= run.elapsed + 1e-8) {
        const spec = rec.tag ? WIRE_SKILLS[rec.tag] : DUO_TABLE[rec.id];
        executeLink(run, rec, spec);
        if (!rec.index) syn.casts[rec.id] = (syn.casts[rec.id] || 0) + 1;
        if (!spec.bursts || ++rec.index >= spec.bursts) continue;
        rec.at += 0.11;
      }
      syn.pending[keep++] = rec;
    }
    syn.pending.length = keep;
  } finally { syn.resolving = false; }
}
function executeLink(run, rec, spec) {
  const color = spec.color || We[rec.tag];
  const apply = foe => {
    // 继承出场保护、护盾、破甲、感电和死亡奖励；不重进 J、暴击、吸血或二级触发。
    const power = foeDamage(run, foe, rec.power, {direct:true});
    if (power > 0) {
      foe.hp = Math.max(0,foe.hp-power);
      foe.flash = 0.096;
      spawnTick(run, foe.x+8, foe.y-12, power, color, .54);
    }
    if (foe.hp <= 0) return run.kill(foe,rec.source);
    if (spec.kind) markStatus(run,foe,spec.kind,0,spec.life || (spec.kind === "slow" ? 1 : 2),false);
    if (spec.knock) {
      const angle = O(run.p, foe), impulse = spec.knock * (foe.staged ? .04 : 1);
      foe.kx += impulse * Math.cos(angle);
      foe.ky += impulse * Math.sin(angle);
    }
  };
  if (spec.radius) {
    let shown = false;
    for (const foe of run.foes) {
      if (!foeReady(foe) || M(rec,foe) > (spec.radius + foe.r) ** 2) continue;
      if (!shown) {
        weaponFX(run,rec,spec.knock ? "v8_wave" : spec.sprite,spec.radius * 2.05,.31,{opacity:.74});
        run.sound(spec.sound);
        shown = true;
      }
      apply(foe);
    }
    return;
  }
  let source = rec;
  const struck = spec.jumps > 1 ? new Set() : null;
  for (let i=0; i < (spec.jumps || 1); i++) {
    const foe = Tt(run.foes,source,i === 0 ? 285 : 175,struck);
    if (!foe) break;
    if (!i && !rec.index) run.sound(spec.sound);
    struck?.add(foe);
    if (spec.jumps > 1 && i) weaponFX(run,source,"v4_trail",17,.22,{to:qt(foe)});
    weaponFX(run,foe,spec.sprite,Math.max(64,foe.r*4),.24);
    if (spec.bursts) { rec.x=foe.x; rec.y=foe.y; }
    apply(foe);
    source = foe;
  }
};

/* === systems/arcana.js === */
"use strict";
// 一局只建一次，法则本身跨波保留。事件总线于本局结束随 Ue 回收。
function createArcana(bus) {
  const a = { owned:new Set(), picked:new Set(), offer:null, kills:0, contacts:new Set() };
  bus.on("onWaveStart", () => {
    a.offer = null;
    a.pending = a.trail = false;
    a.distance = a.still = a.excess = a.nextBurst = a.nextHeal = a.wardAt = 0;
    a.fire = true;
    a.contacts.clear();
  });
  bus.on("onWaveEnd", () => { a.offer = null; a.contacts.clear(); });
  bus.on("onHit", arcanaHit);
  bus.on("onKill", arcanaKill);
  // 末次跳伤可能恰好把时长耗尽。死亡同帧也要让传火识别这次异常。
  bus.on("onStatusTick", ({foe, kind}) => {
    if (!a.owned.has("fever") || !(foe?.hp <= 1e-8)) return;
    if (kind === "burn") foe.burnDeath = true;
    if (kind === "venom" || kind === "poisonField") foe.venomDeath = true;
  });
  bus.on("onDash", ({run}) => {
    if (!a.owned.has("flare") || run.phase !== "fight") return;
    a.trail = true;
    arcanaPulse(run, run.p, ARCANA.flare, "burn", ARCANA.flare.burn, "v4_fire");
  });
  bus.on("onGuard", ({run}) => {
    if (!a.owned.has("ward") || run.p.inv > 0 || run.elapsed + 1e-8 < a.wardAt) return;
    const d = ARCANA.ward;
    a.wardAt = run.elapsed + d.cooldown;
    run.p.inv = d.grace;
    weaponFX(run, run.p, d.art, 115, .44);
    spawnTick(run, run.p.x, run.p.y - 43, "格挡", d.color, .65);
    run.sound("shieldBlock");
  });
  return a;
}

// 完整场地绘制好后才抽牌；重绘、旋转和暂停不会重新洗牌或加一张。
function offerArcana(run) {
  const a = run.arcana;
  if (run.phase !== "fight" || !ARCANA_WAVES.includes(run.wave) || a.picked.has(run.wave)) return null;
  if (a.offer) return a.offer;
  const pool = Object.keys(ARCANA).filter(id => !a.owned.has(id));
  // 三张里至少有一张不挑武器与属性的通用牌。
  const guaranteed = pool.filter(id => ["charge","flare","ward","anchor","harvest"].includes(id));
  const first = guaranteed[Math.min(guaranteed.length-1, Math.floor(run.rng()*guaranteed.length))];
  pool.splice(pool.indexOf(first),1);
  const hand = [first];
  for (let i=1; i<3; i++) {
    const ix = Math.min(pool.length - 1, Math.floor(run.rng()*pool.length));
    const [id] = pool.splice(ix,1);
    // 向随机槽位插入，使通用卡并非固定在左侧。
    hand.splice(Math.floor(run.rng() * (i+1)), 0, id);
  }
  a.offerWave = run.wave;
  return a.offer = Object.freeze(hand);
}
function chooseArcana(run, index) {
  const a = run.arcana, wave = run.wave;
  if (run.phase !== "fight" || !Number.isInteger(index) || !a.offer || a.offerWave !== wave ||
      a.picked.has(wave) || !a.offer[index] || a.owned.has(a.offer[index])) return false;
  const id = a.offer[index], d = ARCANA[id];
  a.picked.add(wave);
  a.owned.add(id);
  a.offer = null;
  weaponFX(run, run.p, d.art, 116, .48);
  run.sound("chip");
  return true;
}

function arcanaPower(run, d) {
  return Math.max(1, Math.round((d.power + run.wave*d.growth) * (1 + run.stats.damage/100)));
}
// 法则的二次伤害经过常规护盾、护甲和死亡流程，不再递归暴击、吸血或弹射。
function arcanaDamage(run, foe, power, d) {
  const damage = foeDamage(run, foe, power, {direct:true});
  if (damage <= 0) return;
  foe.hp = Math.max(0, foe.hp - damage);
  foe.flash = .096;
  spawnTick(run, foe.x+5, foe.y-12, Math.round(damage), d.color, .48);
  if (foe.hp <= 0) run.kill(foe);
}
function arcanaPulse(run, point, d, kind, seconds, sprite, cleared=false) {
  const power = arcanaPower(run,d);
  // 同一次命中用一张实效贴图，不再叠扩散光圈和卡名，没打到也没清弹就不播
  let shown = false;
  for (const foe of foeCandidates(run,point,point,d.radius,3)) {
    if (!foeReady(foe) || M(foe,point) > (foe.r+d.radius)**2) continue;
    if (!shown) {
      weaponFX(run, point, sprite, d.radius*2.05, .32, {opacity:.71});
      if (d.knock) shake(run,1.8,point);
      run.sound("shock");
      shown = true;
    }
    arcanaDamage(run, foe, power, d);
    if (!foeReady(foe)) continue;
    if (kind) markStatus(run,foe,kind,power,seconds,false,null);
    if (d.knock) {
      const dir = O(point,foe), k = d.knock * (foe.staged ? .04 : 1);
      foe.kx += k*Math.cos(dir); foe.ky += k*Math.sin(dir);
    }
  }
  if (cleared && !shown) weaponFX(run,point,sprite,d.radius*2,.25,{opacity:.5});
}
function arcanaHit({run, foe, hit, damage, crit}) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0) || !(damage > 0)) return;
  if (crit && a.owned.has("tides") && run.elapsed + 1e-8 >= a.nextBurst) {
    // onHit 正在遍历弹道与敌人；仅存归一化坐标，下一逻辑步再爆发。
    a.pending = true;
    a.cx = foe.x/run.w; a.cy = foe.y/run.h;
    a.nextBurst = run.elapsed + ARCANA.tides.cooldown;
  }
  if (!a.owned.has("bounce") || !(hit?.speed > 0) || hit.ricocheted ||
      hit[POOL_OWNER] !== run.pools.shots || !hit.hits) return;
  hit.ricocheted = true;
  const d = ARCANA.bounce;
  a.contacts.add(foe);
  const next = Tt(run.foes, foe, d.range, a.contacts);
  a.contacts.clear();
  if (!next) return;
  // 不挪用原弹的穿透次数与散射分伤表。池化追弹只弹一次，不重新走 onHit。
  const shot = spawnShot(run, {id:"arcana_bounce", color:d.color, power:damage*d.factor},
    foe.x, foe.y, O(foe,next), 780, 6, d.range+60);
  shot.target = next;
  shot.targetLife = next.lifeId;
  shot.hits.add(foe);
  weaponFX(run, foe, "v8_reflect", 54, .22);
}
function advanceArcanaBounce(run, shot, dt) {
  const from = poolPoint(shot, shot);
  shot.age += dt;
  if (foeReady(shot.target) && shot.target.lifeId === shot.targetLife)
    shot.dir = O(shot, shot.target);
  const distance = Math.min(shot.left, shot.speed*dt);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir)*distance; shot.y += Math.sin(shot.dir)*distance;
  for (const foe of foeCandidates(run, from, shot, shot.r)) {
    if (shot.hits.has(foe) || !foeReady(foe) || !Nt(from, shot, foe, shot.r)) continue;
    arcanaDamage(run, foe, shot.power, ARCANA.bounce);
    weaponFX(run, foe, "v8_impact", 51, .24);
    shot.left = 0;
    break;
  }
}
function arcanaKill({run, foe}) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0)) return;
  if (a.owned.has("harvest") && ++a.kills >= ARCANA.harvest.amount) {
    const d = ARCANA.harvest;
    a.kills -= d.amount;
    run.heal(d.healing);
    run.p.cd = Math.max(0,run.p.cd-d.dash);
  }
  if (!a.owned.has("fever")) return;
  const poison = foe.venomTime > 0 || foe.venomDeath || foe.mistUntil > run.elapsed;
  const fire = foe.burnTime > 0 || foe.burnDeath;
  const ice = foe.freeze > 0;
  const slow = foe.slowTime > 0 || foe.chillTime > 0 || foe.riceTime > 0 || foe.sealTime > 0 ||
    foe.poisonSlowUntil > run.elapsed || foe.auraUntil > run.elapsed || foe.teaUntil > run.elapsed;
  const shock = foe.shockTime > 0, armor = foe.breakTime > 0;
  if (!poison && !fire && !ice && !slow && !shock && !armor) return;
  const d = ARCANA.fever, power = arcanaPower(run,d);
  // 死亡可由弹道、区域技或传染跳伤触发；独用第 5 个缓冲，不覆盖外层遍历。
  const nearby = run.foes.length > 36 ? foeCandidates(run,foe,foe,d.radius,4) : run.foes;
  for (const f of nearby) {
    if (!foeReady(f) || M(foe,f) > (d.radius+f.r)**2) continue;
    if (poison) markStatus(run,f,"venom",power,d.seconds,false,null);
    if (fire) markStatus(run,f,"burn",power,d.seconds,false,null);
    if (ice) markStatus(run,f,"freeze",0,d.freeze,false,null);
    if (slow) markStatus(run,f,"slow",0,d.seconds,false,null);
    if (shock) markStatus(run,f,"shock",0,d.seconds,false,null);
    if (armor) markStatus(run,f,"break",0,d.seconds,false,null);
  }
}

function captureExcess(run, value) {
  if (run.phase !== "fight" || !run.arcana.owned.has("overflow") || value <= 0 || run.p.hp <= 0) return;
  run.arcana.excess += Math.max(0, value - Math.max(0, run.stats.hp-run.p.hp));
}
function arcanaStep(run, dt, distance) {
  const a = run.arcana;
  if (!a.owned.size || run.phase !== "fight" || !(run.p.hp > 0)) return;
  if (a.pending) {
    const d = ARCANA.tides;
    a.pending = false;
    arcanaPulse(run, {x:a.cx*run.w, y:a.cy*run.h}, d, a.fire?"burn":"freeze",
      a.fire?d.burn:d.freeze,a.fire?"v4_fire":"v5_frost_burst");
    a.fire = !a.fire;
  }
  if (a.trail && run.p.dash <= 0) {
    a.trail = false;
    arcanaPulse(run,run.p,ARCANA.flare,"burn",ARCANA.flare.burn,"v4_fire");
  }
  const heal = ARCANA.overflow;
  if (a.excess + 1e-8 >= heal.amount && run.elapsed + 1e-8 >= a.nextHeal) {
    a.excess = Math.max(0, a.excess-heal.amount);
    a.nextHeal = run.elapsed + heal.cooldown;
    arcanaPulse(run,run.p,heal,null,0,"v8_wave");
  }
  if (a.owned.has("anchor")) {
    const d = ARCANA.anchor;
    a.still = distance > .001 ? 0 : a.still + dt;
    if (a.still + 1e-8 >= d.cooldown) {
      a.still -= d.cooldown;
      const before = run.hostile.length;
      poolFilter(run,"hostile", b=>M(run.p,b) > (d.radius+b.r)**2);
      arcanaPulse(run,run.p,d,"break",d.seconds,"v8_quake",run.hostile.length<before);
    }
  }
  if (a.owned.has("charge")) {
    const d = ARCANA.charge;
    a.distance = Math.min(d.distance,a.distance+distance);
    if (a.distance + 1e-8 < d.distance) return;
    let from = run.p;
    for (let i=0; i<d.jumps; i++) {
      const foe = Tt(run.foes,from,i===0?d.reach:d.hop,a.contacts);
      if (!foe) break;
      if (i===0) { a.distance = 0; run.sound("shock"); }
      a.contacts.add(foe);
      run.effect("arc",from,{to:qt(foe), color:d.color,life:.22});
      weaponFX(run,foe,"v4_shock",58,.26);
      arcanaDamage(run,foe,arcanaPower(run,d),d);
      if (foeReady(foe)) markStatus(run,foe,"shock",0,d.seconds,false,null);
      from = foe;
    }
    a.contacts.clear();
  }
}


function arcanaSource(run,id) {
  const names = [], slotIds = [], art = [];
  const add = (name,sprite) => { names.push(name); art.push(sprite); };
  const hero = run.hero.id, tier = specialTier(run), s = run.stats;
  const universal = {
    ward:"通用 · 自动格挡", anchor:"通用 · 站定生效", charge:"通用 · 走位蓄电",
    flare:"通用 · 冲刺生效", harvest:"通用 · 击杀累计",
  };
  if (universal[id]) return {names,slotIds,art,note:universal[id]};
  const special = {
    bounce: {qwen:"奶茶珍珠",kimi:"钢琴音符",naibao:tier===4 && "肚皮火球"},
    fever: {qwen:"茶渍",kimi:tier>=3 && "共鸣",dragon_girl:"冲刺",jiqi_cat:"基米",
      naibao:"金焰",muse:"云雾",minimax:tier===4 && "拍板"},
    overflow: {tide:"冲刺",claude:"裁决",muse:tier===4 && "梦游"},
  }[id]?.[hero];
  if (special) add(special,specialItems.get(run.special?.id)?.icon || hero);
  run.kit.forEach((wp,index)=>{
    const d = w[wp.id], evo = evolvedForm(wp);
    const ok = id === "bounce" ? ARCANA_SHOT_IDS.has(wp.id) || wp.id==="v8_bread" && wp.tier>=4
      : id === "tides" ? s.crit > 0 || wp.id==="v13_revolver" || wp.id==="knife" || wp.id==="ban_seal" && wp.tier>=SEAL_REVIEW_TIER
      : id === "overflow" ? s.leech>0 || wp.id==="v13_blood" || wp.id==="v8_bun" || evo?.surge?.heal ||
          V4_LINKS.some(pair=>pair[4]==="heal" && pair.slice(0,2).includes(d.tag) && linkActive(run,pair))
      : id === "fever" && (s.slow>0 || run.counts[d.tag]>=2 || V4_AFFIX[wp.affix]?.kind ||
          evo?.surge?.kind || wp.id==="v8_bread" && wp.tier>=4 ||
          wp.id!=="v8_bread" && d.traits.some(k=>["中毒","灼烧","感电","减速","冻结","破甲"].includes(k)));
    if (ok) {
      slotIds.push(index);
      add(weaponDisplayName(wp),weaponArtId(wp));
    }
  });
  let note = names.length ? names.length===1 ? names[0] : "适配" : "";
  if (id==="tides" && s.crit>0) note = "暴击 "+Math.round(s.crit)+"%";
  if (id==="overflow" && s.regen>0 && !names.length) note = "再生 "+Number(s.regen.toFixed(1))+"/秒";
  if (id==="overflow" && !note && run.arcana.owned.has("harvest")) note="潮生回血";
  if (id==="fever" && !note && ["tides","charge","flare","anchor"].some(k=>run.arcana.owned.has(k)))
    note = "已选法则可挂异常";
  const missing = !note;
  note ||= {bounce:"缺飞弹 · 可补无人机",fever:"可补冰霜折射镜",tides:"需暴击率",overflow:"可补生命再生"}[id];
  return {names,slotIds,art,note,missing};
};

/* === engine/fixed-clock.js === */
"use strict";
// 生存、命中和掉落只看固定的 60 Hz 战斗时钟；绘制在每次 RAF 独立发生。
const SIM_HZ = 60;
function createFixedClock(stepHz = SIM_HZ, maxSteps = 12) {
  const tickMs = 1000 / stepHz, epsilon = 1e-7;
  let previous = null, debt = 0;
  return {
    reset(now = null) { previous = now; debt = 0; },
    advance(now, tick) {
      if (previous === null || now < previous) { previous = now; return 0; }
      debt += Math.min(maxSteps * tickMs, Math.max(0, now - previous));
      previous = now;
      let count = 0;
      while (count < maxSteps && debt + epsilon >= tickMs) {
        debt = Math.max(0, debt - tickMs);
        count++;
        if (tick(1 / stepHz) === false) { debt = 0; break; }
      }
      return count;
    },
  };
};

/* === engine/events.js === */
"use strict";
// 一个游戏实例持有一条同步总线。订阅/退订时才复制数组；每帧的分发不分配监听器副本。
// 事件对象与池中的 foe / hit 只在回调内有效。日志请记录标量（例如 lifeId、damage），不要保存引用。
const COMBAT_SIGNALS = ["onSpawn", "onHit", "onStatusApply", "onStatusTick", "onKill", "onWaveEnd",
  "onWaveStart","onLoadout","onPickup","onHazardEnd","onDash","onUnlock","onGuard"];
function createCombatBus(run) {
  const listeners = Object.create(null), frames = [];
  let depth = 0, hitLock = false;
  for (const type of COMBAT_SIGNALS) listeners[type] = [];
  function off(type, fn) {
    const list = listeners[type];
    if (!list?.includes(fn)) return false;
    listeners[type] = list.filter(other => other !== fn);
    return true;
  }
  function on(type, fn) {
    const list = listeners[type];
    if (!list || typeof fn !== "function") throw new TypeError("无效的战斗监听器：" + type);
    if (!list.includes(fn)) listeners[type] = list.concat(fn);
    return () => off(type, fn);
  }
  function emit(type, foe = null, hit = null, damage = 0, kind = "", flag = false) {
    const list = listeners[type];
    if (!list) throw new TypeError("未知战斗事件：" + type);
    if (type === "onHit" && hitLock) return;
    if (type === "onHit") hitLock = true;
    const event = frames[depth] ||= {};
    depth++;
    event.type = type;
    event.run = run;
    event.wave = run.wave;
    event.elapsed = run.elapsed;
    event.foe = foe;
    event.lifeId = foe?.lifeId || 0;
    event.hit = hit;
    event.damage = damage;
    event.kind = kind;
    event.debut = type === "onSpawn" && flag;
    event.crit = type === "onHit" && flag;
    event.outcome = type === "onWaveEnd" ? kind : "";
    event.salvage = null;
    try {
      for (let i = 0; i < list.length; i++) list[i](event);
    } finally {
      depth--;
      event.run = event.foe = event.hit = event.salvage = null;
      if (type === "onHit") hitLock = false;
    }
  }
  return { on, off, emit, get source(){return frames[depth-1]?.hit?.id;}, get inHit() { return hitLock; } };
};

/* === systems/signatures.js === */
"use strict";

function signatureStage(run) {
  return SIGNATURES[run.hero.id]?.stages[specialTier(run) - 1];
}
function signatureStats(run, stats) {
  const stage = signatureStage(run);
  run.noSlow = !!stage?.noSlow;
  if (run.noSlow) {
    // 装备、事件与地图不能抵消康复。正向加成仍受全局 +100% 上限约束。
    stats.speed = Math.max(0, stats.speed);
    if (run.p) run.p.chill = run.p.chillUntil = run.p.frostLock = 0;
  }
  if (stage?.mods) Q(stats, stage.mods);
  if (stage?.move && run.foes) for (const foe of run.foes) applyLag(foe, stage);
}
// HP、盾量按比例换算。波内重算属性或续刷状态不能叠乘减益，奖励、碰撞半径保持不变。
function applyLag(foe, stage) {
  if (!stage || foe.moveRate === stage.move) return;
  const rate = stage.other / (foe.attackRate || 1);
  foe.speed *= stage.move / (foe.moveRate || 1);
  foe.moveRate = stage.move;
  foe.attackRate = stage.other;
  for (const key of ["hp", "max", "damage", "armor", "shield", "reach"])
    if (Number.isFinite(foe[key])) foe[key] *= rate;
}
function subscribeSignatures(run, bus) {
  const id = run.hero.id;
  if (!SIGNATURES[id] && id !== "mistral" && id !== "doubao") return;
  bus.on("onWaveStart", startSignature);
  bus.on("onWaveEnd", () => {
    for (const list of ["sauce", "herd", "phantoms"]) if (run[list]) poolClear(run, list);
    run.bunAim = null;
    run.signature = null;
  });
  if (id === "mimo") bus.on("onSpawn", ({foe}) => applyLag(foe, signatureStage(run)));
  if (id === "minimax") {
    bus.on("onHit", recordSlate);
    bus.on("onStatusTick", recordSlate);
  }
  if (id === "naibao") bus.on("onGuard", () => {
    const state = run.signature;
    if (!state || run.p.inv > 0 || state.guardAt > run.elapsed) return;
    state.guardAt = run.elapsed + signatureStage(run).guard;
    state.bounceAt = run.elapsed;
    run.p.inv = .42;
    weaponFX(run, run.p, "v8_bounce", 112, .29);
    run.sound("bounce");
  });
}
function startSignature({run}) {
  const id = run.hero.id;
  if (id === "doubao") {
    run.bunAim = null;
    run.sauceRegen = 0;
    poolClear(run, "sauce");
    return;
  }
  if (id === "mistral") {
    run.crust = breadHardness(run.wave);
    if (run.kit.some(wp => wp.id === "v8_bread"))
      spawnTick(run, run.p.x, run.p.y - 34, run.crust.name + " · 硬度 " + run.wave, "#ffde85", 1.3);
    return;
  }
  const stage = signatureStage(run);
  if (!stage) return;
  const state = run.signature = { next:stage.delay, guardAt:0, traceAt:0, sleepAt:SIGNATURE_TIMING.muse.sleepPeriod,
    slamAt:stage.slam, dreamUntil:0 };
  if (id === "muse") poolClear(run, "herd");
  if (id === "seed") poolClear(run, "phantoms");
  if (id === "minimax") { state.times = []; state.peaks = []; }
  if (id === "wenxin" && stage.power && !run.recovered) {
    run.recovered = true;
    signatureCall(run, "移速 +" + stage.mods.speed + "%", "#ffde68");
    weaponFX(run, run.p, "v8_miracle", 246, 1.14);
    weaponFX(run, run.p, "v8_star", 166, .82, {shards:7, lift:29});
  }
}
function signatureCall(run, text, color) {
  spawnTick(run, run.p.x, run.p.y-32, text, color, .65);
  run.sound("ult");
}
function signatureHit(run, power) {
  return {id:run.special.id, tier:specialTier(run), power:power*(1+run.stats.damage/100), color:run.hero.color};
}
function stunSignature(run, foe, seconds) {
  foe.stunUntil = Math.max(foe.stunUntil || 0, run.elapsed + seconds);
}
function applyAuraSlow(run, f, rate, seconds) {
  const active = f.auraUntil > run.elapsed;
  f.auraSlow = Math.max(active ? f.auraSlow : 0, rate);
  f.auraUntil = run.elapsed + seconds;
  // 豆沙与梦境光环按「进入」触发一次，不把每帧驻留算成重复施加。
  if (!active) run.events.emit("onStatusApply", f, null, 0, "slow");
}
function stepSignature(run, dt) {
  const stage = signatureStage(run), state = run.signature;
  if (!stage) return;
  if (stage.move) return;
  if (stage.mods) {
    if (stage.power && run.p.moving) driveChair(run, state, stage);
    return;
  }
  if (stage.frames) stepPhantoms(run, dt);
  if (stage.sleep) stepDream(run, state, stage, dt);
  if (stage.guard) stepBelly(run, state, stage);
  if (run.elapsed + 1e-8 < state.next) return;
  const target = Tt(run.foes, run.p, Infinity);
  if (!target && !stage.sleep && !stage.guard && !run.hostile.length) return;
  if (stage.frames) {
    if (!target) return;
    const cluster = crowdTarget(run, Math.hypot(run.viewW,run.viewH)*.52, stage.size*.5, false);
    projectPrism(run, stage, cluster || target);
  } else if (stage.sleep) releaseHerd(run, state, stage, target);
  else if (stage.guard) breatheGold(run, stage, target);
  else clapSlate(run, stage);
  state.next = run.elapsed + stage.delay;
}
function driveChair(run, state, stage) {
  const p = run.p;
  if (run.elapsed >= state.traceAt && p.dash <= 0) {
    state.traceAt = run.elapsed + .055;
    const ghost = poolTake(run, "ghosts");
    ghost.x = p.x; ghost.y = p.y; ghost.age = 0; ghost.pose = heroPose(run);
    run.ghosts.push(ghost);
  }
  for (const f of foeCandidates(run, p, p, 39, 2)) {
    if (!foeReady(f) || f.bumpUntil > run.elapsed || M(f, p) > (f.r + 36)**2) continue;
    f.bumpUntil = run.elapsed + stage.lock;
    stunSignature(run, f, .15);
    J(run, f, signatureHit(run, stage.power), stage.knock);
    weaponFX(run, f, "v8_impact", 83, .24);
  }
}

// 每槽两把有独立挥击进度的临时武器。远程弹道仍走原武器的命中逻辑，进化触发沿用本体冷却。
function copyArm(run, arm, slot, target, side) {
  const ghost = run.phantoms[slot] ??= poolTake(run, "phantoms");
  const angle = O(run.p, target) + side * (1.14 + slot * .24);
  const pos = Y(run, A(run.p, angle, 64 + 6 * slot), 12);
  Object.assign(ghost, pos, { id:arm.id, tier:arm.tier, original:arm, evolved:arm.evolved,
    volleyIndex:arm.volleyIndex, affix:arm.affix, aim:O(pos, target), swing:null });
  weaponFX(run, pos, "v8_phantom", 82, .55, {opacity:.67});
  weaponFX(run, pos, weaponArtId(arm), 45, .48, {opacity:.9});
  Be(run, ghost, target, vt(ghost, run.stats));
}
function projectPrism(run, stage, first) {
  const frames = [qt(first)], range = stage.size / 2, scan = SIGNATURE_TIMING.prism;
  const hit = signatureHit(run, stage.power);
  for (let k=1; k<stage.frames; k++) {
    let pick, best = range**2;
    for (const f of run.foes) {
      if (!foeReady(f) || M(f, run.camera) > (run.viewW**2 + run.viewH**2) / 4) continue;
      let min = Infinity;
      for (const point of frames) min = Math.min(min, M(f, point));
      if (min > best) { best = min; pick = f; }
    }
    const fallback = A(first, O(first, run.p) + (k===1 ? -.93 : .93), stage.size*.86);
    frames.push(pick ? qt(pick) : Y(run, fallback, range*.5));
  }
  const all = stage.copies === 2;
  const index = all ? 0 : Math.floor(run.rng()*run.kit.length);
  for (let i=index; i<(all ? run.kit.length : index+1); i++) {
    for (let j=0; j<stage.copies; j++) {
      const target = Tt(run.foes, run.p, Infinity) || first;
      copyArm(run, run.kit[i], all ? i*2+j : 0, target, j ? -1 : 1);
    }
  }
  for (let k=0; k<frames.length; k++) {
    const point = frames[k];
    const fx = spawnVFX(run, "prismFrame", point.x, point.y);
    fx.life = stage.stun; fx.size = stage.size;
    weaponFX(run, point, "v8_split", stage.size*.95, scan.scan);
    for (const f of foeCandidates(run, point, point, stage.size, 2)) {
      if (!foeReady(f) || Math.abs(f.x-point.x) > range+f.r || Math.abs(f.y-point.y) > range+f.r) continue;
      stunSignature(run, f, stage.stun);
      J(run, f, hit, 0);
    }
    if (frames.length === 1) continue;
    const end = frames[(k+1)%frames.length];
    weaponFX(run, point, "v8_laser", 28, .56, {to:qt(end)});
    for (const f of foeCandidates(run, point, end, scan.width, 2))
      if (foeReady(f) && Nt(point, end, f, scan.width)) J(run, f, hit, 30);
  }
  run.sound("laser");
}
function stepPhantoms(run, dt) {
  for (const arm of run.phantoms) {
    const s = arm.swing;
    if (!s?.stroke) continue;
    advanceStroke(run, s, dt);
    if ((s.age += dt) >= s.duration) arm.swing = null;
  }
}

// 递减队列存时间与伤害数值，不保存敌人、弹道或事件对象。回放永远不能成为下一次的样本。
function slatePeak(run) {
  const {times, peaks} = run.signature;
  while (times.length && run.elapsed - times[0] > SIGNATURE_TIMING.slate.record + 1e-8) {
    times.shift(); peaks.shift();
  }
  return peaks[0] || 0;
}
function recordSlate({run, hit, damage, type, kind}) {
  if (!run.signature || !(damage > 0) || hit?.replay) return;
  if (type === "onStatusTick" && (kind === "lava" || kind === run.field?.spec.id || Object.hasOwn(HAZARDS, kind))) return;
  slatePeak(run);
  const {times, peaks} = run.signature;
  while (peaks.length && peaks.at(-1) <= damage) { times.pop(); peaks.pop(); }
  if (times.at(-1) !== run.elapsed) { times.push(run.elapsed); peaks.push(damage); }
}
function interruptFoe(f) {
  f.aimTime = f.inflateTime = f.lungeTime = f.charge = f.cut = f.vanish = f.reveal = 0;
  f.fuse = 0; f.blinkTo = null;
  // 新怪的蓄力、连段和扫射有独立时钟。只眩晕会在解控第一帧补发旧招。
  // 已经投出的落区独立存在；打断尚未发出的追加炮，不抹去地上已显示的预警。
  if (f.move) {
    f.cast = f.laser = f.rushLeft = f.lines = f.followUp = f.rounds = f.chain = 0;
    f.charging = f.turned = f.returnRush = f.center = false;
    f.ground = f.focus = null;
    // 闪现落地到冲刺期间临时禁用接触；若冲刺被取消，不能永久穿过玩家。
    if (f.move === "tideBlink" && f.touchAt === Infinity) f.touchAt = 0;
  }
  f.attack = Math.max(f.attack, 1);
  f.skill = Math.max(f.skill, 1);
}
function clapSlate(run, stage) {
  const full = !!stage.replay, p = run.p;
  const peak = slatePeak(run);
  const hit = {id:run.special.id, power:peak*(stage.replay || 0), replay:true, color:"#ff978c"};
  if (!full) weaponFX(run, p, "v8_wave", stage.radius*2, .4, {opacity:.62});
  weaponFX(run, p, "v8_slate", 90, .43);
  weaponFX(run, p, "v8_clap", 156, .38);
  if (full) {
    run.sound("ult");
    weaponFX(run, run.camera, "v8_film", run.viewW*.48, .39, {opacity:.16});
    const wave = spawnVFX(run, "echoWave", run.camera.x, run.camera.y);
    wave.life = .82; wave.width = run.viewW; wave.height = run.viewH;
  }
  run.sound("clap");
  poolFilter(run, "hostile", b => !full && M(b, p) > (stage.radius+b.r)**2);
  for (const f of run.foes) {
    if (!foeReady(f) || (!full && M(f, p) > (stage.radius+f.r)**2)) continue;
    interruptFoe(f);
    stunSignature(run, f, stage.stun);
    if (full && peak > 0) J(run, f, hit, stage.knock);
    else {
      const angle = O(p, f), force = stage.knock * (f.staged ? .1 : 1);
      f.kx += Math.cos(angle)*force; f.ky += Math.sin(angle)*force;
    }
    if (full) markStatus(run, f, "shock", 0, stage.expose);
  }
}
function stepDream(run, state, stage, dt) {
  const sleep = run.elapsed >= state.sleepAt;
  if (sleep) state.sleepAt += SIGNATURE_TIMING.muse.sleepPeriod;
  if (state.dreamUntil > run.elapsed) run.heal(SIGNATURE_TIMING.muse.regen * dt);
  for (const f of foeCandidates(run, run.p, run.p, stage.radius, 2)) {
    if (!foeReady(f) || M(run.p, f) > (stage.radius+f.r)**2) continue;
    if (!(f.auraUntil > run.elapsed)) weaponFX(run, f, "v8_nap", 35, .52);
    applyAuraSlow(run, f, stage.slow, .12);
    if (sleep) {
      stunSignature(run, f, stage.sleep);
      f.asleep = true;
    }
  }
  if (run.herd.length) poolFilter(run, "herd", advanceAlpaca, dt);
}
function releaseHerd(run, state, stage, target) {
  const cfg = SIGNATURE_TIMING.muse, dir = target ? O(run.p, target) : 0;
  if (stage.shield) {
    state.dreamUntil = run.elapsed + stage.shield;
    signatureCall(run, "减伤 " + Math.round((1-cfg.damage)*100) + "%", "#d1caff");
    weaponFX(run, run.p, "v8_infinity", 168, .68);
  }
  const hit = signatureHit(run, stage.power + run.stats.engineering);
  for (let i=0; i<stage.count; i++) {
    const a = poolTake(run, "herd");
    a.age = 0; a.hit = hit; a.dream = !!stage.shield;
    a.phase = $ * i / stage.count;
    a.lane = (i%3-1)*.18;
    a.life = stage.shield || cfg.flight;
    const angle = dir + .66*(i-(stage.count-1)*.5);
    a.vx = Math.cos(angle)*cfg.speed; a.vy = Math.sin(angle)*cfg.speed;
    a.x = run.p.x; a.y = run.p.y;
    if (a.dream) dreamPoint(run, a);
    weaponFX(run, a, "v8_bubble", 66, .42);
    run.herd.push(a);
  }
  run.sound("heal");
}
function dreamPoint(run, a) {
  const phase = a.phase + a.age * $ / SIGNATURE_TIMING.muse.cycle;
  a.x = run.camera.x + Math.sin(phase) * run.viewW * .485;
  a.y = run.camera.y + (Math.sin(2*phase)*.31 + a.lane) * run.viewH;
}
function advanceAlpaca(a, run, dt) {
  a.age += dt;
  if (a.age > a.life) return false;
  const from = qt(a);
  if (a.dream) {
    dreamPoint(run, a);
    a.vx = a.x - from.x;
  } else {
    a.x += a.vx * dt; a.y += a.vy * dt;
    if (a.x < 18 || a.x > run.w-18) a.vx *= -1;
    if (a.y < 18 || a.y > run.h-18) a.vy *= -1;
    Y(run, a, 18);
  }
  const cfg = SIGNATURE_TIMING.muse, width = a.dream ? 47 : 24;
  for (const f of foeCandidates(run, from, a, width, 2)) {
    if (!foeReady(f) || f.alpacaAt > run.elapsed || !Nt(from, a, f, width)) continue;
    f.alpacaAt = run.elapsed + cfg.lock;
    if (a.dream) { stunSignature(run, f, .43); f.asleep = true; }
    a.hit.origin = from;
    J(run, f, a.hit, cfg.knock);
    weaponFX(run, f, "v8_star", 52, .23);
    if (!a.dream) {
      const next = Tt(run.foes, a, 600);
      const dir = next && next !== f ? O(a, next) : O(f, a);
      a.vx = Math.cos(dir)*cfg.speed; a.vy = Math.sin(dir)*cfg.speed;
      break;
    }
  }
  return true;
}

function stepBelly(run, state, stage) {
  const cfg = SIGNATURE_TIMING.belly, p = run.p;
  for (const f of foeCandidates(run, p, p, stage.radius, 2)) {
    if (!foeReady(f) || f.bumpUntil > run.elapsed || M(p, f) > (stage.radius+f.r)**2) continue;
    f.bumpUntil = run.elapsed + cfg.lock;
    if (state.bounceAt !== run.elapsed) run.sound("bounce");
    state.bounceAt = run.elapsed;
    J(run, f, signatureHit(run, stage.power*.68), stage.knock);
    weaponFX(run, f, "v8_bounce", 64, .24);
  }
  if (!stage.slam) return;
  if (run.elapsed + 1e-8 >= state.slamAt) {
    state.slamAt = run.elapsed + stage.slam;
    state.growAt = run.elapsed;
    state.ring = 0;
    state.slam = null;
    run.sound("ult");
  }
  if (state.ring == null || state.ring >= cfg.rings.length ||
      run.elapsed < state.growAt + .31 + state.ring * cfg.gap) return;
  const hit = signatureHit(run, stage.power*1.4);
  if (!state.ring) {
    state.slam = qt(p);
    for (let j=0; j<cfg.flames; j++) signatureShot(run, p, hit, $ * j/cfg.flames, "flame");
  }
  const radius = cfg.rings[state.ring++], center = state.slam;
  hit.origin = center;
  shake(run, 3, center);
  weaponFX(run, center, "v8_quake", radius*2.1, .48, {opacity:.81});
  weaponFX(run, center, "v8_flicker", radius, .39, {shards:8});
  for (const f of foeCandidates(run, center, center, radius, 2)) {
    if (!foeReady(f) || M(f, center) > (radius+f.r)**2) continue;
    J(run, f, hit, stage.knock*.68);
    markStatus(run, f, "burn", hit.power, cfg.burn, true, hit.id);
  }
}
function breatheGold(run, stage, target) {
  const cfg = SIGNATURE_TIMING.belly, p = run.p;
  const dir = target ? O(p, target) : p.runDir*Math.PI/4;
  const hit = signatureHit(run, stage.power);
  const fx = spawnVFX(run, "goldBreath", p.x, p.y);
  fx.dir = dir; fx.life = cfg.breath; fx.reach = stage.reach; fx.arc = stage.arc;
  run.sound("flame");
  nearbyArc(run, p, stage.reach, dir, stage.arc, f => {
    J(run, f, hit, 120);
    markStatus(run, f, "burn", hit.power, cfg.burn, true, hit.id);
    weaponFX(run, f, "v8_burn", 47, .5);
  });
};

/* === systems/signature-weapons.js === */
"use strict";

// 连抛、碎屑、弹反和火球都借用 shots。落点用池内坐标保存，不持有目标引用。
function bunTarget(run, input, reach) {
  if (input?.autoBun) run.bunAim = null;
  const point = run.bunAim || input?.cursor;
  if (point && (run.bunAim || Tt(run.foes, point, 80))) {
    const dist = Math.sqrt(M(run.p, point));
    return dist <= reach ? point : A(run.p, O(run.p, point), reach);
  }
  return Tt(run.foes, run.p, reach);
}
function throwBuns(run, arm, target, hit) {
  run.bunAim = null;
  const stage = BUN_STAGES[Math.min(arm.tier, w[arm.id].skillCap) - 1];
  const time = SIGNATURE_TIMING.bun, dir = O(run.p, target);
  for (let i = 0; i < stage.count; i++) {
    const to = A(target, dir + Math.PI/2, (i - (stage.count-1)/2) * stage.radius * .59);
    const bun = spawnShot(run, hit, arm.x, arm.y, dir, 0, 12, 1);
    bun.signature = "bun";
    bun.stage = stage;
    bun.to = Y(run, poolPoint(bun, to), 12);
    bun.age = -i * time.gap;
    bun.color = "#ff9073";
    bun.flight = time.flight;
  }
  run.sound("shoot");
}
function landBun(run, bun) {
  const { stage, to, power } = bun;
  const field = poolTake(run, "sauce");
  field.x = to.x; field.y = to.y;
  field.age = 0; field.next = 0; field.life = stage.life;
  field.r = stage.radius * (1 + run.stats.range / 100);
  field.stage = stage; field.power = power;
  run.sauce.push(field);
  weaponFX(run, to, "v8_burst", field.r * 2.12, .36);
  weaponFX(run, to, "v8_drop", field.r, .37, {shards:5, lift:21});
  weaponFX(run, to, "v8_steam", field.r, .48, {opacity:.65});
  bun.origin = to;
  for (const f of foeCandidates(run, to, to, field.r, 2))
    if (foeReady(f) && M(f, to) <= (field.r + f.r)**2) J(run, f, bun, stage.knock);
  if (stage.chance === 1 || run.rng() < stage.chance) {
    const snack = spawnDrop(run, "v8_snack", to.x, to.y, stage.heal);
    snack.shield = stage.shield;
  }
  pulseSauce(field, run, 0);
  run.sound("hit");
  if (stage.regen) shake(run, 2, to);
  bun.left = 0;
}
function pulseSauce(field, run, dt) {
  const { stage } = field;
  field.age += dt;
  if (field.age >= field.life) return false;
  if (field.age + 1e-8 >= field.next) {
    const interval = SIGNATURE_TIMING.bun.pulse;
    field.next += interval;
    for (const f of foeCandidates(run, field, field, field.r, 2)) {
      if (!foeReady(f) || M(field, f) > (field.r + f.r)**2) continue;
      applyAuraSlow(run, f, stage.slow, interval + .05);
      if (stage.burn) markStatus(run, f, "burn", field.power * stage.burn, 1.5, true, "v8_bun");
    }
  }
  // 多块豆沙重叠时取最高回复，避免同一轮三连抛重复计时。
  if (stage.regen && M(run.p, field) <= field.r**2) run.sauceRegen = Math.max(run.sauceRegen, stage.regen);
  return true;
}
function stepSignatureWeapons(run, dt) {
  if (!run.sauce?.length) return;
  run.sauceRegen = 0;
  poolFilter(run, "sauce", pulseSauce, dt);
  if (run.sauceRegen) run.heal(run.sauceRegen * dt);
}

function signatureShot(run, origin, hit, dir, kind) {
  const spec = SIGNATURE_SHOTS[kind];
  const shot = spawnShot(run, hit, origin.x, origin.y, dir, spec.speed, spec.radius, spec.reach);
  shot.signature = kind;
  shot.power = Math.max(1, hit.power * spec.power);
  shot.pierce = spec.pierce;
  return shot;
}
function advanceSignatureShot(run, shot, dt) {
  shot.age += dt;
  if (shot.signature === "bun") {
    if (shot.age >= shot.flight) landBun(run, shot);
    return;
  }
  const spec = SIGNATURE_SHOTS[shot.signature];
  const from = poolPoint(shot, shot), distance = Math.min(shot.left, shot.speed * dt);
  shot.left -= distance;
  shot.x += Math.cos(shot.dir) * distance;
  shot.y += Math.sin(shot.dir) * distance;
  for (const foe of foeCandidates(run, from, shot, shot.r)) {
    if (!foeReady(foe) || shot.hits.has(foe) || !Nt(from, shot, foe, shot.r)) continue;
    shot.hits.add(foe);
    J(run, foe, shot, spec.knock);
    if (spec.burn) markStatus(run, foe, "burn", shot.power, spec.burn, true, shot.id);
    if (shot.pierce-- <= 0) { shot.left = 0; break; }
  }
}

// 只弹回普通敌弹。狙击线、深海特殊弹和地图异变有各自的预警与结算。
const reflectable = b => !b.sniper && !b.deep && !b.hazard && b.life > 0;
function breadTarget(run, arm, reach) {
  const near = Tt(run.foes, run.p, reach);
  if (near || arm.tier < w[arm.id].skillCap) return near;
  return run.hostile.find(b => reflectable(b) && M(b, run.p) <= (reach + b.r)**2);
}
function sweepContains(p, target, swing) {
  const { radius, dir, stage } = swing;
  return M(p, target) <= (radius + target.r)**2 && Math.cos(O(p, target) - dir) >= Math.cos(stage.arc);
}
function reflectBread(run, swing) {
  if (!run.hostile.length) return;
  poolFilter(run, "hostile", b => {
    if (!reflectable(b) || !sweepContains(run.p, b, swing)) return true;
    const shot = signatureShot(run, b, swing.hit, Math.atan2(-b.vy, -b.vx), "return");
    shot.power = Math.max(shot.power, b.damage * 2);
    weaponFX(run, b, "v8_clang", 54, .23);
    return false;
  });
}
function swingBread(run, arm, target, radius, hit) {
  const stage = BREAD_STAGES[Math.min(arm.tier, w[arm.id].skillCap) - 1];
  const crust = run.crust;
  const heavy = ++arm.volleyIndex % 2 === 0, dir = O(run.p, target);
  hit.power *= crust.power * (heavy ? 1.5 : 1);
  hit.armorPierce = heavy && stage.heavyPierce || Math.min(1, stage.pierce + crust.pierce);
  hit.color = "#ffcb63";
  beginSwing(arm, dir, radius, Math.sqrt(M(run.p, target)));
  const swing = arm.swing;
  Object.assign(swing, {stage, hit, heavy, duration:Math.min(swing.duration, SIGNATURE_TIMING.bread.duration)});
  const tip = A(run.p, dir, radius);
  weaponFX(run, A(run.p, dir, radius * .45), heavy ? "v8_impact" : "v8_slash",
    radius * (heavy ? .85 : 1.54), .25, {angle:dir});
  let connected = false;
  for (const foe of foeCandidates(run, run.p, run.p, radius + stage.width, 2)) {
    if (!foeReady(foe) || !(heavy ? Nt(run.p, tip, foe, stage.width) : sweepContains(run.p, foe, swing))) continue;
    if (!connected) {
      connected = true;
      weaponFX(run, foe, "v8_clang", heavy ? 102 : 72, .24);
      shake(run, heavy ? 3 : 1.5, foe);
      run.sound("clang");
    }
    J(run, foe, hit, stage.knock * crust.knock * (heavy ? 1.35 : 1));
    if (!foeReady(foe)) continue;
    if (heavy && stage.stun) {
      markStatus(run, foe, "break", 0, SIGNATURE_TIMING.bread.breakTime, true, arm.id);
      stunSignature(run, foe, stage.stun);
    }
  }
  if (!connected) run.sound("swish");
  if (!stage.crumbs) return;
  reflectBread(run, swing);
  for (let k = 0; k < stage.crumbs; k++)
    signatureShot(run, run.p, hit, dir + (2*k/(stage.crumbs-1)-1)*stage.arc, "crumb");
}
function advanceBread(run, arm, dt) {
  const swing = arm.swing;
  if (swing.stage.crumbs && swing.age < swing.duration && dt > 0) reflectBread(run, swing);
};

/* === engine/signature-render.js === */
"use strict";

// 持续范围绘在地面，敌人状态跟随精灵，短效只消费对象池中的快照。
function paintSignatureGround(ctx, run, reduced, preview) {
  if (preview && !run.tea) {
    const arm = run.kit.find(s => s.id === "v8_bun");
    if (arm) {
      const stage = BUN_STAGES[Math.min(arm.tier,w[arm.id].skillCap) - 1];
      const size = stage.radius * 2 * (1 + run.stats.range / 100);
      drawWeaponSprite(ctx,"v7_aim",preview.x,preview.y,size,size,0,.92);
      drawWeaponSprite(ctx,"v8_bun",preview.x,preview.y,38,null,0,.93);
    }
  } else if (run.bunAim) {
    const aim = run.bunAim;
    drawWeaponSprite(ctx, "v8_bun", aim.x, aim.y, 32, null, 0, .66);
  }
  for (const f of run.sauce || []) {
    const alpha = Math.min(.64, (f.life - f.age)*1.4);
    drawWeaponSprite(ctx, "v8_sauce", f.x, f.y, f.r*2, f.r*2, 0, alpha);
    if (f.stage.burn) drawWeaponSprite(ctx, "v8_quake", f.x, f.y, f.r*2, f.r*2, 0, alpha*.84);
    if (f.stage.regen && M(run.p, f) < f.r**2) drawWeaponSprite(ctx, "v8_guard", run.p.x, run.p.y+22, 74, 34, 0, .8);
  }
  if (!run.signature) return;
  const stage = signatureStage(run), p = run.p;
  if (stage?.sleep)
    drawWeaponSprite(ctx, "v8_mist", p.x, p.y, stage.radius*2, stage.radius*2, reduced ? 0 : run.elapsed*.3, .6);
  if (stage?.mods && stage.power && p.moving) {
    const dir = p.runDir*Math.PI/4, tail = A(p, dir, -46);
    drawWeaponSprite(ctx, "v8_jet", tail.x, tail.y+17, reduced ? 76 : 81+9*Math.sin(run.elapsed*40), 34, dir, .91);
  }
}
function paintSignatureMark(ctx, run, f, reduced) {
  if (f.arrival > 0) return;
  if (f.moveRate) {
    const max = f.moveRate === .01;
    const phase = reduced ? 0 : Math.floor(run.elapsed * (max ? 1 : 7));
    drawWeaponSprite(ctx, "v8_spinner", f.x, f.y-f.r-16, max ? 29 : 19, null, phase*Math.PI/4, max ? 1 : .77);
    if (max && (reduced || (Math.floor(run.elapsed*6)+f.lifeId)%3 === 0))
      drawWeaponSprite(ctx, "v8_glitch", f.x, f.y, f.r*3.8, null, 0, .73);
  }
  if (f.stunUntil > run.elapsed)
    drawWeaponSprite(ctx, f.asleep ? "v8_nap" : "v8_stun", f.x, f.y-f.r-15, 32, null, 0, .96);
}
function paintSignatureActor(ctx, run, reduced) {
  const p = run.p, state = run.signature;
  if (!state) return;
  if (state.dreamUntil > run.elapsed) drawWeaponSprite(ctx, "v8_dream", p.x, p.y, 102, null, 0, .73);
  const stage = signatureStage(run);
  if (stage?.guard) {
    const dt = run.elapsed - state.bounceAt;
    const wave = !reduced && dt < .32 ? Math.sin(dt*28)*(1-dt/.32)*.23 : 0;
    const size = stage.radius*2;
    drawWeaponSprite(ctx, "v8_elastic", p.x, p.y+4, size*(1+wave), size*(1-wave), 0,
      state.guardAt > run.elapsed ? .24 : .83);
  }
  for (const a of run.herd || []) {
    const lift = reduced ? 0 : 24 * Math.abs(Math.sin(a.age*10 + a.phase));
    ctx.save();
    ctx.translate(a.x, a.y-lift);
    if (a.vx < 0) ctx.scale(-1, 1);
    drawWeaponSprite(ctx, "v8_alpaca", 0, 0, a.dream ? 52 : 46, null, -.08, Math.min(.95, (a.life-a.age)*5));
    ctx.restore();
  }
}
function paintBellySlam(ctx, run) {
  const age = run.elapsed - run.signature.growAt;
  if (age >= SIGNATURE_TIMING.belly.grow) return;
  const k = Math.min(1, age/.24, (SIGNATURE_TIMING.belly.grow-age)*3);
  const lift = age < .31 ? Math.sin(Math.PI*age/.31)*54 : 0;
  const squash = age >= .31 ? Math.max(0, .26-(age-.31)*2.3) : 0;
  ctx.translate(0, 35-lift);
  ctx.scale(1+k*.72+squash, 1+k*.72-squash);
  ctx.translate(0, -35);
}
function drawSignatureProjectile(ctx, shot) {
  if (shot.signature === "bun") {
    if (shot.age < 0) return;
    const t = shot.age/shot.flight, size = shot.stage.regen ? 74 : 41;
    const x = shot.x+(shot.to.x-shot.x)*t, y = shot.y+(shot.to.y-shot.y)*t;
    St(ctx, x, y, size*.4);
    drawWeaponSprite(ctx, "v8_steam", x, y-Math.sin(t*Math.PI)*SIGNATURE_TIMING.bun.height-size*.58,
      size*.85, null, 0, .8);
    drawWeaponSprite(ctx, payloadArtId(shot), x, y-Math.sin(t*Math.PI)*SIGNATURE_TIMING.bun.height,
      size, null, 1.5*t-.75);
    return;
  }
  const spec = SIGNATURE_SHOTS[shot.signature];
  drawWeaponSprite(ctx, spec.sprite, shot.x, shot.y, spec.size, null,
    shot.dir + (shot.signature === "crumb" ? shot.age*10 : 0));
}
function drawBakery(ctx, run, arm) {
  const art = weaponArtId(arm);
  if (arm.id === "v8_bun") return drawWeaponSprite(ctx, art, arm.x, arm.y-6*arm.recoil, 41);
  const s = arm.swing, giant = arm.tier >= w[arm.id].skillCap;
  if (!s) return drawWeaponSprite(ctx, art, arm.x, arm.y, giant ? 77 : 49, null, arm.aim + Math.PI/4);
  const t = s.age/s.duration;
  const angle = s.dir + (s.heavy ? -.48*(1-t) : (2*t-1)*s.stage.arc);
  const reach = s.radius * (s.heavy ? .72+.28*Math.sin(t*Math.PI) : 1);
  const point = A(run.p, angle, reach*.53);
  drawWeaponSprite(ctx, art, point.x, point.y, reach*.76, null, angle + Math.PI/4);
}
function paintSignatureFX(ctx, fx) {
  const t = fx.age/fx.life, fade = 1-t*t;
  if (fx.kind === "prismFrame") {
    drawWeaponSprite(ctx, "v8_frame", fx.x, fx.y, fx.size, fx.size, 0, fade);
    drawWeaponSprite(ctx, "v8_laser", fx.x, fx.y+(t-.5)*fx.size, fx.size, 17, 0, fade);
  } else if (fx.kind === "echoWave") {
    drawWeaponSprite(ctx, "v8_echo", fx.x+(t-.5)*fx.width*1.6, fx.y, fx.width*.88, fx.height, 0, .59*fade);
  } else {
    // 吐息原图的尖端朝左。以嘴部为圆心，将三股火焰铺满实际扇角。
    const reach = fx.reach * Math.min(1, .5+t*2.3);
    for (let i=-1; i<=1; i++) {
      const dir = fx.dir + i*fx.arc*.6;
      const mid = A(fx, dir, reach*.52);
      drawWeaponSprite(ctx, "v8_breath", mid.x, mid.y, reach, reach*Math.sin(fx.arc)*.96, dir, .7*fade);
    }
  }
};

/* === systems/subscriptions.js === */
"use strict";
// 事件按注册顺序执行。数值由模拟层结算，演出和词条在这里订阅；不另开定时器、不另掷掉落。
function subscribeCombat(run) {
  const bus = createCombatBus(run);
  bus.on("onSpawn", announceEnemy);
  bus.on("onHit", ({ run, foe, hit, damage }) => onArsenalHit(run, foe, hit, damage));
  bus.on("onHit", ({ run, foe, hit }) => buildHit(run, foe, hit));
  bus.on("onStatusTick", event => STATUS_PRESENTERS[event.kind]?.(event));
  bus.on("onKill", ({ run, foe }) => run.dropEliteChest(foe));
  bus.on("onWaveEnd", closeHazards);
  bus.on("onWaveEnd", event => {
    event.salvage = event.run.settleGroundTokens(event.outcome === "cleared");
    // 保底箱走正常拾取流程，低危险也能开箱进化。死亡、放弃不触发。
    const r = event.run;
    if (event.outcome === "cleared" && r.waveCfg.supply)
      spawnDrop(r, r.waveCfg.supply, r.p.x, r.p.y - 95, 0, false, 23);
  });
  subscribeSynergy(bus);
  subscribeDeepArms(bus);
  subscribeDeepFoes(bus);
  subscribeShoal(bus);
  subscribeSignatures(run, bus);
  subscribeCollection(run,bus);
  return bus;
}
function announceEnemy({ run, foe, elapsed, debut }) {
  // 对象池里同一引用再次出生代表另一只敌人。
  run.defeated.delete(foe);
  if (foe.staged) {
    run.sound("boss");
    run.talk.say("appear", elapsed);
    run.talk.say("bossAppear", elapsed);
  }
  if (!debut || !FOE_DEBUT.has(foe.id)) return;
  const text = foe.name + " · " + FOE_DEBUT.get(foe.id)[3];
  run.effect("text", {
    x: W(foe.x, run.camera.x - run.viewW / 2 + 130, run.camera.x + run.viewW / 2 - 130),
    y: Math.max(foe.y - foe.r, run.camera.y - run.viewH / 2 + 95),
  }, { text, color: "#ffdf9a", life: 1.65 });
}
function showPulse({ run, foe, damage, kind }) {
  const fire = kind === "burn";
  spawnTick(run, foe.x + (fire ? 13 : -13), foe.y - (fire ? 13 : 3),
    Math.round(damage * 10) / 10, fire ? "#ff9e56" : "#a9fd65", 0.55);
  weaponFX(run, foe, fire ? "rocket_sparks" : "poison_bubble", foe.r * 1.85, 0.27,
    { shards: fire ? 3 : 2, lift: 12 });
}
const STATUS_PRESENTERS = {
  burn: showPulse,
  venom: showPulse,
  lava({ run, foe }) {
    foe.flash = 0.06;
    run.effect("spark", foe, { color: "#ffb450", life: 0.2 });
  },
  poisonField({ run, foe, damage }) {
    // 毒场可逐帧、逐层入账；飘字每只敌人每半秒合计一次。
    foe.poisonTotal = (foe.poisonTotal || 0) + damage;
    if (foe.hp === 0 || run.elapsed >= (foe.poisonTextAt ?? 0)) {
      if (foe.poisonTotal >= 0.05) {
        const text = Number(foe.poisonTotal.toFixed(foe.poisonTotal < 10 ? 1 : 0));
        spawnTick(run, foe.x - 10, foe.y - 7, text, "#a9fd65", 0.48);
        foe.poisonTotal = 0;
      }
      foe.poisonTextAt = run.elapsed + 0.5;
    }
  },
};;

/* === ui/combo-cues.js === */
"use strict";
// 只做静态推演：不改背包，不抽随机数。使用交易的同阶判断、角色限制、套装表与融合核心定义。
function fusionSlots(run, pair, counts=run.counts) {
  const indices = [];
  run.kit.forEach((wp,i) => {
    const tag = w[wp.id].tag;
    if (pair.some(name => {
      const spec = DUO_CORES[name];
      return isCoreWeapon(spec,wp) || (spec.tag === tag && counts[tag] >= (spec.count || 2)) ||
        (spec.crit && tag === "算力" && counts[tag] >= 2);
    })) indices.push(i);
  });
  if (pair.includes("召唤") && run.special?.id === "chemical_cat") indices.push(6);
  return indices;
}
function comboCue(run, entry) {
  const syn = run.synergy, labels = [], slots = new Set();
  const matching = predicate => run.kit.flatMap((wp,i) => predicate(wp) ? [i] : []);
  const add = (label,indices=[]) => {
    if (!labels.includes(label)) labels.push(label);
    for (const i of indices) if (i >= 0) slots.add(i);
  };
  if (!entry) return null;
  const {id, type, duo} = entry, wp = type === "weapon", item = type === "item";
  if (wp && !Xt(run,entry)) return null;
  if (duo) {
    const card = DUO_TABLE[duo];
    if (duoReady(run,duo)) add("双重祝福",fusionSlots(run,card.cores));
  } else {
    const kit = run.kit.slice(), counts = {...run.counts};
    const mods = item ? (definition(entry).mods || {}) : entry.key ? {[entry.key]:entry.value} : {};
    let crit = syn.rawCrit + (mods.crit || 0);
    const recipe = wp && EVOLUTION_RECIPES[id];
    let addsSlot = false;
    if (wp) {
      const tag = w[id].tag, same = matching(k=>ct(k,entry));
      addsSlot = kit.length < 6;
      if (recipe && run.items.includes(recipe.passive) &&
          (entry.tier===MAX_TIER || entry.tier===MAX_TIER-1 && same.length))
        add(entry.tier===MAX_TIER ? "开箱进化" : "合后进化",same);
      if (same.length) add("可合成",same);
      if (addsSlot) {
        kit.push(entry);
        if (++counts[tag] % 2 === 0) {
          crit += (yt[tag].bonus(counts[tag]/2).crit || 0) - (yt[tag].bonus(counts[tag]/2-1).crit || 0);
          add("羁绊+1", matching(k=>w[k.id].tag===tag));
          for (const pair of V4_LINKS)
            if (pair.includes(tag) && !linkActive(run,pair) && linkActive({counts},pair))
              add("双系联动",matching(k=>pair.slice(0,2).includes(w[k.id].tag)));
        }
      }
    }
    if (item && !run.items.includes(id)) {
      const pair = matching(k => !k.evolved && EVOLUTION_RECIPES[k.id]?.passive === id);
      const ready = pair.filter(i=>run.kit[i].tier === MAX_TIER);
      if (ready.length) add("开箱进化",ready);
      else if (pair.length) add("进化配件",pair);
    }
    for (const [key, spec] of Object.entries(DUO_TABLE)) {
      if (!duoReady(run,key) && spec.cores.every(name=>hasCore(run,DUO_CORES[name],kit,counts,crit)))
        add(syn.learned.has(key) ? "恢复祝福" : "祝福入池",fusionSlots(run,spec.cores,counts));
    }
    if (entry.key) {
      const relevant = matching(k=> w[k.id].stat===entry.key ||
        (entry.key==="crit" && (w[k.id].tag==="算力"||w[k.id].traits.includes("暴击"))));
      if(relevant.length) add("属性联动",relevant);
    }
    if (syn.wire) {
      const {trigger,weapon} = syn.wire, selected = run.kit.indexOf(weapon);
      const tag = wp && w[id].tag;
      const grantsStatus = wp && (counts[tag]>=2 || run.stats.slow>0 || w[id].elements?.length ||
        ["pliers","v4_drill","v4_anchor","ban_seal","white_rice"].includes(id) ||
        Object.values(DUO_CORES).some(spec=>hasElement(spec,id)));
      const betterCrit = trigger==="crit" && crit>syn.rawCrit && syn.rawCrit<100;
      const boost = {...run.stats};
      Q(boost,mods);
      const stronger = wirePower({stats:boost},weapon,trigger) > wirePower(run,weapon,trigger);
      if (addsSlot && (trigger!=="status" || grantsStatus) || betterCrit || stronger)
        add("接线联动",[selected]);
    }
  }
  return labels.length ? { labels,slots:[...slots] } : null;
}
function comboBadge(run, entry) {
  const cue = comboCue(run,entry);
  if (!cue) return "";
  return `data-combo="${cue.labels[0]}" data-badge="${cue.labels[0]==="开箱进化"?"可进化":cue.labels[0]}" data-combo-all="${cue.labels.join(" · ")}" data-slots="${cue.slots.join(" ")}" aria-description="${cue.labels.join("，")}"`;
}
function cueStrip(run,cue=null) {
  return `<div class="v5-echo" aria-label="已装备武器">${run.kit.map((wp,i) =>
     `<span data-gear="${i}" title="${weaponDisplayName(wp)} · ${mt[wp.tier-1]}" class="${cue?.slots.includes(i) ? "v5-match" : ""}">${D(weaponArtId(wp))}</span>`).join("")}
    ${run.special?.id === "chemical_cat" ? `<span data-gear="6" class="${cue?.slots.includes(6) ? "v5-match" : ""}" title="专属道具 · 化学猫猫？！">${D(definition(run.special).icon)}</span>` : ""}
    <small>${cue?.labels.join(" · ") || "已装备"}</small></div>`;
}
function cueDetail(run,entry) {
  const cue = comboCue(run,entry);
  return cue ? cueStrip(run,cue) : "";
}
// 预览沿用交易详情的隔离试算，包含角色被动、上限和羁绊，不把商品文案当作实际增量。
const shopCueTarget = ":is([data-combo],.shop .product:not(.sold))";
function shopLedger(run, index) {
  const offer = run.shop[index];
  const quote = offer && tradePreview(run, "buy", Number(index));
  const changed = quote?.stats || [];
  const core = ["hp","damage","armor","crit","speed","haste","dodge","harvest"];
  const keys = [...new Set([...changed.map(stat => stat.key), ...core])].slice(0,Math.max(8,changed.length));
  const num = n => Math.round(n * 100) / 100;
  const hint = !offer ? "选商品看变化" : !quote ? "武器位已满" :
    run.balance < offer.price ? "还差 "+(offer.price-run.balance)+" Token" :
    changed.length ? "购入后 · "+definition(offer).name : "角色属性不变";
  const short = { hp:"生命", haste:"攻速", dashReduction:"冲刺减冷", leech:"吸血", crit:"暴击" };
  return `<header><b>角色属性</b><small>${hint}</small></header>
    <div class="v15-values">${keys.map(key => {
      const [name,,unit=""] = Z[key];
      const row = changed.find(s => s.key === key);
      const value = num(run.stats[key]) + unit;
      return `<div data-stat="${key}" title="${row ? row.text : name+" "+value}"><span>${short[key] || name}</span>
        <b>${value}</b>${row ? `<strong class="v15-delta ${row.down?"down":"up"}">→${num(row.to)}${unit}</strong>` : ""}</div>`;
    }).join("")}</div>`;
}
function shopImpulse(screen, action, index) {
  if (tt.motion.matches) return;
  const selector = {lock:`[data-action="lock"][data-i="${index}"]`,
    roll:".product:not(.locked)",buy:".product.sold",merge:".inventory"}[action];
  const nodes = action === "buy" ? [screen.querySelectorAll(".product")[index]] : screen.querySelectorAll(selector);
  for (const el of nodes) el?.animate?.([{transform:"scale(.955)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],
    {duration:210, easing:"ease-out"});
}
// 点击查看详情时保留对应的装备提示；触屏从按下时就显示，划离或取消则清掉。
function markCue(screen, card) {
  const slots = card?.dataset.slots?.split(" ") || [];
  for (const el of screen.querySelectorAll("[data-gear]"))
    el.classList.toggle("v5-match", slots.includes(el.dataset.gear));
  for (const el of screen.querySelectorAll("[data-combo]"))
    el.classList.toggle("v5-seeing", el === card);
  const ledger = screen.querySelector(".shop .v15-ledger");
  if (ledger && m?.phase === "shop") {
    const index = card?.querySelector('[data-action="buy"]')?.dataset.i || "";
    if ((ledger.dataset.preview || "") !== index) {
      ledger.dataset.preview = index;
      ledger.innerHTML = shopLedger(m,index);
    }
  }
  const line = screen.querySelector(".v5-echo small");
  if (line) line.textContent = card?.dataset.comboAll || "已装备";
}
// 方向键 / Tab 操作货架时，静止在另一张商品上的鼠标不能抢走报价。
function currentCue(screen) {
  const focused = document.activeElement?.closest(shopCueTarget);
  if (focused && screen.contains(focused) && document.activeElement.matches(":focus-visible")) return focused;
  return screen.querySelector(`${shopCueTarget}:hover`) || screen.querySelector(`${shopCueTarget}:focus-within`);
}
function bindComboCues(screen) {
  // 同一按钮在局部刷新后仍有焦点。按住回车不应连扣费用、连选强化或连收几箱。
  // 只在战间的离散动作拦截浏览器自动重复；松开再按、点击、战斗按键均不受影响。
  const onePress = new Set(["roll","rollUpgrade","choose","take","recycle","loot-keep","lock","buy","merge","next"]);
  screen.addEventListener("keydown", e => {
    if (!e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    const button = e.target.closest?.("button[data-action]");
    if (button?.closest(".shop,.upgrade,.reward.reveal") && onePress.has(button.dataset.action))
      e.preventDefault();
  });
  const show = e => {
    const card = e.target.closest(shopCueTarget);
    if (card) markCue(screen,card);
  };
  const leave = e => {
    const card = e.target.closest(shopCueTarget);
    if (!card || card.contains(e.relatedTarget)) return;
    const fallback = e.type==="pointerout" && document.activeElement?.matches(":focus-visible")
      ? document.activeElement.closest(shopCueTarget)
      : e.type==="focusout" ? screen.querySelector(`${shopCueTarget}:hover`) : null;
    markCue(screen, fallback && screen.contains(fallback) ? fallback : null);
  };
  for (const key of ["pointerover","pointerdown","focusin"]) screen.addEventListener(key,show);
  for (const key of ["pointerout","pointercancel","focusout"]) screen.addEventListener(key,leave);
}

// 商店账单只在打开面板、更新报价或点按操作时计算。复用真实交易和属性重算；
// 映射武器本体，隔离接线、玩家、货架与补货额度，不触发成就、存档或下一手抽牌。
function tradePreview(run, action, index, slot) {
  if (run.phase !== "shop") return null;
  const kit = run.kit.map(wp=>({...wp})), wire = run.synergy.wire;
  const next = {...run, previewOnly:true, kit, items:run.items.slice(), shop:run.shop.slice(),
    special:run.special && {...run.special}, p:run.p && {...run.p}, foes:[],
    restockPrices:run.restockPrices && {...run.restockPrices},
    forge:{...run.forge}, events:{emit(){}}, rng:()=>.5,
    synergy:{...createSynergy(), learned:new Set(run.synergy.learned),
      wire:wire && {weapon:kit[run.kit.indexOf(wire.weapon)],trigger:wire.trigger}}};
  const pair = action === "merge" && Et(kit,index);
  const offer = action === "buy" && run.shop[index];
  const auto = offer?.type === "weapon" && kit.length === 6;
  const primary = pair ? pair[0] : auto ? kit.findIndex(k=>ct(k,offer)) : slot;
  const held = kit[primary];
  const before = run.kit[primary];
  const changes=[], warnings=[], stats=[];
  let title, price=0;
  if (action === "imprint") {
    const now = V4_AFFIX[run.forge.cards[index]], old = V4_AFFIX[held?.affix];
    if (!held || !now || held.affix===run.forge.cards[index]) return null;
    title = weaponDisplayName(held) + " · " + (old ? old.name+" → " : "装上") + now.name;
    if (!next.forge.charges) price = forgeCost(run);
    else next.forge.charges--;
    held.affix = run.forge.cards[index];
    Mt(next);
  } else {
    if (action === "sell" && !kit[index]) return null;
    if (!["buy","sell","merge"].includes(action)) return null;
    if (offer) next.balance = Math.max(run.balance,offer.price); // 买不起也能先看详情。
    if (!Ge(next,action,index)) return null;
    price = offer ? offer.price : run.balance - next.balance;
    if (pair || auto) {
      const target = pair ? "第 "+(pair[0]+1)+"、"+(pair[1]+1)+" 格" : "第 "+(primary+1)+" 格";
      title = target+" · "+weaponDisplayName(held)+" "+mt[before.tier-1]+" → "+mt[held.tier-1];
      if (pair) {
        const right = run.kit[pair[1]];
        if (right.affix) changes.push((before.affix?"移除":"继承")+"「"+V4_AFFIX[right.affix].name+"」");
      }
    } else if (action==="sell") {
      const wp = run.kit[index];
      title = "出售 · "+weaponDisplayName(wp)+" "+mt[wp.tier-1];
      if (wp.affix) changes.push("移除「"+V4_AFFIX[wp.affix].name+"」");
    } else {
      title = (offer.type==="special"?"升阶":"买入")+" · "+definition(offer).name+" "+mt[offer.tier-1];
      if (offer.type==="special") changes.push("不占武器位");
    }
  }
  if (price>run.balance) changes.push("还差 "+(price-run.balance)+" Token");
  else if (price) changes.push("Token "+run.balance+" → "+(run.balance-price));
  const delta = run.kit.length-next.kit.length;
  if (delta) changes.push(delta>0?"空出 1 格":"占用 1 格");
  const parts = next.forge.charges-run.forge.charges;
  if (parts) changes.push(parts>0?"返还 1 零件":"消耗 1 零件");
  if (held && before) {
    if (pair || auto) {
      const rate = (wp,s)=>bt(wp,s)/kt(wp,s);
      const prev = rate(before,run.stats)+(pair?rate(run.kit[pair[1]],run.stats):0);
      const after = rate(held,next.stats);
      if (held.id==="ban_seal" && held.tier===MAX_TIER) changes.push("解锁永久封禁");
      else changes.push("所选武器面板直伤/秒 "+prev.toFixed(1)+" → "+after.toFixed(1)+"（不含特效与暴击）");
    } else if (action==="imprint") {
      if (kt(held,next.stats)!==kt(before,run.stats))
        changes.push("间隔 "+kt(before,run.stats).toFixed(2)+" → "+kt(held,next.stats).toFixed(2)+" 秒");
      if (vt(held,next.stats)!==vt(before,run.stats))
        changes.push("范围 "+Math.round(vt(before,run.stats))+" → "+Math.round(vt(held,next.stats)));
    }
  }
  for (const tag of Object.keys(yt)) {
    const a=Math.floor(run.counts[tag]/2)*2, b=Math.floor(next.counts[tag]/2)*2;
    if (a!==b) (b<a?warnings:changes).push(tag+" "+(a?a+" 件":"未成套")+" → "+(b?b+" 件":"失效"));
  }
  for (const pair of V4_LINKS) {
    const was=linkActive(run,pair), now=linkActive(next,pair);
    if (was!==now) (was?warnings:changes).push(pair[2]+(was?"断开":"生效"));
  }
  if (wire && !next.synergy.wire) warnings.push("接线断开");
  for (const [id,spec] of Object.entries(DUO_TABLE)) {
    const was=!!run.synergy.active[id], now=!!next.synergy.active[id];
    if (was!==now) (was?warnings:changes).push(spec.name+(was?"暂停":"恢复"));
    else if (!next.synergy.learned.has(id) && duoReady(run,id)!==duoReady(next,id))
      changes.push(spec.name+(duoReady(next,id)?"入池":"退出天赋池"));
  }
  for (const [key,[name,,unit=""]] of Object.entries(Z)) {
    const from=run.stats[key], to=next.stats[key];
    if (from!==to) stats.push({key,from,to,down:to<from,text:name+" "+from+unit+" → "+to+unit});
  }
  return {title,changes,warnings,stats,confirm:warnings.length>0};
}
function tradeSummary(quote) {
  if (!quote) return "";
  return [quote.title,...quote.warnings,...quote.changes,...quote.stats.map(s=>s.text)].join(" · ");
}
function tradeStrip(quote, offerHeader = false) {
  if (!quote) return "";
  return `<div class="trade-strip">${offerHeader ? "" : `<b>${quote.title}</b>`}
    ${quote.warnings.length?`<strong>${quote.warnings.join(" · ")}</strong>`:""}
    <div>${quote.changes.join(" · ")}</div>
    ${quote.stats.map(s=>`<span class="${s.down?"bad":"good"}">${s.text}</span>`).join("")}
  </div>`;
}
// 只有已生效的套装/联动降档、暂停或断线才多问一步。普通合成与满槽补单操作不变。
function reviewTrade(run,action,index) {
  const slot = action==="imprint" ? Number(T.querySelector(".v4-forge")?.dataset.slot) : undefined;
  const quote = tradePreview(run,action,index,slot);
  if (!quote?.confirm) return false;
  const label = {sell:"出售",buy:"购买",merge:"合并",imprint:"替换"}[action];
  const from = et;
  dt("trade-review",`<section class="dialog trade-review">
    <h2>这会改变当前联动</h2>${tradeStrip(quote)}
    <div><button class="sub" data-action="cancel-trade">先不动</button>
    <button class="primary" data-action="accept-trade">仍要${label}</button></div>
    </section>`);
  T.querySelector(".trade-review").trade = {action,index,slot,from,summary:tradeSummary(quote)};
  return true;
}
function restoreTradePane(run,trade) {
  const {from,index,slot}=trade;
  if (from==="workshop") dt(from,workshopView(run,slot));
  else if (from==="detail") dt(from,cs(run,index));
  else if (from==="inspect") dt(from,productDetails(run,index));
  else ut();
};

/* === ui/build-ui.js === */
"use strict";
// UI 只读取当前局；打开、切槽、看属性不会改变商店或消耗随机数。
function sigCard(hero, run) {
  const sig = V4_SIGNATURES[hero.id], def = specialItems.get(sig.id) || w[sig.id];
  const special = def.type === "special", top = special ? SPECIAL_MAX_TIER : def.skillCap || MAX_TIER;
  const tier = run ? (special ? specialTier(run) : Math.max(0, ...run.kit.filter(k => k.id === sig.id).map(k => k.tier))) : 0;
  const mark = run ? tier ? " · " + mt[tier - 1] + " 阶" : " · 未装备" : special ? " · 自带，不占武器位" : " · 装备后生效";
  return `<div class="v4-sig">
    <div>${D(def.icon || def.id)}<div><b>${def.name} · ${sig.name}${mark}</b><span>${sig.skill}</span></div></div>
    <div${tier >= top ? ' class="unlocked"' : ""}>${D(def.evolvedIcon || "v4_evolve")}<div><b>${mt[top - 1]} 阶招式 · ${sig.evolution}</b><span>${sig.evolved}</span></div></div>
    </div>`;
}
function sigDialog(hero) {
  return `<section class="dialog v4-skills">${P("close","关闭","x")}<h2>${hero.name}</h2>${sigCard(hero)}
    <p>${initialSpecial(hero) ? "专属道具自带出场、不占武器格，去商店买同名卡最高升到 Ⅳ 阶" : "专属武器占 1 个武器格，开局能直接选，本角色商店里也会刷"}</p><button class="sub" data-action="close">返回选武器</button></section>`;
}
function affixLine(weapon) {
  const part = V4_AFFIX[weapon.affix];
  return part ? `<span class="v4-mod${part.curse ? " risk" : ""}">${D(part.curse ? "v4_curse" : "v4_traits")}
      <b>${part.name}</b>${part.text}</span>` : "";
}
function dealMods(choice) {
  return `<span class="effects">${choice.charges ? '<span class="good">零件 +' + choice.charges + '</span>' : ""}${lt(choice.mods || {})}</span>`;
}
function workshopButton(run) {
  const f = run.forge, event = f.event;
  return `<button class="sub v4-workshop" data-action="workshop" aria-haspopup="dialog" aria-label="${event ? "有新奇遇，" : ""}武器改造，零件 ${f.charges} 个"${event ? ' data-event="true"' : ""}>
    ${D(event ? "v4_event" : "v4_traits")}${event ? "奇遇" : "改造"}${f.charges ? " · " + f.charges : ""}</button>`;
}
function workshopView(run, slot) {
  const f = run.forge, event = f.event;
  const selected = run.kit[slot], old = V4_AFFIX[selected.affix], paid = !f.charges, price = forgeCost(run);
  return `<section class="dialog v4-forge" data-slot="${slot}">
  ${P("close", "返回商店", "x")}
  <header><h2>改造台</h2><button class="sub v5-plug" data-action="wire" data-i="${slot}">${run.synergy.wire ? "已接线" : "接线"}</button>${D("v4_chest")}<b>零件 ${f.charges}</b>${C(run.balance)}</header>
  ${event ? `<section class="v4-event">
    <div>${D("v4_event")}<b>${event.name}</b><small>只留这波 · 二选一，本局有效</small></div>
    <p>${event.text}</p>
    <div class="v4-choices">${event.choices.map((choice, i) => `<button data-action="deal" data-i="${i}" class="${i ? "risk" : ""}">
      ${i ? D("v4_curse") : ""}${choice.name}${dealMods(choice)}</button>`).join("")}</div>
  </section>` : ""}
  <section class="v4-forge-parts"><div class="v4-slots" role="group" aria-label="选择一把改造">
  ${run.kit.map((k, i) => `<button data-action="forgeSlot" aria-pressed="${slot === i}" aria-label="武器 ${i+1}，${weaponDisplayName(k)} ${mt[k.tier-1]}" data-i="${i}">${D(weaponArtId(k))}<span>${mt[k.tier-1]} ${V4_AFFIX[k.affix]?.name || ""}</span></button>`).join("")}
  </div>
  <div class="v4-quote"><b>${weaponDisplayName(selected)} ${mt[selected.tier-1]}</b><span>${old ? "替换「" + old.name + "」" : "加一条变异"} · ${paid ? C(price) : "消耗 1 零件"}</span></div>
  ${old ? affixLine(selected) : ""}
  <div class="v4-cards">${f.cards.map((id, i) => {
    const card = V4_AFFIX[id], same = id === selected.affix, broke = paid && run.balance < price;
    const preview = same ? null : tradePreview(run,"imprint",i,slot);
    return `<button class="${card.curse ? "risk" : ""}" data-i="${i}" title="${tradeSummary(preview)}" data-action="imprint" ${same || broke ? "disabled" : ""}>
      <b>${D(card.curse ? "v4_curse" : "v4_traits")}${card.curse ? "诅咒 · " : ""}${card.name}</b>
      <span>${card.text}</span>
      ${preview && (old || preview.confirm) ? `<small class="trade-affix">${[...preview.warnings,...preview.stats.map(s=>s.text),...preview.changes.filter(s=>!s.includes("零件")&&!s.includes("Token"))].join(" · ") || "属性不变"}</small>` : ""}
      <strong>${same ? "已装上" : broke ? "Token 不够" : old ? "替换" : "装上"}</strong></button>`;
  }).join("")}</div>
  </section>
  <details class="v4-forge-help"><summary>改造、合成和费用</summary>
  <p>每把武器只留 1 条改造词条，合成时保留主件词条，两把都有就返你 1 个零件，卖掉武器词条也会跟着没</p>
  <p>第 1 波白送 1 个零件，开箱还能接着拿，没零件也能直接花 Token 改（波次和改造次数越高越贵）</p></details>
  <button class="sub" data-action="close">返回商店</button></section>`;
}
function workshopReceipt(title, value, index) {
  return `<section class="dialog v4-skills">${P("close","关闭","x")}<h2>${title}</h2>${value}
   <button data-action="close" class="primary">返回商店</button>
   <button data-action="workshop" data-i="${index}" class="sub">继续改造</button></section>`;
}
// 结果另列，避免连续轻点同一位置，把下一批词条也买下。
function forgeInput(action, index) {
  if (Dt() !== "shop" || m.phase !== "shop") return;
  if (action === "workshop") return dt("workshop", workshopView(m, m.kit[index] ? index : 0));
  const root = T.querySelector(".v4-forge");
  if (!root || et !== "workshop") return;
  const slot = Number(root.dataset.slot);
  if (action === "forgeSlot" && m.kit[index]) {
    const top = T.scrollTop;
    const template = document.createElement("template");
    template.innerHTML = workshopView(m, index);
    patchStageNode(root, template.content.firstElementChild);
    T.scrollTop = top;
    return;
  }
  let receipt;
  if (action === "deal" && signDeal(m, index)) {
    const deal = m.forge.deals.at(-1);
    receipt = workshopReceipt(deal.choice.name, dealMods(deal.choice), slot);
  } else if (action === "imprint" && imprintWeapon(m, slot, index)) {
    const held = m.kit[slot];
    receipt = workshopReceipt("已装上 · " + V4_AFFIX[held.affix].name,
      `<p>${weaponDisplayName(held)} ${mt[held.tier-1]}</p>${affixLine(held)}`, slot);
  } else return;
  x.sfx("merge");
  syncStagePanel(fe(m));
  dt("forged", receipt);
}

// 融合卡沿用四选一的占位和点击入口；只有选择后才记入本局。
function duoChoice(run, id, index) {
  const card = DUO_TABLE[id], power = duoPower(run,id,run.wave+1);
  const copy = card.trigger + " → " + card.effect + "，" + power + " 伤害，冷却 " + card.cooldown + " 秒";
  return `<button class="rarity pick v5-duo" ${X(5)} data-action="choose" data-i="${index}" data-duo="${id}" ${comboBadge(run,{duo:id})} title="${copy}">
    <small class="tag">融合 · ${card.cores.join("＋")}</small>
    ${D(card.icon, "gem")}<h3>${card.name}</h3>
    <span>${card.trigger}<br>${card.effect}</span>
    <small>${power}${card.bursts ? " × 3" : ""} 伤害 · ${card.cooldown} 秒</small></button>`;
}
function wireView(run, slot, trigger) {
  const k = run.kit[slot], spec = WIRE_SKILLS[w[k.id].tag];
  return `<section class="dialog v4-forge v5-wire" data-slot="${slot}" data-trigger="${trigger}">
    ${P("close","关闭","x")}<h2>接线</h2>
    <p>挑个触发条件再绑把武器，完全免费，达成就能白嫖追加一招（整套装备限接一条）</p>
    <div class="v5-conditions">${Object.entries(WIRE_TRIGGERS).map(([key,cond]) =>
      `<button data-action="wireTrigger" data-v="${key}" aria-pressed="${key===trigger}">${cond.name}<small>×${cond.rate}</small></button>`).join("")}</div>
    <div class="v4-slots">${run.kit.map((wp,i)=>
      `<button data-action="wireSlot" aria-label="${weaponDisplayName(wp)} ${mt[wp.tier-1]}" data-i="${i}" aria-pressed="${i===slot}">
       ${D(weaponArtId(wp))}<span>${w[wp.id].tag} ${mt[wp.tier-1]}</span></button>`).join("")}</div>
    <div class="v5-preview"><b>${WIRE_TRIGGERS[trigger].name} → ${weaponDisplayName(k)} · ${spec.name}</b>
      <span>${spec.text}，${wirePower(run,k,trigger)} 伤害 · 冷却 ${WIRE_CD} 秒</span></div>
    <div class="v5-wire-actions"><button class="sub" data-action="workshop" data-i="${slot}">返回</button>
      <button class="sub" data-action="wireOff" ${run.synergy.wire ? "" : "disabled"}>断开</button>
      <button class="primary" data-action="wireSet">接通</button></div>
    <details class="v4-forge-help"><summary>倍率怎么算？</summary>
      <p>命中和暴击看任意武器或基米，异常看我方挂上或刷新异常，击杀看怪倒下，追击本身不会套娃再触发接线</p>
      <p>伤害按所选武器单轮面板算（吃伤害和阶数加成，不复制处决、毒场百分比和暴击），合成保留、卖掉就断</p></details>
  </section>`;
}
function wireInput(action, value) {
  if (Dt() !== "shop" || m.phase !== "shop") return;
  if (action === "wire") {
    const wire = m.synergy.wire;
    const slot = wire ? m.kit.indexOf(wire.weapon) : value;
    if (et === "workshop" && m.kit[slot]) dt("wire", wireView(m,slot,wire?.trigger || "hit"));
    return;
  }
  const root = T.querySelector(".v5-wire");
  if (!root || et !== "wire") return;
  const slot = action === "wireSlot" ? value : Number(root.dataset.slot);
  const trigger = action === "wireTrigger" ? value : root.dataset.trigger;
  if (!m.kit[slot] || !Object.hasOwn(WIRE_TRIGGERS,trigger)) return;
  if (action === "wireSet" || action === "wireOff") {
    if (connectWire(m,slot,action === "wireOff" ? null : trigger)) {
      x.sfx("merge");
      dt("workshop",workshopView(m,slot));
    }
    return;
  }
  const template = document.createElement("template");
  template.innerHTML = wireView(m,slot,trigger);
  patchStageNode(root,template.content.firstElementChild);
};

/* === ui/backup-ui.js === */
"use strict";

// 只从主菜单进入，读文件不等于写入，离开预览后，过期的异步读取不能操作新面板
const backupUI = (() => {
  let panel, sequence=0, plan=null, committed=false;
  const view=id=>panel.querySelector("#backup-"+id);
  function tell(message, bad=false) {
    view("status").textContent=message;
    view("status").classList.toggle("bad",bad);
  }
  function show() {
    plan=null;
    committed=false;
    dt("backup",`<section class="dialog save-panel" aria-labelledby="backup-title">
      <header><h2 id="backup-title">存档迁移</h2><button class="sub" data-action="backup-export">导出备份</button>
        <label class="save-file">选择备份<input id="backup-file" type="file" accept=".json,application/json" aria-label="选择备份文件"></label></header>
      <div class="save-scroll" tabindex="0" role="region" aria-label="导入预览">
        <div id="backup-status" role="status" aria-live="polite">选一个 JSON 文件，先预览再导入</div>
        <div id="backup-preview">
          <div class="save-tip">旧目录先点「导出备份」，新目录缺进度再导入</div>
          <div class="save-tip">从 v19 迁移？先看压缩包里的迁移说明</div>
        </div>
      </div>
      <footer><button class="sub" data-action="backup-back">返回设置</button>
        <button class="primary" id="backup-apply" data-action="backup-apply" disabled>确认导入</button></footer>
    </section>`);
    panel=T.querySelector(".save-panel");
    view("file").addEventListener("change",readFile);
  }
  function download() {
    // 导出期间不让旧的文件读取回调盖掉提示；补存会使已打开的导入预览失效
    sequence++;
    const retry=typeof recordStore!=="undefined" && recordStore.pendingScore;
    const reset=retry && !!plan;
    if (reset) {
      plan=null;
      view("apply").disabled=true;
      view("preview").replaceChildren();
    }
    panel.querySelector(".save-scroll").scrollTop=0;
    try {
      collection.flush();
      const json=saveArchive.exportText();
      const link=document.createElement("a");
      const href=URL.createObjectURL(new Blob([json],{type:"application/json"}));
      link.href=href;
      link.download="TokenArena-v1.0-"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+".json";
      link.hidden=true;
      document.body.append(link);
      try {link.click();} finally {link.remove();setTimeout(()=>URL.revokeObjectURL(href),60000);}
      tell(reset?"已发起下载，导入前请重新选择备份":"已发起下载，换设备前记得确认文件存好了");
    } catch (error) {
      tell(error.message||"导出失败，请检查浏览器存储权限",true);
    }
  }
  function row(tag, text, cls="") {
    const node=document.createElement(tag);
    node.className=cls;node.textContent=text;
    return node;
  }
  function choice(id,text) {
    const line=document.createElement("label");
    const input=document.createElement("input");
    input.type="checkbox"; input.id="backup-"+id; input.checked=false;
    line.className="save-choice";line.append(input,row("span",text));
    return line;
  }
  function renderPreview(next) {
    const preview=view("preview");
    const when=new Date(next.createdAt);
    tell((next.source===20?"v20 系列备份":"v"+next.source+" 备份")+(Number.isNaN(+when)?"":" · "+when.toLocaleString("zh-CN")));
    for (const slot of next.slots) {
      if(!slot.incoming && !slot.local) continue;
      const block=document.createElement("div");
      block.className="save-slot";
      block.append(row("b",slot.title),row("div","备份："+(slot.incoming||"无进度")));
      if(slot.local)block.append(row("div","本机："+slot.local,"save-local"));
      if(slot.conflict) block.append(choice("replace-"+slot.id,"用备份替换"+slot.title+"（不选就保留本机）"));
      else if(!slot.local&&slot.incoming)block.append(row("div","写入空位","save-new"));
      preview.append(block);
    }
    for(const line of next.summary)preview.append(row("div",line,"save-tip"));
    if(next.settings)preview.append(choice("settings","同时导入设置（含试玩开关与随机地图顺序）"));
    view("apply").disabled=false;
  }
  async function readFile(event) {
    const input=event.target, file=input.files?.[0];
    if (!file) return;
    input.value="";
    const ticket=++sequence;
    plan=null;
    view("apply").disabled=true;
    view("preview").replaceChildren();
    panel.querySelector(".save-scroll").scrollTop=0;
    if(file.size>saveArchive.maxBytes)return tell("文件太大了，请选择 8 MiB 以内的游戏备份",true);
    tell("正在核对备份…");
    try {
      const text=await file.text();
      if(ticket!==sequence || !input.isConnected)return;
      const next=saveArchive.preview(text);
      renderPreview(next);
      plan=next;
    } catch(error) {
      if(ticket!==sequence || !input.isConnected)return;
      tell(error.message||"读不到这个文件，请重新选择备份",true);
    }
  }
  function apply() {
    if(!plan || view("apply").disabled)return;
    const replace=plan.slots.filter(s=>s.conflict&&view("replace-"+s.id)?.checked).map(s=>s.id);
    const settings=!!view("settings")?.checked;
    view("apply").disabled=true;
    panel.querySelector(".save-scroll").scrollTop=0;
    try {
      const {written,skipped}=saveArchive.apply(plan,{replace,settings});
      if(!written) {
        tell(skipped?"本机进度已保留，没有新内容":
          plan.changes&&plan.settings&&!settings?"存档没变，想带过设置就勾选下方选项":"没有需要更新的进度");
        view("apply").disabled=false;
        return;
      }
      // 不让旧页面的内存状态把刚写入的记录冲掉
      committed=true;
      plan=null;
      dt("backup",`<section class="dialog save-panel save-done">
        <h2>已导入</h2><div id="backup-status" role="status">存档已写入${skipped?"，本机已有的进度已保留":""}</div>
        <button class="primary" data-action="backup-reload">重新载入</button></section>`);
      panel=T.querySelector(".save-panel");
    } catch(error) {
      plan=null;
      view("preview").replaceChildren();
      tell(error.message||"没能导入，请重新选择备份",true);
    }
  }
  function back() {
    if(committed){ location.reload(); return; }
    sequence++; plan=null; panel=null;
    dt("cover-settings",coverSettings());
    T.querySelector('[data-action="archive-saves"]').focus();
  }
  function action(type) {
    if(type==="escape" || type==="close" || type==="backup-back" || type==="backup-reload")return back();
    if(committed)return;
    if(type==="backup-export")download();
    if(type==="backup-apply")apply();
  }
  return {show,action,back};
})();;

/* === ui/arcana.js === */
"use strict";
// 三张牌在同一块冻结的实景上选择。回看使用原数据，但不给再次领取的入口。
function presentArcana(run) {
  const hand = offerArcana(run);
  if (!hand) return;
  ht.reset();
  dt("arcana", arcanaPanel(run, hand));
}
function arcanaHint(run,id) {
  const hint = arcanaSource(run,id);
  const title = hint.names.length ? "可触发："+hint.names.join("、") : hint.note;
  const label = hint.names.length>3 && hint.note!=="适配" ? "适配" : hint.note;
  return `<span class="arcana-fit${hint.missing ? " arcana-need" : ""}" title="${title}" aria-label="${title}">
    <span>${label}</span>${hint.art.map(key=>D(key,"arcana-gear")).join("")}
  </span>`;
}
function arcanaPanel(run, ids, log = false) {
  const next = ARCANA_WAVES.find(n => n > run.wave);
  const caption = log ? "本局法则" : "第 " + run.wave + " 波 · 核心法则";
  const tag = log ? "article" : "button";
  const cards = ids.map((id, index) => {
    const d = ARCANA[id];
    const action = log ? "" : 'data-action="arcana" data-i="'+index+'"';
    return `<${tag} ${action} class="arcana-card" data-id="${id}" style="--ink:${d.color};--leaf:${index}">
      <span class="arcana-label"><span>${d.tag}</span><span class="arcana-mark" aria-hidden="true">${["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ"][Object.keys(ARCANA).indexOf(id)]}</span>${log ? "" : "<kbd>"+(index+1)+"</kbd>"}</span>
      ${D(d.art,"arcana-icon",true)}
      <strong>${d.name}</strong><span class="arcana-copy">${d.text(d)}</span>
      ${arcanaHint(run,id)}
    </${tag}>`;
  }).join("");
  const names = Array.from(run.arcana.owned, id => ARCANA[id].name);
  return `<section class="arcana-sheet v15-panel" data-reading="${log}" role="dialog" aria-modal="true" aria-labelledby="arcana-title">
    <div class="arcana-heading"><h2 id="arcana-title">${caption}</h2>
    ${log ? '<button data-action="close">返回</button>' : "<span>选 1 张，本局生效</span>"}</div>
    <div class="arcana-deck" style="--columns:${ids.length}">${cards}</div>
    <div class="arcana-foot"><span>${log ? "已选 "+names.length+" / "+ARCANA_WAVES.length+" 张" : names.length ? "已选："+names.join("、") : "法则不占武器位"}</span>
      <span>${next ? "下次选牌：第 "+next+" 波" : log ? "本局选牌已结束" : "最后一次选牌"}</span></div>
  </section>`;
}
function arcanaKeys(event) {
  if (et !== "arcana" || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
  const key = event.code;
  if (/^(?:Digit|Numpad)[1-3]$/.test(key)) {
    event.preventDefault();
    if (!event.repeat) st("arcana", Number(key.slice(-1))-1);
  } else if (key === "Tab" || key.startsWith("Arrow")) {
    event.preventDefault();
    const cards = [...T.querySelectorAll("[data-action=arcana]")];
    const dir = key==="ArrowLeft" || key==="ArrowUp" || event.shiftKey ? -1 : 1;
    const i = cards.indexOf(document.activeElement);
    cards[(i+dir+cards.length)%cards.length].focus();
  } else if (event.repeat && (key==="Enter" || key==="Space")) event.preventDefault();
};

/* === ui/evolution-ui.js === */
"use strict";

// 同一材料可用在多个配方上，按实际背包优先级而非配置表首项展示。
function recipeInfo(run, id) {
  if (!run) return {label:"", order:5, state:""};
  const held = run.kit.filter(wp=>wp.id===id);
  const pending = held.filter(wp=>!wp.evolved);
  const tier = Math.max(0, ...pending.map(wp=>wp.tier));
  const item = itemsById.get(EVOLUTION_RECIPES[id].passive);
  const has = run.items.includes(item.id);
  if (tier === MAX_TIER && has) {
    const first = nextEvolution(run)?.id === id;
    return {label:first?"下箱必进化":"配方已齐", order:first?0:1, state:"ready"};
  }
  if (tier === MAX_TIER) return {label:"缺 " + item.name, order:2, state:"missing"};
  if (tier) return {label:mt[tier-1] + " 阶 · " + (has?"配件已齐":"缺 "+item.name), order:3, state:"held"};
  if (held.length) return {label:"本局已进化", order:4, state:"done"};
  return {label:has?"已有配件":"", order:has?5:6, state:""};
}

function evolutionDetail(run, entry) {
  if (evolvedForm(entry)) return '<p class="good">已进化 · 保留原武器的羁绊和改造</p>';
  const material = entry.type === "item";
  const options = material
    ? (EVO_BY_ITEM.get(entry.id)||[]).filter(id=>canUseWeapon(id,run.hero,run))
    : [entry.id];
  // 购买前先看当前背包能用的配方；没装备的保留在原位，可按需展开。
  const current=[], others=[];
  for (const row of options.filter(id=>EVOLUTION_RECIPES[id]).map(id=>({id,...recipeInfo(run,id)}))
      .sort((a,b)=>a.order-b.order)) {
    const { id, state, label }=row;
    const spec = EVOLUTION_RECIPES[id], item = itemsById.get(spec.passive);
    const message = material && state==="missing" ? "买下后可进化" : label;
    const target = material && !state ? others : current;
    target.push(`<div class="evo-detail" data-recipe="${state}">${D(spec.art)}<div><b>宝箱进化 · ${spec.name}${message?" · "+message:""}</b>
      <div>${w[id].name} Ⅴ ＋ ${item.name}</div><span>${spec.desc}</span></div></div>`);
  }
  if (others.length) current.push(`<details class="other-recipes">
    <summary>未装备的武器配方 · ${others.length}</summary>${others.join("")}</details>`);
  return current.join("");
}

function recipeSlot(run, wp) {
  if (!recipeReady(wp,run.items)) return "";
  return `data-evo="${nextEvolution(run)===wp?"下箱":"就绪"}"`;
}
function loadoutNote(run) {
  const wp = nextEvolution(run);
  return wp ? `<span class="next-recipe">下箱必进化 · ${w[wp.id].recipe.name}</span>` : "<span>点武器看详情或卖出</span>";
}

function evolutionBook(run) {
  const next = nextEvolution(run);
  return `<section class="v4-report">
    <h3>${D("v4_evolve")}宝箱进化 <small>满阶武器 + 对应道具，开箱进化一把</small></h3>
    ${Object.entries(EVOLUTION_RECIPES).map(([id,spec]) => {
      const held = run.kit.filter(k => k.id === id);
      if(!held.length)return "";
      const done = held.filter(k => k.evolved).length;
      const ready = held.some(k => !k.evolved && k.tier === MAX_TIER);
      const hasItem = run.items.includes(spec.passive);
      const rank = Math.max(0, ...held.filter(k => !k.evolved).map(k => k.tier));
      const note = next?.id === id ? "下箱进化" : ready && hasItem ? "已就绪" :
        rank ? "现有 " + mt[rank-1] + " 阶" : done ? "" : "未装备";
      return `<div class="evo-detail" data-recipe="${recipeInfo(run,id).state}">${D(spec.art)}<div><b>${spec.name}${done ? " · 已进化 ×" + done : ""}${note ? " · " + note : ""}</b>
        <div>${w[id].name} Ⅴ ＋ ${itemsById.get(spec.passive).name}${hasItem ? "（已有）" : ""}</div>
        <span>${spec.desc}</span></div></div>`;
    }).join("")}
    <p>这里只列当前装着的武器，全配方去图鉴翻，第 2 波起每 3 波商店会照顾着补同阶合成件或满阶缺的配件（记得留空位），多把同时凑齐按武器栏顺序一个个进化，配件不会被吃掉</p>
    </section>`;
}

// 翻牌不触碰战斗时钟和掉落逻辑。相邻宝箱切换动画名，保留/回收只更新卡片现状。
function chestPanel(run) {
  const box = revealChest(run), spec = CHESTS[box.kind];
  const loot = box.loot, n = loot.length;
  const {kept, refund, total, chosen} = chestPayout(run, box);
  const automatic = nextEvolution(run);
  const title = n===5 ? "五连奖励" : n===3 ? "三连奖励" : automatic ? "超武进化" : spec.name;
  const source = box.promoted ? "野外精英掉落" : box.source==="elite"?"精英掉落":box.source==="boss"?"首领掉落":"波次补给";
  const item = itemsById.get(box.id);
  const evolution = chosen && EVOLUTION_RECIPES[chosen.id];
  const passive = evolution && itemsById.get(evolution.passive);
  const solo = `<div class="loot"><div class="ritual-loot-face">
    ${D(item.icon,"item-art")}<div>${It(qualityOf(item),"道具")}<h2>${item.name}</h2></div></div></div>
    <div class="effects">${lt(item.mods)}</div>`;
  const treasures = n===1 ? solo :
    `<div class="haul" style="--count:${n}">${loot.map((draw,i)=>{
      const reward = itemsById.get(draw.id);
      return `<button class="treasure" data-action="loot-keep" data-i="${i}" aria-pressed="${draw.keep}"
          data-quality="${qualityOf(reward)}" style="--tone:${toneOf(reward)};--delay:${150+i*118}ms">
        <span class="ritual-loot-face">${D(reward.icon,"item-art")}<b>${reward.name}</b>
        <span class="mods">${lt(reward.mods)}</span>
        <small>${draw.keep?"收下":"回收 +"+draw.recycle}</small></span></button>`;
    }).join("")}</div>`;
  const note = evolution ? `<div class="evo-detail evo-reward" data-recipe="ready" data-arm="${chosen.id}">
    <div class="evo-seals" aria-hidden="true">${D(weaponArtId(chosen))} ＋ ${D(passive.icon)}</div>
    <div><b>${w[chosen.id].name} Ⅴ ＋ ${passive.name} → ${evolution.name}</b>
    <span>${automatic?"收下、回收都进化":"收下才进化"}${n===1?" · "+evolution.desc:""}</span></div></div>` :
    n===1 ? `<p>“${item.quote}”</p>` : "";
  return `<section class="dialog reward reveal v15-panel" data-kind="${box.kind}" data-loot="${n}" data-sequence="${box.serial%2}" style="--chest:${spec.color};--tone:${toneOf(item)}" data-quality="${qualityOf(item)}">
    <div class="chest-light" aria-hidden="true"></div>
    <div class="chest-art">${D("v4_chest")}<div><b>${title} · 零件 +${forgeLoot(box.kind)}</b>
    <small>${source} · 剩余 ${run.chests.length} 箱${n>1?" · 点卡片切换收下 / 回收":""}</small></div>
    <button class="ritual-skip" data-action="ritual-skip" aria-label="跳过开箱动画">跳过</button></div>
    ${treasures}${note}
    <div class="reward-actions"><button class="primary" data-action="take" ${kept.length?"":"disabled"}>${u("bag")} 收下${n>1?" "+kept.length+" 件":""}${refund && kept.length?" ＋"+C(refund):""}</button>
      <button class="sub" data-action="recycle">${n>1?"全部回收":"回收"} ${C(total)}</button></div></section>`;
}
function skipChestReveal() {
  const panel = K.querySelector(".reward.reveal");
  if (!panel?.getAnimations) return;
  for (const a of panel.getAnimations({subtree:true})) {
    if (a.animationName?.startsWith("revealLoot")) a.finish();
  }
  if (document.activeElement?.classList.contains("ritual-skip")) {
    panel.querySelector(".reward-actions button:enabled")?.focus({preventScroll:true});
  }
}

// 动画只读已经结算的结果。回收掉唯一配件时不伪播进化，不消耗材料，也不阻塞下一箱。
function presentChestDecision(run,recycle) {
  const box=run.chests[0];
  if (!box || run.payingChest) return;
  const candidate=box.loot && chestPayout(run,box,recycle).chosen;
  const before=candidate && weaponArtId(candidate);
  run.openChest(recycle);
  H();
  if (!candidate || !evolvedForm(candidate) || tt.motion.matches) return;
  const evo=evolvedForm(candidate), passive=itemsById.get(evo.passive);
  const node=document.createElement("aside");
  node.className="v15-fusion";
  node.dataset.arm=candidate.id;
  node.setAttribute("role","status");
  node.innerHTML=`<span class="fusion-beam" aria-hidden="true"></span>
    <div class="fusion-seals">${D(before,"fusion-arm")}${D(passive.icon,"fusion-passive")}${D(evo.art,"fusion-result")}</div>
    <strong>${evo.name}</strong><small>${w[candidate.id].name} Ⅴ ＋ ${passive.name}</small>`;
  zt.append(node);
  // 只撤下演出，不拦截也不重放玩家下一次操作。
  const remove=()=>{
    clearTimeout(timer);
    window.removeEventListener("pointerdown",remove,true);
    window.removeEventListener("keydown",remove,true);
    node.remove();
  };
  const timer=setTimeout(remove,1300);
  node.addEventListener("animationend",e=>{if(e.target===node)remove()});
  window.addEventListener("pointerdown",remove,true);
  window.addEventListener("keydown",remove,true);
};

/* === systems/record-boards.js === */
"use strict";

// 每档各留五局；保留 v3、v2 原键。通关和无尽沿用同一 runId，取高分，同分取更远波次
const RECORD_BOARDS_KEY = "token-arena.records.v4";
const RECORD_KINDS = ["standard","custom"];
function rankRecords(rows) {
  const seen=new Set();
  return [...rows].sort((a,b)=>b.tokens-a.tokens || b.wave-a.wave)
    .filter(row=>!row.runId || (!seen.has(row.runId) && seen.add(row.runId))).slice(0,5);
}
function cleanRecord(row,legacy) {
  if (!row || typeof row!=="object" || Array.isArray(row) || row.trial || row.practice ||
      !Number.isSafeInteger(row.tokens) || row.tokens<0 || !Number.isSafeInteger(row.wave) || row.wave<1) return null;
  const name=row.hero==="潮汐鲸"?"鲸鱼娘":row.hero;
  const hero=gt.find(h=>row.heroId==null ? h.name===name : h.id===row.heroId);
  if (!hero) return null;
  const danger=legacy && row.danger==null ? 0 : row.danger;
  if (!Number.isInteger(danger) || !DANGER_RULES[danger]) return null;
  const runId=row.runId;
  if (runId!=null && (typeof runId!=="string" || !/^[a-z0-9-]{1,40}$/.test(runId))) return null;
  // 老版本没有滑块才补默认；带了倍率却残缺的记录，不准当作标准成绩
  const raw=legacy && !Object.hasOwn(row,"enemyTuning") ? DEFAULT_ENEMY_TUNING : row.enemyTuning;
  const enemyTuning=normalizeEnemyTuning(raw);
  if (!raw || !ENEMY_TUNING_FIELDS.every(([k])=>raw[k]===enemyTuning[k])) return null;
  const result={tokens:row.tokens,wave:row.wave,danger,hero:hero.name,heroId:hero.id,enemyTuning};
  if (runId) result.runId=runId;
  // 记录只取已知字段。备份中的角色、武器和展示名回查本版配置，不直接插入 HTML
  for (const k of ["level","kills","bosses","surviveSeconds"])
    if (Number.isSafeInteger(row[k]) && row[k]>=0) result[k]=row[k];
  for (const k of ["won","killedBoss","trial"])
    if (typeof row[k]==="boolean") result[k]=row[k];
  if (Array.isArray(row.kit)) result.kit=row.kit.slice(0,6)
    .filter(a=>a && Ft.includes(a.id) && canUse(w[a.id],hero) && Number.isInteger(a.tier) && a.tier>0 && a.tier<=MAX_TIER)
    .map(a=>({id:a.id,tier:a.tier,...(a.evolved===true&&a.tier===MAX_TIER?{evolved:true}:{})}));
  if (Array.isArray(row.newArms)) result.newArms=row.newArms.filter(id=>Ft.includes(id)).slice(0,Ft.length);
  const sp=row.special;
  if (sp===null) result.special=null;
  else if (sp && specialItems.has(sp.id) && Number.isInteger(sp.tier) && sp.tier>=1 && sp.tier<=SPECIAL_MAX_TIER)
    result.special={id:sp.id,tier:sp.tier};
  const safeText=t=>typeof t==="string" && t.length<=256 && !/[<>\x00-\x1f]/.test(t);
  for (const k of ["rankTitle","rankComment","emotion"]) if (safeText(row[k])) result[k]=row[k];
  const hit=row.deathCause;
  if (hit===null) result.deathCause=null;
  else if (hit && hit.wave===row.wave && Number.isFinite(hit.amount) && hit.amount>0 && safeText(hit.source) && safeText(hit.attack))
    result.deathCause={wave:hit.wave,amount:hit.amount,source:hit.source,attack:hit.attack};
  if (row.groundSalvage===null) result.groundSalvage=null;
  else if (row.groundSalvage) {
    const {left,returned,lost}=row.groundSalvage;
    if ([left,returned,lost].every(n=>Number.isSafeInteger(n)&&n>=0) && returned+lost===left)
      result.groundSalvage={left,returned,lost};
  }
  return result;
}

function recordBoardsFrom(source,strict=false) {
  const legacy=Array.isArray(source), out={standard:[],custom:[]}, runKinds=new Map();
  const invalid=()=>{if(strict)throw new Error("战绩格式不对，原榜没动")};
  for (const kind of legacy?[null]:RECORD_KINDS) {
    const rows=legacy?source:source?.[kind];
    if (!Array.isArray(rows) || rows.length>5) {invalid();if(!Array.isArray(rows))continue;}
    for (const row of rows.slice(0,5)) {
      const entry=cleanRecord(row,legacy);
      if (!entry) {invalid();continue;}
      const group=customEnemies(entry.enemyTuning)?"custom":"standard";
      if ((kind && kind!==group) || (entry.runId && runKinds.has(entry.runId) && runKinds.get(entry.runId)!==group)) {
        invalid();continue;
      }
      if (entry.runId) runKinds.set(entry.runId,group);
      out[group].push(entry);
    }
  }
  for (const k of RECORD_KINDS) out[k]=rankRecords(out[k]);
  return out;
}
function mergeRecordBoards(...boards) {
  const out={standard:[],custom:[]}, owners=new Map();
  // 同一局不应在两种规则下同时上榜，冲突时优先保留已存的分类
  for (const board of boards) for (const k of RECORD_KINDS) for (const row of board[k])
    if (row.runId && !owners.has(row.runId)) owners.set(row.runId,k);
  for (const k of RECORD_KINDS) {
    // 老榜没有 runId，保留同一份榜中一模一样的两局；重复导入同一个备份则不再占位
    const counts=new Map();
    for (const board of boards) {
      const here=new Map();
      for (const row of board[k]) {
        if (row.runId && owners.get(row.runId)!==k) continue;
        if (!row.runId) {
          const key=JSON.stringify(row);
          const n=(here.get(key)||0)+1;
          here.set(key,n);
          if (n<=(counts.get(key)||0)) continue;
          counts.set(key,n);
        }
        out[k].push(row);
      }
    }
    out[k]=rankRecords(out[k]);
  }
  return out;
}
function createRecordStore(storage) {
  let view={standard:[],custom:[]}, temporary=!storage, pending=false, pendingScore=false;
  let legacyReadable=false;
  function read(newRow=null) {
    let next=view, raw=null, salvage=null, legacy=false, ok=!!storage;
    if (ok) try {
      raw=storage.getItem(RECORD_BOARDS_KEY);
      const previous=raw??storage.getItem("token-arena.records.v3")??storage.getItem("token-rush.deep.v2");
      if (previous!==null) {
        const parsed=JSON.parse(previous);
        legacy=raw===null;
        try {
          if (legacy!==Array.isArray(parsed) || (!legacy && Object.keys(parsed).some(k=>!RECORD_KINDS.includes(k))))
            throw new Error("战绩版本不匹配");
          next=recordBoardsFrom(parsed,true);
        } catch {
          // 坏榜里能辨认的成绩只展示，不能挤掉待存成绩或写回修复后的榜
          salvage=recordBoardsFrom(parsed);ok=false;
        }
        // 另一个窗口刚提交的成绩也要保留；无 ID 的旧局由记录合并器按份数去重
        if (ok) next=mergeRecordBoards(next,view);
      }
    } catch {ok=false;}
    if (newRow) next=mergeRecordBoards(next,recordBoardsFrom([newRow]));
    view=next;
    // 能读不代表能写。未存下的成绩随下次查榜或结算合并重试，坏档只读
    legacyReadable=ok && legacy;
    if (newRow) pendingScore=true;
    if (newRow || (ok && legacy)) pending=true;
    if (ok && pending) try {
      const value=JSON.stringify(view);
      // 如果别的窗口刚改了原榜，留到下次重新合并，不拿旧快照覆盖
      if (raw!==value && storage.getItem(RECORD_BOARDS_KEY)===raw)
        storage.setItem(RECORD_BOARDS_KEY,value);
      pending=storage.getItem(RECORD_BOARDS_KEY)!==value;
      if (!pending) pendingScore=false;
    } catch {ok=false;}
    temporary=!ok || pending;
    return salvage ? mergeRecordBoards(salvage,view) : view;
  }
  // 旧榜只差格式迁移时，原数据照常能备份，不强求浏览器可写
  function prepareExport() {
    if (!pendingScore) return;
    read();
    const message="新战绩还没存好，未导出备份，先别关页面，检查存储权限和剩余空间后再点导出";
    if (pendingScore && !legacyReadable) throw new Error(message);
    // 写后回读和生成备份之间，其他页面仍可能改榜；允许新的高分正常挤出旧分
    const expected=view;
    return snapshot=>{
      const saved=snapshot?.records;
      if (saved && JSON.stringify(mergeRecordBoards(saved,expected))===JSON.stringify(saved)) {
        // 只读旧榜已有排在前五的全部战绩时，格式迁移失败不拦导出
        pendingScore=false;
        return;
      }
      pendingScore=pending=temporary=true;
      if (snapshot) throw new Error(message);
    };
  }
  return {
    read:()=>read(),get temporary(){return temporary;},
    prepareExport, get pendingScore(){return pendingScore;},
    add:row=>row.trial || row.practice ? read() : read(row)
  };
};

/* === systems/checkpoint.js === */
"use strict";
// 一种模式一个本地槽。只存确定边界，不序列化弹幕、贴图、池对象或监听器。
// RNG 的初始种子重建地图袋和试炼表；另存当前游标，读档不会重抽商店或法则。
function runRandom(seed, cursor=seed) {
  let state = cursor >>> 0;
  const random = () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let x = Math.imul(state ^ state >>> 15, state | 1);
    x ^= x + Math.imul(x ^ x >>> 7, x | 61);
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
  random.cursor = () => state;
  return random;
}

const enemySettings = (() => {
  const key = "token-arena.enemy-tuning.v18";
  let current = DEFAULT_ENEMY_TUNING, temporary = false;
  try { current = normalizeEnemyTuning(JSON.parse(globalThis.localStorage?.getItem(key) || "null")); } catch {}
  return {
    get current() { return current; },
    get temporary() { return temporary; },
    set(next) {
      current = normalizeEnemyTuning(next);
      try {
        globalThis.localStorage.setItem(key, JSON.stringify(current));
        temporary = false;
      } catch { temporary = true; }
    }
  };
})();

const checkpoints = (() => {
  const version=1, key = trial => "token-arena.checkpoint.v11." + (trial?"trial":"main");
  const sessions = new WeakMap(), practiceOrigins = new WeakMap();
  const counters = ["wave","level","kills","bossKills","lastSignatureWave","lastSpecialWave","rolls",
    "teaPoints","upgradeRolls","pendingLevelUps","chestSerial"];
  const amounts = ["balance","total","xp","survived","godTime","cloudClock"];
  // 结算后可刷新强化或回收宝箱，余额已经不是本波收入，不能从余额倒推。
  const income = ["waveStart","harvest","interest"];
  const flags = ["godUsed","extraTea","rocketAnnounced","recovered","finalDefeated"];
  const copyFields = (obj, names) => Object.fromEntries(names.filter(name=>obj[name]!==undefined).map(name=>[name,obj[name]]));
  const idOf = name => V4_EVENTS.find(e=>e.name===name)?.id;
  const eventOf = id => V4_EVENTS.find(e=>e.id===id);
  const uid = () => Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12);
  const slot = () => {try{return globalThis.localStorage}catch{return null}};
  const mode = trial => key(!!trial);
  const numericMap = (obj, allowed) => obj && typeof obj==="object" && !Array.isArray(obj) &&
    Object.entries(obj).every(([k,v])=>Object.hasOwn(allowed,k) && Number.isFinite(v));
  const int = x => Number.isSafeInteger(x) && x>=0;
  const uint = x => int(x) && x<4294967296;
  const rank = x => int(x) && x>0 && x<=MAX_TIER;
  const list = (arr, test, max=50000) => Array.isArray(arr) && arr.length<=max && arr.every(test);
  const weapon = id => Ft.includes(id);
  const own = (table,id) => typeof id==="string" && Object.hasOwn(table,id);

  function snapshot(r, play) {
    const s = sessions.get(r), f = r.forge, y = r.synergy, p = r.progress;
    return {
      v:version, uid:r.saveId, trial:r.trial, hero:r.hero.id, danger:r.danger, play, enemyTuning:r.enemyTuning,
      seed:s.seed, first:s.first, legacyWaves:s.legacyWaves ?? 0, starter:s.starter, cursor:r.rng.cursor(),
      phase:r.phase, ...copyFields(r,[...counters,...amounts,...income,...flags]),
      kit:r.kit.map(k=>copyFields(k,["id","tier","affix","evolved","cost","turn"])),
      items:r.items, tier:specialTier(r), bonus:r.bonus, rolls:r.rolls||0, shop:r.shop, restockPrices:r.restockPrices, shelfHistory:r.shelfHistory,
      forge:{wave:f.wave, charges:f.charges, cards:f.cards, used:f.used, event:f.event?.id, lastEvent:f.lastEvent,
        deals:f.deals.map(d=>[d.wave,idOf(d.name),d.risky])},
      progress:{values:p.values,kills:p.kills,newArms:p.newArms,usage:[...p.usage]},
      wire:y.wire && [r.kit.indexOf(y.wire.weapon),y.wire.trigger], learned:[...y.learned], casts:y.casts,
      arcana:[...r.arcana.owned], picked:[...r.arcana.picked], harvestKills:r.arcana.kills,
      choices:r.choices, chests:r.chests||[], ground:r.groundSalvage
    };
  }
  // JSON 视为不可信输入：引用必须回到本版配置，数值、集合、阶段关系和模式一并检查。
  function valid(d, book=collection) {
    try { return !!d && validate(d,book); } catch { return false; }
  }
  function validate(d, book) {
    const hero=gt.find(h=>h.id===d.hero), f=d.forge, p=d.progress;
    const arm=id=>weapon(id) && canUseWeapon(id,hero,{book,trial:d.trial});
    const item=id=>itemsById.has(id) && canUse(itemsById.get(id),hero);
    const special=initialSpecial(hero);
    const offer=o => o && rank(o.tier) && int(o.price) &&
      (o.type==="weapon"?arm(o.id):o.type==="item"?item(o.id):o.type==="special" && special &&
        o.id===special.id && o.tier<=SPECIAL_MAX_TIER) &&
      (o.regularPrice==null || int(o.regularPrice)) && (o.issuedWave==null || int(o.issuedWave));
    const wire=d.wire, resumeWave=d.wave+Number(d.play);
    const legacyWaves=d.legacyWaves === undefined ? resumeWave : d.legacyWaves;
    if (d.v!==version || d.trial!==book.trial || !hero || !(typeof d.uid==="string" && /^[a-z0-9-]{1,40}$/.test(d.uid)) ||
        !int(d.danger) || !DANGER_RULES[d.danger] || !uint(d.seed) || !uint(d.cursor) || !arenaIndices.includes(d.first) ||
        !int(legacyWaves) || legacyWaves>V205_RESUME_WAVE || legacyWaves>resumeWave ||
        (legacyWaves!==0 && d.first>=V11_ARENA_COUNT) ||
        !arm(d.starter) || typeof d.play!=="boolean" || !["ready","shop","upgrade","chest"].includes(d.phase) ||
        // 保留后续波次与首领预告所需的精确整数空间，不按内容数量卡住续玩。
        !int(d.wave) || d.wave>Number.MAX_SAFE_INTEGER-16 || (d.wave===0)!==(d.phase==="ready") ||
        (d.play ? !["ready","shop"].includes(d.phase) : d.phase==="ready") ||
        !counters.every(k=>!(k in d)||int(d[k])) || !(d.level>=1) ||
        !amounts.every(k=>Number.isFinite(d[k]) && d[k]>=0) || !flags.every(k=>!(k in d)||typeof d[k]==="boolean") ||
        !income.every(k=>!(k in d)||int(d[k])) || d.waveStart>d.total ||
        !int(d.tier) || (special ? d.tier<1 || d.tier>SPECIAL_MAX_TIER : d.tier!==0) ||
        !list(d.kit,k=>arm(k.id)&&rank(k.tier)&&(k.evolved==null || typeof k.evolved==="boolean")&&(!k.evolved || k.tier===MAX_TIER) &&
          (k.cost==null||int(k.cost)) && (k.affix==null || own(V4_AFFIX,k.affix)) &&
          (k.turn==null || Math.abs(k.turn)===1),6) || !d.kit.length ||
        !list(d.items,item) || !numericMap(d.bonus,Z) ||
        !list(d.shop,o=>o===null || (offer(o) && typeof o.locked==="boolean"),4) ||
        (d.phase==="shop" && d.shop.length!==4) ||
        (d.shelfHistory!==undefined && (!list(d.shelfHistory,arm,Ft.length) || new Set(d.shelfHistory).size!==d.shelfHistory.length)) ||
        (d.restockPrices && (!int(d.restockPrices.wave)|| !list(d.restockPrices.coupons,offer,4))) ||
        !(f.wave===-1||int(f.wave)) || !int(f.charges)||!int(f.used)||!list(f.cards,c=>own(V4_AFFIX,c),3) ||
        (f.event!=null&&!eventOf(f.event)) || (f.lastEvent!=null&&!eventOf(f.lastEvent)) ||
        !list(f.deals,a=>int(a[0])&&eventOf(a[1])&&typeof a[2]==="boolean") ||
        !numericMap(p.values,PROGRESS_TRACKS) || !numericMap(p.kills,w) || !list(p.usage,weapon) ||
        !list(p.newArms,id=>own(UNLOCKS,id)) || !numericMap(d.casts,{...DUO_TABLE,wire:1}) ||
        (wire && (!int(wire[0])||!d.kit[wire[0]]||!own(WIRE_TRIGGERS,wire[1]))) ||
        !list(d.learned,x=>own(DUO_TABLE,x),Object.keys(DUO_TABLE).length) ||
        !list(d.arcana,x=>own(ARCANA,x),3) || !list(d.picked,i=>ARCANA_WAVES.includes(i),3) ||
        d.arcana.length!==d.picked.length || new Set(d.arcana).size!==d.arcana.length ||
        new Set(d.picked).size!==d.picked.length || d.picked.some(i=>i>d.wave) || !int(d.harvestKills) ||
        (d.card!=null && (!d.play || !ARCANA_WAVES.includes(d.wave+1) || !own(ARCANA,d.card) || d.arcana.includes(d.card))) ||
        !list(d.choices,c=>c.duo?own(DUO_TABLE,c.duo):own(Bt,c.key)&&rank(c.tier)&&Number.isFinite(c.value),4) ||
        !list(d.chests,b=>own(CHESTS,b.kind)&&item(b.id)&&int(b.recycle)&&
          (b.promoted===undefined || (b.promoted===true && b.source==="elite" && b.kind==="gold_chest")) &&
          (b.loot==null || (int(b.serial) && b.loot.length>0 && list(b.loot,o=>item(o.id)&&int(o.recycle)&&typeof o.keep==="boolean",5)))) ||
        (d.phase==="upgrade" && (!d.pendingLevelUps || !d.choices.length)) ||
        (d.phase==="chest" && !d.chests[0]?.loot) ||
        (d.play||d.phase==="shop") && (d.chests.length || d.pendingLevelUps) ||
        (d.ground && ![d.ground.left,d.ground.returned,d.ground.lost].every(int))) return false;
    return true;
  }

  function read(book=collection) {
    try {
      const raw=slot()?.getItem(mode(book.trial));
      if(!raw || raw.length>2000000)return null;
      const d=JSON.parse(raw);
      return valid(d,book)?d:null;
    } catch {return null;}
  }

  function alertOnce(s) {
    if (!s.warned && typeof fullNotice==="function") fullNotice(s.stale
      ? "断点已在别处改过，这一页不会覆盖它"
      : s.closed ? "没能清掉旧断点，先别关页面" : "断点还没存好，先别关页面");
    s.warned=true;
  }
  // raw 只记已读回的本局断点；pending 是最近一次安全边界的定格副本，null 表示删除
  // 写完却读不回来时，attempt 可能已经落盘，下次只认这份原文或此前确认过的值
  function sync(r,s,first=false) {
    if(s.stale) return "stale";
    try {
      const store=slot(), id=mode(r.trial), before=store.getItem(id);
      if(first && s.reviewed===undefined) s.reviewed=before;
      if(s.attempt!==undefined && before===s.attempt) {
        s.raw=before;
        s.reviewed=undefined;
      }
      s.attempt=undefined;
      const expected=s.raw===undefined ? s.reviewed??null : s.raw;
      const target=s.pending;
      // 开新局若一次也没写成功，结束时不能误删上一局
      if(before!==expected || (target===null && s.raw===undefined && before!==null)) {
        s.stale=true;
        return "stale";
      }
      if(target!==undefined) {
        if(target!==before) {
          s.attempt=target;
          if(target===null) store.removeItem(id);
          else store.setItem(id,target);
          const after=store.getItem(id);
          // 空读也可能是暂时读不到，下一次先核对原文，绝不直接重写
          if(after===null && target!==null) return "failed";
          s.attempt=undefined;
          if(after!==target) {
            s.stale=after!==before;
            return s.stale?"stale":"failed";
          }
        }
        s.raw=target;
        s.pending=s.reviewed=undefined;
      }
      s.warned=false;
      return "ok";
    } catch {return "unavailable";}
  }
  function write(r,data,{first=false,flush=false}={}) {
    const s=sessions.get(r);
    if(!s || s.stale) return false;
    try {
      s.pending=data===null ? null : JSON.stringify(data);
      if(sync(r,s,first)==="ok") {
        if(flush) r.book.flush();
        return true;
      }
    } catch {}
    alertOnce(s);
    return false;
  }
  function save(r,play=false) {
    const s=sessions.get(r);
    if(!s || s.stale || !(play?["ready","shop"]:["shop","upgrade","chest"]).includes(r.phase))return false;
    if(s.closed) {
      // 通关后主动进无尽是唯一允许重开本局断点的分支
      if(!s.endless || r.phase!=="shop" || r.wave!==CLEAR_WAVE || !r.finalDefeated)return false;
      s.closed=false;
    }
    try { return write(r,snapshot(r,play),{flush:true}); }
    catch { alertOnce(s);return false; }
  }
  function clear(r) {
    const s=sessions.get(r);
    if(!s || s.stale) return false;
    s.closed=true;
    s.endless=r.phase==="won";
    return write(r,null);
  }
  function retryClear(r) {
    return sessions.get(r)?.pending===null && (r.phase==="won" || r.phase==="lost") && clear(r);
  }
  function pin(r,changes) {
    const s=sessions.get(r);
    if(!s || s.closed || s.stale) return false;
    const raw=s.pending??s.raw;
    if(!raw) return false;
    const d=JSON.parse(raw);
    if(d.uid===r.saveId && d.play && d.wave+1===r.wave) return write(r,{...d,...changes});
    return false;
  }
  // 打开暂停页和确认返回时都重查，不把战斗中的背包、计时或随机游标写进波初
  function pause(r) {
    const fail=reason=>({ok:false,reason,saved:null}), s=sessions.get(r);
    if(!s) return fail(r?.practice?"practice":"unavailable");
    if(s.stale || s.closed) return fail(s.stale?"stale":"failed");
    try {
      const raw=s.pending??s.raw;
      if(!raw || raw.length>2000000) return fail("failed");
      const d=JSON.parse(raw);
      const matching=r.phase==="fight" ? d.play && d.wave+1===r.wave &&
        (!r.arcana.picked.has(r.wave) || r.arcana.owned.has(d.card)) && (!r.godUsed || d.godUsed)
        : !d.play && d.wave===r.wave && d.phase===r.phase;
      if(!matching || d.uid!==r.saveId || !valid(d,{trial:r.trial,allows:r.book.allows})) return fail("failed");
      const status=sync(r,s);
      if(status!=="ok") return fail(status);
      // 正式局若带着刚解锁的武器，重开后也得能认出它；试玩开关只影响下一局
      if(!r.trial && !valid(d,{trial:false,allows:createCollection(slot()).allows})) return fail("failed");
      if(slot().getItem(mode(r.trial))!==raw) {s.stale=true;return fail("stale");}
      return {ok:true,reason:"ok",saved:d};
    } catch {return fail("unavailable");}
  }
  function bind(r,s,id) {
    r.saveId=id;
    sessions.set(r,s);
    // 这一波中途重试不退还主动技；已跨波保留的神化时长只在正常过波时结算。
    r.onDivinitySpent=()=>pin(r,{godUsed:true,godTime:0});
  }
  function fresh(hero,sound,starter,first,danger,book=collection,reviewed) {
    const seed=Math.floor(Math.random()*4294967296);
    const r=new Ue(hero,sound,runRandom(seed),starter,first,danger,book);
    r.enemyTuning=enemySettings.current;
    const baseline=reviewed==null ? reviewed : JSON.stringify(reviewed);
    bind(r,{seed,first,starter:r.kit[0].id,reviewed:baseline},uid());
    write(r,snapshot(r,true),{first:true,flush:true});
    return r;
  }
  // 练习只拿开局参数，不碰断点游标、当前装备和正式局的地图袋
  function origin(run) {
    const s=sessions.get(run) || practiceOrigins.get(run);
    if(!s || !uint(s.seed) || !arenaIndices.includes(s.first) || !weapon(s.starter) ||
        !gt.includes(run.hero) || !canUseWeapon(s.starter,run.hero,run)) return null;
    return Object.freeze({seed:s.seed, first:s.first, starter:s.starter, legacyWaves:s.legacyWaves ?? 0});
  }
  function practice(previous,sound,starter) {
    const start=origin(previous);
    if (!start) return null;
    if (starter===undefined) starter=start.starter;
    if (!weapon(starter) || !canUseWeapon(starter,previous.hero,previous)) return null;
    const {seed,first,legacyWaves}=start;
    // 独立内存图鉴沿用上一局的试玩规则，不挂读写存档的 sessions
    const book=createCollection(null);
    for (const id of previous.book.unlocked) if (weapon(id)) book.unlocked.add(id);
    book.setTrial(previous.trial);
    book.practice=true;
    const r=new Ue(gt.indexOf(previous.hero),sound,runRandom(seed),starter,first,previous.danger,book);
    r.practice=true;
    r.enemyTuning=normalizeEnemyTuning(previous.enemyTuning);
    if (legacyWaves) r.arenaRoute=makeArenaRoute(first,runRandom(seed)(),legacyWaves);
    practiceOrigins.set(r,{seed,first,starter,legacyWaves});
    return r;
  }
  function restore(d,sound,book=collection) {
    if(!valid(d,book)) throw new Error("无法读取此断点");
    const {starter,seed,first}=d;
    const r=new Ue(gt.findIndex(h=>h.id===d.hero),sound,runRandom(seed),starter,first,d.danger,book);
    // v11 缺少 legacyWaves；第一次迁移固定旧版已翻过的牌数。后续回档不能移动分界。
    const legacyWaves=d.legacyWaves ?? d.wave+Number(d.play);
    if (legacyWaves) r.arenaRoute=makeArenaRoute(first,runRandom(seed)(),legacyWaves);
    bind(r,{starter,seed,first,legacyWaves,raw:JSON.stringify(d)},d.uid);
    r.rng=runRandom(seed,d.cursor);
    r.enemyTuning=normalizeEnemyTuning(d.enemyTuning);
    Object.assign(r,copyFields(d,[...counters,...amounts,...income,...flags,"phase","items","bonus","shop","restockPrices","shelfHistory","choices","chests"]));
    r.xpNext=xpForLevel(r.level);
    r.kit=d.kit.map(k=>Object.assign(it(k.id,k.tier),copyFields(k,["affix","cost","evolved","turn"])));
    if(r.special)r.special.tier=d.tier;
    // 兼容旧档遗留的已升阶报价；不能跳阶、重复扣款，也不丢掉整份有效进度。
    r.shop=r.shop.map(o=>o?.type==="special" && !canMergeSpecial(r,o) ? null : o);
    const f=d.forge;
    r.forge={wave:f.wave,charges:f.charges,cards:f.cards,used:f.used,event:eventOf(f.event)||null,lastEvent:f.lastEvent,
      deals:f.deals.map(([wave,id,risky])=>{
        const event=eventOf(id);
        return {wave,name:event.name,risky,choice:event.choices[Number(risky)]};
      })};
    Object.assign(r.progress,d.progress,{usage:new Set(d.progress.usage)});
    Object.assign(r.arcana,{owned:new Set(d.arcana),picked:new Set(d.picked),kills:d.harvestKills});
    Object.assign(r.synergy,{wire:d.wire?{weapon:r.kit[d.wire[0]],trigger:d.wire[1]}:null,
      learned:new Set(d.learned),casts:d.casts});
    if(r.wave) {
      r.paidWave=r.closedWave=r.wave;
      r.groundSalvage=d.ground;
      r.waveCfg=dangerWave(r);
      initField(r);
    }
    Mt(r);
    return r;
  }
  function start(r,card=null) {
    r.startWave();
    if (card) {
      // 先照常消耗抽牌随机数，再还原已确认的法则；不重新弹出三选一。
      offerArcana(r);
      r.arcana.picked.add(r.wave);
      r.arcana.owned.add(card);
      r.arcana.offer=null;
    }
    if(r.godTime>0) pin(r,{godUsed:true,godTime:0});
  }
  return {read,save,restore,fresh,start,valid,origin,practice,card:r=>pin(r,{card:[...r.arcana.owned].at(-1)}),clear,retryClear,pause};
})();;

/* === ui/checkpoint-ui.js === */
"use strict";

function checkpointActions() {
  const d=checkpoints.read();
  if(!d)return '<button class="primary start" data-action="start">'+u("play")+'开始游戏</button>';
  const hero=gt.find(h=>h.id===d.hero);
  const title=d.play?"第 "+(d.wave+1)+" 波":d.wave+" 波"+(d.phase==="shop"?"商店":d.phase==="upgrade"?"升级":"开箱");
  const line=hero.name+" · 危险 "+d.danger;
  return '<div class="resume-menu"><button class="primary start" data-action="continue">'+
    '<b>继续 · '+title+'</b><small>'+line+'</small></button>'+
    '<button class="sub" data-action="start">新开局</button></div>';
}
function refreshCheckpointActions() {
  const group=document.getElementById("checkpoint-actions");
  if(group)group.innerHTML=checkpointActions();
}
function resumeSavedGame() {
  if (!["home","opening"].includes(Dt()) || et) return;
  const saved=checkpoints.read();
  if(!saved){refreshCheckpointActions();fullNotice("没找到可续玩的进度");return;}
  const r=checkpoints.restore(saved,t=>x.sfx(t));
  const floor=mapIndex(r, r.wave+Number(saved.play));
  whenBoardReady(floor,()=>{
    // 开图等候时另一个标签页可能抢先进入，不能把旧快照写回去。
    if(JSON.stringify(checkpoints.read())!==JSON.stringify(saved)) {
      refreshCheckpointActions();fullNotice("存档进度刚变过，再点一次继续");return;
    }
    m=r;
    nextRunMap=undefined;
    openingBag.record(floor,false);
    stageResizePending=false;
    Lt=gt.indexOf(m.hero); StW=saved.starter; selectedDanger=m.danger;
    achievementToast(m);
    tt.resize(m);
    if(saved.play) {
      checkpoints.start(m,saved.card);
    } else {
      // 只恢复结算结果，不重新刷敌或触发开波。用已解码的原地图重建冻结底图。
      floors.prepare(m);
      const img=floors.cache.get(floor).img, {width,height}=tt.canvas;
      const scale=Math.max(width/img.width,height/img.height);
      tt.ctx.setTransform(1,0,0,1,0,0);
      tt.ctx.drawImage(img,(width-scale*img.width)/2,(height-scale*img.height)/2,img.width*scale,img.height*scale);
    }
    H();
  });
};

/* === ui/codex.js === */
"use strict";
// 图鉴只读运行表和正式档。选中、筛选和翻页只更新发生变化的节点。
const archiveView={tab:"arms", family:"all", tag:"all", quality:"all", shelf:"all", recipe:"sets", world:"heroes", area:"all", foeClass:"all", foeSeen:"all", foeArea:"all", rankGuide:false, picked:{}};
const codexEntry = (suffix="") => `<button class="sub book-entry ${suffix}" data-action="codex">${D("v6_book")}图鉴</button>`;
function collectionRate() {
  const seen=Object.values(collection.foes).filter(f=>f.seen).length;
  const known=collection.unlocked.size, found=known+seen, total=Ft.length+Object.keys(_t).length;
  return {seen,known,found,total,percent:Math.round(100*found/total)};
}
function archiveOptions(key,caption,entries) {
  return `<select aria-label="${caption}" data-cfilter="${key}">${entries.map(([value,text])=>
    `<option value="${value}" ${String(value)===archiveView[key]?"selected":""}>${text}</option>`).join("")}</select>`;
}
function archiveChoice(key,value,label) {
  return `<button data-action="archive-${key}" data-v="${value}" aria-pressed="${archiveView[key]===value}">${label}</button>`;
}
// 书签只重排阅读入口。收藏分母仍为武器解锁和怪物遭遇，不凭空给地图或角色加进度。
function archiveBookmarks() {
  const sections=[
    ["world","角色",gt.length,"dragon_girl"], ["arms","武器",Ft.length,"v13_greatsword_icon"],
    ["foes","怪物",Object.keys(_t).length,"v5_sting"], ["maps","地图",maps.length,"v6_pearl"],
    ["recipes","羁绊与配方",null,"v6_crystal"]
  ];
  return sections.map(([id,title,count,art])=>
    archiveChoice("tab",id,D(art)+'<span>'+title+'</span>'+(count==null?"":'<small>'+count+'</small>'))).join("");
}
function archivePanel() {
  const {found,total,percent}=collectionRate(), trial=collection.trial;
  const notice=m?.practice?"练习局不记图鉴，开关下局生效":!collection.persistent?"进度暂存本次会话" :
    m && m.trial!==trial ? "下局生效 · 本局仍为"+(m.trial?"试玩":"正式") : trial?"试玩不影响正式进度":"";
  return `<section class="codex v15-panel" aria-label="冒险手账">
    <header class="archive-head">
      <div class="archive-brand">${D("v6_book")}<div><h2>冒险手账</h2></div></div>
      <div class="archive-score" title="已解锁武器与已遭遇怪物的总收集度">
        <div><b>总收集度 <strong>${percent}%</strong></b><span>${found} / ${total}</span></div>
        <progress aria-label="已收集武器与怪物" max="${total}" value="${found}"></progress>
      </div>
      <div class="trial-control"><button data-action="trial" aria-pressed="${trial}" aria-label="试玩模式" title="试玩可预览全部武器和怪物，不影响正式进度">${trial?"关闭试玩":"开启试玩"}</button><small>${notice}</small></div>
      <button class="archive-close" aria-label="关闭图鉴" data-action="close">×</button>
    </header>
    <nav class="archive-tabs" aria-label="图鉴分类">${archiveBookmarks()}</nav>
    <div class="archive-body">${archiveView.tab==="recipes"?recipePage():["world","maps"].includes(archiveView.tab)?worldPage():indexPage()}</div>
  </section>`;
}
function archiveQuality(id) {
  return w[id].exclusiveFor?EXCLUSIVE:Math.max(1,collection.weapons[id].tier);
}
function archiveKnown(id,isWeapon) {
  return isWeapon ? collection.allows(id) : collection.trial || collection.foes[id].seen;
}
function archivePortrait(id,isWeapon) {
  return D(isWeapon?id:_t[id].archive.art, archiveKnown(id,isWeapon)?"":"silhouette");
}
function milestoneLine(row) {
  const now=Math.min(row.goal,collection.best[row.key]||0),done=now>=row.goal;
  const active=m && !m.trial && !m.practice && !done && row.scope==="run" && !["danger","dragon"].includes(row.key);
  const live=active ? " · 本局 "+(m.progress.values[row.key]||0)+"/"+row.goal : "";
  return `<div class="goal-info"><b>${row.title}${row.secret ? " · 解锁"+w[row.id].name : ""}</b><span>${done?"已达成 · ":""}${row.text}${live}</span></div><strong>${now}/${row.goal}</strong>`;
}
// 窄屏标签沿用二字简称，页内标题明确完整分类；羁绊由武器定义的 tag 单独计算。
const ARM_SECTION_TITLES = {近战:"近战", ranged:"远程 / 弹道", 元素:"元素 / 异常", 召唤:"召唤 / 阵地", 特殊:"特殊 / 经济"};
function armCategoryName(id) {
  return ARM_SECTION_TITLES[armFamily(id)];
}
function armOnShelf(id, shelf) {
  if (shelf==="equipped") return !!m?.kit.some(k=>k.id===id);
  if (shelf==="common") return !w[id].exclusiveFor && INITIAL_ARMS.includes(id);
  if (shelf==="exclusive") return !!w[id].exclusiveFor;
  if (shelf==="secret") return !!UNLOCKS[id]?.secret;
  return shelf==="all" || (shelf==="owned")===collection.unlocked.has(id);
}
// 图鉴只查与实战相同的生态池，不参与抽怪，也不改玩家遭遇记录
function archiveHabitat(id) {
  const {native,common,special}=ecologyForEnemy(id);
  if(native.length) {
    const best=maps.find(d=>LOCAL_FAVORITES[d.id]===id);
    return native.join("、")+(best?" · "+best.name+"更常见":"");
  }
  if(special) return special;
  return common.length===new Set(maps.map(d=>d.group)).size?"各地都能碰到":"跨区 · "+common.join("、");
}
function archiveRankGuide() {
  const ranks=FOE_RANKS.map(({name,color,description,mark})=>
    `<div class="archive-rank-row"><dt style="color:${color}">${mark||"无标"} · ${name}</dt><dd>${description}</dd></div>`).join("");
  const traits=Object.values(FOE_AFFIXES).map(({name,description,mark})=>
    `<div class="archive-affix-row"><dt>${mark} · ${name}</dt><dd>${description}</dd></div>`).join("");
  return `<section class="archive-rank-guide"><h3>阶位与词条</h3>
    <p>同一种怪也能升阶，看头顶的数字和词条</p>
    <dl>${ranks}</dl><h4>词条看这里</h4><dl>${traits}</dl></section>`;
}
function archiveMapRoster(id,compact) {
  const {native,common}=ecologyForMap(id);
  const favorite=LOCAL_FAVORITES[id];
  const names=ids=>ids.map(k=>k===favorite?`<strong>${_t[k].name}</strong>`:_t[k].name).join("、");
  if(compact) {
    const end=native.length>4?"等 "+native.length+" 种":"";
    return `<p class="archive-native" data-native="${native.join(" ")}"><b>专属怪物</b> ${names(native.slice(0,4))}${end}</p>`;
  }
  return `<b>专属怪物</b>　${names(native)}<br>金字是这张图更常刷的怪`+(common.length?`<br><b>通用怪物</b>　${names(common)}`:"");
}
function indexPage() {
  const a=archiveView,isWeapon=a.tab==="arms",tasks=isWeapon && a.shelf==="tasks";
  // 本局筛选只在持有武器时可选。回到标题页后不留下无法清空的空列表。
  if (!m && a.shelf==="equipped") a.shelf="all";
  let ids=isWeapon?Ft.slice():Object.keys(_t).sort((a,b)=>parseInt(_t[a].archive.wave)-parseInt(_t[b].archive.wave));
  let filters, familyBar="", groups=[];
  if(isWeapon) {
    if(tasks) ids=MILESTONES.map(row=>row.id);
    else ids=ids.filter(id=>
      (a.tag==="all" || w[id].tag===a.tag || w[id].traits.includes(a.tag) ||
        (a.tag==="元素" && ["中毒","毒场","灼烧","减速","冻结","感电"].some(k=>w[id].traits.includes(k)))) &&
      (a.quality==="all" || String(archiveQuality(id))===a.quality) &&
      armOnShelf(id,a.shelf));
    if(!tasks) {
      groups=ARM_FAMILIES.map(([cat,name])=>({cat,name,list:ids.filter(id=>armFamily(id)===cat)}));
      familyBar=`<nav class="archive-families" aria-label="攻击方式">${[{cat:"all",name:"全部",list:ids},...groups].map(({cat,name,list})=>
        archiveChoice("family",cat,name+'<small>'+list.length+'</small>')).join("")}</nav>`;
      groups=groups.filter(g=>g.list.length && (a.family==="all"||g.cat===a.family));
      ids=groups.flatMap(g=>g.list);
    }
    filters=archiveOptions("shelf","收集状态",[["all","全部武器"],...(m?[["equipped","本局装备"]]:[]),["common","初始通用"],["exclusive","角色专武"],["secret","成就武器"],["owned","已解锁"],["locked","待解锁"],["tasks","成就进度"]])+
      (tasks?`<span>单局目标保留最佳记录</span>`:archiveOptions("tag","羁绊和效果",[["all","全部标签"],...Object.keys(yt).map(k=>[k,k+"羁绊"]),["元素","元素效果"],["经济","经济"]])+
      archiveOptions("quality","个人最高品质",[["all","全部品质"],...Rt.map((q,i)=>[i+1,q])]));
  } else {
    const family=f=>f.boss?"boss":f.elite?"elite":"common";
    const areas=[...new Set(maps.map(d=>d.group))];
    const inArea=id=>{
      if(a.foeArea==="all")return true;
      const eco=ecologyForEnemy(id);
      if(a.foeArea==="common")return !!eco.common.length;
      if(a.foeArea==="special")return !!eco.special;
      return eco.native.includes(a.foeArea);
    };
    ids=ids.filter(id=>inArea(id) && (a.foeClass==="all" || family(_t[id])===a.foeClass) &&
      (a.foeSeen==="all" || (a.foeSeen==="seen")===collection.foes[id].seen));
    filters=archiveOptions("foeClass","怪物类型",[["all","全部怪物"],["common","普通"],["elite","精英"],["boss","首领"]])+
      archiveOptions("foeSeen","怪物遭遇情况",[["all","全部记录"],["seen","已遭遇"],["unknown","未遭遇"]])+
      archiveOptions("foeArea","出没生态",[["all","全部生态"],...areas.map(k=>[k,k]),["common","通用怪"],["special","特殊登场"]])+
      `<button data-action="archive-rank" aria-controls="foe-info" aria-pressed="${a.rankGuide}" aria-label="阶位与词条">${a.rankGuide?"返回":"阶位表"}</button>`;
  }
  if(!ids.includes(a.picked[a.tab]))a.picked[a.tab]=ids[0];
  const current=a.picked[a.tab], guide=!isWeapon && a.rankGuide;
  if(isWeapon) filters+=archiveChoice("shelf",tasks?"all":"tasks",tasks?"返回武器":D("v6_medal")+"成就");
  const cell=id=>{
    const known=archiveKnown(id,isWeapon), def=isWeapon?w[id]:_t[id];
    const tone=isWeapon?U[archiveQuality(id)-1]:def.boss?"#ff957a":def.elite?"#ffce7d":"#82ded7";
    const name=known||isWeapon?def.name:"未遭遇";
    const badge=isWeapon?(known?(def.exclusiveFor?"专属":mt[archiveQuality(id)-1]):"未解锁") :
      (def.boss?"首领":def.elite?"精英":"");
    return `<button class="archive-cell ${known?"":"locked"}" data-action="archive-pick" ${isWeapon?`data-family="${armFamily(id)}"`:`data-foe="${id}"`} data-v="${id}"
      style="--ink:${tone}" aria-pressed="${!guide && id===current}" title="${name}">
      ${archivePortrait(id,isWeapon)}
      ${tasks?milestoneLine(UNLOCKS[id]):`<span>${name}</span><small>${badge}</small>`}
    </button>`;
  };
  const cells=isWeapon&&!tasks ? groups.map(({cat,name,list})=>
    `<h3 class="archive-group" data-arm-group="${cat}">${ARM_SECTION_TITLES[cat]} <small>${list.length} 把</small></h3>`+
    list.map(cell).join("")).join("") : ids.map(cell).join("");
  return `<div class="archive-index"><div><div class="archive-filters">${filters}<em>${ids.length} ${tasks?"项":isWeapon?"把":"种"}</em></div>${familyBar}</div>
    <div class="archive-grid ${tasks?"task-list":""}">${cells || `<div class="archive-empty"><p role="status">没筛到符合条件的${isWeapon?"武器":"怪物"}</p><button class="clear-arm-filters" data-action="archive-clear">清除筛选</button></div>`}</div>
    <div class="archive-foot">${isWeapon?(tasks?"带「解锁」标的目标达成后，对应武器永久加入开局和商店":"按攻击方式分组，卡片标的是拿过的最高阶数，没摸过按普通算"):collection.trial?"试玩模式能偷看全图鉴随便玩，不写进正式存档":"局内遇见过就会点亮剪影，开试玩模式能直接看全图鉴"}</div></div>
    <article class="archive-detail" ${isWeapon?"":'id="foe-info" tabindex="0"'} ${current||guide?"":"inert aria-hidden=\"true\""}>${guide?archiveRankGuide():current?(isWeapon?armProfile(current):enemyProfile(current)):""}</article>`;
}
function archiveStats(rows) {
  return `<div class="archive-stats">${rows.map(([key,v])=>`<div><span>${key}</span><b>${v}</b></div>`).join("")}</div>`;
}
function portraitHeader(id,arms,tags) {
  const ids=arms?Ft:Object.keys(_t),def=arms?w[id]:_t[id];
  const art=archivePortrait(id,arms), open=archiveKnown(id,arms);
  const visual=open ? `<button class="archive-loupe" data-action="archive-zoom" data-v="${id}" aria-label="鉴赏${def.name}">${art}<span>鉴赏</span></button>`:art;
  return `<div class="archive-hero">${visual}<div><small>图录 ${String(ids.indexOf(id)+1).padStart(2,"0")}</small>
    <h3>${arms||archiveKnown(id,false)?def.name:"未知生物"}</h3><div class="archive-tags">${tags.map(t=>`<span>${t}</span>`).join("")}</div></div></div>`;
}
function armProfile(id) {
  const def=w[id],stat=collection.weapons[id],row=def.milestone,recipe=def.recipe, info=recipeInfo(m,id);
  const visible=collection.allows(id),earned=collection.unlocked.has(id);
  const traits=[armCategoryName(id),def.tag+"羁绊",...def.traits];
  const ranks=m?.kit.filter(k=>k.id===id).map(k=>k.evolved?"已进化":mt[k.tier-1]);
  if (ranks?.length) traits.unshift("本局 "+ranks.join(" / "));
  if(def.exclusiveLabel)traits.push(def.exclusiveLabel);
  else if(earned)traits.push(row?.secret?"成就解锁":"初始开放");
  const header=portraitHeader(id,true,visible?traits:[armCategoryName(id),def.tag+"羁绊","尚未解锁"]);
  const goal=row?`<div class="archive-goal">${D("v6_medal")}${milestoneLine(row)}</div>`:"";
  if(!visible) return header+goal+`<p>做完「${row.title}」就能解锁${def.name}进开局和商店，${row.scope==="total"?"进度多局累计":"单局条件按个人最佳记录算"}</p>`;
  return header+`<p>${def.desc}</p>
    ${archiveStats([["出战局数",stat.runs],["单局最高击杀",stat.kills],["基础范围",def.range]])}
    <div class="archive-ranks"><span>阶数</span>${mt.map((n,i)=>`<b style="color:${U[i]}">${n}</b>`).join("")}
      <span>基础伤害</span>${def.tiers.map(v=>`<b>${v.power}</b>`).join("")}
      <span>间隔 / 秒</span>${def.tiers.map(v=>`<b>${v.delay.toFixed(2)}</b>`).join("")}</div>
    <div class="archive-recipe" data-recipe="${info.state}">${D(recipe.art)}<div>
      <b>${recipe.name} ${stat.evolved?"· 曾进化":""}</b> ${info.label?`<span class="recipe-label">${info.label}</span>`:""}
      <p>${def.name} Ⅴ ＋ ${itemsById.get(recipe.passive).name} ＋ 开箱</p>
      <span>${recipe.desc}</span></div></div>
    ${(def.unlocks||[]).map(u=>`<p>${mt[u.tier-1]} · ${u.name}　${u.desc}</p>`).join("")}
    <p class="archive-hint">接线 · ${def.wire.name}　${def.wire.text}（支持命中、击杀、暴击或挂异常触发）</p>
    ${!earned?"<p>试玩预览 · 正式档尚未解锁</p>":""}${goal}`;
}
// 展开鉴赏与侧栏共用出场资料。特殊首领的难度条件不能回退为危险 0。
function archiveEncounter(id) {
  const f=_t[id],a=f.archive;
  const tier=id==="firewall"?"精英 / 双王局第二首领":f.boss?"首领":f.elite?"精英":"普通";
  const label=String(a.wave).includes("无尽") ? "波次 · "+a.wave :
    `第 ${a.wave} 波${typeof a.wave==="number" && !f.wave && !f.boss?"起":""}`;
  const hint=id==="firewall"?"危险 3 起试炼有概率撞见，危险 5 起第 20 波必出，无尽逢尾数 5 的波次都会来堵门":
    id==="abyss"?"危险 0–7 的第 20 波最终 Boss，再高难度就换别的狠角色坐镇了":
    "危险 "+(f.minDanger||0)+" 起"+(a.hint?" · "+a.hint:"");
  return {tier,label,hint};
}
function enemyProfile(id) {
  const f=_t[id],stat=collection.foes[id],a=f.archive;
  const {tier,label,hint}=archiveEncounter(id);
  return portraitHeader(id,false,[tier,label])+`<p class="archive-habitat"><b>出没生态</b>　${archiveHabitat(id)}</p>
    <p class="archive-hint">${hint}</p>`+
    (!archiveKnown(id,false)?`<p>还没见过这家伙，等它在局内亮完出场预警就会自动收录</p>`:
    archiveStats([["基础生命",f.hp],["护甲减伤",Math.round((f.armor||0)*100)+"%"],["累计击杀",stat.kills]])+
    `<h4>行动观察</h4><p>${a.note}</p>${archiveStats([["基础速度",f.speed],["接触伤害",f.damage],["掉落 Token",f.value]])}
    <p class="archive-hint">出场预警 1 秒 · 亮相保护 ${FOE_ARRIVAL} 秒</p>`);
}
function recipePage() {
  const key=archiveView.recipe;
  const nav=[["sets","套装与联动"],["duos","双重祝福"],["evo","超武配方 · "+Ft.length]];
  let content;
  if(key==="sets"){
    content=Object.entries(yt).map(([tag,d])=>`<section class="archive-tile">
      <h3>${D(Ft.find(id=>w[id].tag===tag))}${tag} · ${V4_TAGS[tag].name}</h3><p>${V4_TAGS[tag].text}</p>
      ${[1,2,3].map(i=>`<p><b>${i*2} 件</b>　${d.text(i)} · 冷却 ${V4_COOLDOWNS[i]} 秒</p>`).join("")}
      <p>接线 · ${WIRE_SKILLS[tag].name}　${WIRE_SKILLS[tag].text}</p></section>`).join("")+
    `<section class="archive-tile spanning"><h3>双系联动 · 各装备两件</h3>
    ${V4_LINKS.map(([a,b,name,tip])=>`<p><b>${a} ＋ ${b} · ${name}</b>　${tip}</p>`).join("")}
    <h3>商店接线 · 冷却 ${WIRE_CD} 秒</h3><p>挑个触发条件绑把武器就能免费白嫖追击，面板倍率：${Object.values(WIRE_TRIGGERS).map(d=>d.name+" "+Math.round(100*d.rate)+"%").join("、")}</p></section>`;
  } else if(key==="duos") {
    content=`<p class="spanning">两边核心各凑齐一个来源，下次升级就能刷出祝福，拆掉核心先暂停、凑回来马上恢复</p>`+
      Object.values(DUO_TABLE).map(d=>`<section class="archive-tile"><h3>${D(d.icon)}${d.name} · ${d.cores.join(" ＋ ")}</h3>
        ${d.cores.map(name=>`<p><b>${name}</b>　${coreText(DUO_CORES[name])}</p>`).join("")}
        <p>${d.trigger}直接${d.effect}（冷却 ${d.cooldown} 秒）</p></section>`).join("");
  } else {
    content=`<p class="spanning">满阶武器配对应道具，开箱按槽位顺序必进化一把（不吃道具），配方没齐时精英和首领宝箱有机会爆三连或五连大奖 · 已进化 ${Ft.filter(id=>collection.weapons[id].evolved).length} / ${Ft.length}</p>`+
      Ft.map(id=>({id,...recipeInfo(m,id)})).sort((a,b)=>a.order-b.order).map(({id,state,label})=>{
        const d=w[id],e=d.recipe,item=itemsById.get(e.passive);
        return `<section class="archive-tile" data-recipe="${state}" data-arm="${id}"><h3>${archivePortrait(id,true)}${d.name} Ⅴ ＋ ${D(item.icon)}${item.name}</h3>
        ${label?`<div class="recipe-label">${label}</div>`:""}
        <p class="recipe-target">${D(e.art)}<b>${e.name}</b>　${e.desc}</p></section>`;
      }).join("");
  }
  return archiveList("recipe",nav,content);
}
function coreText(spec) {
  const options=[];
  if(spec.tag) options.push((spec.count||2)+" 把"+spec.tag+"武器");
  if(spec.crit) options.push("常驻暴击率达到 "+spec.crit+"%");
  if(spec.special) options.push(specialItems.get(spec.special).name);
  if(spec.affix) options.push("改造「"+V4_AFFIX[spec.affix].name+"」");
  options.push(...Ft.filter(id=>hasElement(spec,id)).map(id=>w[id].name));
  return options.join(" / ");
}
function archiveList(key,nav,content,filter="") {
  return `<div class="archive-pages"><nav>${nav.map(([id,text])=>archiveChoice(key,id,text)).join("")}${filter}</nav>
    <div class="archive-cards">${content}</div></div>`;
}
function worldPage() {
  const nav=archiveView.tab==="maps" ? [["maps","生态 · "+maps.length],["hazards","地图异变"]] :
    [["heroes","角色 · "+gt.length],["specials","专属道具 · "+specialItems.size]];
  let content,filter="";
  if(archiveView.world==="heroes") content=gt.map(h=>{
    const sig=V4_SIGNATURES[h.id],def=w[sig.id]||specialItems.get(sig.id);
    return `<section class="archive-tile archive-character" data-character="${h.id}"><h3>${D(h.id)}${h.name} · ${h.type}</h3>
      ${galleryLink(h.id,h.name)}
      <div class="effects">${lt(h.mods)}</div>
      <p><b>${h.trait.name}</b>　${h.trait.desc}</p>
      <p><b>${w[sig.id]?"专武":"专属道具"} · ${def.name}</b>　${sig.skill}</p>
      ${def.skillCap ? def.unlocks.map(u=>`<p><b>${mt[u.tier-1]} · ${u.name}</b>　${u.desc}</p>`).join("") :
        `<p><b>${sig.evolution}</b>　${sig.evolved}</p>`}</section>`;
  }).join("");
  else if(archiveView.world==="specials") {
    content = `<p class="spanning">自带出场、不占 6 个武器格，去商店买同名卡一路升阶，最高升到 Ⅳ 阶</p>` +
      Array.from(specialItems.values(), def => {
        const owner = gt.find(h => h.id === def.exclusiveFor);
        return `<section class="archive-tile archive-special" data-special="${def.id}">
          <h3>${D(def.icon)}${def.name} · ${owner.name}${def.evolvedIcon ? D(def.evolvedIcon) : ""}</h3>
          ${galleryLink(def.id,def.name)}
          ${def.levels.map((row, i) => `<p><b>${mt[i]}</b><span>${row[1]}</span></p>`).join("")}
        </section>`;
      }).join("");
  }
  else if(archiveView.world==="maps") {
    const groups=new Map();
    for(const spec of maps) {
      const tag=spec.group||"海域与据点";
      if(!groups.has(tag))groups.set(tag,[]);
      groups.get(tag).push(spec);
    }
    filter=`<div class="archive-map-filter">${archiveOptions("area","地图生态",[["all","全部生态"],...[...groups].map(([k,b])=>[k,k+" · "+b.length])])}</div>`;
    content=[...groups].filter(([k])=>archiveView.area==="all"||archiveView.area===k).map(([group,rows])=>
      `<h3 class="spanning archive-area" data-area="${group}">${group} <small>${rows.length} 张</small></h3>`+
      rows.map(spec=>`<section class="archive-tile archive-map" data-map="${spec.id}">
      <img src="assets/maps/${spec.id}.webp" alt="${spec.name}" width="160" height="92" loading="lazy" decoding="async">
      <div><h3>${spec.name}</h3><p>${spec.tip}</p>${archiveMapRoster(spec.id,true)}</div>
      ${galleryLink(spec.id,spec.name)}
      <button class="archive-find-foes" data-action="archive-area-foes" data-v="${group}" aria-label="查${group}专属怪物">查${group}怪</button></section>`).join("")).join("");
  }
  else content=`<p class="spanning">全地图异变都不分敌我照打不误，危险 0 无尽起出现，危险 1 第 14 波、危险 2 第 9 波、危险 3 起第 3 波就来，每波首轮预警在 ${HAZARD_PLAN.first} 秒，之后每 8–11.5 秒一波</p>`+
    Object.entries(HAZARD_NOTES).map(([id,[art,tip]])=>`<section class="archive-tile"><h3>${D(art)}${HAZARDS[id].name}</h3><p>${tip}</p></section>`).join("");
  return archiveList("world",nav,content,filter);
}
function patchArchive(reset=false) {
  const node=T.querySelector(".codex");
  if(!node)return;
  const temp=document.createElement("template");
  temp.innerHTML=archivePanel();
  patchStageNode(node,temp.content.firstElementChild);
  for(const s of node.querySelectorAll("[data-cfilter]")) s.value=archiveView[s.dataset.cfilter];
  if(reset)for(const el of node.querySelectorAll(".archive-grid,.archive-cards"))el.scrollTop=0;
  const detail=node.querySelector(".archive-detail");
  if(detail)detail.scrollTop=0;
}
function archiveAction(action,value) {
  if(et!=="codex")return;
  if(action==="archive-dismiss") return closeArchiveGallery();
  if(action==="archive-next") return showArchiveGallery(null,Number(value));
  if(action==="archive-zoom") return showArchiveGallery(value);
  if(action==="archive-rank") {
    archiveView.rankGuide=!archiveView.rankGuide;
    patchArchive();
    if(archiveView.rankGuide)T.querySelector("#foe-info")?.focus({preventScroll:true});
    return;
  }
  archiveView.rankGuide=false;
  if(action==="archive-area-foes") {
    Object.assign(archiveView,{tab:"foes",foeArea:value,foeSeen:"all",foeClass:"all"});
  } else if(action==="archive-tab") {
    archiveView.tab=value;
    if(value==="world")archiveView.world="heroes";
    if(value==="maps")archiveView.world="maps";
  } else if(action==="trial") {
    collection.setTrial(!collection.trial);
    const badge=K.querySelector(".trial-flag");
    if(badge)badge.hidden=!collection.trial;
    refreshCheckpointActions();
  } else if(action==="archive-clear") {
    if(archiveView.tab==="foes") Object.assign(archiveView,{foeClass:"all",foeSeen:"all",foeArea:"all"});
    else Object.assign(archiveView,{family:"all",tag:"all",quality:"all",shelf:"all"});
  } else if(action==="archive-pick") {
    archiveView.picked[archiveView.tab]=value;
  } else archiveView[action.slice(8)]=value;
  patchArchive(action!=="trial" && action!=="archive-pick");
  if(action==="archive-area-foes") {
    T.querySelector('[data-cfilter="foeArea"]')?.focus({preventScroll:true});
  } else if(action==="archive-clear") {
    T.querySelector(archiveView.tab==="foes"?'[data-cfilter="foeSeen"]':'[data-cfilter="shelf"]')?.focus({preventScroll:true});
  }
}
function galleryLink(id,name) {
  return `<button class="gallery-link" data-action="archive-zoom" data-v="${id}" aria-label="鉴赏${name}"><span>鉴赏</span></button>`;
}
// 鉴赏不生成缩略图，不把原图重采样到画布。以当前筛选后的顺序翻页；剪影不进入列表。
function galleryItems() {
  const key=archiveView.tab;
  if(key==="arms" || key==="foes") {
    const arm=key==="arms";
    return [...T.querySelectorAll(".archive-cell:not(.locked)")].map(el=>{
      const id=el.dataset.v, def=arm?w[id]:_t[id];
      const base={id,name:def.name,art:archivePortrait(id,arm)};
      if(arm)return {...base,hint:armCategoryName(id),text:def.desc,more:def.recipe.name+" · "+def.recipe.desc};
      const {tier,label,hint}=archiveEncounter(id);
      return {...base,hint:tier+" · "+label,text:def.archive.note,more:"出没生态 · "+archiveHabitat(id)+"<br>"+hint};
    });
  }
  if(key==="maps")return maps.filter(d=>archiveView.area==="all"||(d.group||"海域与据点")===archiveView.area).map(d=>({
    id:d.id,name:d.name,art:`<img alt="${d.name}" src="assets/maps/${d.id}.webp">`,hint:d.group||"海域与据点",text:d.tip,more:archiveMapRoster(d.id,false)
  }));
  if(archiveView.world==="specials")return [...specialItems.values()].map(d=>({
    id:d.id,name:d.name,art:D(d.icon),hint:gt.find(h=>h.id===d.exclusiveFor).name+" · 专属道具",text:d.levels[0][1],more:"满阶 · "+d.levels.at(-1)[1]
  }));
  return gt.map(h=>({
    id:h.id,name:h.name,art:D(h.id),hint:h.type,text:h.trait.name+" · "+h.trait.desc,
    more:V4_SIGNATURES[h.id].skill
  }));
}
function closeArchiveGallery() {
  const sheet=T.querySelector(".archive-gallery");
  if(!sheet)return false;
  const anchor=sheet.opener;
  sheet.remove();
  const codex=T.querySelector(".codex");
  codex?.removeAttribute("inert");
  (anchor?.isConnected?anchor:codex?.querySelector(".archive-close"))?.focus({preventScroll:true});
  return true;
}
function showArchiveGallery(id,direction=0) {
  let sheet=T.querySelector(".archive-gallery");
  const pages=sheet?.pages||galleryItems();
  if(!pages.length)return;
  const i=sheet ? (sheet.cursor+direction+pages.length)%pages.length : pages.findIndex(page=>page.id===id);
  if(i<0)return;
  if(!sheet) {
    sheet=document.createElement("section");
    sheet.setAttribute("role","dialog");
    sheet.setAttribute("aria-modal","true");
    sheet.setAttribute("aria-label","原画鉴赏");
    sheet.className="archive-gallery";
    sheet.pages=pages;
    sheet.opener=[...T.querySelectorAll('[data-action="archive-zoom"]')].find(el=>el.dataset.v===id);
    sheet.innerHTML=`<article class="gallery-sheet v15-panel">
      <div class="gallery-image"></div>
      <div class="gallery-copy" aria-live="polite"></div>
      <nav aria-label="翻页"><button data-action="archive-next" data-v="-1" aria-label="上一张">‹</button>
      <span class="gallery-page"></span><button data-action="archive-next" data-v="1" aria-label="下一张">›</button></nav>
      <button class="gallery-close" aria-label="收起鉴赏" data-action="archive-dismiss">×</button>
    </article>`;
    T.querySelector(".codex").setAttribute("inert","");
    T.append(sheet);
    sheet.addEventListener("click",ev=>{if(ev.target===sheet)closeArchiveGallery();});
    sheet.addEventListener("keydown",ev=>{
      if(ev.key==="ArrowRight"||ev.key==="ArrowLeft") {
        ev.preventDefault();
        if(pages.length>1)showArchiveGallery(null,ev.key==="ArrowLeft"?-1:1);
      } else if(ev.key==="Tab") {
        const controls=[...sheet.querySelectorAll("button:enabled,.gallery-copy[tabindex='0']")];
        const n=controls.indexOf(document.activeElement);
        controls[(n+(ev.shiftKey?-1:1)+controls.length)%controls.length].focus();
        ev.preventDefault();
      }
    });
    for(const btn of sheet.querySelectorAll("nav button"))btn.disabled=pages.length===1;
    sheet.querySelector(".gallery-close").focus({preventScroll:true});
  }
  const page=pages[i];
  sheet.cursor=i;
  sheet.querySelector(".gallery-image").innerHTML=page.art;
  sheet.querySelector(".gallery-page").textContent=(i+1)+" / "+pages.length;
  const copy=sheet.querySelector(".gallery-copy");
  copy.innerHTML=`<small>${page.hint}</small><h2>${page.name}</h2><p>${page.text}</p>${page.more?`<p>${page.more}</p>`:""}`;
  copy.scrollTop=0;
  copy.tabIndex=copy.scrollHeight>copy.clientHeight?0:-1;
}
function bindArchive() {
  T.addEventListener("change",ev=>{
    const key=ev.target.dataset.cfilter;
    if(et!=="codex" || !key)return;
    archiveView.rankGuide=false;
    archiveView[key]=ev.target.value;
    if(key==="shelf" && archiveView.shelf==="equipped")
      Object.assign(archiveView,{family:"all",tag:"all",quality:"all"});
    patchArchive(true);
  });
  window.addEventListener("pagehide",collection.flush);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)collection.flush();});
}
function achievementToast(run) {
  const line=S("milestone"),queue=[];
  clearTimeout(achievementToast.timer);
  line.hidden=true;
  function next() {
    if(m!==run || !queue.length || Dt()==="result") { line.hidden=true;return; }
    const row=UNLOCKS[queue.shift()];
    line.innerHTML=`${D("v6_medal")}<span><small>达成 · ${row.title}</small><b>解锁 ${w[row.id].name}</b></span>${D(row.id)}`;
    line.hidden=false;
    achievementToast.timer=setTimeout(next,2600);
  }
  run.events.on("onUnlock",({kind})=>{queue.push(kind);if(line.hidden)next();});
}
function unlockReport(t) {
  if(t.practice)return "";
  if(t.trial)return "<p>试玩局 · 未写入正式进度</p>";
  if(!t.newArms?.length)return "";
  return `<div class="archive-rewards"><b>本局新解锁 · ${t.newArms.length}</b><div>${t.newArms.map(id=>
    `<span title="${UNLOCKS[id].title}">${D(id)}${w[id].name}</span>`).join("")}</div></div>`;
};

/* === ui/v15-polish.js === */
"use strict";
// One tactile UI tick per physical activation; shares the existing mute and WebAudio bus.
function playJournalClick(audio, weight=1) {
  const ctx=audio.ctx;
  if (!ctx || audio.muted || ctx.state!=="running") return;
  const now=ctx.currentTime, bus=audio.background||audio.master;
  if (!bus || now-(audio.last.get("journal")??-Infinity)<.035) return;
  audio.last.set("journal",now);
  audio.tone(bus,"noise",now,1.74,.021,.071*weight);
  audio.tone(bus,"triangle",now,1080,.038,.072*weight,555);
  audio.tone(bus,"sine",now+.005,290,.045,.038*weight,164);
}
function journalActivation(button, audio) {
  if (button.matches("#dash,#bun-power,#tea-power,#god-power")) return;
  const major=button.matches(".primary");
  playJournalClick(audio,major?1:.75);
  if (!button.classList.contains("v15-clicked")) {
    button.classList.add("v15-clicked");
    setTimeout(()=>button.classList.remove("v15-clicked"),250);
  }
};

/* === ui/loadout.js === */
"use strict";

// 配装手账只读本局快照：切换时只挂载选中页，标题与关闭键保持不动。
const loadout = (() => {
  const groups = [
    ["生存", ["hp","regen","armor","dodge","leech","dashReduction"], []],
    ["输出", ["damage","haste","crit","melee","ranged","engineering"], ["pierce","swing","drone"]],
    ["机能", ["speed","range","pickup","luck","harvest","xpGain"], ["interest","discount","knock","slow","freeze"]]
  ];
  const tabs = new Map([
    ["attributes", ["属性", attributes]],
    ["combos", ["羁绊", combos]],
    ["gear", ["道具", gear]]
  ]);

  function shell(run) {
    return `<section class="dialog v16-loadout" aria-label="本局配装">
      <header><nav role="tablist" aria-label="查看配装">${[...tabs].map(([key,[name]],i)=>
        `<button role="tab" id="tab-${key}" data-action="report-section" data-v="${key}" aria-controls="loadout-page"
          tabindex="${i ? -1 : 0}" aria-selected="${!i}">${name}</button>`).join("")}</nav>
        ${P("close", "关闭", "x")}</header>
      <div id="loadout-page" role="tabpanel" aria-labelledby="tab-attributes" data-section="attributes" tabindex="0">${attributes(run)}</div>
    </section>`;
  }

  function statRow(run,key) {
    const [label,icon,unit=""] = Z[key], value = run.stats[key];
    const sign = value > 0 ? "positive" : value < 0 ? "negative" : "zero";
    return `<div class="v16-stat" data-key="${key}" data-sign="${sign}">
      ${u(icon)}<span>${label}</span><b>${value > 0 && key!=="hp" ? "+" : ""}${value}${unit}</b></div>`;
  }

  function signature(run) {
    const sig = V4_SIGNATURES[run.hero.id];
    const special = specialItems.get(sig.id);
    const def = special || w[sig.id], cap = special ? SPECIAL_MAX_TIER : def.skillCap || MAX_TIER;
    const held = special ? run.special : run.kit.filter(k=>k.id===sig.id).sort((a,b)=>b.tier-a.tier)[0];
    const tier = special ? specialTier(run) : (held?.tier || 0), full = tier >= cap;
    const art = special ? (full && def.evolvedIcon || def.icon) : held ? weaponArtId(held) : def.id;
    const rank = tier ? mt[tier-1] + " 阶" : "未装备";
    const current = special ? def.levels[Math.max(0,tier-1)][1] :
      def.unlocks?.find(s=>s.tier===tier)?.desc || weaponDesc(held || it(def.id));
    const status = full && sig.id==="astar_power" && run.godUsed ? " · " + specialStatus(run) : "";
    const perk = sig.id==="piano" ? "每 " + def.slam.delay + " 秒自动锁死首领、精英或怪堆搬整架三角钢琴砸脸，击飞眩晕再炸一圈音浪" : sig.evolved;
    return `<article class="v16-signature">${D(art)}
      <div><div class="v16-name"><small>专属${special ? "道具" : "武器"}</small><strong>${def.name}</strong>
        <b>${rank}${status}</b></div>
        ${!full ? `<div><em>${tier ? "当前" : "装备后"}</em>${current}</div>` : ""}
        <div><em>${full ? "已满阶" : mt[cap-1] + " 阶"} · ${sig.evolution}</em>${perk}</div>
      </div></article>`;
  }

  function attributes(run) {
    const hero = run.hero;
    return `<header class="v16-profile">${heroArt(hero)}
      <div><div class="v16-name"><strong>${hero.name}</strong><b>${hero.type}</b>
        <small>Lv.${run.level}　经验 ${formatXP(run.xp)}/${run.xpNext}　冲刺 ${+dashCooldown(run).toFixed(2)} 秒</small></div>
        <div>${hero.desc}</div>
      </div><details class="v16-trait"><summary>被动 · ${hero.trait.name}</summary>${hero.trait.desc}</details>
    </header>
    <div class="v16-sheet">${groups.map(([name,basic,extra])=>`
      <section class="v16-group"><h3>${name}</h3>
        ${[...basic,...extra.filter(key=>run.stats[key])].map(key=>statRow(run,key)).join("")}
      </section>`).join("")}</div>
    ${signature(run)}`;
  }

  function bonds(run) {
    const tags = Object.entries(run.counts).sort((a,b)=>b[1]-a[1]);
    const active = V4_LINKS.filter(pair=>linkActive(run,pair));
    const off = V4_LINKS.filter(pair=>!linkActive(run,pair));
    const pair = ([a,b,name,text])=>`<div><b>${name}</b> · ${a}＋${b}　${text}</div>`;
    const tagRow = ([tag,count])=>{
      const stage = Math.floor(count/2), data = yt[tag], skill = V4_TAGS[tag];
      return `<details class="v16-bond${stage ? " live" : ""}" data-count="${count}"><summary>
        ${u(data.icon)}<b>${tag} · ${count} 件</b>
        <span>${stage ? "已激活　" + data.text(stage) : "再带 " + (2-count) + " 件"}</span>
        </summary><div>
        ${!stage ? "2 件 · " + data.text(1) + " · " : ""}
        ${skill.name}：${skill.text}（冷却 ${V4_COOLDOWNS[stage || 1]} 秒）
        ${stage && stage<3 ? "<br>下档 " + (stage+1)*2 + " 件 · " + data.text(stage+1) : ""}
        </div></details>`;
    };
    return `<h3>武器羁绊 <small>同标签 2 / 4 / 6 件升档</small></h3>
      ${tags.filter(([,count])=>count).map(tagRow).join("")}
      <div class="v16-empty-tags">${tags.filter(([,count])=>!count).map(tagRow).join("")}</div>
      ${active.length ? '<div class="v16-linked">' + active.map(pair).join("") + '</div>' : ""}
      <details class="v16-more"><summary>其他双系搭配 · 各带 2 把</summary>${off.map(pair).join("")}</details>`;
  }

  function wireStatus(run) {
    const {wire,casts} = run.synergy;
    if (!wire) return `<div class="v16-wire">${u("plug")} 还没连线呢，去商店改造台挑个触发条件绑把武器，达成就能白嫖追加一招</div>`;
    const {trigger,weapon} = wire, skill = WIRE_SKILLS[w[weapon.id].tag];
    const icons = {hit:"target",kill:"skull",crit:"star",status:"bolt"};
    return `<div class="v16-wire">
      <div>${u(icons[trigger])}${WIRE_TRIGGERS[trigger].name} <b>→</b> ${D(weaponArtId(weapon))} ${weaponDisplayName(weapon)}
        <small>已触发 ${casts.wire || 0} 次</small></div>
      <div>${skill.name} · ${skill.text} · ${wirePower(run,weapon,trigger)} 伤害 · 冷却 ${WIRE_CD} 秒</div></div>`;
  }

  function source(run, core) {
    const spec = DUO_CORES[core], parts = [];
    // 核心判定仍由 refreshSynergy 负责。此处只列本角色可使用的来源，不推荐他人专属。
    if (spec.affix) parts.push("改造·" + V4_AFFIX[spec.affix].name);
    if (spec.tag) parts.push((spec.count || 2) + " 把" + spec.tag);
    if (spec.special && run.special?.id === spec.special) parts.push(specialItems.get(spec.special).name);
    if (spec.crit) parts.push("常驻暴击率 ≥ " + spec.crit + "%（当前 " + run.synergy.rawCrit + "%）");
    for (const id of Ft) if (hasElement(spec,id) && canUseWeapon(id,run.hero,run)) parts.push(w[id].name);
    return `<div class="v16-source"><b>${run.synergy.cores[core] ? "已有" : "缺"} · ${core}</b>　
      ${parts.join("、") || "当前角色暂无可用来源"}</div>`;
  }

  function blessings(run) {
    const {active,learned,cores,casts} = run.synergy;
    const cards = Object.entries(DUO_TABLE).map(([id,spec])=>{
      const missing = spec.cores.filter(core=>!cores[core]);
      const state = active[id] ? "active" : !missing.length ? "ready" : missing.length===1 ? "missing" : "inactive";
      const text = active[id] ? "已激活 · " + (casts[id] || 0) + " 次" :
        !missing.length ? "可在升级时选取" : (learned.has(id) ? "已暂停 · " : "") +
          (missing.length===1 ? "差 1 项核心：" + missing[0] : "缺 2 项核心");
      return {state, html:`<details class="v16-duo" data-state="${state}" data-id="${id}">
        <summary>${D(spec.icon)}<b>${spec.name}</b><span>${spec.cores.join("＋")}</span><strong>${text}</strong></summary>
        <div>${spec.trigger} → ${spec.effect}（冷却 ${spec.cooldown} 秒）</div>
        <small>每项核心随便凑一个来源就行，拆掉核心时已学祝福会暂时停工</small>
        ${spec.cores.map(name=>source(run,name)).join("")}</details>`};
    });
    const list = state=>cards.filter(c=>c.state===state).map(c=>c.html).join("");
    const inactive = list("inactive");
    return `<h3>融合祝福 <small>展开看核心来源</small></h3>${list("active")}${list("ready")}${list("missing")}
      ${inactive ? `<details class="v16-more v16-duo-more"><summary>还缺两项核心 · ${cards.filter(c=>c.state==="inactive").length} 组</summary>${inactive}</details>` : ""}`;
  }

  function combos(run) {
    return `<div class="v16-links"><section>${bonds(run)}</section>
      <section><h3>接线联动</h3>${wireStatus(run)}${blessings(run)}</section></div>`;
  }

  function gear(run) {
    const inventory = new Map();
    for (const id of run.items) inventory.set(id, (inventory.get(id) || 0)+1);
    let first = "";
    function tile(kind,id,art,name,badge,desc,grade) {
      const heading = `<strong>${name}</strong>${badge ? " · " + badge : ""}`;
      const detail = `<header>${art}<div>${heading}</div></header>${desc}`;
      const initial = !first;
      if (initial) first = detail;
      return `<button class="v16-tile" data-kind="${kind}" data-id="${id}" data-action="loadout-inspect"
        aria-pressed="${initial}" aria-label="${name} ${badge}" aria-controls="v16-inspection" ${grade}>
        ${art}${badge ? "<span>" + badge + "</span>" : ""}<template>${detail}</template></button>`;
    }
    const special = specialTier(run) ? definition(run.special) : null;
    const rank = specialTier(run);
    const gearHTML = (special ? tile("special",special.id,
      D(rank===SPECIAL_MAX_TIER && special.evolvedIcon || special.icon),special.name,mt[rank-1],
      `<small>专属道具 · 不占武器位</small><div>${special.levels[rank-1][1]}</div>` +
      (special.id==="astar_power" && run.godUsed ? "<b>"+specialStatus(run)+"</b>" : ""),X(EXCLUSIVE)) : "") +
      [...inventory].map(([id,count])=>{
        const item = itemsById.get(id);
        return tile("item",id,D(item.icon),item.name,count>1 ? "×"+count : "",
          `<small>${Rt[qualityOf(item)-1]} · ${count>1 ? "每件加成" : "道具"}</small>
          <div class="effects">${lt(item.mods)}</div>
          <div>${item.quote || ""}</div>`,X(item));
      }).join("");
    const weapons = run.kit.map(k=>{
      const def = w[k.id], recipe = def.recipe;
      const has = run.items.includes(recipe.passive), name = itemsById.get(recipe.passive).name;
      const upgrade = k.evolved ? "已进化" : recipe.name + " · " +
        (recipeReady(k,run.items) ? (nextEvolution(run)===k ? "下箱必进化" : "已就绪") :
          [k.tier<MAX_TIER ? "升至Ⅴ阶" : "", has ? "配件已齐" : "缺" + name].filter(Boolean).join("，"));
      return tile("weapon",k.id,D(weaponArtId(k)),weaponDisplayName(k),mt[k.tier-1],
        `<small>${def.tag} · ${armCategoryName(k.id)}</small><div>${weaponDesc(k)}</div>
        ${affixLine(k)}<div class="v16-gear-evo">${upgrade}</div>`,X(k));
    }).join("");
    const cards = [...run.arcana.owned].map(id=>{
      const d = ARCANA[id];
      return tile("arcana",id,D(d.art,"",true),d.name,"",
        `<small>核心法则 · ${d.tag}</small><div>${d.text(d)}</div>`,`style="--grade:${d.color}"`);
    }).join("");
    const deals = run.forge.deals;
    return `<div class="v16-pack">
      <div class="v16-grids">
        <h3>道具 <small>${run.items.length + Number(!!special)} 件</small></h3>
        ${gearHTML ? '<div class="v16-grid">' + gearHTML + '</div>' : "<small>暂未获得道具</small>"}
        <h3>武器 <small>${run.kit.length} / 6</small></h3><div class="v16-grid">${weapons}</div>
        <h3>核心法则 <small>${run.arcana.owned.size} / ${ARCANA_WAVES.length}</small></h3>
        ${cards ? '<div class="v16-grid">' + cards + '</div>' : "<small>暂未选择</small>"}
        ${deals.length ? `<details class="v16-more"><summary>本局奇遇 · ${deals.length} 次</summary>
          ${deals.map(d=>`<div>第 ${d.wave} 波 · ${d.name} · ${d.choice.name}${dealMods(d.choice)}</div>`).join("")}</details>` : ""}
        <details class="v16-more v16-recipes"><summary>已装备武器的进化配方</summary>${evolutionBook(run)}</details>
      </div>
      <aside class="v16-preview" id="v16-inspection" aria-live="polite" aria-atomic="true">${first}</aside>
    </div>`;
  }

  function select(run,key) {
    const page = T.querySelector("#loadout-page");
    if (!page || !tabs.has(key)) return;
    for (const button of T.querySelectorAll(".v16-loadout [role=tab]")) {
      const selected = button.dataset.v===key;
      button.tabIndex = selected ? 0 : -1;
      button.setAttribute("aria-selected", String(selected));
      if (selected) button.focus({preventScroll:true});
    }
    if (page.dataset.section===key) return;
    page.dataset.section = key;
    page.setAttribute("aria-labelledby", "tab-"+key);
    page.innerHTML = tabs.get(key)[1](run);
    page.scrollTop = 0;
    for (const fold of page.querySelectorAll(".v16-duo")) hoverFold(fold);
  }

  // 鼠标停留时临时揭开来源，按下可固定。触屏和键盘仍使用原生 details。
  function hoverFold(fold) {
    let timer, temporary = false;
    fold.addEventListener("pointerenter",e=>{
      if (e.pointerType!=="mouse" || fold.open) return;
      timer = setTimeout(()=>{
        if (!fold.open && fold.isConnected) fold.open = temporary = true;
      },320);
    });
    fold.addEventListener("pointerleave",()=>{
      clearTimeout(timer);
      if (temporary) fold.open = temporary = false;
    });
    fold.querySelector("summary").addEventListener("click",e=>{
      clearTimeout(timer);
      if (temporary && e.detail) e.preventDefault();
      temporary = false;
    });
  }

  function inspect(e) {
    if (e.type==="pointerover" && e.pointerType!=="mouse") return;
    const button = e.target.closest(".v16-tile");
    if (!button || button.getAttribute("aria-pressed")==="true") return;
    const root = button.closest(".v16-pack");
    root.querySelector(".v16-tile[aria-pressed=true]")?.setAttribute("aria-pressed","false");
    button.setAttribute("aria-pressed","true");
    const pane = root.querySelector(".v16-preview");
    pane.replaceChildren(button.querySelector("template").content.cloneNode(true));
    pane.scrollTop = 0;
  }

  // 小屏展开时尽量把说明一并卷入视野，不让用户点开后只看见箭头变了。
  function reveal(e) {
    const fold = e.target;
    if (!fold.open || !fold.isConnected || !fold.matches("details")) return;
    const port = fold.closest(".v16-grids, #loadout-page");
    if (!port) return;
    const box = fold.getBoundingClientRect(), area = port.getBoundingClientRect();
    const shift = Math.min(box.top - area.top - 3, box.bottom - area.bottom + 3);
    if (shift > 0) port.scrollTop += Math.ceil(shift);
  }

  function bind(root) {
    root.addEventListener("toggle",reveal,true);
    for (const event of ["pointerover","focusin","click"]) root.addEventListener(event,inspect);
    root.addEventListener("keydown",e=>{
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key==="Tab") {
        const controls = [...root.querySelectorAll("button,summary,[tabindex]")].filter(el=>el.tabIndex>=0 && el.getClientRects().length);
        const first = controls[0], last = controls.at(-1);
        if (e.shiftKey ? e.target===first : e.target===last) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.target.getAttribute("role")!=="tab") return;
      const buttons = [...root.querySelectorAll("[role=tab]")];
      const index = buttons.indexOf(e.target), n = buttons.length;
      const next = {ArrowLeft:(index+n-1)%n, ArrowRight:(index+1)%n, Home:0, End:n-1}[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      buttons[next].click();
    });
  }

  return {shell, select, bind};
})();;

/* === ui/v16-salvage.js === */
"use strict";

// 金额以引擎已有的一次性账本为准，演出从不修改余额、经验或随机数。
// 掉落对象紧接着会归还对象池，跨帧只能保存数值，不能保存引用。
function rememberTokenOrigins(run) {
  const label = S("sweep");
  if (!label || run !== m) return;
  const coins = [];
  for (const d of run.drops) {
    if (d.kind !== "coin" || d.done || !(d.amount > 0)) continue;
    coins.push({x: d.x, y: d.y, size: d.large || d.amount > 5 ? 35 : d.amount > 1 ? 24 : 21});
  }
  if (coins.length) label.stream = {coins, arrival: 0};
}

// onWaveEnd 在结算后、怪物退场前触发。重绘一次无掉落的实战底帧，
// 否则 v15 的定格画面会留下所有晶体的残影。镜头、敌群和角色都停在这一帧。
function freezeTokenField({run, outcome}) {
  if (outcome !== "cleared" || run !== m) return;
  const label = S("sweep"), stream = label?.stream;
  if (!stream) return;
  // 不把半空的子弹、法则图标和伤害飘字留作下一屏的背景。
  tt.paint(Object.assign(Object.create(run), {
    foes: run.foes.filter(f=>f.hp>0), drops: [], effects: [], shots: [], hostile: [], warnings: [], zones: []
  }));
  const {width, height, scale, side, top} = tt.frame;
  const x = tt.offset.x + run.p.x * scale, y = tt.offset.y + run.p.y * scale;
  const layer = document.createElement("canvas");
  layer.id = "token-stream";
  layer.setAttribute("aria-hidden", "true");
  const ratio = Math.min(tt.dpr, 2, Math.sqrt(4200000 / (width * height)));
  layer.width = Math.round(width * ratio);
  layer.height = Math.round(height * ratio);
  const ctx = layer.getContext("2d");
  if (!ctx) return; // 无法取得独立图层时，仍依照已有账本立即提示并正常进商店。
  // 转屏期间主画布暂不重置。两层用同一角色锚点等比裁切，避免靠墙时人物被裁掉。
  tt.canvas.style.objectPosition = layer.style.objectPosition =
    (x / width * 100) + "% " + (y / height * 100) + "%";
  ctx.setTransform(layer.width / width, 0, 0, layer.height / height, 0, 0);
  const reduced = tt.motion.matches;
  Object.assign(stream, {ctx, layer, x, y, reduced, arrival: reduced ? .26 : .46});
  label.parentNode.prepend(layer);
  label.classList.toggle("sweep-low", y < height * .42);
  let i = 0;
  for (const c of stream.coins) {
    // 画外掉落按它到角色的真实连线，从对应的屏幕边缘飞入，不平移镜头。
    const dx = (c.x - run.p.x) * scale, dy = (c.y - run.p.y) * scale;
    const edgeX = dx < 0 ? side : width - side;
    const edgeY = dy < 0 ? top : height - top;
    const k = W(Math.min(1, dx ? (edgeX - x) / dx : 1, dy ? (edgeY - y) / dy : 1), 0, 1);
    c.dx = dx * k;
    c.dy = dy * k;
    c.distance = Math.hypot(c.dx, c.dy);
    c.size = Math.max(13, c.size * scale);
    c.delay = reduced ? 0 : .012 * (i++ * 5 % 8);
    c.heading = Math.atan2(-c.dy, -c.dx);
  }
}

function paintTokenStream(run, stream) {
  const {ctx, x, y, coins, arrival, reduced} = stream;
  const {width, height, scale} = tt.frame;
  ctx.clearRect(0, 0, width, height);
  // 宝箱、补给仍用原来的吸附轨迹和结算路径。
  if (run.drops.length) {
    ctx.save();
    ctx.translate(tt.offset.x, tt.offset.y);
    ctx.scale(scale, scale);
    for (const d of run.drops) if (!d.done && d.kind !== "coin") Ce(ctx, d, false);
    ctx.restore();
  }
  const time = run.sweepTime;
  if (time >= arrival) return;
  const trails = !reduced && !tt.clearFX && coins.length <= 180;
  for (const c of coins) {
    const t = W((time - c.delay) / (arrival - c.delay), 0, 1);
    // 减少动态时仅向内轻移一小段、淡出，不做高速跨屏拖尾。
    const k = reduced ? 1 - t * Math.min(1, 18 / (c.distance || 1)) : 1 - t * t;
    const px = x + c.dx * k, py = y + c.dy * k;
    const size = c.size * (reduced ? 1 : 1 + .48 * Math.sin(t * Math.PI));
    if (trails) {
      const length = Math.min(c.distance * (1-k), size * 3.9);
      if (length > size * .62) {
        const tail = length / (2 * c.distance);
        drawWeaponSprite(ctx, "v4_trail", px + c.dx * tail, py + c.dy * tail,
          length, size * .58, c.heading, .88);
      }
    }
    ctx.globalAlpha = reduced ? 1-t : 1;
    L(ctx, "token", px, py, size);
    ctx.globalAlpha = 1;
  }
}

// 固定时间步进；不设置独立定时器。HUD 在晶体抵达时才显示已入账的折半值。
function tokenSweepHUD(run) {
  const label = S("sweep");
  if (!label) return run.balance;
  label.hidden = run.phase !== "collect" || run.closedWave !== run.wave;
  const flow = label.stream;
  if (label.hidden || !flow) return run.balance;
  const arrived = run.sweepTime + 1e-8 >= flow.arrival;
  if (flow.ctx) {
    paintTokenStream(run, flow);
    if (arrived && !run.drops.length) {
      flow.layer.remove();
      flow.layer = flow.ctx = null;
    }
  }
  const receipt = run.groundSalvage;
  if (!arrived) return run.balance - receipt.returned;
  if (!flow.shown) {
    flow.shown = true;
    R(label, "残留回收：×" + GROUND_TOKEN_RATE + " → +" + receipt.returned + " Token");
    label.classList.add("sweep-credit");
    if (receipt.returned) run.sound("token");
  }
  return run.balance;
};

/* === ui/run-review.js === */
"use strict";

// 只认本波真正扣到零的那一下，不从身边的怪或上一波记录猜死因
function fatalHit(run) {
  const hit=run.deathCause;
  return run.phase==="lost" && run.finishReason==="lost" && hit?.wave===run.wave &&
    hit.source && hit.attack && Number.isFinite(hit.amount) && hit.amount>0 ? hit : null;
}
function hpLostText(amount) {
  return amount<.01 ? "掉血不足 0.01" : "扣血 "+amount.toLocaleString("zh-CN",{maximumFractionDigits:2});
}
function deathCauseHTML(hit) {
  if (!hit) return "";
  return `<div class="death-cause">
    <b>最后一击</b><strong class="death-amount">${hpLostText(hit.amount)}</strong>
    <div><span class="death-source">${hit.source}</span> · <span class="death-attack">${hit.attack}</span></div>
  </div>`;
}

// 只读结算时的战局。击败归属按武器原型合计，不把无来源的地形、持续伤害猜成主武器输出。
function creditedArms(run) {
  return Object.entries(run.progress.kills)
    .filter(([id,n])=>Ft.includes(id) && Number.isSafeInteger(n) && n>0)
    .sort((a,b)=>b[1]-a[1]);
}
function reviewRecipe(run) {
  // 已备齐时按开箱的真实优先级；否则先看阶数高、已有配件的武器。
  const pending=run.kit.filter(k=>!k.evolved && EVOLUTION_RECIPES[k.id]);
  if (!pending.length) return "";
  const has=k=>run.items.includes(EVOLUTION_RECIPES[k.id].passive);
  const wp=nextEvolution(run) || pending.sort((a,b)=>b.tier-a.tier || Number(has(b))-Number(has(a)))[0];
  const evo=EVOLUTION_RECIPES[wp.id], item=itemsById.get(evo.passive);
  const step=wp.tier<MAX_TIER ? "还要升到 "+mt[MAX_TIER-1]+" 阶" : "已满阶";
  return `<div class="review-recipe">${D(evo.art)}<div><b>${w[wp.id].name} → ${evo.name}</b>
    <span>${step} · ${has(wp)?"已有":"缺"}「${item.name}」 · ${recipeReady(wp,run.items)?"已就绪，下箱优先进化":"凑齐后开箱进化"}</span></div></div>`;
}
function runReview(run) {
  const won=run.phase==="won", exit=run.finishReason==="abandoned";
  const state=won?"通关":exit?"主动结束":"倒下";
  const field=run.field.spec, credits=creditedArms(run);
  const casts=run.synergy.casts, cards=[...run.arcana.owned];
  const links=[];
  if (casts.wire) links.push("接线 "+re(casts.wire)+" 次");
  for (const [key,card] of Object.entries(DUO_TABLE))
    if (casts[key]) links.push(card.name+" "+re(casts[key])+" 次");
  const time=!won && run.wave!==CLEAR_WAVE && run.left>0 ? " · 还剩 "+Math.ceil(run.left)+" 秒" : "";
  const swap=!won && run.trial===collection.trial;
  const pick=credits[0]?.[0];
  const preview=pick && pick!==StW && canUseWeapon(pick,run.hero) ? pick : "";
  return `<section class="dialog run-review" role="dialog" aria-modal="true" aria-labelledby="review-head">
    ${P("close","返回战报","x")}
    <header><h2 id="review-head">${run.hero.name} · ${state}</h2>
      <span>${run.wave>CLEAR_WAVE?"无尽 · ":""}第 ${run.wave} 波 · ${field.name}${time}</span></header>
    <div class="review-body" tabindex="0" role="region" aria-label="本局战斗记录">
      ${deathCauseHTML(fatalHit(run))}
      <div class="review-score"><b>武器击败数</b><span>只计有武器归属的最后一击</span></div>
      ${credits.length ? `<div class="review-leaders">${credits.slice(0,3).map(([id,n])=>
        `<div>${D(id)}<span>${w[id].name}</span><strong>${re(n)}</strong></div>`).join("")}</div>` :
        `<div class="review-empty">${run.kills?"这局击杀都没算在具体武器名下":"这局一只怪都还没干掉呢"}</div>`}
      ${links.length?`<div class="review-line"><b>联动</b>${links.join(" · ")}</div>`:""}
      ${cards.length?`<div class="review-line"><b>法则</b>${cards.map(id=>`<span>${D(ARCANA[id].art)}${ARCANA[id].name}</span>`).join("")}</div>`:""}
      ${customEnemies(run.enemyTuning)?`<div class="review-line"><b>怪物自调</b>${ENEMY_TUNING_FIELDS.map(([key,label])=>label+" "+run.enemyTuning[key]+"%").join(" · ")}</div>`:""}
      ${reviewRecipe(run)}
    </div>
    <footer><button class="${swap?"sub":"primary"}" data-action="close">返回战报</button>
      ${swap?`<button class="primary" data-action="review-setup" data-v="${preview}">${preview?"试试"+w[preview].name+"起手":"换开局武器"}</button>`:""}
    </footer>
  </section>`;
}

// 练习在原战报上确认，不经创建正式断点的开局页面
function practicePanel(run) {
  const {seed,first,starter}=checkpoints.origin(run);
  const groups=ARM_FAMILIES.map(([family,name])=>{
    const ids=ARM_GROUPS[family].filter(id=>canUseWeapon(id,run.hero,run));
    if (!ids.length) return "";
    return `<optgroup label="${name}">${ids.map(id=>
      `<option value="${id}" ${id===starter?"selected":""}>${w[id].name}${id===starter?" · 上局起手":""}</option>`).join("")}</optgroup>`;
  });
  return `<section class="dialog run-review practice-panel" role="dialog" aria-modal="true" aria-labelledby="practice-heading">
    ${P("close","返回战报","x")}
    <header><h2 id="practice-heading">同种子练习</h2>
      <span>${run.hero.name} · 危险 ${run.danger} · 首图 ${maps[first].name}</span></header>
    <div class="review-body" tabindex="0">
      <div class="practice-key">种子 #${seed.toString(16).padStart(8,"0").toUpperCase()} · ${run.trial?"试玩武器池":"正式武器池"}</div>
      ${customEnemies(run.enemyTuning)?`<div>沿用上局自调：${ENEMY_TUNING_FIELDS.map(([key,label])=>label+" "+run.enemyTuning[key]+"%").join(" · ")}</div>`:""}
      <div>从第 1 波重来，地图顺序和试炼不变，换武器或走位会改变战局</div>
      <b>不存档，不上榜，不记图鉴</b>
    </div>
    <footer>
      <label for="practice-starter">开局武器</label>
      <select id="practice-starter">${groups.join("")}</select>
      <button class="primary" data-action="practice-launch">开始练习</button>
    </footer>
  </section>`;
}
function launchPractice(previous) {
  const start=checkpoints.origin(previous), starter=S("practice-starter")?.value;
  if (!start || !starter) return;
  whenBoardReady(start.first,()=>{
    if (m!==previous || et!=="practice" || S("practice-starter")?.value!==starter) return;
    const run=checkpoints.practice(previous,t=>x.sfx(t),starter);
    if (!run) return fullNotice("这把不能起手，换一把试试");
    holdPreviousFloor();
    m=run;
    Lt=gt.indexOf(m.hero);
    StW=starter;
    selectedDanger=m.danger;
    stageResizePending=false;
    tt.resize(m);
    checkpoints.start(m);
    H();
  });
};

/* === ui/ui.js === */
"use strict";
const ae = 720,
  ne = 960;
function oe(t, e = []) {
  const i = Math.max(0, Number(t) || 0);
  if (!Array.isArray(e) || e.length === 0)
    return {
      id: "default",
      minTokens: 0,
      title: "初次出战",
      comment: "再来一局？",
      emotion: "normal",
    };
  const s = [...e].sort((n, o) => (n.minTokens || 0) - (o.minTokens || 0));
  let a = s[0];
  for (const n of s) i >= (n.minTokens || 0) && (a = n);
  return a;
}
function re(t) {
  return Math.max(0, Math.floor(Number(t) || 0)).toLocaleString("en-US");
}
function Je(t) {
  const e = Math.max(0, Math.floor(Number(t) || 0)),
    i = Math.floor(e / 60),
    s = e % 60;
  return `${String(i).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function Xe(t, e, i, s = 3) {
  const a = String(e || "").trim();
  if (!a) return [""];
  const n = [];
  let o = "";
  for (let r = 0; r < a.length; r++) {
    const c = a[r];
    if (
      c ===
      `
`
    ) {
      n.push(o), (o = "");
      continue;
    }
    const l = o + c;
    t.measureText(l).width > i && o.length > 0 ? (n.push(o), (o = c)) : (o = l);
  }
  if ((o && n.push(o), n.length > s)) {
    const r = n.slice(0, s);
    let c = r[s - 1];
    for (; c.length > 1 && t.measureText(`${c}…`).width > i; ) c = c.slice(0, -1);
    return (r[s - 1] = `${c}…`), r;
  }
  return n;
}
// file:// 外链贴图会污染导出画布。小图集仅首次导出时载入，一张战报最多解码 7 项。
let reportArtPromise;
const reportImages = new Map();
async function reportArt(keys) {
  if (location.protocol !== "file:") return v;
  if (!reportArtPromise)
    reportArtPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "assets/art/report-art.js";
      script.onload = () => {
        const sources = window.reportSprites;
        delete window.reportSprites;
        script.remove();
        if (sources) resolve(sources);
        else reject(new Error("战报图集为空"));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("无法读取战报图集"));
      };
      document.head.appendChild(script);
    }).catch((error) => {
      reportArtPromise = null;
      throw error;
    });
  const sources = await reportArtPromise, art = Object.create(null);
  // 省略参数供素材自检使用；重复武器和并发导出复用同一解码任务。
  await Promise.all([...new Set(keys ?? Object.keys(sources))].map(async key => {
    const src = sources[key];
    if (typeof src !== "string") return;
    if (!reportImages.has(key)) {
      const img = new Image();
      img.src = src;
      reportImages.set(key, img.decode().then(() => img).catch(error => {
        reportImages.delete(key);
        throw error;
      }));
    }
    art[key] = await reportImages.get(key);
  }));
  return art;
}
async function ts(t = {}, e = {}) {
  const keysForArt = [t.heroId];
  for (const item of t.kit?.slice(0, 6) || []) if (item && w[item.id]) keysForArt.push(weaponArtId(item));
  const art = await reportArt(keysForArt), canvas = document.createElement("canvas");
  canvas.width = ae;
  canvas.height = ne;
  const ctx = canvas.getContext("2d"), ink = "#f1eadb", soft = "#bfc4b7",
    edge = "#444d49", panel = "#29332f", mint = "#aac4b1", warm = "#e5bb92";
  const grade = oe(t.tokens, j.rankTiers);
  function label(value, x, y, size, color = ink, weight = 600, width = ae - x - 30) {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`;
    ctx.fillText(String(value), x, y, width);
  }
  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function sprite(img, x, y, size) {
    const scale = size / Math.max(img.width, img.height);
    const w = img.width * scale, h = img.height * scale;
    ctx.drawImage(img, x + (size - w) / 2, y + (size - h) / 2, w, h);
  }
  ctx.imageSmoothingQuality = "high";
  box(0, 0, ae, ne, "#202926");
  box(42, 45, 636, 2, warm);
  label(e.title || j.meta.title, 42, 87, 29);
  label((t.won ? "20 波通关" : "本局战报") + " · 危险 " + (t.danger ?? 0) + (customEnemies(t.enemyTuning)?" · 自调":""), 42, 140, 24, mint);
  label(t.rankTitle || grade.title, 42, 226, 54, ink, 800, 365);
  label(re(t.tokens), 42, 333, 76, warm, 800, 356);
  label("Token", 44, 376, 24, soft);
  const portrait = art[t.heroId];
  if (portrait) sprite(portrait, 418, 89, 248);
  box(42, 409, 636, 99, panel);
  [
    ["出战角色", t.hero || "—"], ["波次", t.wave || 1],
    ["击倒", t.kills ?? 0], ["用时", Je(t.surviveSeconds)],
  ].forEach(([caption, value], col) => {
    const x = 59 + 157 * col;
    label(caption, x, 448, 17, soft);
    label(value, x, 480, 23, ink, 700, 135);
  });
  const hit = t.deathCause;
  if (hit) label(`最后一击  ${hit.source} · ${hit.attack} · ${hpLostText(hit.amount)}`, 42, 532, 19, "#ffb9a4", 600, 636);
  label("武器", 42, 566, 27, ink, 800);
  if (t.special && specialItems.has(t.special.id))
    label("专属 · " + specialItems.get(t.special.id).name + " " + mt[t.special.tier - 1], 158, 565, 20, warm, 700, 386);
  label(`${t.kit?.length || 0} / 6`, 581, 566, 19, soft, 600, 90);
  for (let index = 0; index < 6; index++) {
    const weapon = t.kit?.[index], x = 42 + (index % 2) * 324, y = 589 + Math.floor(index / 2) * 65;
    box(x, y, 312, 56, panel);
    if (!weapon || !w[weapon.id]) {
      label("—", x + 18, y + 35, 20, soft);
      continue;
    }
    const artId = weaponArtId(weapon);
    if (art[artId]) sprite(art[artId], x + 8, y + 7, 42);
    label(weaponDisplayName(weapon), x + 60, y + 35, 20, ink, 700, 193);
    label(mt[weapon.tier - 1], x + 271, y + 35, 20, qualityOf(weapon) === EXCLUSIVE ? warm : mint);
  }
  box(42, 809, 636, 1, edge);
  ctx.font = '600 21px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  Xe(ctx, t.rankComment || grade.comment, 632, 2).forEach((line, i) => label(line, 42, 853 + i * 29, 21, soft));
  label(`等级 ${t.level || 1}`, 42, 929, 18, soft);
  const keys=t.newArms||[];
  if(t.practice || t.trial) label(t.practice?"练习局":"试玩局", 160, 929, 18, mint);
  else if(keys.length) label("新解锁 "+keys.length+" 把 · "+keys.slice(0,3).map(id=>w[id].name).join("、")+(keys.length>3?"…":""), 160, 929, 18, warm, 650, 516);
  const blob = await new Promise((resolve, reject) =>
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("无法导出战报")), "image/png"));
  return { canvas, blob, dataUrl: canvas.toDataURL("image/png"), width: ae, height: ne };
}
function waveSalvageHTML(t) {
  const ledger = t.groundSalvage;
  if (!ledger) return "";
  return `<span class="ground-salvage" title="未拾取的 Token 合计乘 ${GROUND_TOKEN_RATE}，向下取整，不补经验">残留 <b>${ledger.left}</b> → <b>+${ledger.returned}</b> · 折损 <b>${ledger.lost}</b> Token</span>`;
}
function es(t) {
  const e = oe(t.total, t.hero.quotes?.rankTiers || j.rankTiers);
  return Object.freeze({
    tokens: t.total,
    runId: t.saveId,
    trial: t.trial,
    practice: !!t.practice,
    newArms: Object.freeze(t.progress.newArms.slice()),
    danger: t.danger,
    enemyTuning: t.enemyTuning,
    groundSalvage: t.groundSalvage,
    wave: t.wave,
    level: t.level,
    won: t.phase === "won",
    deathCause: fatalHit(t),
    kills: t.kills,
    bosses: t.bossKills,
    killedBoss: t.bossKills > 0,
    surviveSeconds: Math.round(t.survived),
    rankTitle: e.title,
    rankComment: e.comment,
    emotion: e.emotion,
    hero: t.hero.name,
    heroId: t.hero.id,
    special: specialTier(t) ? Object.freeze({ id: t.special.id, tier: t.special.tier }) : null,
    kit: Object.freeze(t.kit.map(({ id, tier, evolved }) => Object.freeze(evolved ? { id, tier, evolved: true } : { id, tier }))),
  });
}
async function ce(t, e, i, s) {
  i.disabled = !0;
  try {
    const a = await ts(t);
    (e.src = a.dataUrl),
      (i.disabled = !1),
      s.textContent = matchMedia("(pointer: coarse)").matches ? "也可长按战报保存" : "";
  } catch {
    (s.textContent = "没能生成战报，点保存再试一次"), (i.disabled = !1);
  }
}
function ss(t, e, i) {
  const s = document.createElement("a");
  (s.href = e.src), (s.download = `Token大作战v1.0-战报-${t.tokens}Token.png`), document.body.appendChild(s);
  try {
    s.click(),
      (i.textContent = matchMedia("(pointer: coarse)").matches ? "没下载？试试长按战报" : "正在下载战报");
  } finally {
    s.remove();
  }
}
const is = {
  sound: "M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18.5 4.5q7 7.5 0 15",
  muted: "M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6",
  expand: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  collapse: "M9 3v6H3m18 0h-6V3m0 18v-6h6m-18 0h6v6",
  book: "M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-6-2-10 1v14 M5.5 9h3m-3 4h3",
  trophy: "M6 3h12v5q0 7-6 7T6 8z M6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v4m-5 2h10",
  star: "M12 2l3.2 6.5 7.2 1-5.2 5.1 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.2-5.1 7.2-1z",
  play: "M5 4q0-2 2-1l14 8q1.5 1 0 2L7 21q-2 1-2-1Z",
  fast: "m5 5 7 7-7 7m8-14 7 7-7 7",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  back: "m10 5-7 7 7 7M3 12h18",
  x: "M5 5l14 14M5 19 19 5",
  pause: "M6 4h3v16H6zm9 0h3v16h-3z",
  check: "m4 12 5 5L20 6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  unlock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0m-4 7v3",
  refresh: "M21 4v6h-6M3 20v-6h6M3.5 9A9 9 0 0 1 20 8m.5 7A9 9 0 0 1 4 16",
  merge: "M4 20v-4q0-4 4-4h8q4 0 4 4v4M12 12V3M7 8l5-5 5 5",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  chart: "M4 20v-7h3v7zm7 0V4h3v16zm7 0V9h3v11z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  heart: "M12 21C-7 10 6-3 12 6 18-3 31 10 12 21Z",
  plus: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  signal: "M2 12h5l3-9 4 18 3-9h5",
  wave: "M2 17q5 4 10 0 5 4 10 0M3 14C9 13 7 2 16 4q6 1 5 7-4-5-6 2",
  sword: "M6 14 16 4l5-1-1 6-10 9M4 12l8 8m-5-3-4 4m-1-1 2 2",
  shield: "M12 2 3 6v5q1 7 9 11 8-4 9-11V6z M8 11l3 3 5-5",
  bot: "M3 8h18v12H3zM12 8V3m-2 0h4M8 13v2m8-2v2M1 12v4m22-4v4",
  chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  ice: "M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4m12-14-1 4 4 1",
  burst: "m12 2 2 6 7-3-4 7 5 5-7-1-3 6-3-6-7 1 5-5-4-7 7 3z",
  drop: "M12 2C8 7 5 10 5 14a7 7 0 0 0 14 0q0-4-7-12ZM9 14q0 3 3 3",
  target: "M21 12a9 9 0 1 1-9-9m0 9 9-9m-4 0v4h4M12 8a4 4 0 1 0 4 4",
  scope: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v6m0 10v6M1 12h6m10 0h6",
  bolt: "M13 2 4 14h7l-1 8 10-13h-8z",
  wind: "M2 8h10a3 3 0 1 0-3-3M3 12h16a3 3 0 1 0-3-3M5 16h8a3 3 0 1 1-3 3",
  boot: "M5 3h10v10l6 3v4H4v-7H2m5-4h6m-6 4h5",
  leaf: "M4 18C-2 4 13 6 21 2q0 20-17 16Zm-2 4 13-13",
  clover: "M12 12C0 1 24 1 12 12 23 0 23 24 12 12 24 23 0 23 12 12 1 24 1 0 12 12ZM12 12l8 9",
  magnet: "M4 3h5v10a3 3 0 1 0 6 0V3h5v10a8 8 0 1 1-16 0ZM4 8h5m6 0h5",
  fan: "M12 12Q4 3 12 2q6 0 0 10 9-8 10 0 0 6-10 0 8 9 0 10-6 0 0-10-9 8-10 0 0-6 10 0Z",
  box: "m3 7 9-5 9 5v11l-9 4-9-4zM3 7l9 5 9-5M12 12v10M7 5l9 5",
  bag: "M4 8h16l1 13H3ZM8 10V6a4 4 0 1 1 8 0v4",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20Z",
  ticket: "M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6zm12 2v2m0 3v1m0 3v1",
  moon: "M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13z",
  plug: "M5 8h14q0 10-7 10T5 8zm4 0V3m6 5V3m-3 15v4",
  home: "M2 11 12 3l10 8m-17-1v11h5v-7h4v7h5V10",
  skull: "M7 21v-4q-4-1-4-6a9 9 0 0 1 18 0q0 5-4 6v4Zm2-10v2m6-2v2m-3 5v3",
};
function u(t, e = "") {
  if (t === "coin") return '<i class="coin" aria-hidden="true"></i>';
  const i = ["play", "pause", "heart", "star", "bolt"].includes(t) ? "currentColor" : "none";
  return `<svg aria-hidden="true" class="icon ${e}" viewBox="0 0 24 24" fill="${i}" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="${is[t]}"/></svg>`;
}
const P = (t, e, i, s = "") =>
    `<button class="square" aria-label="${e}" title="${e}" data-action="${t}" ${s}>${u(i)}</button>`,
  C = (t) =>
    `<span class="money${t >= 10000 ? " large-amount" : ""}">${u("coin")}${t.toLocaleString("en-US")}</span>`,
  X = (entry) => {
    const quality = typeof entry === "number" ? entry : qualityOf(entry);
    return `data-quality="${quality}" style="--tone:${U[quality - 1]}"`;
  },
  lt = (t) =>
    Object.entries(t)
      .map(
        ([e, i]) =>
          `<span class="${i > 0 ? "good" : "bad"}">${Z[e][0]} ${i > 0 ? "+" : ""}${i}${Z[e][2] || ""}</span>`,
      )
      .join(""),
  le = (t, e) => `<i class="gem" ${X(e)}>${u(t)}</i>`,
  exBadge = '<span class="ex-badge" aria-label="角色专属">专属</span>',
  It = (quality, kind, tier) =>
    `<small class="tag">${quality === EXCLUSIVE ? exBadge : Rt[quality - 1]}${kind ? " · " + kind : ""}${tier ? " " + mt[tier - 1] : ""}</small>`;
function as(t) {
  const cost = upgradePrice(t),
    affordable = t.balance >= cost,
    // v16 及更早的断点只保存累计收入，不用余额猜测本波收益。
    receipt = [t.waveStart,t.harvest,t.interest].every(Number.isFinite)
      ? `这波赚了 ${C(t.total - t.waveStart)} <span>含收获 +${t.harvest} &nbsp; 利息 +${t.interest}</span>`
      : `本局累计 ${C(t.total)}`;
  return `<div class="pane upgrade v15-panel">
    <header class="centerhead"><small>第 ${t.wave} 波结束</small>
    <h2>选一项强化</h2><div class="upgrade-count">Lv.${t.level} · 还能选 ${t.pendingLevelUps} 次</div>
    <p>${receipt}${waveSalvageHTML(t)}</p></header>
    <div class="cards">${t.choices
      .map(({ key: e, tier: i, value: s, duo }, a) => {
        if (duo) return duoChoice(t,duo,a);
        const [n, o, r = ""] = Z[e];
        return `<button class="rarity pick" ${X(i)} ${comboBadge(t,t.choices[a])} data-action="choose" data-i="${a}">
        ${It(i, "属性")}${le(o, i)}<h3>${n}</h3>
        <strong>+${s}${r}</strong><small>当前 ${t.stats[e]}${r}</small></button>`;
      })
      .join("")}</div>
    ${cueStrip(t)}
    <footer class="wallet upgrade-actions">
      <button class="sub" data-action="stats">${u("chart")} 查看属性</button>
      <span class="funds" aria-live="polite">余额 ${C(t.balance)}</span>
      <button class="sub" data-action="rollUpgrade" aria-label="刷新强化，花费 ${cost} Token，余额 ${t.balance}" ${affordable ? "" : "disabled"}>${u("refresh")}刷新强化 ${C(cost)}</button>
    </footer>
    <small class="upgrade-info ${affordable ? "" : "short"}">${affordable ? "" : "Token 不够 · "}${t.stats.discount ? "刷新费 −" + t.stats.discount + "% · " : ""}已刷新 ${t.upgradeRolls} 次，选完后刷新费重置</small>
  </div>`;
}
function specialStatus(run) {
  const item = run.special;
  if (run.signature && run.phase === "fight") {
    const s = run.signature;
    if (s.peaks) return "最高一击 " + Math.round(slatePeak(run));
    if (s.dreamUntil > run.elapsed) return "梦游护盾 · 回血";
    if (s.slamAt) return "砸地 " + Math.max(0,s.slamAt-run.elapsed).toFixed(1) + "s";
    if (s.next) return definition(item).levels[item.tier-1][0] + " · " + Math.max(0,s.next-run.elapsed).toFixed(1) + "s";
  }
  if (run.tea) {
    const n = TEA.stages[item.tier - 1].count;
    return n + " 珠 · " + (run.extraTea ? "已加料" : run.teaPoints + "/" + run.hero.trait.threshold);
  }
  if (run.piano) {
    const piano = run.piano;
    if (piano.age >= 0) return "钢琴砸脸！";
    if (piano.tempoUntil > run.elapsed) return "节拍加速";
    if (item.tier === SPECIAL_MAX_TIER) return piano.slamCool > 0 ? "砸落 " + piano.slamCool.toFixed(1) + "s" : "寻找目标";
    if (item.tier >= 2) return "节拍 " + piano.beat + "/3";
  }
  if (item.id === "astar_power" && item.tier === SPECIAL_MAX_TIER) {
    if (run.godTime > 0) {
      const seconds = (Math.ceil(run.godTime * 10 - 1e-8) / 10).toFixed(1);
      return run.phase === "fight" ? "神化中 · " + seconds + " 秒" : "余 " + seconds + " 秒 · 下波继续";
    }
    if (run.godUsed) return "本局已使用";
  }
  return definition(item).levels[item.tier - 1][0];
}
function specialSlot(run, where) {
  const tier = specialTier(run);
  if (!tier) return "";
  const held = run.special, def = definition(held), hud = where === "hud";
  const tag = where === "report" ? "div" : "button";
  const action = tag === "button" ? 'data-action="special-detail" aria-haspopup="dialog"' : "";
  return `<${tag} ${hud ? 'id="special-hud"' : ""} class="special-slot" ${where==="shop" ? 'data-gear="6"' : ""} ${action} ${X(held)}
      title="专属道具 · ${def.name} ${mt[tier - 1]} 阶 · ${def.levels[tier - 1][1]}">
    ${D(tier === SPECIAL_MAX_TIER && def.evolvedIcon || def.icon)}
    ${hud ? `<span class="v15-sector" aria-hidden="true"></span><span class="v15-rank">${mt[tier - 1]}</span>${run.tea || held.id === "astar_power" ? "<kbd>E</kbd>" : ""}` : ""}
    <span class="special-copy">
      <b><span class="special-label">专属<span>道具</span></span>${def.name} <em>${mt[tier - 1]}</em></b>
      <span class="special-status">${specialStatus(run)}</span>
    </span>
  </${tag}>`;
}
// 从 HUD 和商店打开同一份阶梯。只补充表中未写明的触发规则，不再叠一份角色介绍和进化卡。
function specialDetail(run) {
  const held=run.special, def=definition(held), maxed=held.tier===SPECIAL_MAX_TIER;
  const hint = {
    milk_tea:"触屏拖动瞄准，松手抛掷、拖回取消，轻点顺摇杆方向扔，松杆自动找怪",
    chemical_cat:V4_SIGNATURES.jiqi_cat.skill,
    astar_power:"冲刺时顺手给附近怪挂 1.5 秒感电"
  }[held.id];
  const extra = {
    astar_power:"，变身期间每秒落雷并清掉附近敌弹",
    chemical_cat:"，碳基米还会顺带点燃敌人 2 秒"
  }[held.id];
  const progress = held.id==="astar_power" && maxed && run.godUsed ? specialStatus(run) :
    maxed ? "已满阶" : "商店再买一件升阶";
  return `<section class="dialog special-detail" ${X(held)} aria-labelledby="held-title">
    ${P("close", "关闭", "x")}
    <header>${D(maxed && def.evolvedIcon || def.icon)}<div>
      <h2 id="held-title">${def.name} <em>${mt[held.tier - 1]} 阶</em></h2>
      <span>不占武器位 · ${progress}</span></div></header>
    <div class="tier-list" role="region" aria-label="各阶效果" tabindex="0">
      ${hint ? `<p>${hint}</p>` : ""}
      <ol>${def.levels.map((level, i) =>
        `<li ${held.tier===i+1?'aria-current="step"':""}><b>${mt[i]}</b><span>${level[1]}${i+1===SPECIAL_MAX_TIER && extra ? extra : ""}</span></li>`
      ).join("")}</ol>
    </div>
    <button class="sub" data-action="close">${Dt()==="fight"?"继续战斗":"返回商店"}</button>
  </section>`;
}
function specialProduct(run, entry, index) {
  const def = definition(entry), { tier, price, locked } = entry;
  const allowed = Xt(run, entry) && run.balance >= price;
  return `<article class="product rarity special-upgrade ${locked ? "locked" : ""}" ${X(entry)} title="${def.levels[tier - 1][1]}">
    <div class="row">${It(EXCLUSIVE, "道具")}
      ${P("lock", locked ? "取消锁定" : "锁定，刷新和进入下一波时保留", locked ? "lock" : "unlock", `data-i="${index}" aria-pressed="${locked}"`)}</div>
    ${D(def.icon, "item-art")}
    <h3><button class="inspect" data-action="inspect" data-i="${index}" aria-label="查看${def.name}详情">${def.name}</button></h3>
    <p><b>${mt[tier - 2]} → ${mt[tier - 1]}</b><br>${def.levels[tier - 1][0]}</p>
    <button class="buy" data-i="${index}" title="${tradeSummary(tradePreview(run,"buy",index))}" data-action="buy" ${allowed ? "" : "disabled"}>
      升阶 ${C(price)}
    </button>
  </article>`;
}
function os(t, e, i) {
  if (e?.type === "special") return specialProduct(t, e, i);
  if (!e) return `<article class="product sold">${u("check")}<span>已售出</span></article>`;
  const { id: s, type: a, price: n, tier: o, locked: r } = e,
    c = a === "weapon",
    l = definition(e),
    h = Xt(t, e),
    f = c && t.kit.length === 6 && h,
    deal = e.regularPrice > n,
    bill = h ? tradeSummary(tradePreview(t,"buy",i)) : "请先腾出武器位";
  return `<article class="product rarity ${r ? "locked" : ""}" ${X(e)} ${comboBadge(t,e)} ${c ? `data-family="${armFamily(s)}"` : ""} title="${c ? armCategoryName(s) + " · " + weaponDisplayName(e) : l.quote || l.name}">
    <div class="row">${It(qualityOf(e), c ? l.tag : "道具", c ? o : null)}
    ${P("lock", r ? "取消锁定" : "锁定，刷新和进入下一波时保留", r ? "lock" : "unlock", `data-i="${i}" aria-pressed="${r}"`)}</div>
    ${c ? D(weaponArtId(e)) : D(l.icon, "item-art")}
    <h3><button class="inspect" data-action="inspect" data-i="${i}" aria-label="查看${c ? weaponDisplayName(e) : l.name}详情">${c ? weaponDisplayName(e) : l.name}</button></h3>
    ${c ? `<p>${weaponDesc(e)}</p>${unlockNote(e, f)}<div class="metrics" title="每轮对同一目标的伤害 · 间隔 · 范围">${u("burst")}${damageLabel(e, t.stats)} ${u("clock")}${kt(e, t.stats).toFixed(2)}s ${u("scope")}${Math.round(vt(e, t.stats))}</div>` : `<div class="effects">${lt(l.mods)}</div>`}
    <button class="buy${deal?" restock":""}" data-i="${i}" data-action="buy" title="${deal?"补货价 "+n+"，常规 "+e.regularPrice+"，锁定保价 · ":""}${bill}" ${!h || t.balance < n ? "disabled" : ""}>
      ${h ? deal ? (f?"特价合并":"补货价") : (f ? "合并升阶" : "购买") : "武器已满"} ${C(n)}
    </button>
  </article>`;
}
function unlockNote(entry, autoMerge) {
  const def = w[entry.id];
  if (!def.unlocks?.length) return "";
  if (entry.id === "white_rice") {
    const ready = entry.tier === MAX_TIER;
    const activates = autoMerge && entry.tier + 1 === MAX_TIER;
    return `<div class="ex-note rice-status${ready || activates ? " on" : ""}">干饭续命 · ${ready ? "已解锁" : activates ? "买下生效" : "Ⅴ 阶解锁"}</div>`;
  }
  return `<div class="ex-note">${def.unlocks.map((un) => mt[un.tier - 1] + " " + un.name).join(" · ")}</div>`;
}
function rs(t) {
  return `<div class="inventory">${Array.from({ length: 6 }, (e, i) => {
    const s = t.kit[i];
    return s
      ? `<button class="slot${s.id === "white_rice" && s.tier === MAX_TIER ? " rice-ready" : ""}" ${X(s)} ${recipeSlot(t,s)} aria-label="${weaponDisplayName(s)} · ${Rt[qualityOf(s) - 1]} ${mt[s.tier - 1]}阶" title="${weaponDisplayName(s)} · ${Rt[qualityOf(s) - 1]} · 查看或出售" data-action="detail" data-i="${i}" data-gear="${i}">
      ${D(weaponArtId(s))}${qualityOf(s) === EXCLUSIVE ? exBadge : ""}<b>${mt[s.tier - 1]}</b></button>`
      : '<div class="slot empty">+</div>';
  }).join("")}</div>`;
}
function he(t) {
  return `<div class="bonds">${Object.entries(t.counts)
    .map(([i, s]) => {
      const a = yt[i],
        n = Math.floor(s / 2);
      return `<div class="bond ${n ? "active" : ""}"><b>${u(a.icon)}${i} ${s}</b>
      <span class="pips">${[1, 2, 3].map((o) => `<i class="${n >= o ? "lit" : ""}"></i>`).join("")}</span>
      </div>`;
    })
    .join("")}</div>`;
}
function fe(t) {
  const e = Yt(t),
    allLocked = t.shop.every(s=>s?.locked),
    rollHint = allLocked ? "货架已全锁，解锁一件后可刷新" :
      "刷新商店，花费 "+e+" Token"+(e>t.balance?"，还差 "+(e-t.balance)+" Token":""),
    i = Et(t.kit),
    preview = i && tradePreview(t,"merge");
  return `<div class="pane shop${specialTier(t) ? " has-special" : ""} v15-panel">
    <header class="row shophead"><div><small>第 ${t.wave} 波结束</small><h2>商店</h2>${waveSalvageHTML(t)}</div>
    ${codexEntry("shop-book")}<div class="wallet">${C(t.balance)}
      <button class="sub" aria-label="${rollHint}" title="${rollHint}" data-action="roll" ${e > t.balance || allLocked ? "disabled" : ""}>${allLocked ? "货架已全锁" : u("refresh")+"刷新 "+C(e)}</button></div>
    </header>
    <div class="cards">${t.shop.map((s, a) => os(t, s, a)).join("")}</div>
    <div class="loadout">
      <div class="row"><b>武器 <em>${t.kit.length}/6</em></b>${loadoutNote(t)}
        <button class="light" data-action="merge" ${i ? 'title="'+tradeSummary(preview)+'"' : "disabled"}>${u("merge")}${preview?.confirm?"合并有损":"合并一对"}</button></div>
      <div class="v15-rack">${rs(t)}${specialSlot(t, "shop")}</div>
      ${he(t)}
    </div>
    <section class="v15-ledger" aria-label="角色属性与购买预览" aria-live="polite" aria-atomic="true">${shopLedger(t)}</section>
    <footer class="row">${workshopButton(t)}<button class="sub" data-action="stats">${u("chart")}属性与羁绊</button>
      ${forecastButton(t)}
      <button class="primary v15-gold" data-action="next">第 ${t.wave + 1} 波 ${u("fast")}</button></footer>
  </div>`;
}
function cs(t, e) {
  const i = t.kit[e],
    s = w[i.id],
    a = t.stats;
  return `<div class="dialog textcenter weapon-detail" data-weapon="${i.id}" ${X(i)}>${P("close", "关闭", "x")}
    ${D(weaponArtId(i), "big")}<h2>${weaponDisplayName(i)} ${mt[i.tier - 1]}</h2>
    ${It(qualityOf(i), s.tag)}<p>${weaponDesc(i)}</p>
    <div class="parameters">${i.id === "ban_seal" && i.tier === MAX_TIER ? "满血伤害上限" : i.id === "glm_poison_egg" ? "碎壳伤害" : s.pellets ? "单轮全中" : (s.stroke || s.trap || s.tidal) ? "基础伤害" : "伤害"} ${damageLabel(i, a)} · 间隔 ${kt(i, a).toFixed(2)} 秒 · 范围 ${Math.round(vt(i, a))}</div>
    ${s.pellets && !i.evolved ? `<div class="volley-info">打同一只怪：首发打 ${splitVolley(bt(i, a), s.pellets, 0)} 点，余下伤害由后面几发分摊</div>` : ""}
    ${s.unlocks?.length ? `<div class="ex-banner"><b>${s.exclusiveLabel || "角色专属"}</b>${s.unlocks.map((un) => `<div class="u-row ${i.tier >= un.tier ? "on" : ""}"><span class="u-pill">${mt[un.tier - 1]}阶 ${i.tier >= un.tier ? "已解锁" : "未解锁"}</span><span><b>${un.name}</b>　${un.desc}</span></div>`).join("")}</div>` : ""}
    ${evolutionDetail(t, i)}${affixLine(i)}${s.exclusiveFor ? sigCard(t.hero, t) : ""}
    ${Et(t.kit, e) ? `${tradeStrip(tradePreview(t,"merge",e))}<button class="primary" data-action="merge" data-i="${e}">${u("merge")}合并至 ${mt[i.tier]} 阶</button>` : ""}
    ${t.kit.length>1?tradeStrip(tradePreview(t,"sell",e)):""}
    <button data-action="sell" data-i="${e}" class="sub" ${t.kit.length === 1 ? "disabled" : ""}>${t.kit.length === 1 ? "最后一把，不能卖" : `出售 ${C(Jt(i))}`}</button></div>`;
}
// 封面群像直接引用原高清立绘。后景和立绘独立，菜单在资源准备前就可操作。
function de() {
  const cast = ["claude", "jiqi_cat", "grok", "tide", "dragon_girl"];
  return `<div class="cover-cast" aria-hidden="true">
      ${cast.map(id=>`<img class="cover-hero cover-${id}" src="${gameArt[id + ".png"]}" alt="" draggable="false" decoding="async">`).join("")}
    </div>
    <div class="record">${recordBest()}</div>
    <span class="trial-flag" ${collection.trial?"":"hidden"}>试玩模式</span>
    <section id="home">
      <h1 aria-label="Token 大作战 v1.0"><span class="cover-title-1"><b>Token</b></span><span class="cover-title-2">大作战<em class="cover-ver">v1.0</em></span></h1>
      <nav id="menu" aria-label="主菜单">
        <div id="checkpoint-actions">${checkpointActions()}</div>
        <div class="row cover-links">
          <button class="sub" data-action="guide">${u("book")}怎么玩</button>
          ${codexEntry("home-book")}
          <button class="sub" data-action="records">${u("trophy")}战绩</button>
          <button class="sub" data-action="cover-settings">设置</button>
        </div>
      </nav>
    </section>`;
}
function effectButtons() {
  const reduced = tt.motion.matches;
  return `<button class="sub" data-action="shake" aria-pressed="${tt.shakeOn && !reduced}" ${reduced?"disabled":""}>
      ${u("bolt")}画面晃动<span>${reduced ? "系统已关闭" : tt.shakeOn ? "开" : "关"}</span>
    </button>
    <button class="sub" data-action="clear-effects" aria-pressed="${tt.clearFX}">清爽特效<span>${tt.clearFX ? "开" : "关"}</span></button>`;
}
// 保留原按钮、焦点和卷动位置，切换时只更新状态。
function syncPreferences() {
  const panel = document.querySelector(".cover-settings, .dialog.pause");
  if (!panel) return;
  const status = (id, active, label=active?"开":"关") => {
    const button = panel.querySelector('[data-action="'+id+'"]');
    if (!button) return;
    button.setAttribute("aria-pressed", String(active));
    button.querySelector("span").textContent = label;
    if (id==="shake") button.disabled = tt.motion.matches;
    if (id==="full" || id==="cover-mute") {
      const icon = id==="full" ? (active?"collapse":"expand") : (active?"muted":"sound");
      button.querySelector(".icon").outerHTML = u(icon);
    }
  };
  status("shake", tt.shakeOn && !tt.motion.matches, tt.motion.matches ? "系统已关闭" : undefined);
  status("clear-effects", tt.clearFX);
  status("cover-mute", x.muted, x.muted?"关":"开");
  status("full", !!isFull(), isFull()?"退出全屏":"横屏全屏");
}
function tuningHint() {
  return enemySettings.temporary ? "这个浏览器存不住设置，关页前有效" : "默认 100% · 只影响新开局，续玩按原设置";
}
function tuningSliders() {
  return `<section class="enemy-tuning" aria-label="自定义怪物">
    <header><b>怪物强度</b><button class="light" data-action="reset-tuning">恢复默认</button></header>
    <small id="tuning-hint" role="status">${tuningHint()}</small>
    <div class="tuning-sliders">${ENEMY_TUNING_FIELDS.map(([key,label,min,max])=>{
      const value=enemySettings.current[key];
      return `<label for="tune-${key}">
        <span>${label}</span><output for="tune-${key}">${value}%</output>
        <input id="tune-${key}" data-tuning="${key}" type="range" min="${min}" max="${max}" step="1"
          aria-label="${label}" aria-valuetext="${value}%" aria-describedby="tuning-hint tuning-note" value="${value}">
      </label>`;
    }).join("")}</div>
    <small id="tuning-note">倍率和危险等级相乘，频率只调随机精英和变异怪，预告里的照常来</small>
  </section>`;
}
function setTuning(input) {
  if (et!=="cover-settings") return;
  enemySettings.set(input ? {...enemySettings.current, [input.dataset.tuning]:input.valueAsNumber} : DEFAULT_ENEMY_TUNING);
  for (const slider of T.querySelectorAll("input[data-tuning]")) {
    const value=enemySettings.current[slider.dataset.tuning];
    if (slider.valueAsNumber!==value) slider.value=value;
    slider.setAttribute("aria-valuetext",value+"%");
    const output=slider.parentElement.querySelector("output");
    if (output.value!==value+"%") output.value=value+"%";
  }
  syncRecordBadge();
  const hint=S("tuning-hint");
  if (hint.textContent!==tuningHint()) hint.textContent=tuningHint();
}
function coverSettings() {
  const full = document.fullscreenEnabled || zt.webkitRequestFullscreen;
  return `<section class="dialog cover-settings"><h2>设置</h2>
    <div class="cover-setting-list">
      <button class="sub" data-action="cover-mute" aria-label="静音" aria-pressed="${x.muted}">${u(x.muted?"muted":"sound")}声音<span>${x.muted?"关":"开"}</span></button>
      ${full?`<button class="sub" data-action="full" aria-pressed="${!!isFull()}">${u(isFull()?"collapse":"expand")}<span>${isFull()?"退出全屏":"横屏全屏"}</span></button>`:""}
      ${effectButtons()}
    </div>${tuningSliders()}
    <div class="settings-footer">
      <button class="sub" data-action="archive-saves" aria-haspopup="dialog" aria-label="存档备份与迁移">存档</button>
      <button class="primary" data-action="close">返回</button>
    </div></section>`;
}
const STARTER_TABS = [["all","全部"], ...ARM_FAMILIES];
function filterStarters(cat, pool=Ft) {
  return cat === "all" ? pool : pool.filter(id => armFamily(id) === cat);
}
// 选择和预览分开。本人专武置顶，五种打法交错排布；不可选的保留在各类末尾并标注原因。
function starterList(hero, selected) {
  const ids = heroWeapons(hero);
  const featured = ids.filter(id => id === selected || w[id].exclusiveFor)
    .sort((a,b) => Number(b === selected) - Number(a === selected));
  const rest = ids.filter(id => !featured.includes(id))
    .sort((a,b) => Number(!!w[b].style) - Number(!!w[a].style));
  const families = ARM_FAMILIES.map(([cat]) => filterStarters(cat, rest));
  const order = featured.slice();
  for (let i = 0; families.some(list => i < list.length); i++)
    for (const list of families) if (i < list.length) order.push(list[i]);
  return order.concat(Ft.filter(id => !ids.includes(id)));
}
function starterTabs(hero, ids) {
  return STARTER_TABS.map(([cat,label]) => {
    const pool = filterStarters(cat, ids), n = pool.length;
    const available = pool.filter(id=>canUseWeapon(id,hero)).length;
    return `<button class="starter-tab" data-action="wcat" data-v="${cat}" data-count="${n}" data-available="${available}"
      aria-label="${label}，共 ${n} 把，可选 ${available} 把" aria-pressed="${cat === "all"}">${label}<small>${n}</small></button>`;
  }).join("");
}
function heroSummary(hero) {
  const special = initialSpecial(hero), gear = special || it(starterId(hero)), def = definition(gear);
  // 直接引用开局阶的实机说明，避免把满阶能力误写成开局效果。
  const effect = special ? def.levels[0][1] : def.desc;
  return `<button class="pick-kit" data-action="hero-skill" title="查看专属技能">
      ${D(def.icon || def.id)}<span><b><span class="gear-type">${special ? "专属道具" : "默认武器"} · </span>${def.name}</b>
      <span class="pick-effect">${effect}</span></span>${u("arrow")}</button>
    <div class="pick-trait"><b>${hero.trait.name}</b> · ${hero.trait.desc}</div>
    <div class="effects">${lt(hero.mods)}</div>`;
}
// 选择难度时仅预览规则；确认出发才建局，返回选武器时保留标签和滚动位置。
let selectedDanger = 0;
function upcomingEncounters(level, after=0) {
  return Object.entries(TRENCH_ENCOUNTERS)
    .filter(([wave,id])=>Number(wave)>after && level>=(_t[id].minDanger||0))
    .map(([wave,id])=>({wave:Number(wave),kind:_t[id].boss?"boss":"elite",enemy:_t[id].name}));
}
function dangerSummary(level) {
  const rule = DANGER_RULES[level];
  const when = wave => wave > CLEAR_WAVE ? "无尽" : wave + " 波";
  const trials = rule.trials ? "精英或尸潮共 " + rule.trials + " 轮" : "无随机试炼";
  const final = rule.king ? "双首领 · 利维坦" : rule.twin ? "双首领" : "单首领";
  const added = V12_NAMED.filter(id=>_t[id].minDanger<=level).length;
  const named = added ? "具名对手 "+(added+upcomingEncounters(level).length)+" 位，商店可看预告" :
    upcomingEncounters(level).map(e=>e.wave+" 波"+e.enemy).join("、");
  const hazard = rule.hazard === rule.barrage && rule.hazard > CLEAR_WAVE
    ? "陨石、寒潮与弹幕仅在无尽出现"
    : when(rule.hazard) + "起有陨石和寒潮，" + when(rule.barrage) + "起有弹幕" + (rule.double ? "（最多两次）" : "");
  const t=enemySettings.current;
  const pct=(rate,bonus)=>Number((rate * (100+bonus) / 100).toFixed(2))+"%";
  const summary=customEnemies(t)
    ? `危险 ${level} · 自调后 血量 ${pct(t.hp,rule.bonus)} · 伤害 ${pct(t.damage,rule.bonus)} · 移速 ${pct(t.speed,rule.speed)} · 频率 ${t.frequency}%`
    : `危险 ${level} · 敌人生命与伤害 +${rule.bonus}% · 移速 +${rule.speed}%`;
  return `<div class="threat-art">${D(rule.art)}</div>
    <div><b>${summary}</b>
      <div class="threat-note">${rule.note}</div>
      <div>${trials} · ${named}</div>
      <div>${hazard}</div>
      <div>第 20 波${final} · 击败后可选无尽</div></div>`;
}
function openingSelector() {
  const groups = new Map();
  for (const spec of maps) {
    if (!groups.has(spec.group)) groups.set(spec.group,[]);
    groups.get(spec.group).push(spec);
  }
  return `<select id="opening-map" aria-label="开局地图，后续每波随机轮换" aria-describedby="opening-map-note">
    <option value="">地图 · 随机</option>
    ${[...groups].map(([name,list])=>`<optgroup label="${name}">${list.map(m=>
      `<option value="${m.index}" title="${m.tip}">${m.name}</option>`).join("")}</optgroup>`).join("")}
    </select>`;
}
function difficultyDialog(save=checkpoints.read()) {
  return `<section class="dialog danger-pick v15-panel v15-plate" aria-labelledby="danger-heading">
    <header class="row"><h2 id="danger-heading">危险等级</h2><span>${gt[Lt].name} · ${w[StW].name}</span></header>
    <div class="danger-levels" role="group" aria-label="危险等级，十档全部开放">
    ${DANGER_RULES.map(({label}, i) => `<button data-action="danger" data-i="${i}" aria-pressed="${i === selectedDanger}" aria-label="危险 ${i} · ${label}">
      <b>${i}</b><span>${label}</span></button>`).join("")}</div>
    <section id="danger-text" aria-live="polite">${dangerSummary(selectedDanger)}</section>
    <small id="opening-map-note" aria-live="polite">首图可自选，后面每波随机换场</small>
    <footer class="row"><button class="sub" data-action="close">${u("back")}换武器</button>
      ${openingSelector()}
      <button class="primary v15-gold" data-action="embark">${u("play")}${save?"替换进度并开始":"开始战斗"}</button></footer></section>`;
}
function waveForecast(run) {
  const names={elite:"精英",horde:"尸潮",boss:"首领",final:"首领",twins:"双首领"};
  if (run.wave>=CLEAR_WAVE) {
    const planned=[];
    // 无尽也查实战配置，不从尾数猜首领。这里只读配置，不拿随机数。
    for (let offset=1; offset<=5; offset++) {
      const wave=run.wave+offset;
      if (!Number.isSafeInteger(wave)) break;
      const cfg=dangerWave({wave,danger:run.danger,trials:run.trials,enemyTuning:run.enemyTuning});
      const ids=[cfg.encounter,cfg.twin].filter(Boolean);
      if (ids.length) planned.push({wave,enemy:ids.map(id=>_t[id].name).join(" + "),
        name:names[ids.length>1?"twins":_t[ids[0]].boss?"boss":"elite"]});
      else if (cfg.trial==="horde") planned.push({wave,name:names.horde});
    }
    return planned;
  }
  const pending = run.trials.filter(event => event.wave > run.wave).concat(upcomingEncounters(run.danger,run.wave));
  for(let wave=run.wave+1;wave<=CLEAR_WAVE;wave++){
    const id=shoalEncounter(run.danger,wave,run.trials);
    if(id)pending.push({wave,kind:_t[id].boss?"boss":"elite",enemy:_t[id].name});
  }
  const rule = DANGER_RULES[run.danger];
  pending.push({ wave: CLEAR_WAVE, kind: rule.twin ? "twins" : "final",
    enemy: [rule.king || "abyss",rule.twin].filter(Boolean).map(id=>_t[id].name).join(" + ") });
  return pending.sort((a,b)=>a.wave-b.wave).map(({wave,kind,enemy})=>({wave,enemy,name:names[kind]}));
}
// 商店只看已经排好的路线。复用实战的危险门槛和生态池，不抽怪也不动战斗随机数。
const ENCOUNTER_ADVICE = {
  elite:"拉开距离，钻环弹空隙", firewall:"留冲刺躲锁定冲撞",
  abyss:"绕开轰炸，别被小怪堵住", v9_king:"留冲刺穿十字激光",
  prince:"贴漩涡边冲出去", angler:"先躲火雨，再绕开冰面",
  v12_knight:"躲完斜冲再躲拐弯", v12_drum:"先打鼓龟，别让怪提速",
  v12_hydra:"别站火坑，留意冰弹", v12_citadel:"躲开落点，别贴外环",
  v12_eclipse:"激光会反扫，别急着回头"
};
const TERRAIN_ADVICE = {
  lava:"引怪进橙圈，自己先撤", geyser:"喷泉连炸，往侧面走",
  relay:"雷圈留给怪，自己别踩", mire:"绕着毒潭走，把怪引进去",
  nebula:"星云吸住怪就撤出红圈", blizzard:"绕开雪崩圈，别被减速"
};
function nextWaveBrief(run) {
  const wave=run.wave+1, field={spec:maps[mapIndex(run,wave)]};
  const next={wave,field,danger:run.danger,trials:run.trials,enemyTuning:run.enemyTuning};
  const cfg=next.waveCfg=dangerWave(next), table=localSpawnTable(next);
  // 首批先刷本波初登场的专家怪，否则优先已解锁的招牌怪。前期本地只有一只时，补一只已入池的通用怪。
  const fresh=table.specialists.filter(d=>d.first===wave).map(d=>d.id);
  const ids=[...new Set([...fresh,...table.specialists.map(d=>d.id),...table.basic,
    ...table.candidates.map(d=>d.id).reverse()])].slice(0,2);
  const lead=ids[0];
  const advice=ENCOUNTER_ADVICE[cfg.encounter] ||
    (cfg.trial==="horde" ? "尸潮来了，别退到墙角" : TERRAIN_ADVICE[field.spec.id]) ||
    FOE_DEBUT.get(lead)?.[3] ||
    (ids.includes("block") ? "扇弹来了，从缝里穿" : "别跑直线，绕开夹击");
  const names=ids.map(id=>_t[id].name).join("、");
  const endless=wave>CLEAR_WAVE ? {
    cadence:cfg.spMin.toFixed(2)+"～"+cfg.spMax.toFixed(2), reinforcement:cfg.reinforcements?.length ?? 0
  } : null;
  return {wave,spec:field.spec,ids,names,advice,...(endless?{endless}:{})};
}
function nextWaveCard({wave,spec,ids,names,advice},detail=false) {
  return `<span class="next-wave" data-map="${spec.id}" data-wave="${wave}">
    <span class="next-pair">${ids.map(id=>`<span data-enemy="${id}" title="${_t[id].name}">${D(_t[id].archive.art,"",true)}</span>`).join("")}</span>
    <span class="next-copy">
      <span class="next-map">${detail?(wave>CLEAR_WAVE?"无尽 · ":"")+"第 "+wave+" 波":"下波"} · ${spec.name}<span class="next-roster">可能遇到 ${names}</span></span>
      <span class="next-advice">${advice}</span>
    </span>
  </span>`;
}
function forecastButton(run) {
  const entries=waveForecast(run), brief=nextWaveBrief(run);
  const visible=entries.length>4 ? [...entries.slice(0,3),entries.at(-1)] : entries;
  const readout=`${brief.endless?"无尽 · ":""}第 ${brief.wave} 波 · ${brief.spec.name}，可能遇到 ${brief.names}，${brief.advice}`;
  return `<button class="sub danger-forecast" data-action="forecast" title="${readout}" aria-label="波次预告，${readout}，${entries.map(e=>e.wave+" 波"+e.name+(e.enemy||"")).join("，")}，查看详情">
    ${nextWaveCard(brief)}
    <span class="next-schedule"><span>预告 ›</span><span>${visible.map(e=>`<b class="${e.wave === brief.wave ? "imminent" : ""}">${e.wave} ${e.name}</b>`).join("")}</span></span>
  </button>`;
}
function forecastDialog(run) {
  const rewards = Object.keys(WAVE_SUPPLIES).filter(wave=>Number(wave)>run.wave);
  const brief=nextWaveBrief(run);
  return `<section class="dialog danger-list">${P("close","关闭","x")}<h2>危险 ${run.danger} · 预告</h2>
    <div tabindex="0" role="region" aria-label="下一波和后续遭遇">
    ${nextWaveCard(brief,true)}
    <span class="next-terrain">${brief.spec.tip}</span>
    ${waveForecast(run).map(e=>`<b>第 ${e.wave} 波 · ${e.name}${e.enemy?"　"+e.enemy:""}</b>`).join("")}
    ${brief.endless ?
      `<p>无尽 · ${maps.length} 张地图轮换，波次无固定上限</p>
      <p>刷怪间隔 ${brief.endless.cadence} 秒${brief.endless.reinforcement?(" · 预定增援 "+brief.endless.reinforcement+" 次"):""}，场地满员时暂停刷怪</p>` :
      "<p>前 19 波扛完倒计时就过关，第 20 波必须把全部最终首领干翻</p>"}
    ${rewards.length ? `<p>第 ${rewards.join("、")} 波打完稳送宝箱，干掉精英还会另掉一箱</p>` : ""}
    ${run.trials.some(e=>e.kind === "horde" && e.wave>run.wave) ?
      `<p>尸潮：刷怪更快、每批多 ${HORDE_RULES.extraBatch} 只，击杀掉落的 Token 合计按 ${HORDE_RULES.tokenPercent}% 算</p>` : ""}
    </div>
    <button class="sub" data-action="close">回商店</button></section>`;
}
function bossStrip(t) {
  const ids = t.waveCfg.twin ? [t.waveCfg.encounter, t.waveCfg.twin] : [t.waveCfg.encounter];
  return `<div id="boss" hidden>${ids.map(id => `<div data-boss="${id || ""}" hidden><b></b><div class="bar"><i></i></div></div>`).join("")}</div>`;
}
function syncBossStrip(t, main) {
  const strip = S("boss");
  strip.hidden = !main;
  if (!main) return;
  for (const row of strip.children) {
    const boss = t.waveCfg.twin ? t.foes.find(f=>f.hp > 0 && f.id === row.dataset.boss) : main;
    row.hidden = !boss;
    if (!boss) continue;
    R(row.firstChild, boss.name + (boss.staged ? " · " + ["Ⅰ","Ⅱ","Ⅲ"][boss.phase - 1] : ""));
    row.querySelector("i").style.width = (boss.hp / boss.max) * 100 + "%";
  }
}
function heroPage(index) {
  const current = gt[index];
  return `<div class="pane choose v15-roster">
    <header class="step-head"><div><small>01 <em>/ 03</em></small><h2>选角色</h2></div></header>
    <aside class="lead-sheet v15-panel v15-plate" style="--tone:${current.color}">
      <div class="hero-feature">${heroFeature(current)}</div>
      <div class="pick-summary" aria-live="polite">${heroSummary(current)}</div>
    </aside>
    <div class="heroes" role="group" aria-label="可选角色">${gt.map((hero, i) =>
      `<button class="hero v15-plate" data-action="pick" data-i="${i}" data-hero="${hero.id}" style="--tone:${hero.color}"
        aria-label="${hero.name} · ${hero.type}" title="${hero.name} · ${hero.type}" aria-pressed="${index === i}">
        <i class="check">${u("check")}</i>
        <span class="portrait">${heroArt(hero)}</span>
        <div class="profile"><h3>${hero.name.replace(/ .+$/,suffix=>`<span class="name-extra">${suffix}</span>`)}</h3></div>
      </button>`).join("")}</div>
    <footer class="row"><button class="sub" data-action="home">${u("back")}主菜单</button>
      <button class="primary v15-gold" data-action="weapons">下一步：选择武器 ${u("arrow")}</button></footer>
  </div>`;
}
function weaponCard(id, selected, hero) {
  const wp=w[id], exclusive=!!wp.exclusiveFor, family=armFamily(id);
  const label=ARM_FAMILIES.find(([key])=>key===family)[1];
  const reason=canUseWeapon(id,hero) ? "" : exclusive ? wp.exclusiveLabel : "解锁条件：" + wp.milestone.text;
  const title=`${label} · ${wp.tag}羁绊 · Ⅴ 阶配 ${itemsById.get(wp.recipe.passive).name}，开箱进化为${wp.recipe.name}`;
  return `<button class="wcard v15-plate${exclusive ? " exclusive" : ""}" ${X(it(id))} ${reason?'disabled':'data-action="pickw"'} data-v="${id}" data-family="${family}" title="${reason || title}" aria-pressed="${id === selected}">
    <i class="selection-mark">${u("check")}</i>
    <div class="wcard-top">${D(id)}
      <div class="wcard-meta"><div class="wcard-badges">
        ${exclusive ? exBadge : ""}
        <span class="wbadge">${wp.tag===label ? "" : label+" · "}${wp.tag}羁绊</span>
      </div><b>${wp.name}</b></div>
    </div>
    <p class="wcard-desc">${reason ? '<strong class="wcard-gate">'+reason+'</strong>' : weaponDesc(it(id))}</p>
  </button>`;
}
function weaponPage(hero, selected) {
  const ids = starterList(hero, selected);
  return `<div class="pane choose armory">
    <header class="step-head"><div><small id="starter-available" aria-live="polite">可选 ${heroWeapons(hero).length} / ${ids.length}</small><h2>开局武器</h2></div>
      <div class="brief" style="--tone:${hero.color}">${heroArt(hero)}<b>${hero.name}</b><span>${hero.type}</span><span>${hero.trait.name}</span><button class="light v4-hero-skill" data-action="hero-skill">专属技能</button></div>
    </header>
    <section class="starter-head">
      <nav class="starter-tabs" aria-label="武器分类">${starterTabs(hero, ids)}</nav>
      <div class="current-weapon">已选 <b id="selected-weapon" aria-live="polite" ${X(it(selected))}>${w[selected].name}</b></div>
    </section>
    <section class="starter-grid" aria-label="开局武器" data-category="all">${ids.map((id) => weaponCard(id, selected, hero)).join("")}
    </section>
    <footer class="row"><button class="sub" data-action="heroes">${u("back")}换角色</button>
      <button class="primary v15-gold" data-action="launch">危险等级 ${u("arrow")}<span id="launch-name">${w[selected].name}</span></button>
    </footer>
  </div>`;
}
// 只渲染当前话题；右侧短页自行滚动，不把关闭和切换按钮一起卷走。
const GUIDE_TOPICS = ["上手", "配装", "专属", "对敌"];
function guideContent(topic) {
  const step = (art, title, desc) => `<article>${art}<p><b>${title}</b>${desc}</p></article>`;
  switch (topic) {
    case 1: return [
      step(u("merge"), "先看羁绊，别盲目合成", "同名同阶两把能合成升阶（最高 Ⅴ 阶），但羁绊按武器件数算，合完会少 1 件，下波还想买就先点锁住"),
      step(D("v4_bond"), "攻击分类 ≠ 武器羁绊", "比如追踪导弹归在远程，但算召唤羁绊，同标签凑 2、4、6 把各升一档，两种标签各凑 2 把还能开双系联动"),
      step(D("v5_evo_1"), "满阶凑配件开超武", `${w.beam.name}合到 Ⅴ 阶，再揣着${itemsById.get(w.beam.recipe.passive).name}，开箱就能进化成超武${w.beam.recipe.name}，全配方去图鉴查`),
      step(D("v4_traits"), "改造词条与商店奇遇", "每把武器能带 1 条词条，第 1 波白送零件，用完也能花 Token 改，第 2 波起每 3 波会刷奇遇，离开商店就没了"),
      step(u("bolt"), "白嫖连招：商店接线", "在商店点「改造」或「奇遇」就能进接线台，挑个触发条件绑把武器免费白嫖追加一招，想换随时改"),
      step(D("v5_duo_fire"), "双重融合祝福", "毒配火、冰配雷，或者召唤配 12% 暴击，凑齐条件升级时就能刷出祝福，暂停翻到「羁绊」能看还差哪块"),
      step(D("v6_book"), "解锁全套武器库", `5 大类各 12 把：通用 ${INITIAL_ARMS.filter(id=>!w[id].exclusiveFor).length} 把、角色专武 ${Ft.filter(id=>w[id].exclusiveFor).length} 把、成就武器 ${Ft.length-INITIAL_ARMS.length} 把，在图鉴 → 武器 → 成就看条件，点「开启试玩」能直接白嫖全图鉴体验（不写进正式档）`),
    ].join("");
    case 2: return [
      step(u("bag"), "分清专属道具和专武", "专属道具自带出场、不占武器格，去商店买同名卡最高升到 Ⅳ 阶，专属武器占 1 个武器格，没装上不生效"),
      step(D("v7_cup"), "千问 · 狂砸奶茶", "鼠标指哪按 E 就往哪扔，触屏轻点顺摇杆扔（松杆自动找怪），拖瞄松手扔、拖回取消，满阶花 1 Token 狂砸炸出 16 颗珍珠清屏"),
      step(D("v7_grand"), "Kimi · 优雅到破防", "前期拉扯优雅弹钢琴，叠满 3 层共鸣震晕一片，满阶直接破防搬整架三角钢琴朝首领、精英或怪堆砸脸"),
      step(D("v8_bun"), "豆包和 Mistral", "豆包热腾腾爆浆豆沙包自动找怪，左键或拖「瞄准」可手选落点、轻点切回自动，Mistral 法棍每波越放越硬，横扫重敲一路破甲"),
      step(u("bolt"), "龙娘和极其猫", "龙娘前期戴枷锁压实力，满阶按 E 或点「神力」开五秒真神数值拉满（每局一次），极其猫满阶直接摇出氦氖碳基米全家桶"),
      step(u("heart"), "鲸鱼娘和 Claude", "大飞鱼满阶白米饭倒下满血复活续命，只掉一阶到 Ⅳ 阶、升满还能无限续，Claude 大小姐专点满血怪、精英和首领盖章封号"),
      step(u("burst"), "Grok 和 GLM", "Grok 战斧满阶直接弃斧扛火箭创人（手动冲刺可随时刹车），GLM 毒鸡蛋毒场能无限叠加，满阶每秒狂扣 10% 最大生命"),
      step(D("v8_prism"), "其他角色专属", "MiMo 负优化卡成 PPT、文心轮椅满阶医学奇迹飙车、Seed 分镜齐射、MiniMax 导演重放、Muse 无限羊驼、奶包大肚皮弹飞喷火，全在「图鉴 → 角色」"),
      step(u("box"), "刷不到红色专属？", "商店别手滑全锁死，留个道具位专属道具 6 波保底，留个武器位本角色专武最多等 4 波"),
    ].join("");
    case 3: return [
      step(D("v4_bloom"), "优先切后排辅助怪", "急救海葵给残血怪疯狂奶血，领航鳐开加速光环，扎堆时先集火秒掉它们"),
      step(D("v4_lancer"), "看见红线往旁边闪", "冲浪剑鱼和墨镜乌贼拉出红线就说明锁死方向了，不会拐弯，侧移轻松躲过"),
      step(D("v5_sting"), "别贴爆刺河豚的脸", "危险 1 起出没，看它原地停步鼓成球就赶紧拉开，马上朝八个方向爆刺"),
      step(D("v4_guard"), "蓝盾先破，硬壳挂破甲", "泡盾水母的蓝盾能挡伤得先砸碎，铁壳寄居蟹硬壳减伤贼高，挂上破甲打得才疼"),
      step(D("v4_shock"), "看颜色秒懂异常状态", "绿泡中毒、橘焰灼烧、冰晶冻结、蓝霜减速、黄闪感电、裂片破甲，刚刷出来的怪有短暂无敌保护"),
      step(u("box"), "养成习惯看波次预告", "第 5、10、15、18 波稳给宝箱，危险 2 起会冒出精英或尸潮，进商店点「预告」提前做准备"),
    ].join("");
    default: return [
      step(u("bolt"), "只管走位，武器自动打", "WASD、方向键或拖摇杆移动，点闪电、按空格或鼠标右键冲刺还能清敌弹，Esc 或 P 随时暂停"),
      step(u("coin"), "想升级就得亲手捡币", "亲手捡晶体才给 Token 和经验，波末自动吸回的残留晶体折半向下取整（比如剩 7 枚只给 3 枚）而且不补经验"),
      step(u("heart"), "血包啥时候捡最赚？", "缺血时回 8 点，满血去捡直接折成 3 Token，波末没捡完的血包和宝箱照样自动收回、下波开局满血"),
      step(u("star"), "波间升级与核心法则", "升级四选一，刷新越多次越贵、选完重算价格，第 1、10、15 波开局白送三选一核心法则，整局生效"),
      step(u("trophy"), "打通 20 波进无尽", "第 20 波必须干掉全部终局首领，通关后点「进入无尽」从第 21 波接着打，30 张是地图池，不是关卡上限；临时有事用原目录和浏览器续玩，千万别点「结束本局」"),
    ].join("");
  }
}
function fs() {
  return `<section class="dialog guide" aria-labelledby="guide-title">
    <header class="row"><h2 id="guide-title">怎么玩</h2>${P("close","关闭","x")}</header>
    <nav aria-label="玩法分类">${GUIDE_TOPICS.map((label,i)=>`<button class="sub" data-action="guide-topic" aria-pressed="${i===0}" data-i="${i}" aria-controls="guide-body">${label}</button>`).join("")}</nav>
    <section class="guide-scroll" tabindex="0" id="guide-body" aria-label="${GUIDE_TOPICS[0]}">${guideContent(0)}</section>
    <button class="primary" data-action="close">明白了 ${u("check")}</button>
  </section>`;
}
function currentBoard() {
  return customEnemies(enemySettings.current)?"custom":"standard";
}
const boardName = kind => kind==="custom"?"自调":"标准";
function recordBest(kind=currentBoard()) {
  return `${u("trophy")}${boardName(kind)}最高 ${C(F[kind][0]?.tokens || 0)}`;
}
function syncRecordBadge() {
  const badge=K.querySelector(".record");
  if (badge) badge.innerHTML=recordBest();
}
function recordLines(kind) {
  const rows=F[kind];
  if (!rows.length) return `<p>${boardName(kind)}榜还空着，打完一局就能上榜</p>`;
  return rows.map((e,i)=>{
    const v=e.enemyTuning;
    const tuning=kind==="custom" ? `<small>血量 ${v.hp}% · 伤害 ${v.damage}% · 移速 ${v.speed}% · 精英/变异 ${v.frequency}%</small>` : "";
    return `<div class="row recordline"><b>#${i+1}</b><span>${e.hero} · D${e.danger} · 第 ${e.wave} 波</span>${C(e.tokens)}${tuning}</div>`;
  }).join("");
}
function switchRecordBoard(kind) {
  if (!RECORD_KINDS.includes(kind) || et!=="records") return;
  const list=S("record-list");
  for (const b of T.querySelectorAll("[data-action=record-board]"))
    b.setAttribute("aria-pressed",String(b.dataset.v===kind));
  S("board-best").innerHTML=recordBest(kind);
  list.dataset.board=kind;
  list.innerHTML=recordLines(kind);
  list.parentElement.scrollTop=0;
}
function ds(kind) {
  return `<section class="dialog records">${P("close", "关闭", "x")}
    <header><h2>战绩</h2><span id="board-best">${recordBest(kind)}</span></header>
    <div class="record-tabs" role="group" aria-label="切换排行榜">
      ${RECORD_KINDS.map(k=>`<button class="sub" data-action="record-board" data-v="${k}" aria-controls="record-list" aria-pressed="${k===kind}">${boardName(k)}榜 · ${F[k].length}/5</button>`).join("")}
    </div>
    <div class="record-scroll" tabindex="0" role="region" aria-label="战绩与段位">
      ${recordStore.temporary?"<strong>战绩暂时存不下，关页前有效</strong>":""}
      <div id="record-list" data-board="${kind}" aria-live="polite">${recordLines(kind)}</div>
      <small>敌人倍率全是 100% 算标准，改一项就算自调<br>两榜各留前 5 名，试玩和练习不上榜</small>
      <details><summary>单局 Token 段位</summary>
        ${j.rankTiers.map(e=>`<div class="row rankline"><span>${e.title}</span>${C(e.minTokens)}</div>`).join("")}
      </details>
    </div>
  </section>`;
}
function us(t) {
  const portrait = HD_HERO_CROPS[t.hero.id]
    ? `<img class="hero-art" src="${gameArt[t.hero.id + "_hud.png"]}" alt="" aria-hidden="true">`
    : '<canvas class="hero-art" width="144" height="144" aria-hidden="true"></canvas>';
  const hasBun = t.kit.some(arm => arm.id === "v8_bun");
  return `<div class="hud${hasBun ? " has-bun" : ""}${t.hero.id === "dragon_girl" || t.tea || (hasBun && touchAimDevice.matches) ? " divine-hud" : ""}">
    <div class="hud-strip"><div class="hud-stats">
      <div class="health">${portrait}
        <div class="vitals">
          <b>${u("heart")}<span id="hp"></span></b><div class="bar v15-life"><i id="hpghost"></i><i id="hpbar"></i><i id="hpflash"></i></div>
          <b id="level">Lv.${t.level}</b><div class="bar xp-track" id="experience" role="progressbar" aria-label="升级经验" aria-valuemin="0"><i id="xpbar"></i></div>
        </div>
      </div>
      <div class="timer"><b>第 ${t.wave} 波 <em>${t.wave > CLEAR_WAVE ? "∞" : ""} D${t.danger}</em></b>
        <strong id="timer"></strong><div class="bar"><i id="timebar"></i></div></div>
      <div class="currency">${u("coin")}<b id="tokens"></b>${u("skull")}<b id="kills"></b></div>
      ${bossStrip(t)}
    </div>
      <div id="v15-warning" hidden><b></b><span></span></div>
      <div id="field-title" style="--field:${t.field.spec.color}"><b>${t.field.spec.name}</b><span>${t.field.spec.id==="bamboo" ? terrainEffectLabel(t.field.spec.terrain)+" · 离开后还能撑 "+t.field.spec.terrain.linger+" 秒" : t.field.spec.tip}</span></div>
    </div>
    <div id="bubble" hidden></div>
    <div class="v15-cockpit">
      ${specialSlot(t, "hud")}
      <div class="weapon-strip" id="weapon-strip">${weaponStrip(t)}</div>
      <div id="v15-laws" role="group" aria-label="本局法则"></div>
    </div>
    <div id="pad" aria-hidden="true"><i></i></div>
    ${divinityButton(t)}
    ${t.tea ? '<button id="tea-power" type="button" data-action="throw-tea" aria-keyshortcuts="E" aria-label="抛掷奶茶，按 E 或轻点，拖动瞄准、松手抛掷、拖回取消"><strong>抛掷</strong><small></small></button>' : ""}
    ${hasBun ? '<button id="bun-power" type="button" data-action="aim-bun" aria-label="豆沙包：拖动瞄准，松手指定下轮落点，拖回取消，轻点恢复自动"><strong>瞄准</strong><small>拖动</small></button>' : ""}
    <button id="dash" aria-label="冲刺清弹" data-action="dash">${u("bolt")}<span></span></button>
    <div class="keytips"><kbd>WASD</kbd> 移动 <kbd>空格</kbd> / <kbd>右键</kbd> 冲刺${t.tea ? " <kbd>E</kbd> 朝鼠标抛掷" : t.kit.some(arm => arm.id === "v8_bun") ? " <kbd>左键</kbd> 指定落点" : ""}</div>
    <div id="sweep" role="status" hidden>第 ${t.wave} 波 · ${t.wave === CLEAR_WAVE ? "首领已击败" : "时间到"}</div>
  </div>`;
}
const touchAimDevice = matchMedia("(pointer:coarse), (any-pointer:coarse)");
const S = (t) => document.getElementById(t);
function weaponStrip(run) {
  return Array.from({ length: 6 }, (_, index) => {
    const weapon = run.kit[index];
    if (!weapon) return "<i></i>";
    const ready = weapon.id === "white_rice" && weapon.tier === MAX_TIER;
    const label = weaponDisplayName(weapon) + " · " + Rt[qualityOf(weapon) - 1] + " " + mt[weapon.tier - 1] + "阶";
    return `<i ${X(weapon)} aria-label="${label}${ready ? " · 干饭续命已激活" : ""}" class="${ready ? "rice-ready" : ""}">${D(weaponArtId(weapon))}<b>${mt[weapon.tier - 1]}</b></i>`;
  }).join("");
}
function R(t, e) {
  t.textContent !== String(e) && (t.textContent = e);
}
function hudNumber(value) {
  return value < 100000
    ? value
    : value < 1000000
      ? Math.floor(value / 1000) + "k"
      : (value / 1000000).toFixed(1) + "M";
}
// HUD 只读模拟时间。重建本波面板时重新取样，暂停、慢放、重开都不会沿用旧计时。
function hudLife(run) {
  const bar = S("hpbar"), hp = run.p.hp, max = run.stats.hp;
  if (bar.lastHP === hp && bar.lastMax === max) return;
  // 神化消退时生命上限从 500 降回常值，等比例回落并不代表挨打。
  const ghost = S("hpghost"), hit = hp < bar.lastHP && hp * bar.lastMax < bar.lastHP * max - 1e-6;
  const width = W(100 * hp / max, 0, 100) + "%";
  if (hit && !tt.motion.matches) {
    ghost.classList.add("trailing");
    bar.flash?.cancel();
    bar.flash = S("hpflash").animate?.([{opacity:.88},{opacity:0}], {duration:185,easing:"ease-out"});
  } else if (bar.lastHP == null || max !== bar.lastMax || hp >= bar.lastHP + 1 || hp >= max) {
    ghost.classList.remove("trailing");
  }
  bar.lastHP = hp;
  bar.lastMax = max;
  ghost.style.width = bar.style.width = width;
  R(S("hp"), Math.ceil(hp) + "/" + max);
}

function hudEquipment(run) {
  const laws = S("v15-laws");
  if (laws.childElementCount !== run.arcana.owned.size) {
    laws.innerHTML = Array.from(run.arcana.owned, id => {
      const law = ARCANA[id];
      return `<span role="img" aria-label="${law.name}" title="${law.name} · ${law.text(law)}" style="--tint:${law.color}">${D(law.art,"v15-law-icon",true)}</span>`;
    }).join("");
  }
  const slot = S("special-hud");
  if (!slot) return;
  const tier = run.special.tier, maxed = tier === SPECIAL_MAX_TIER;
  let fraction = 0;
  if (run.tea) fraction = run.tea.cool / TEA.stages[tier - 1].delay;
  else if (run.special.id === "astar_power") {
    // 神力是一局一次。扇形只在神化中走完，结束后不显示虚构的冷却。
    if (run.godTime > 0) fraction = 1 - run.godTime / DIVINE_DURATION;
    slot.classList.toggle("spent", run.godUsed && !(run.godTime > 0));
  } else if (run.piano) {
    fraction = maxed ? run.piano.slamCool / PIANO.slam.delay
      : run.piano.cool * W(1 + run.stats.haste / 100, .45, 2) / PIANO.stages[tier - 1].delay;
  } else if (run.signature?.next && signatureStage(run)?.delay) {
    fraction = (run.signature.next - run.elapsed) / signatureStage(run).delay;
  }
  const angle = Math.round(360 * W(fraction, 0, 1));
  if (slot.maskAngle !== angle) {
    slot.style.setProperty("--cover", angle + "deg");
    slot.maskAngle = angle;
  }
  if (slot.lastTier !== tier) {
    slot.lastTier = tier;
    slot.classList.toggle("maxed", maxed);
    R(slot.querySelector(".v15-rank"), mt[tier - 1]);
    R(slot.querySelector(".special-copy em"), mt[tier - 1]);
  }
}

// 异变优先，地形有多个落点时，依次报最近一次。不能把有益区域误报为危险。
function hudWarning(run, crowded) {
  const banner = S("v15-warning"), h = run.hazard, spec = h && HAZARDS[h.kind];
  let left = spec ? spec.lead - h.age : 0;
  let message = spec?.name, tone = spec?.color;
  const terrain = run.field.spec.terrain;
  if (!(left > 0) && terrain.lead) {
    for (const z of run.field.zones) {
      const wait = z.warm - z.age;
      if (wait > 0 && (!(left > 0) || wait < left)) left = wait;
    }
    message = terrain.label || run.field.spec.name;
    tone = run.field.spec.color;
  }
  const visible = run.phase === "fight" && left > 0;
  if (banner.hidden === visible) banner.hidden = !visible;
  if (!visible) return false;
  if (banner.firstChild.textContent !== message) {
    R(banner.firstChild, message);
    banner.style.setProperty("--tone", tone);
  }
  R(banner.lastChild, (Math.ceil(left * 10) / 10).toFixed(1) + " 秒");
  banner.classList.toggle("dimmed", crowded);
  return true;
}
function ue(t) {
  hudEquipment(t);
  const title = S("field-title");
  if (t.signature || t.tea || t.piano || (t.special?.id === "astar_power" && t.special.tier === SPECIAL_MAX_TIER))
    R(S("special-hud").querySelector(".special-status"), specialStatus(t));
  const bunButton = S("bun-power");
  if (bunButton) R(bunButton.lastElementChild, t.bunAim ? "已锁定" : "拖动");
  const teaButton = S("tea-power");
  if (teaButton) {
    teaButton.disabled = !t.tea;
    if (t.tea) {
      const cost = TEA.stages[t.special.tier - 1].cost;
      const state = t.balance < cost ? "empty" : t.tea.cool > 1e-8 ? "cool" : "ready";
      if (teaButton.dataset.state !== state) teaButton.dataset.state = state;
      R(teaButton.lastElementChild, state === "cool" ? (Math.ceil(t.tea.cool * 10) / 10).toFixed(1) + "s" :
        state === "empty" ? "缺 1 枚" : cost ? "1 Token" : touchAimDevice.matches ? "可拖瞄" : "E");
    }
  }
  const { width, height, scale } = tt.frame;
  const px = tt.offset.x + t.p.x * scale,
    py = tt.offset.y + t.p.y * scale;
  let nearBottom = py > height - 141;
  const activeSkill = t.hero.id === "dragon_girl" || teaButton || (bunButton && touchAimDevice.matches);
  const skillReach = activeSkill ? 168 + tt.frame.side : 109;
  let nearDash = (nearBottom || (activeSkill && py > height - 205)) && px > width - Math.max(145, skillReach),
    nearPad = nearBottom && px < 173;
  let nearTop = py < 136 && Math.abs(px - width / 2) < 210;
  const boss = t.foes.find((c) => (c.boss || (c.elite && c.elite !== "promoted")) && c.hp > 0);
  const compact = height <= 560 || width <= 1060;
  const hudBottom = tt.frame.insetTop + (compact ? 44 : 71);
  const hintY = hudBottom + (compact ? 18 : 26) + (boss ? (compact ? 36 : 49) : 0);
  let crowded = Math.abs(py - hintY) < 50 && Math.abs(px - width / 2) < 235;
  // 小屏上将预警视为优先信息。HUD 保持原位，遮住危险的面板按需淡出。
  function avoid(x,y,r) {
      if (x < -r || x > width + r || y < -r || y > height + r) return;
      if (Math.abs(x - width / 2) < 210 + r) {
        if (Math.abs(y - hintY) < r + 19) crowded = true;
        if (y > hudBottom - r && y < hudBottom + r + (compact ? 35 : 46)) nearTop = true;
      }
      if (y > height - 121 - r) {
        if (x > width - skillReach - r) nearDash = true;
        if (x < 136 + r) nearPad = true;
        if (y > height - 75 - r) nearBottom = true;
      }
    }
  for (const list of [t.warnings,t.hostile,t.zones])
    for (const marker of list)
      avoid(tt.offset.x + marker.x*scale,tt.offset.y + marker.y*scale,(marker.r+6)*scale);
  // 线段按屏幕坐标采样，避免用旋转后的外包矩形误隐藏整个 HUD。
  const areas=tt.dangerAreas;
  for (let j=0;j<areas.length;j+=3)
    avoid(tt.offset.x+areas[j]*scale,tt.offset.y+areas[j+1]*scale,(areas[j+2]+6)*scale);
  const lines=tt.dangerLines;
  for (let j=0;j<lines.length;j+=4) {
    const x=tt.offset.x+lines[j]*scale, y=tt.offset.y+lines[j+1]*scale;
    const dx=lines[j+2]*scale, dy=lines[j+3]*scale;
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/24));
    for (let p=0;p<=steps;p++) avoid(x+dx*p/steps,y+dy*p/steps,14);
  }
  const toast=S("milestone");
  if(!toast.hidden) {
    const onRight=px<width*.5;
    toast.classList.toggle("left-toast",!onRight);
    const x=onRight?width-117:117, y=hudBottom+30;
    toast.classList.toggle("dim-toast", lines.length>0 || [t.warnings,t.hostile,t.zones].some(list=>
      list.some(p=>Math.abs(tt.offset.x+p.x*scale-x)<120+p.r*scale &&
        Math.abs(tt.offset.y+p.y*scale-y)<33+p.r*scale)));
  }
  const hud = title.closest(".hud");
  hud.classList.toggle("near-dash", nearDash);
  hud.classList.toggle("near-pad", nearPad);
  hud.classList.toggle("near-bottom", nearBottom);
  hud.classList.toggle("near-top", nearTop);
  title.hidden = hudWarning(t, crowded) || t.elapsed >= 3.4 || t.phase !== "fight" || crowded;
  if (!title.hidden) title.style.opacity = W((3.4 - t.elapsed) / 0.5, 0, 1);
  const e = t.p,
    i = Math.ceil(t.left);
  R(S("level"), "Lv." + t.level);
  const xp = S("experience");
  if (xp.getAttribute("aria-valuenow") !== String(t.xp) || xp.getAttribute("aria-valuemax") !== String(t.xpNext)) {
    xp.setAttribute("aria-valuenow", t.xp);
    xp.setAttribute("aria-valuemax", t.xpNext);
    xp.title = `经验 ${formatXP(t.xp)} / ${t.xpNext}`;
    S("xpbar").style.width = (100 * t.xp) / t.xpNext + "%";
  }
  hudLife(t);
  R(S("timer"), !i && t.wave === CLEAR_WAVE && t.phase === "fight"
    ? "决战" : `0${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`);
  S("timer").classList.toggle("urgent", t.left > 0 && t.left <= 5);
  S("timebar").style.width = (100 * t.left) / t.duration + "%";
  R(S("tokens"), hudNumber(tokenSweepHUD(t)));
  R(S("kills"), hudNumber(t.kills));
  syncBossStrip(t, boss);
  const n = S("bubble"),
    o = t.talk.current;
  (n.hidden = !o || t.phase === "collect" || nearBottom),
    o && (R(n, o.text), n.classList.toggle("bossline", o.boss));
  const r = S("dash");
  if (t.hero.id === "dragon_girl") refreshDivinityButton(t);
  r.style.setProperty("--ready", (1 - e.cd / dashCooldown(t)) * 360 + "deg"),
    r.classList.toggle("cool", e.cd > 0),
    R(r.querySelector("span"), e.cd ? Math.ceil(e.cd) : "");
}
function ps() {
  return `<section class="dialog pause">
    <h2>已暂停 <small>第 ${m.wave} 波 · 危险 ${m.danger}${customEnemies(m.enemyTuning)?" · 自调":""}</small></h2>
    <div class="pause-map">${m.practice?"练习局 · ":m.trial?"试玩局 · ":""}<b>${m.field.spec.name}</b> · ${m.field.spec.tip}</div>
    <button class="primary" data-action="resume">${u("play")}继续战斗</button>
    <div class="pause-row"><button class="sub" data-action="stats">${u("chart")}属性与羁绊</button>${m.arcana.owned.size?'<button class="sub" data-action="arcana-log">法则</button>':""}${codexEntry("pause-book")}</div>
    <div class="pause-row pause-effects">${effectButtons()}</div>
    <div class="pause-row">
      ${m.practice?"":'<button class="sub" data-action="checkpoint-home" aria-haspopup="dialog">保留进度回主菜单</button>'}
      <button class="sub" data-action="finish" aria-haspopup="dialog">结束本局</button>
    </div>
  </section>`;
}
function finishPrompt(run) {
  return `<section class="dialog finish-check" aria-labelledby="finish-heading">
    <h2 id="finish-heading">结束本局？</h2>
    <p><b>${run.hero.name} · 第 ${run.wave} 波 · 危险 ${run.danger}</b><br>结算后这局${run.practice?"练习":run.trial?"试玩":""}就没法续玩啦${run.practice?"，想歇会儿可以留在暂停页":"，想下次接着打，请回暂停页选「保留进度回主菜单」"}</p>
    <footer><button class="primary" data-action="close">返回暂停</button><button class="sub" data-action="confirm-finish">确认结束</button></footer>
  </section>`;
}
// 只展示已核实的断点，不把战斗现场当成可恢复的快照
function checkpointHome(run, confirm) {
  const reviewed = T.querySelector('[data-action="confirm-checkpoint-home"]')?.reviewedSave;
  if (confirm && !reviewed) return;
  const {ok, reason, saved} = checkpoints.pause(run);
  const snapshot = ok && saved?.uid===run.saveId && saved.trial===run.trial
    ? JSON.stringify([saved, collection.trial]) : null;
  const back = '<button class="primary" data-action="close">返回暂停</button>';
  if (!snapshot || (confirm && snapshot!==reviewed)) {
    const changed = reason==="stale" || snapshot;
    const help = changed ? "存档或模式变了，没覆盖原进度" : "没能确认进度已保存，检查存储权限和剩余空间后再试";
    // 这里有常驻说明，不让同一条存储警告再遮住弹窗
    S("fullNotice")?.remove();
    dt("checkpoint-home", `<section class="dialog finish-check checkpoint-home" aria-labelledby="checkpoint-heading">
      <h2 id="checkpoint-heading">先别关页面</h2>
      <p role="alert">${help}<br>战斗还在暂停，随时可以接着打</p>${back}
    </section>`);
    return;
  }
  const mode = saved.trial ? "试玩局" : "正式局";
  const switchTip = saved.trial===collection.trial ? "" : "继续这局前，先到图鉴"+(saved.trial?"开启":"关闭")+"试玩";
  if (confirm) {
    // 不结算、不上榜、不清断点，试玩开关沿用玩家自己选的值
    S("milestone").hidden=true;
    goHome();
    if (switchTip) fullNotice(mode+" · "+switchTip);
    return;
  }
  const point = saved.play ? `第 ${saved.wave+1} 波开头`
    : `第 ${saved.wave} 波${({shop:"商店",upgrade:"升级",chest:"开箱"})[saved.phase]}`;
  dt("checkpoint-home", `<section class="dialog finish-check checkpoint-home" aria-labelledby="checkpoint-heading">
    <h2 id="checkpoint-heading">保留进度回主菜单？</h2>
    <p><b>${mode} · 下次从${point}继续</b><br>不结算，也不保留这波打到一半的进度${run.hero.id==="dragon_girl" && saved.godUsed?"，用过的神力不会返还":""}${switchTip?"<br>"+switchTip:""}</p>
    <footer>${back}<button class="sub" data-action="confirm-checkpoint-home">回主菜单</button></footer>
  </section>`);
  T.querySelector('[data-action="confirm-checkpoint-home"]').reviewedSave=snapshot;
}
// 暂停或逛商店时切换试玩开关，只影响下一局。战报不能把另一个模式的进度悄悄顶掉。
function retryNeedsSetup(report, saved) {
  return !!saved || report.trial!==collection.trial || (StW && !canUseWeapon(StW,gt[Lt]));
}
function ms(t) {
  const saved=!t.won && checkpoints.read(), canPractice=!!checkpoints.origin(m);
  const retry=retryNeedsSetup(t,saved) ? (collection.trial?"重选 · 试玩局":"重选 · 正式局") : canPractice ? "随机新局" : "再来一局";
  return `<div class="pane end">
    <img id="report-card" alt="Token 大作战 v1.0 · 本局战报" width="720" height="960">
    <div class="end-info">
      <div class="end-title"><h2>${t.practice?(t.won?"练习通关":"练习战报"):t.won ? "20 波通关！" : "本局战报"}</h2>
        <button class="light" data-action="run-review" aria-haspopup="dialog">本局复盘</button>
      </div>
      <p class="end-overview">${t.hero} Lv.${t.level} · 危险 ${t.danger}<br>${t.won?"":(t.wave>CLEAR_WAVE?"无尽 · ":"")+"第 "+t.wave+" 波 · "}击败 ${re(t.kills)} 只 · <b>${re(t.tokens)} Token</b></p>
      ${deathCauseHTML(t.deathCause)}
      ${unlockReport(t)}
      ${t.won ? waveSalvageHTML(t) : ""}
      <div class="end-buttons">
        ${t.won ? `<button class="primary" data-action="endless">进入无尽 ${u("fast")}</button>` : `<button class="primary" data-action="retry">${u("refresh")}${retry}</button>`}
        ${canPractice?'<button class="light" data-action="practice" aria-haspopup="dialog">同种子练习</button>':""}
        <button class="sub" data-action="save">${u("download")}保存战报</button>
        <button class="light" data-action="home">${u("home")}主菜单${saved?" · 续局":""}</button>
      </div>
      <p role="status"></p>
    </div>
  </div>`;
}
const zt = document.querySelector("#game"),
  K = document.querySelector("#screen"),
  bs = document.querySelector("#tools"),
  T = document.querySelector("#modal"),
  x = new Ye(),
  tt = new De(document.querySelector("#arena")),
  Dt = () => zt.dataset.screen === "opening" ? "home" : zt.dataset.screen,
  Ot = () => Dt() === "fight" && T.hidden,
  ht = new Le(() => Ot() && m?.phase === "fight", st, tt, () => m);
let m,
  Lt = 0,
  StW = null,
  WCat = "all",
  F,
  N,
  et = "";
const fightClock = createFixedClock();
const gridOffsets = new Map();
function pressChoice(selector, active) {
  for (const button of K.querySelectorAll(selector)) {
    const value = String(active(button));
    if (button.getAttribute("aria-pressed") !== value) button.setAttribute("aria-pressed", value);
  }
}
function selectWeapon(id) {
  if (!canUseWeapon(id, gt[Lt]) || id === StW) return;
  StW = id;
  pressChoice(".wcard", (button) => button.dataset.v === id);
  R(S("selected-weapon"), w[id].name);
  S("selected-weapon").style.setProperty("--tone", toneOf(it(id)));
  S("selected-weapon").dataset.quality = qualityOf(it(id));
  R(S("launch-name"), w[id].name);
}
function filterWeaponGrid(cat) {
  if (cat === WCat) return;
  const grid = K.querySelector(".starter-grid");
  gridOffsets.set(WCat, grid.scrollTop);
  WCat = cat;
  const visible = new Set(filterStarters(cat));
  pressChoice(".starter-tab", (button) => button.dataset.v === cat);
  grid.dataset.category = cat;
  for (const card of grid.querySelectorAll(".wcard")) card.hidden = !visible.has(card.dataset.v);
  const tab = K.querySelector(".starter-tab[aria-pressed=true]");
  R(S("starter-available"), "可选 " + tab.dataset.available + " / " + tab.dataset.count);
  grid.scrollTop = gridOffsets.get(cat) ?? 0;
}
function fullNotice(message) {
  let el = document.getElementById("fullNotice");
  if (!el) {
    el = document.createElement("div");
    el.id = "fullNotice";
    el.setAttribute("role", "status");
    zt.appendChild(el);
  }
  el.textContent = message;
  clearTimeout(fullNotice.timer);
  fullNotice.timer = setTimeout(() => el.remove(), 3500);
}
const isFull = () => document.fullscreenElement || document.webkitFullscreenElement;
async function toggleFull() {
  const leaving = !!isFull();
  try {
    if (leaving) {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      try {
        screen.orientation?.unlock?.();
      } catch {}
    } else {
      const enter = zt.requestFullscreen || zt.webkitRequestFullscreen;
      if (!enter) return fullNotice("不支持全屏，请把手机横过来");
      await enter.call(zt);
      try {
        if (!screen.orientation?.lock) throw Error();
        await screen.orientation.lock("landscape");
      } catch {
        if (innerHeight > innerWidth) fullNotice("请把手机横过来");
      }
    }
  } catch {
    fullNotice(leaving ? "没能退出全屏，试试系统返回键" : "全屏失败，请手动旋转屏幕");
  }
  Ht();
}
const recordStore=createRecordStore((()=>{try {return globalThis.localStorage;} catch {return null;}})());
function refreshRecords() {
  F=recordStore.read();
  syncRecordBadge();
}
F=recordStore.read();
try {
  x.setMuted(localStorage.getItem("token-rush.muted") === "1");
  tt.shakeOn = localStorage.getItem("token-arena.shake") !== "0";
  tt.clearFX = localStorage.getItem("token-arena.clearFX") === "1";
} catch {}
function Ht() {
  const t = Dt(),
    e = t === "fight";
  const canFull = document.fullscreenEnabled || zt.webkitRequestFullscreen;
  bs.innerHTML =
    P(
      "sound",
      x.muted ? "开启声音" : "静音",
      x.muted ? "muted" : "sound",
      `id="sound" aria-pressed="${x.muted}"`,
    ) +
    (e ? P("pause", "暂停", "pause", 'id="pause"') : "") +
    (canFull && (t === "home" || t === "select" || t === "weapons" || e)
      ? P("full", isFull() ? "退出全屏" : "横屏全屏", isFull() ? "collapse" : "expand")
      : "");
}
// 商店、强化和连续宝箱：只将差异写到可见 DOM。商品槽按位置复用，
// 连售空也保留原 article；未变更的按钮、锁、焦点、滚动区和入场动画不会重建。
function patchStageNode(current, source) {
  if (current.isEqualNode(source)) return;
  if (current.nodeName !== source.nodeName || current.namespaceURI !== source.namespaceURI) {
    current.replaceWith(source.cloneNode(true));
    return;
  }
  if (current.nodeType !== 1) {
    current.nodeValue = source.nodeValue;
    return;
  }
  for (const key of current.getAttributeNames())
    if (!source.hasAttribute(key)) current.removeAttribute(key);
  for (const attr of source.attributes)
    if (current.getAttribute(attr.name) !== attr.value) current.setAttribute(attr.name, attr.value);
  const children = current.childNodes;
  for (let i = 0; i < source.childNodes.length; i++) {
    const next = source.childNodes[i];
    if (!children[i]) current.appendChild(next.cloneNode(true));
    else patchStageNode(children[i], next);
  }
  while (children.length > source.childNodes.length) current.lastChild.remove();
}
function syncStagePanel(markup) {
  const fragment = document.createElement("template");
  fragment.innerHTML = markup;
  const y = K.scrollTop;
  patchStageNode(K.firstElementChild, fragment.content.firstElementChild);
  if (K.scrollTop !== y) K.scrollTop = y;
  markCue(K, currentCue(K));
  checkpoints.save(m);
}
function heroFeature(hero) {
  return `${heroArt(hero)}<div><b>${hero.name}</b><small>${hero.type}</small></div>`;
}
function productDetails(run, index) {
  const entry = run.shop[index], def = definition(entry);
  const weapon = entry.type === "weapon", special = entry.type === "special";
  const title = weapon ? weaponDisplayName(entry) : def.name;
  const info = weapon ? `<p>${weaponDesc(entry)}</p>
      <div class="parameters">基础伤害 ${damageLabel(entry, run.stats)} · 间隔 ${kt(entry, run.stats).toFixed(2)} 秒 · 范围 ${Math.round(vt(entry, run.stats))}</div>
      ${def.unlocks?.map(o => `<p><b>${mt[o.tier - 1]} 阶 · ${o.name}</b>　${o.desc}</p>`).join("") || ""}`
    : special ? `<p>升至 ${mt[entry.tier - 1]} 阶 · 不占武器位</p><p>${def.levels[entry.tier - 1][1]}</p>`
    : `<div class="effects">${lt(def.mods)}</div>`;
  const allowed = Xt(run, entry), canPay = run.balance >= entry.price;
  const label = !allowed ? "武器已满" : !canPay ? "余额不足" : special ? "升阶" : weapon && run.kit.length === 6 ? "合并升阶" : "购买";
  return `<section class="dialog textcenter weapon-detail product-detail" ${X(entry)} aria-labelledby="product-name">
    ${P("close", "关闭", "x")}
    <header class="offer-head">${D(weapon ? weaponArtId(entry) : def.icon, "big")}
      <div><h2 id="product-name">${title}</h2>${It(qualityOf(entry), weapon ? def.tag : "道具", weapon ? entry.tier : null)}</div>
    </header>
    <div class="offer-body" tabindex="0" role="region" aria-label="商品效果与购买预览">
      ${info}${cueDetail(run,entry)}
      ${tradeStrip(tradePreview(run,"buy",index), !weapon || run.kit.length < 6)}
      ${entry.regularPrice>entry.price?`<div class="trade-sale">补货特价 ${entry.price} · 原价 ${entry.regularPrice}<br>本波刷到同款同阶照享此价（限购 1 次），锁住还能跨波保价</div>`:""}
      ${evolutionDetail(run, entry)}
    </div>
    <button class="primary" data-action="buy" data-i="${index}" ${allowed && canPay ? "" : "disabled"}>
    ${label} ${C(entry.price)}</button></section>`;
}

// 只在地图尚未解码时等待。旧面板保持可用，离开或打开详情会取消迟到的回调。
let stageRevision = 0, stageResizePending = false, artDecoded = false, stageWaitTimer;
function cancelBoardWait() {
  stageRevision++;
  clearTimeout(stageWaitTimer);
  K.removeAttribute("aria-busy");
  S("board-wait")?.remove();
}
function whenBoardReady(index, proceed) {
  if (artDecoded && floors.cache.get(index)?.ready) {
    proceed();
    return;
  }
  if (K.hasAttribute("aria-busy")) return;
  const revision = ++stageRevision;
  K.setAttribute("aria-busy", "true");
  // 快速加载不打断流程。慢解码时保留原场景、可返回，并显式确认正在处理。
  stageWaitTimer = setTimeout(() => {
    if (revision !== stageRevision) return;
    const hint = document.createElement("div");
    hint.id = "board-wait";
    hint.setAttribute("role", "status");
    hint.textContent = "正在准备战场…";
    zt.append(hint);
  }, 180);
  Promise.all([artReady, floors.load(index)]).then(
    () => {
      if (revision !== stageRevision) return;
      cancelBoardWait();
      if (!document.hidden) proceed();
    },
    () => {
      if (revision !== stageRevision) return;
      cancelBoardWait();
      fullNotice("贴图加载失败了，检查下压缩包是不是没完整解压");
    },
  );
}
function holdPreviousFloor() {
  if (tt.motion.matches || !["shop", "result"].includes(Dt())) return;
  // 仅复制上一张已绘制的实战帧用于叠化，不生成素材，也不读取像素。
  const canvas = tt.canvas, frame = document.createElement("canvas");
  frame.width = canvas.width;
  frame.height = canvas.height;
  frame.getContext("2d").drawImage(canvas, 0, 0);
  frame.className = "battle-dissolve";
  frame.setAttribute("aria-hidden", "true");
  canvas.after(frame);
  frame.addEventListener("animationend", () => frame.remove(), { once: true });
  setTimeout(() => frame.remove(), 500);
}

// 弹窗独占输入。保留发起按钮，嵌套交易确认不会覆盖最开始的焦点。
let panelOpener = null;
function isolatePanel(open) {
  if (open && !et) {
    const target=document.activeElement;
    panelOpener=K.contains(target)||bs.contains(target) ? target : null;
  }
  K.toggleAttribute("inert",open);
  bs.toggleAttribute("inert",open);
  if (!open) panelOpener=null;
}
T.addEventListener("keydown",e=>{
  if (T.hidden || e.defaultPrevented || e.key!=="Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
  const controls=[...T.querySelectorAll("button:enabled,select:enabled,summary,[tabindex],a[href],input:enabled")]
    .filter(el=>el.tabIndex>=0 && !el.disabled && !el.closest("[inert]") && el.getClientRects().length);
  if (controls.length && e.target===(e.shiftKey ? controls[0] : controls.at(-1))) {
    e.preventDefault();
    (e.shiftKey ? controls.at(-1) : controls[0]).focus();
  }
});
function I(t, e) {
  cancelBoardWait();
  if (t === Dt() && ["shop", "upgrade", "chest"].includes(t)) {
    ut();
    syncStagePanel(e);
    return;
  }
  isolatePanel(false);
  ht.reset(),
    (zt.dataset.screen = t),
    (K.innerHTML = e),
    (K.scrollTop = 0),
    (T.hidden = !0),
    (T.innerHTML = ""),
    (et = ""),
    Ht(),
    x.setScene(
      t === "fight"
        ? m.waveCfg.encounter
          ? "boss"
          : m.wave >= 10
            ? "late"
            : "play"
        : t === "pause"
          ? "paused"
          : ["shop", "upgrade", "chest"].includes(t)
            ? "shop"
            : "menu",
    ),
    fightClock.reset(performance.now());
}
function dt(t, e) {
  cancelBoardWait();
  if (Dt() === "fight") fightClock.reset();
  isolatePanel(true);
  (et = t),
    (T.hidden = !1),
    (T.innerHTML = e),
    (T.scrollTop = 0),
    T.querySelector(t==="codex" ? ".archive-close" : "button:enabled")?.focus({ preventScroll: !0 });
}
function ut() {
  if (et==="backup") return backupUI.back();
  if (et==="codex" && typeof closeArchiveGallery==="function" && closeArchiveGallery()) return;
  if (et === "arcana" && m?.arcana.offer) return;
  if (Dt() === "fight" && et) fightClock.reset();
  const returnTo = et==="finish-check" ? "finish" : et==="difficulty" ? "launch" : ["guide","records","cover-settings","hero-skill","special-detail","run-review","practice","checkpoint-home"].includes(et) ? et : null;
  const fromBook=et==="codex", fromStats=et==="stats";
  if (et === "difficulty" || et === "practice") cancelBoardWait();
  const opener=panelOpener;
  isolatePanel(false);
  (et = ""), (T.hidden = !0), (T.innerHTML = "");
  if (opener?.isConnected && !opener.disabled) {
    opener.focus({preventScroll:true});
    if (document.activeElement===opener) return;
  }
  if(fromStats) K.querySelector('[data-action=stats]')?.focus({preventScroll:true});
  if(fromBook) K.querySelector('[data-action=codex]')?.focus({preventScroll:true});
  if(returnTo) K.querySelector('[data-action="'+returnTo+'"]')?.focus({preventScroll:true});
}
function H() {
  switch (m.phase) {
    case "fight": {
      // 只有开局与切图进入叠化；恢复暂停不耽误操作。
      stageReveal = !tt.motion.matches && ["weapons", "shop", "result"].includes(Dt());
      if (stageResizePending) tt.resize(m);
      stageResizePending = false;
      floors.prepare(m);
      I("fight", us(m));
      tt.canvas.style.objectPosition = "";
      m.onSweepStart = rememberTokenOrigins;
      m.events.on("onWaveEnd", freezeTokenField);
      m.onKitChange = () => {
        const strip = S("weapon-strip");
        if (strip) {
          strip.innerHTML = weaponStrip(m);
          ue(m);
        }
      };
      // 高清头像由浏览器直接按屏幕像素展示，原角色保留画布绘制。
      const portrait = K.querySelector(".health canvas.hero-art");
      if (portrait) portrait.getContext("2d").drawImage(v[m.hero.id + "_hud"] || v[m.hero.id], 0, 0, portrait.width, portrait.height);
      tt.paint(m);
      ue(m);
      presentArcana(m);
      break;
    }
    case "upgrade":
      I("upgrade", as(m));
      break;
    case "chest":
      I("chest", chestPanel(m));
      break;
    case "shop":
      I("shop", fe(m));
      break;
    case "won":
    case "lost":
      me();
      break;
  }
  checkpoints.save(m);
}
// 在菜单和战报页预载下一局的地图，继续无尽时保留当前对局。
const openingBag = createOpeningBag((() => {
  try { return window.localStorage; } catch { return null; }
})());
let nextRunMap = openingBag.peek();
function selectedArena() {
  const value=T.querySelector("#opening-map")?.value;
  return value && maps[Number(value)] ? Number(value) : nextRunMap ?? openingBag.peek();
}
T.addEventListener("input",event=>{
  if (event.target.matches("input[data-tuning]")) setTuning(event.target);
});
T.addEventListener("change",event=>{
  if (event.target.id==="practice-starter") cancelBoardWait();
  if (event.target.id!=="opening-map" || et!=="difficulty") return;
  cancelBoardWait();
  const index=selectedArena();
  S("opening-map-note").textContent=event.target.value==="" ? "首图可自选，后面每波随机换场" : "首图 · "+maps[index].tip;
  floors.retain(index,nextRunMap);
  floors.load(index).catch(()=>{});
});
function ks() {
  const retry=Dt()==="result", index=selectedArena();
  const button=T.querySelector('[data-action="embark"]');
  whenBoardReady(index, () => {
    // 贴图解码期间另一页可能已开始新局。重开须先选角，显式确认替换；常规重试仍一键进入。
    const saved=checkpoints.read();
    if (retry && retryNeedsSetup(m,saved)) {
      st("heroes");
      if(saved) fullNotice("旧进度已保留，回主菜单能继续，重选角色后可覆盖");
      return;
    }
    if (button && button.reviewedSave!==JSON.stringify(saved)) {
      button.reviewedSave=JSON.stringify(saved);
      button.innerHTML=u("play")+(saved?"替换进度并开始":"开始战斗");
      fullNotice("存档进度刚变过，确认后再开新局");
      return;
    }
    nextRunMap=index;
    holdPreviousFloor();
    startFreshRun(saved);
  });
}
function startFreshRun(saved) {
  m = checkpoints.fresh(Lt, (t) => x.sfx(t), StW, nextRunMap, selectedDanger, collection, saved);
  achievementToast(m);
  nextRunMap = undefined;
  stageResizePending = false;
  tt.resize(m);
  checkpoints.start(m);
  if (!m.practice) openingBag.record(m.field.spec.index, true);
  H();
}
function me() {
  if (!m || (m.phase !== "won" && m.phase !== "lost") || m.reportedWave === m.wave) return;
  checkpoints.clear(m);
  m.reportedWave = m.wave;
  nextRunMap = openingBag.peek();
  floors.retain(nextRunMap, m.phase === "won" ? mapIndex(m, m.wave + 1) : undefined);
  floors.load(nextRunMap).catch(() => {});
  collection.flush();
  S("milestone").hidden=true;
  N = es(m);
  if (!m.trial && !m.practice) F=recordStore.add(N);
  I("result", ms(N)), ce(N, ...be());
}
function be() {
  return [
    document.getElementById("report-card"),
    document.querySelector(".end .sub"),
    document.querySelector(".end [role=status]"),
  ];
}
function vs() {
  const [t, e, i] = be();
  t.src ? ss(N, t, i) : ce(N, t, e, i);
}
function pt() {
  Ot() && m.phase === "fight" && I("pause", ps());
}
function goHome() {
  nextRunMap ??= openingBag.peek();
  floors.retain(nextRunMap);
  floors.load(nextRunMap).catch(() => {});
  m = null;
  I("home", de());
}
function st(t, e) {
  const i = Dt();
  if (i === "home" && t === "cover-settings" && !et) {
    dt("cover-settings",coverSettings());
    return;
  }
  if (i==="home" && et==="cover-settings" && t==="archive-saves") return backupUI.show();
  if (i==="home" && et==="backup") return backupUI.action(t);
  if (i==="home" && t==="reset-tuning" && et==="cover-settings") {
    setTuning();
    return;
  }
  if (i === "home" && t === "cover-mute" && et === "cover-settings") {
    st("sound");
    syncPreferences();
    return;
  }
  if (et === "arcana") {
    if (t === "arcana" && i === "fight" && chooseArcana(m, e)) {
      checkpoints.card(m);
      ht.reset();
      ut();
    }
    return;
  }
  if (t === "arcana-log" && i === "pause" && !et) {
    dt("arcana-log", arcanaPanel(m, [...m.arcana.owned], true));
    return;
  }
  if (t==="trial" || t.startsWith("archive-")) return archiveAction(t,e);
  if (t==="accept-trade" || t==="cancel-trade" || (et==="trade-review" && t==="escape")) {
    const trade=T.querySelector(".trade-review")?.trade;
    if (!trade || et!=="trade-review" || i!=="shop" || m.phase!=="shop") return;
    if (t!=="accept-trade") return restoreTradePane(m,trade);
    // 成交时重算，避免过期确认误用到另一件装备。
    if (tradeSummary(tradePreview(m,trade.action,trade.index,trade.slot))!==trade.summary)
      return ut();
    t=trade.action; e=trade.index;
    if (t==="imprint") restoreTradePane(m,trade);
  } else if (i==="shop" && ["buy","sell","merge","imprint"].includes(t) && reviewTrade(m,t,e)) return;
  if (t === "escape") {
    et
      ? ut()
      : i === "fight"
        ? pt()
        : i === "pause"
          ? H()
          : i === "weapons"
            ? st("heroes")
            : (i === "select" || i === "result") && st("home");
    return;
  }
  if (t === "enter") {
    if (et === "difficulty") return st("embark");
    if (et) return;
    i === "home" ? st("start") : i === "select" ? st("weapons") : i === "weapons" && st("launch");
    return;
  }
  switch (((t==="launch" || t==="next") && x.sfx("select"), t)) {
    case "sound":
      x.setMuted(!x.muted);
      try {
        localStorage.setItem("token-rush.muted", x.muted ? "1" : "0");
      } catch {}
      Ht();
      break;
    case "full":
      toggleFull();
      break;
    case "clear-effects":
    case "shake": {
      if (!(i==="pause" && !et || i==="home" && et==="cover-settings")) break;
      const shake=t==="shake";
      if (shake && tt.motion.matches) break;
      const key=shake ? "shakeOn" : "clearFX";
      tt[key]=!tt[key];
      try { localStorage.setItem(shake?"token-arena.shake":"token-arena.clearFX", tt[key]?"1":"0"); } catch {}
      syncPreferences();
      break;
    }
    case "hideOrient":
      document.getElementById("orient-hint")?.classList.remove("show");
      break;
    case "home":
      if (i==="result" && !et) checkpoints.retryClear(m);
      if (i!=="pause") goHome();
      break;
    case "codex":
      if(["home","pause","shop"].includes(i)) {
        collection.flush();
        dt("codex",archivePanel());
      }
      break;
    case "records":
      refreshRecords();
      dt(t, ds(currentBoard()));
      break;
    case "record-board":
      switchRecordBoard(e);
      break;
    case "guide":
      dt(t, fs());
      break;
    case "guide-topic": {
      if (et!=="guide" || !Number.isInteger(e) || !GUIDE_TOPICS[e]) break;
      const body = S("guide-body");
      for (const b of T.querySelectorAll("[data-action=guide-topic]"))
        b.setAttribute("aria-pressed", String(Number(b.dataset.i)===e));
      body.setAttribute("aria-label", GUIDE_TOPICS[e]);
      body.innerHTML = guideContent(e);
      body.scrollTop = 0;
      break;
    }
    case "close":
      ut();
      break;
    case "continue":
      resumeSavedGame();
      break;
    case "start":
    case "heroes":
      I("select", heroPage(Lt));
      break;
    case "pick":
      if (i !== "select" || !gt[e]) break;
      if (Lt !== e) StW = null;
      Lt = e;
      pressChoice(".hero", (button) => Number(button.dataset.i) === Lt);
      K.querySelector(".lead-sheet").style.setProperty("--tone", gt[Lt].color);
      K.querySelector(".pick-summary").innerHTML = heroSummary(gt[Lt]);
      K.querySelector(".pick-summary").scrollTop = 0;
      K.querySelector(".hero-feature").innerHTML = heroFeature(gt[Lt]);
      break;
    case "weapons":
      if (!canUseWeapon(StW, gt[Lt])) StW = starterId(gt[Lt]);
      WCat = "all";
      gridOffsets.clear();
      I("weapons", weaponPage(gt[Lt], StW));
      break;
    case "pickw":
      if (i === "weapons") selectWeapon(e);
      break;
    case "wcat":
      if (i === "weapons") filterWeaponGrid(e);
      break;
    case "launch":
      if (i === "weapons" && !et) {
        const save=checkpoints.read();
        dt("difficulty", difficultyDialog(save));
        T.querySelector('[data-action="embark"]').reviewedSave=JSON.stringify(save);
        T.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      }
      break;
    case "danger":
      if (et !== "difficulty" || !Number.isInteger(e) || !DANGER_RULES[e]) break;
      cancelBoardWait();
      selectedDanger = e;
      for (const button of T.querySelectorAll("[data-action=danger]")) {
        button.setAttribute("aria-pressed", Number(button.dataset.i) === e);
      }
      S("danger-text").innerHTML = dangerSummary(e);
      T.querySelector("[data-action=embark]").focus({preventScroll:true});
      break;
    case "embark":
      if (i === "weapons" && et === "difficulty") ks();
      break;
    case "forecast":
      if (i === "shop") dt(t, forecastDialog(m));
      break;
    case "practice":
      if (i==="result" && !et && checkpoints.origin(m)) dt(t,practicePanel(m));
      break;
    case "practice-launch":
      if (i==="result" && et==="practice") launchPractice(m);
      break;
    case "run-review":
      if (i==="result" && !et && (m?.phase==="won" || m?.phase==="lost")) dt(t,runReview(m));
      break;
    case "review-setup":
      // 只预选，不开局。保留难度确认和跨页存档覆盖保护；通关页仍可继续无尽。
      if (i==="result" && et==="run-review" && m?.phase==="lost" && m.trial===collection.trial) {
        Lt=gt.indexOf(m.hero);
        selectedDanger=m.danger;
        if (e && Ft.includes(e) && canUseWeapon(e,m.hero)) StW=e;
        st("weapons");
        K.querySelector(".wcard[aria-pressed=true]")?.focus({preventScroll:true});
      }
      break;
    case "retry":
      if (i === "result" && m?.phase === "lost" && !et) {
        checkpoints.retryClear(m);
        ks();
      }
      break;
    case "pause":
      pt();
      break;
    case "resume":
      if (i === "pause" && m?.phase === "fight" && !et) H();
      break;
    case "checkpoint-home":
    case "confirm-checkpoint-home":
      if (i==="pause" && m?.phase==="fight" && !m.practice &&
          (t==="checkpoint-home" ? !et : et==="checkpoint-home"))
        checkpointHome(m, t==="confirm-checkpoint-home");
      break;
    case "finish":
      if (i === "pause" && m?.phase === "fight" && !et) dt("finish-check", finishPrompt(m));
      break;
    case "confirm-finish":
      if (i !== "pause" || m?.phase !== "fight" || et !== "finish-check") break;
      m.endWave("abandoned");
      me();
      break;
    case "choose":
      m.choose(e), H();
      break;
    case "rollUpgrade":
      if (i === "upgrade" && m.rerollUpgrade()) {
        syncStagePanel(as(m));
        x.sfx("chip");
      }
      break;
    case "loot-keep": {
      if (i !== "chest" || m.phase !== "chest") break;
      const loot = m.chests[0]?.loot;
      if (!loot?.[e] || loot.length < 2) break;
      loot[e].keep = !loot[e].keep;
      syncStagePanel(chestPanel(m));
      x.sfx("chip");
      break;
    }
    case "ritual-skip":
      if (i === "chest" && m.phase === "chest") skipChestReveal();
      break;
    case "take":
    case "recycle":
      if (i !== "chest" || m.phase !== "chest") break;
      presentChestDecision(m, t === "recycle");
      break;
    case "report-section":
      if (et === "stats") loadout.select(m,e);
      break;
    case "hero-skill":
      if (i === "weapons") dt(t, sigDialog(gt[Lt]));
      else if (i === "select") {
        const hero = gt[Lt];
        dt(t, `<section class="dialog v4-skills">${P("close","关闭","x")}<h2>${hero.name}</h2>
          <p><b>${hero.trait.name} · </b>${hero.trait.desc}</p>${sigCard(hero)}
          <button class="sub" data-action="close">返回选角色</button></section>`);
      }
      break;
    case "wire":
    case "wireTrigger":
    case "wireSlot":
    case "wireSet":
    case "wireOff":
      wireInput(t, e);
      if (t === "wireSet" || t === "wireOff") checkpoints.save(m);
      break;
    case "workshop":
    case "forgeSlot":
    case "imprint":
    case "deal":
      forgeInput(t, e);
      break;
    case "stats":
      dt(t, loadout.shell(m));
      loadout.bind(T.querySelector(".v16-loadout"));
      break;
    case "special-detail":
      if ((i === "shop" || (i === "fight" && m?.phase === "fight")) && specialTier(m)) {
        ht.reset();
        dt(t, specialDetail(m));
        const list=T.querySelector(".tier-list"), active=list.querySelector("[aria-current]");
        if (active) list.scrollTop=Math.max(0,active.getBoundingClientRect().bottom-list.getBoundingClientRect().bottom+3);
      }
      break;
    case "inspect":
      if (i === "shop" && m.shop[e]) dt(t, productDetails(m, e));
      break;
    case "detail":
      dt(t, cs(m, e));
      break;
    case "sell":
    case "merge":
    case "buy":
    case "roll":
    case "lock": {
      const miracle = t === "buy" && m.shop[e]?.id === "life_chair" && m.shop[e].tier === SPECIAL_MAX_TIER;
      const s = t === "buy" && (m.shop[e]?.type === "special" ||
        (m.kit.length === 6 && m.shop[e]?.type === "weapon"));
      if (!Ge(m, t, e)) break;
      t === "merge" || s ? x.sfx("merge") : t === "buy" && x.sfx("chip"), ut();
      syncStagePanel(fe(m));
      shopImpulse(K,t,e);
      if (miracle) {
        const slot = K.querySelector(".special-slot");
        const flash = document.createElement("div");
        flash.className = "chair-miracle";
        flash.setAttribute("role", "status");
        flash.innerHTML = D("v8_miracle") + "<strong>" + signatureStage(m).label + "</strong>";
        K.append(flash);
        slot?.scrollIntoView({block:"nearest"});
        setTimeout(() => flash.remove(), 1400);
      }
      break;
    }
    case "next":
      if (i !== "shop" || m.phase !== "shop") break;
      whenBoardReady(mapIndex(m, m.wave + 1), () => {
        holdPreviousFloor();
        if (stageResizePending) tt.resize(m);
        stageResizePending = false;
        checkpoints.save(m, true);
        checkpoints.start(m);
        nextRunMap=undefined; // 无尽从胜利页接续，丢弃上次的重开预览。
        if (!m.practice) openingBag.record(m.field.spec.index, false);
        H();
      });
      break;
    case "endless":
      if (i === "result" && m?.phase === "won" && !et) {
        m.enterShop();
        if (m.phase === "shop") H();
      }
      break;
    case "save":
      vs();
      break;
  }
}
tt.motion.addEventListener?.("change", syncPreferences);
bindComboCues(K);
window.addEventListener("keydown", arcanaKeys, true);
bindArchive();
for (const t of ["keydown", "pointerdown"]) window.addEventListener(t, () => x.unlock(), { capture: !0 });
document.addEventListener("click", (t) => {
  if (t.target === T) return ut();
  const e = t.target.closest("button[data-action]");
  if (e?.isConnected && !e.disabled && (T.hidden || T.contains(e))) journalActivation(e,x);
  if (e?.id === "bun-power") {
    if (!t.detail && !e.disabled && Ot()) ht.autoBun = true;
    return;
  }
  if (e?.id === "tea-power") {
    if (!t.detail && !e.disabled && Ot()) ht.throwTea = true;
    return;
  }
  if (e?.id === "god-power") {
    // 实体指针已在 pointerdown 触发；键盘/辅助技术的 click 没有该事件。
    if (!t.detail && !e.disabled && Ot()) ht.god = true;
    return;
  }
  !e ||
    !e.isConnected ||
    e.disabled ||
    (!T.hidden && !T.contains(e)) ||
    (e.dataset.action === "dash" && !t.detail && (ht.dash = !0),
    st(e.dataset.action, e.dataset.v !== undefined ? e.dataset.v : Number(e.dataset.i)));
}),
  document.addEventListener("fullscreenchange", syncPreferences),
  document.addEventListener("webkitfullscreenchange", syncPreferences),
  document.addEventListener("fullscreenchange", Ht),
  document.addEventListener("webkitfullscreenchange", Ht),
  ["fullscreenerror", "webkitfullscreenerror"].forEach((ev) =>
    document.addEventListener(ev, () => fullNotice("全屏失败，请手动旋转屏幕")),
  ),
  window.addEventListener("resize", () => {
    if (!m) return;
    ht.reset();
    // 弹窗期间不改画布尺寸（修改 width/height 会清成黑色），由 CSS 等比覆盖。
    if (Dt() !== "fight" || m.phase !== "fight") {
      stageResizePending = true;
      return;
    }
    tt.resize(m);
    if (m.p) tt.paint(m);
  }),
  document.addEventListener("visibilitychange", () => {
    document.hidden && (pt(), x.ctx?.suspend().catch(() => {}));
  }),
  window.addEventListener("blur", pt);
// Capacitor App、Cordova 及普通 WebView 均可把系统返回键交给同一个入口。
function handleGameBack(event) {
  if (Dt() === "home" && !et) return false;
  event?.preventDefault?.();
  st("escape");
  return true;
}
window.tokenArenaBack = handleGameBack;
document.addEventListener("backbutton", handleGameBack);
window.addEventListener("keydown", (e) => {
  if (!e.repeat && (e.key === "GoBack" || e.key === "BrowserBack" || e.keyCode === 4)) handleGameBack(e);
});
function bindAndroidBack() {
  const bridge = window.Capacitor;
  const android = bridge?.getPlatform?.() === "android";
  const app =
    android && (bridge.Plugins?.App || (bridge.isPluginAvailable?.("App") && bridge.registerPlugin?.("App")));
  const historyGuard = () => {
    if (!android && !matchMedia("(pointer:coarse)").matches && !/Android/.test(navigator.userAgent)) return;
    const arm = () => {
      try {
        if (!history.state?.tokenArena) history.pushState({ tokenArena: true }, "");
      } catch {}
    };
    // 仅在玩家开始操作后建立一层返回记录，避免主页反复拦截。
    document.addEventListener("click", () => {
      if (Dt() !== "home" || et) arm();
    });
    window.addEventListener("popstate", (ev) => {
      if (handleGameBack(ev) && (Dt() !== "home" || et)) arm();
    });
  };
  if (app?.addListener) {
    try {
      Promise.resolve(
        app.addListener("backButton", () => {
          if (!handleGameBack()) app.minimizeApp?.();
        }),
      ).catch(historyGuard);
      return;
    } catch {}
  }
  historyGuard();
}
bindAndroidBack();
let stageReveal = false;
function ke(t) {
  if (document.hidden) {
    fightClock.reset();
    requestAnimationFrame(ke);
    return;
  }
  if (Ot() && stageReveal && m.phase === "fight") {
    // 慢设备上首帧解码/合成时间不计入战斗；看清新场景再启动计时。
    const old = zt.querySelector(".battle-dissolve");
    stageReveal = Number(getComputedStyle(tt.canvas).opacity) < .5 ||
      !!old && Number(getComputedStyle(old).opacity) > .5;
    fightClock.reset(t);
    requestAnimationFrame(ke);
    return;
  }
  if (Ot()) {
    fightClock.advance(t, (dt) => {
      m.step(dt, ht.read());
      return m.phase === "fight" || m.phase === "collect";
    });
    // 定格波末实战帧。HUD 独立更新磁吸层，不重绘已清场的空地图。
    if (m.phase === "fight") {
      tt.paint(m);
      ue(m);
    } else if (m.phase === "collect") ue(m);
    else H();
  } else fightClock.reset(t);
  requestAnimationFrame(ke);
}
// 主菜单和角色选择不必等待全部行走帧与特效解码。战斗入口才检查准备状态。
const artReady = ye().then(() => { artDecoded = true; });
artReady.catch(() => fullNotice("贴图加载失败了，记得先完整解压压缩包再打开 index.html"));
const firstFloor = floors.load(nextRunMap).catch(() => {});
I("opening", de());
requestAnimationFrame(ke);
Promise.allSettled([artReady, firstFloor]).then(() => {
    if (zt.dataset.screen === "opening") zt.dataset.screen = "home";
    if (!document.getElementById("orient-hint")) {
      const oh = document.createElement("div");
      oh.id = "orient-hint";
      oh.className = "show";
      oh.innerHTML =
        '<span>横过来，视野更宽</span><button class="oh-go" data-action="full">横屏全屏</button><button class="oh-x" aria-label="关闭提示" data-action="hideOrient">✕</button>';
      zt.appendChild(oh);
    }
});;
