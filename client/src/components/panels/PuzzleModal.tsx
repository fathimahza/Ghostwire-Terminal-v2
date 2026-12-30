import type { Puzzle } from "@/types/game";

type PuzzleModalProps = {
  puzzle: string;
  answer: string;
  setAnswer: (v: string) => void;
  onSolve: () => void;
  onClose: () => void;
};

export default function PuzzleModal({ puzzle, answer, setAnswer, onSolve, onClose }: PuzzleModalProps) {
  const PUZZLE_LIST: Record<string, { question: string; answer: string; hint: string }> = {
    MORSE_CODE: { question: "Dekripsi morse code: .... . .-.. .-. .... .-.. ...... ....----..", answer: "help help help", hint: "Gunakan morse code decoder." },
    CIPHER_ROT13: { question: "Dekripsi ROT13: NYBCVYRQ_PBQR_DHRFG", answer: "abandoned_code_quest", hint: "ROT13 cipher substitusi sederhana" },
    PATTERN_RECOGNITION: { question: "1, 1, 2, 3, 5, 8, 13, ?", answer: "21", hint: "Fibonacci" },
    FREQUENCY_TUNING: { question: "Frekuensi 7.3 Hz +30%?", answer: "9.49", hint: "7.3 * 1.3" },
  };
  const key = puzzle.toUpperCase().replace(/-/g, "_");
  const pz = PUZZLE_LIST[key];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.toLowerCase() === pz?.answer.toLowerCase()) {
      onSolve();
    } else {
      // wrong handled visually; keep modal open
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="panel-border rounded-2xl p-8 max-w-2xl w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-display text-cyber-cyan text-xl">🧩 PUZZLE CHALLENGE</h2>
          <button onClick={onClose} className="text-cyber-muted hover:text-cyber-cyan">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-cyber-black/50 rounded border border-cyber-cyan/30">
          <p className="text-cyber-white mb-4">{pz?.question || "Loading..."}</p>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Jawaban..."
            className="input-cyber w-full py-2 px-3 rounded"
            autoFocus
          />
          <p className="text-[10px] text-cyber-muted mt-2">💡 {pz?.hint}</p>
        </form>
        <div className="flex gap-3">
          <button className="btn-cyber flex-1 py-2 rounded cursor-pointer active:scale-95 transition-transform" onClick={onSolve}>Submit</button>
          <button className="btn-cyber flex-1 py-2 rounded cursor-pointer active:scale-95 transition-transform" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
