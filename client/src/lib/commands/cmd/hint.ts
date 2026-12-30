import type { CommandExecutor } from "../types";

const HINTS: Record<number, string[]> = {
  1: [
    "Coba cari file laporan di case_files.",
    "Password ada di personal/notes.txt.",
    "Gunakan password untuk membuka encrypted_data.bin, lalu jawab koordinat.",
  ],
  2: [
    "Baca case_002_warning.txt dulu.",
    "Cek underground_server/auth_codes.txt.",
    "Jalankan puzzle morse_code untuk lanjut.",
  ],
  3: [
    "Baca briefing akhir.",
    "Pilih isolate/merge/negotiate.",
    "Gunakan jawab atau pilihan sesuai keputusanmu.",
  ],
};

export const hintCommand: CommandExecutor = (ctx) => {
  const state = ctx.getState();
  const { set } = ctx;
  const mission = state.currentMission;
  const level = Math.min((state.hintsUsed ?? 0) + 1, 3);
  const hints = HINTS[mission] ?? ["Gunakan 'help' atau 'progress'."];
  const text = hints[level - 1] ?? hints[hints.length - 1];
  set.hintsUsed((state.hintsUsed ?? 0) + 1);
  set.addLog(`[ALEX] 💡 (Level ${level}) ${text}`, "alex");
  set.cmd("");
};
