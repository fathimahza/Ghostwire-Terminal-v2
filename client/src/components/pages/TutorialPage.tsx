import type { SaveState } from "@/types/game";

type TutorialPageProps = {
  step: number;
  setStep: (v: number) => void;
  steps: Array<{ step: number; title: string; text: string; visual: string }>;
  resumeAvailable: boolean;
  pendingSavedState: SaveState | null;
  onResume: () => void;
  onStart: () => void;
};

export default function TutorialPage({
  step,
  setStep,
  steps,
  resumeAvailable,
  pendingSavedState,
  onResume,
  onStart,
}: TutorialPageProps) {
  const t = steps.find((s) => s.step === step);
  return (
    <div className="min-h-screen bg-cyber-black text-cyber-white font-mono relative overflow-hidden">
      <div className="scanline"></div>
      <div className="vignette"></div>
      <div className="relative z-30 min-h-screen flex flex-col items-center justify-center p-4">
        <div className="panel-border rounded-2xl p-8 max-w-2xl w-full animate-fadeIn">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-cyber-cyan/30">
            <h2 className="font-display text-2xl font-bold text-cyber-cyan text-glow">
              🎓 OPERATOR BRIEFING
            </h2>
            <span className="text-cyber-purple text-sm">Step {step}/8</span>
          </div>
          <div className="mb-6 min-h-[120px] flex flex-col justify-center">
            <h3 className="font-display text-xl text-cyber-cyan mb-3">{t?.title}</h3>
            <p className="text-cyber-white text-lg leading-relaxed">{t?.text}</p>
          </div>
          {step <= 8 && (
            <div className="mb-6 p-4 bg-cyber-dark/50 rounded-lg border border-cyber-cyan/30">
              <p className="text-sm text-cyber-muted mb-2">💡 Visual Guide:</p>
              <p className="text-cyber-cyan font-mono text-sm">{t?.visual}</p>
            </div>
          )}
          {step === 8 && (
            <div className="mb-6 p-4 panel-border rounded-lg">
              <h4 className="font-bold text-cyber-cyan mb-3">📚 Istilah Penting</h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-cyber-muted">
                <div><span className="text-cyber-white">Terminal:</span> Kotak hitam untuk ketik perintah</div>
                <div><span className="text-cyber-white">Command:</span> Perintah seperti 'ls', 'cat', 'help'</div>
                <div><span className="text-cyber-white">Enter:</span> Tombol untuk eksekusi perintah</div>
                <div><span className="text-cyber-white">Panel:</span> Bagian layar (kiri/tengah/kanan)</div>
              </div>
            </div>
          )}
          <div className="flex justify-between items-center">
            <button
              className="btn-cyber px-6 py-2 rounded-lg disabled:opacity-50 cursor-pointer active:scale-95 transition-transform"
              disabled={step === 1}
              onClick={() => setStep(Math.max(1, step - 1))}
            >
              ◀ Back
            </button>
            <div className="flex gap-2">
              {steps.map((s) => (
                <div
                  key={s.step}
                  className={`w-3 h-3 rounded-full transition-all ${step === s.step ? "bg-cyber-cyan scale-125" : "bg-cyber-purple/50"}`}
                />
              ))}
            </div>
            {step < 8 ? (
              <button className="btn-cyber px-6 py-2 rounded-lg cursor-pointer active:scale-95 transition-transform" onClick={() => setStep(Math.min(8, step + 1))}>
                Next ▶
              </button>
            ) : resumeAvailable ? (
              <div className="flex gap-3">
                <button className="btn-cyber px-6 py-3 rounded-lg font-bold text-glow-ultra animate-pulse cursor-pointer active:scale-95 transition-transform" onClick={onResume}>
                  ▶ Resume Sesi Sebelumnya
                </button>
                <button className="btn-cyber px-6 py-3 rounded-lg cursor-pointer active:scale-95 transition-transform" onClick={onStart}>
                  🚀 Mulai Baru
                </button>
              </div>
            ) : (
              <button className="btn-cyber px-8 py-3 rounded-lg font-bold text-glow-ultra animate-pulse cursor-pointer active:scale-95 transition-transform" onClick={onStart}>
                🚀 BEGIN MISSION
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
