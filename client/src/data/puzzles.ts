import type { PuzzlesMap } from "../types/game";

export const PUZZLES: PuzzlesMap = {
  MORSE_CODE: {
    question:
      "Dekripsi morse code ini: .... . .-.. .-. .... .-.. ...... ....----..",
    answer: "help help help",
    hint: "Gunakan morse code decoder. Kata pertama adalah greetings.",
  },
  CIPHER_ROT13: {
    question: "Dekripsi ROT13: NYBCVYRQ_PBQR_DHRFG",
    answer: "abandoned_code_quest",
    hint: "ROT13 adalah cipher substitusi sederhana",
  },
  PATTERN_RECOGNITION: {
    question: "Urutan berikutnya: 1, 1, 2, 3, 5, 8, 13, ?",
    answer: "21",
    hint: "Fibonacci sequence",
  },
  FREQUENCY_TUNING: {
    question:
      "Frekuensi anomali: 7.3 Hz (setiap 7 jam). Prediksi crash time jika +30%?",
    answer: "9.49",
    hint: "Kalkulasi: 7.3 * 1.3",
  },
};
