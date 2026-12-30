import type { CommandExecutor } from "../types";

export const clearCommand: CommandExecutor = (ctx) => {
  const { set } = ctx;
  set.logs([]);
  set.addLog("[SYSTEM] Screen cleared.", "system");
  set.cmd("");
};
