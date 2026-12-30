import type { CommandExecutor } from "../types";

export const cloakCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, fx } = ctx;
  const now = Date.now();
  const cooldownUntil = (state as { cloakCooldownUntil?: number }).cloakCooldownUntil ?? 0;
  if (now < cooldownUntil) {
    set.addLog("[SYSTEM] ⏳ cloak on cooldown. Try again later.", "system");
    return;
  }
  const next = Math.max(0, state.traceLevel - 30);
  set.traceLevel(next);
  (state as { cloakCooldownUntil?: number }).cloakCooldownUntil = now + 15000;
  fx.playSound("success");
  set.addLog(`[SYSTEM] 🧥 Cloak activated. Trace reduced to ${next}%.`, "system");
  set.cmd("");
};
