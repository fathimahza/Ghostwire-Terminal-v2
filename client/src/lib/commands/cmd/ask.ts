import type { CommandExecutor } from "../types";

export const askCommand: CommandExecutor = async (ctx, args) => {
  const { set, fx } = ctx;
  const question = args.join(" ");
  if (!question) {
    set.addLog("[SYSTEM] Usage: ask [pertanyaan]", "system");
    set.cmd("");
    return;
  }
  await fx.runAlex(question);
  set.cmd("");
};
