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
}
