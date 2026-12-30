import type { CommandExecutor } from "../types";

export const catCommand: CommandExecutor = (ctx, args) => {
  const { set, fx } = ctx;
  const arg = args[0];
  if (!arg) {
    set.addLog("[ERROR] Usage: cat [filename]", "system");
    set.cmd("");
    return;
  }
  fx.handleOpenFile(arg);
  set.cmd("");
};
