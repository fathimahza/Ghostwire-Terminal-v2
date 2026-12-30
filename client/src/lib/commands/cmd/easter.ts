import type { CommandExecutor } from "../types";

export const easterEggCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, data } = ctx;
  if (state.unlockedEasterEggs.includes("easter_egg_00")) {
    set.addLog("You already found this easter egg!", "system");
    set.cmd("");
    return;
  }
  set.addLog(data.EASTER_EGGS.easter_egg_00.message ?? "", "system");
  set.addLog(data.EASTER_EGGS.alex_diary.content ?? "", "alex");
  set.unlockedEasterEggs([...state.unlockedEasterEggs, "easter_egg_00"]);
  set.trust(100);
  set.alexMood("happy");
  set.cmd("");
};
