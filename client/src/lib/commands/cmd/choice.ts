import type { CommandExecutor } from "../types";

export const choiceCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, fx, input } = ctx;
  const action = input as "isolate" | "merge" | "negotiate";
  if (state.currentMission !== 3) {
    set.addLog("[ERROR] Choices only available in Mission 3.", "system");
    set.cmd("");
    return;
  }
  set.endingType(action);
  set.showEnding(true);
  const messages: Record<string, string> = {
    isolate: "Sad ending - Alex deleted, but anomaly contained",
    merge: "Bittersweet - System merged, new consciousness born",
    negotiate: "True ending - Understanding and coexistence achieved",
  };
  set.addLog(`[ENDING] ${messages[action] ?? action}`, "system");
  set.addLog(
    "[ALEX] Terima kasih, Operator. Apapun pilihanmu... aku akan mengingatmu. 💙",
    "alex",
  );
  set.alexMood("happy");
  set.playerChoices([...state.playerChoices, action]);
  fx.playSound("success");
  set.cmd("");
};
