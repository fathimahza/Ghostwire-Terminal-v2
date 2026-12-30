import type { CommandExecutor } from "../types";

export const restartCommand: CommandExecutor = (ctx) => {
  const { set, fx } = ctx;
  set.resumeAvailable(false);
  fx.startIntro();
  set.cmd("");
};
