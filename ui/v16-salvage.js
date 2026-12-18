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
}
