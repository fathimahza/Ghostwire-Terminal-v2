import type { CommandExecutor } from "../types";

export const cdCommand: CommandExecutor = (ctx, args) => {
  const state = ctx.getState();
  const { set, data } = ctx;
  const arg = args[0];

  if (arg === "..") {
    set.currentPath(state.currentPath.slice(0, -1));
    set.addLog("[SYSTEM] Navigated up.", "system");
    set.cmd("");
    return;
  }

  if (arg) {
    if (data.FILES[arg]) {
      set.currentPath([...state.currentPath, arg]);
      set.addLog(`[SYSTEM] Entered: ${arg}`, "system");
    } else {
      set.addLog(`[ERROR] Directory '${arg}' not found.`, "system");
    }
  }
  set.cmd("");
};
