import type { CommandExecutor } from "../types";

export const puzzleCommand: CommandExecutor = (ctx, args) => {
  const { set, data } = ctx;
  const arg = args[0];
  if (!arg) {
    set.addLog(
      "Puzzle types: morse_code, cipher_rot13, pattern_recognition, frequency_tuning",
      "system",
    );
    set.cmd("");
    return;
  }
  const puzzle =
    data.PUZZLES[arg.toUpperCase().replace(/-/g, "_") as keyof typeof data.PUZZLES];
  if (!puzzle) {
    set.addLog(`[ERROR] Puzzle '${arg}' not found.`, "system");
    set.cmd("");
    return;
  }
  set.currentPuzzle(arg);
  set.showPuzzleGame(true);
  set.addLog(`🧩 PUZZLE: ${puzzle.question}\n💡 Hint: ${puzzle.hint}`, "system");
  set.cmd("");
};
