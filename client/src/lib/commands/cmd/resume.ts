import type { CommandExecutor } from "../types";

export const resumeCommand: CommandExecutor = async (ctx) => {
  const state = ctx.getState();
  const { set, fx } = ctx;
  if (state.pendingSavedState) {
    fx.resumeSavedState();
    set.cmd("");
    return;
  }
  const restored = await fx.fetchSavedState();
  if (restored) {
    set.pendingSavedState(restored);
    set.resumeAvailable(true);
    fx.resumeSavedState();
  } else {
    set.addLog(
      "[SYSTEM] Tidak ada sesi tersimpan. Ketik 'restart' untuk mulai baru.",
      "system",
    );
  }
  set.cmd("");
};
