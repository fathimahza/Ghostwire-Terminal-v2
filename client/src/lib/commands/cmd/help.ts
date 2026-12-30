import type { CommandExecutor } from "../types";

export const helpCommand: CommandExecutor = (ctx) => {
  const { set } = ctx;
  set.addLog(
    `╔═══════════════════════════════════════════════╗
║   📖 PANDUAN LENGKAP GHOSTWIRE         ║
╠═══════════════════════════════════════════════╣
║                                        ║
║ 🖱️ KONTROL MOUSE:                      ║
║ • Klik folder/file di panel kiri       ║
║ • Klik tombol di panel Alex            ║
║                                        ║
║ ⌨️ KONTROL KEYBOARD:                   ║
║ • Enter : Eksekusi perintah            ║
║ • ↑/↓   : Riwayat perintah             ║
║ • Tab   : Auto-complete nama file      ║
║ • ESC   : Kembali / Skip intro         ║
║                                        ║
║ 📁 PERINTAH PENTING:                   ║
║ • ls          : Lihat isi folder       ║
║ • cd [nama]   : Masuk folder           ║
║ • cat [file]  : Baca file              ║
║ • help        : Lihat semua perintah   ║
║ • hint        : Minta petunjuk Alex    ║
║ • jawab [x]   : Submit jawaban         ║
║ • guide       : Tampilkan panduan ini  ║
║                                        ║
║ 💡 TIPS PEMULA:                        ║
║ 1. Mulai dari folder 'case_files'      ║
║ 2. Baca semua file, catat petunjuk     ║
║ 3. Password ada di 'personal/notes.txt'║
║ 4. Decrypt file 'encrypted_data.bin'   ║
║ 5. Bingung? Ketik 'hint' atau chat Alex║
║                                        ║
╚══════════════════════════════════════════╝`,
    "system",
  );
  set.addLog(
    "[SYSTEM] ⚠️ Alex adalah asisten dalam game ini, bukan koneksi langsung ke model AI.",
    "system",
  );
  set.cmd("");
};
