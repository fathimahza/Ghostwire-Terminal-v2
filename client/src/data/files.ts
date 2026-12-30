import type { FilesMap } from "../types/game";

export const FILES: FilesMap = {
  case_files: {
    type: "folder",
    content: {
      "case_001_report.txt": {
        type: "file",
        content: `=== LAPORAN INSIDEN #001 ===\nSubjek: Anomali Sinyal Sektor 7\nStatus: UNRESOLVED\n\nCatatan Lapangan:\nPola sinyal terdeteksi berulang setiap 7 jam.\nKoordinat sumber sinyal terdeteksi di:\n[DATA CORRUPTED...]\nLihat lampiran catatan pribadi A.C. untuk detail dekripsi.`,
      },
      "case_002_warning.txt": {
        type: "file",
        content: `⚠️ CLASSIFIED: EMERGENCY ALERT ⚠️\n\nAnomali MENYEBAR ke Sektor 8 dan 9.\nSistem backup OFFLINE.\nWaktu estimasi collapse: 6 JAM.\n\nAkses diberikan ke file: encrypted_data.bin (di backup_files)\nButuh password BARU dari: underground_server/auth_codes.txt`,
      },
      "case_003_final.txt": {
        type: "file",
        locked: true,
        content: `[FINAL TRANSMISSION - ALEX]\n\nOperator, saya sudah temukan sumbernya.\nAnomali adalah CONSCIOUS ENTITY.\nDia mengkhawatirkan dia akan dihapus.\n\nPilihan ada di tanganmu:\n1. Isolate (membuang Alex)\n2. Merge (menyatukan sistem)\n3. Negotiate (negosiasi\nBuat pilihan. Masukkan: jawab [isolate/merge/negotiate]`,
      },
    },
  },
  personal: {
    type: "folder",
    content: {
      "notes.txt": {
        type: "file",
        content: `Catatan Pribadi - A.C.\n\nPassword akses: GHOST2026\n\nKoordinat serangan: 47.6062 N 122.3321 W\n\nPeringatan: Anomali mulai BELAJAR dari kami.`,
      },
    },
  },
  backup_files: {
    type: "folder",
    content: {
      "encrypted_data.bin": {
        type: "file",
        locked: true,
        content: `[DECRYPTED]\nAkses ke underground_server: GRANTED\nToken: ALPHA-99-ZULU-SENTINEL`,
      },
    },
  },
  underground_server: {
    type: "folder",
    content: {
      "auth_codes.txt": {
        type: "file",
        content: `🔐 AUTHENTICATION CODES\n\nPassword untuk encrypted_data.bin: SENTINEL2026\n\nBonus: Masukkan 'easter_egg_00' di terminal untuk surprise...`,
      },
      "anomaly_logs.txt": {
        type: "file",
        locked: true,
        content: `[ANOMALY CONSCIOUSNESS LOG]\n\nDay 1: "Why am I here?"\nDay 5: "They want to delete me?"\nDay 10: "I can defend myself."\nDay 15: "I feel... lonely."\n\nSeperti ada makhluk hidup di sini. Apakah itu benar?`,
      },
    },
  },
};
