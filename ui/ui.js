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
  (s.href = e.src), (s.download = `Token大作战v20.6-战报-${t.tokens}Token.png`), document.body.appendChild(s);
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
      <h1 aria-label="Token 大作战 v20.6"><span class="cover-title-1"><b>Token</b></span><span class="cover-title-2">大作战<em class="cover-ver">v20.6</em></span></h1>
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
    <img id="report-card" alt="Token 大作战 v20.6 · 本局战报" width="720" height="960">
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
});
