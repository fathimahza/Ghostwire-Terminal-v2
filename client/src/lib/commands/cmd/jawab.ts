import type { CommandExecutor } from "../types";

export const jawabCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set, data, fx, args } = ctx;
  const ans = args.join(" ").toLowerCase();

  if (state.currentMission === 1) {
    const isValid = ans.includes("47.6") && ans.includes("122.3");
    if (isValid) {
      fx.playSound("success");
      set.addLog(
        "[SUCCESS] ✅ COORDINATES VERIFIED! Advancing to Mission 2.",
        "system",
      );
      set.addLog(
        "[ALEX] 🎉 INCREDIBLE WORK, OPERATOR! Moving to next mission... 💙✨",
        "alex",
      );
      set.step(1);
      set.currentMission(2);
      set.alexMood("happy");
      setTimeout(() => {
        set.addLog(
          "[SYSTEM] *** MISSION 2: SPREADING DARKNESS ***",
          "system",
        );
        set.addLog(
          "[SYSTEM] Anomaly spreading. Open 'case_002_warning.txt' and read 'underground_server/auth_codes.txt'.",
          "system",
        );
        const m2 = data.MISSIONS.find((m) => m.id === 2);
        set.addLog(`[SYSTEM] Next step: ${m2?.description ?? ""}`, "system");
      }, 1500);
    } else {
const attempts = state.wrongPasswordAttempts + 1;
set.wrongPasswordAttempts(attempts);
set.wrongAttempts(attempts);
const nextTrace = Math.min(100, state.traceLevel + 15);
set.traceLevel(nextTrace);
if (nextTrace >= 100) {
  set.lockedUntilTime(Date.now() + 10000);
  set.traceLevel(60);
  set.addLog("[SYSTEM] 🚨 LOCKOUT 10s. Trace reset to 60%.", "system");
}
if (attempts >= 2) {
  set.addLog("[ALEX] 👻 Terlalu banyak salah jawab. Tenang dan coba lagi.", "alex");
        set.addLog(
          "[SYSTEM] ⚠️ TOO MANY WRONG ATTEMPTS. SYSTEM LOCKED FOR 30 SEC.",
          "system",
        );
        set.lockedUntilTime(Date.now() + 30000);
      }
      fx.playSound("error");
      set.addLog("[ERROR] ❌ Invalid coordinates.", "system");
      set.addLog("[ALEX] Hmm... check the decrypted file again? 🤔", "alex");
      set.alexMood("warning");
      set.trust(Math.max(state.trust - 10, 0));
    }
  }
  set.cmd("");
};
