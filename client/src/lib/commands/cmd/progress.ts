import type { CommandExecutor } from "../types";

export const progressCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, data } = ctx;
  const mission = data.MISSIONS.find((m) => m.id === state.currentMission);
  set.addLog(
    `📊 PROGRESS:\n   Mission ${state.currentMission}: ${mission?.title ?? "Unknown"}\n   Objective: ${mission?.description ?? "-"}\n   Trust: ${state.trust}%`,
    "system",
  );
  set.cmd("");
};
