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
}
