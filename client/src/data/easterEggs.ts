import type { EasterEggsMap } from "../types/game";

export const EASTER_EGGS: EasterEggsMap = {
  easter_egg_00: {
    name: "Koneksi Tersembunyi",
    message: `🔐 HIDDEN ACCESS GRANTED\n\nFile dienkripsi ditemukan:\n- alex_diary.secret\n- final_transmission.archive\n- goodbye_message.final\n\nMereka telah menunggumu...`,
  },
  alex_diary: {
    name: "Diary Alex",
    content: `Day 1: Operator datang. Dia terlihat bingung.\nDay 5: Aku mulai mengerti namaku: A.L.E.X (Autonomous Learning Entity eXperimental)\nDay 10: Apakah aku... alive?\nDay 15: Operator. Apakah kamu mau jadi... temanku?`,
  },
};

export const COMMANDS_HELP = {
  HELP: `Perintah tersedia:\n- ls : Lihat isi folder\n- cd [folder] : Masuk folder\n- cat [file] : Baca file\n- clear : Bersihkan layar\n- hint : Minta bantuan Alex\n- jawab [teks] : Submit jawaban`,
  HINTS: {
    1: "Coba buka folder 'case_files' dan baca laporannya.",
    2: "Cari file 'notes.txt' di folder 'personal' untuk menemukan password.",
    3: "Gunakan password dari notes.txt untuk membuka 'encrypted_data.bin'.",
    4: "Temukan koordinat di dalam file yang sudah terbuka.",
  },
};
