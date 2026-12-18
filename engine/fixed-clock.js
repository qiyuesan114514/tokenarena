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
}
