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
}
