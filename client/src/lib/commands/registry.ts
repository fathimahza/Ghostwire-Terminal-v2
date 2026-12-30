import type { CommandCtx, CommandExecutor } from "./types";
import { helpCommand } from "./cmd/help";
import { clearCommand } from "./cmd/clear";
import { lsCommand } from "./cmd/ls";
import { cdCommand } from "./cmd/cd";
import { catCommand } from "./cmd/cat";
import { hintCommand } from "./cmd/hint";
import { progressCommand } from "./cmd/progress";
import { resumeCommand } from "./cmd/resume";
import { restartCommand } from "./cmd/restart";
import { askCommand } from "./cmd/ask";
import { puzzleCommand } from "./cmd/puzzle";
import { scanCommand } from "./cmd/scan";
import { traceCommand } from "./cmd/trace";
import { easterEggCommand } from "./cmd/easter";
import { choiceCommand } from "./cmd/choice";
import { jawabCommand } from "./cmd/jawab";
import { cloakCommand } from "./cmd/cloak";
import { decodeCommand } from "./cmd/decode";

export const defaultCommand: CommandExecutor = async (ctx) => {
  const { set, fx } = ctx;
  await fx.runAlex(ctx.input);
  set.cmd("");
};

export function buildCommands(ctx: CommandCtx): Map<string, CommandExecutor> {
  const map = new Map<string, CommandExecutor>();
  const reg = (name: string, exec: CommandExecutor) => map.set(name, exec);

  reg("help", helpCommand);
  reg("tutorial", helpCommand);
  reg("panduan", helpCommand);
  reg("cara", helpCommand);
  reg("guide", helpCommand);
  reg("clear", clearCommand);
  reg("ls", lsCommand);
  reg("dir", lsCommand);
  reg("cd", cdCommand);
  reg("cat", catCommand);
  reg("type", catCommand);
  reg("hint", hintCommand);
  reg("progress", progressCommand);
  reg("resume", resumeCommand);
  reg("restart", restartCommand);
  reg("start", restartCommand);
  reg("ask", askCommand);
  reg("ai", askCommand);
  reg("chat", askCommand);
  reg("puzzle", puzzleCommand);
  reg("scan", scanCommand);
  reg("trace", traceCommand);
  reg("easter_egg_00", easterEggCommand);
  reg("isolate", choiceCommand);
  reg("merge", choiceCommand);
  reg("negotiate", choiceCommand);
reg("jawab", jawabCommand);
reg("submit", jawabCommand);
reg("cloak", cloakCommand);
reg("purge", cloakCommand);
reg("decode", decodeCommand);

  return map;
}
