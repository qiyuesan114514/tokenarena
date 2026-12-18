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
}
