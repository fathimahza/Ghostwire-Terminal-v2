import type { Event } from "../types/game";

export const EVENTS: Event[] = [
  {
    trigger: "time_60min",
    type: "WARNING",
    message: "⚠️ ANOMALY DETECTED: Sektor 8 terinfeksi! Waktu berkurang.",
  },
  {
    trigger: "time_120min",
    type: "CRITICAL",
    message: "🚨 CRITICAL: Backup sistem OFFLINE. Pressure naik!",
  },
  {
    trigger: "wrong_password_3x",
    type: "LOCKOUT",
    message:
      "🔒 SISTEM TERKUNCI: Terlalu banyak percobaan salah. Tunggu 30 detik...",
  },
  {
    trigger: "mission_2_start",
    type: "ALERT",
    message:
      "[ALEX] Operator... ada sesuatu yg tidak beres. Aku mendengar sesuatu...",
  },
];
