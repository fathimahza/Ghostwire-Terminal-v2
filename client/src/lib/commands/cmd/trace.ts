import type { CommandExecutor } from "../types";

export const traceCommand: CommandExecutor = (ctx, args) => {
  const state = ctx.getState();
  const { set } = ctx;
  const arg = args[0];
  if (!state.unlockedTools.includes("trace")) {
    set.addLog("[ERROR] 'trace' command not unlocked yet.", "system");
    set.cmd("");
    return;
  }
  if (!arg) {
    set.addLog("[ERROR] Usage: trace [target]", "system");
    set.cmd("");
    return;
  }
  set.addLog(
    `📡 TRACING: ${arg}...\n📍 Location: Sector 7.${Math.floor(Math.random() * 10)}\n🔗 Signal strength: ${Math.floor(Math.random() * 100)}%\n⚠️ WARNING: Entity is aware of trace!`,
    "system",
  );
  set.alexMood("warning");
  set.trust(Math.max(state.trust - 5, 0));
  set.cmd("");
};
