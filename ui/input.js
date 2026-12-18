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
}
