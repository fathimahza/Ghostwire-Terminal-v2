import type { CommandExecutor } from "../types";

export const lsCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, data } = ctx;
  const files = data.FILES;
  const dir =
    state.currentPath.length === 0
      ? files
      : ((files[state.currentPath[0]] as { content: Record<string, unknown> } | undefined)
          ?.content ?? {});
  const lines = Object.entries(dir).map(
    ([k, v]) =>
      `${(v as { type: string; locked?: boolean }).type === "folder" ? "📁" : "📄"} ${k}${(v as { locked?: boolean }).locked ? " 🔒" : ""}`,
  );
  set.addLog(lines.join("\n") || "[EMPTY]", "system");
  set.cmd("");
};
