import type { CommandExecutor } from "../types";

export const decodeCommand: CommandExecutor = (ctx, args) => {
  const { set } = ctx;
  const mode = args[0];
  if (mode === "base64") {
    try {
      set.addLog(`[DECODE] ${atob(args.slice(1).join(" "))}`, "system");
    } catch {
      set.addLog("[ERROR] Invalid base64.", "system");
    }
  } else if (mode === "hex") {
    try {
      const hex = args.slice(1).join("");
      const out = hex.match(/.{1,2}/g)?.map((b) => String.fromCharCode(parseInt(b, 16))).join("") ?? "";
      set.addLog(`[DECODE] ${out}`, "system");
    } catch {
      set.addLog("[ERROR] Invalid hex.", "system");
    }
  } else if (mode === "caesar") {
    const shift = parseInt(args[1], 10);
    const text = args.slice(2).join(" ");
    const out = text.replace(/[a-z]/gi, (c) => {
      const base = c === c.toUpperCase() ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
    });
    set.addLog(`[DECODE] ${out}`, "system");
  } else {
    set.addLog("[ERROR] Usage: decode base64|hex|caesar ...", "system");
  }
  set.cmd("");
};
