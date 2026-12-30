import type { CommandExecutor } from "../types";

export const scanCommand: CommandExecutor = (ctx, args) => {
  const state = ctx.getState();
  const { set } = ctx;
  const arg = args[0];
  if (!state.unlockedTools.includes("scan")) {
    set.addLog("[ERROR] 'scan' command not unlocked yet.", "system");
    set.cmd("");
    return;
  }
  if (!arg) {
    set.addLog("[ERROR] Usage: scan [filename]", "system");
    set.cmd("");
    return;
  }
  set.addLog(
    `🔍 SCANNING: ${arg}...\n📊 File type: binary\n🔐 Encryption: QUANTUM-LEVEL\n⏱️ Access time: ${Math.random().toFixed(2)}ms`,
    "system",
  );
  set.trust(Math.min(state.trust + 3, 100));
  set.cmd("");
};
