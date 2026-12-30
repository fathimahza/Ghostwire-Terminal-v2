import type { Message } from "@/types/game";

type IntroPageProps = {
  step: number;
  story: Array<{ step: number; text: string; emoji: string; delay: number }>;
  setStep: (v: number) => void;
  onSkip: () => void;
  onSkipScene: () => void;
};

export default function IntroPage({ step, story, setStep, onSkip, onSkipScene }: IntroPageProps) {
  const scene = story.find((s) => s.step === step);
  const progress = (((step as number) + 1) / story.length) * 100;
  return (
    <div className="min-h-screen bg-cyber-black text-cyber-white font-mono relative overflow-hidden flex items-center justify-center p-4">
      <div className="scanline"></div>
      <div className="vignette"></div>
      <div className="relative z-30 max-w-2xl w-full text-center">
        <div className="text-6xl mb-6 animate-pulse ghost-float">
          {scene?.emoji || "👻"}
        </div>
        <div className="panel-border rounded-2xl p-8 mb-8 animate-fadeIn">
          <p className="text-xl leading-relaxed text-cyber-cyan">{scene?.text}</p>
        </div>
        <div className="w-full max-w-md mx-auto mb-4">
          <div className="h-1 bg-cyber-dark rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-cyber-muted mt-2 text-center">
            Scene {step + 1} dari {story.length}
          </p>
        </div>
        <div className="flex gap-3 justify-center mb-2">
          <button className="btn-cyber px-6 py-2 rounded-lg text-sm cursor-pointer animate-pulse" onClick={onSkip}>
            ⏭ Lewati Intro
          </button>
          <button className="btn-cyber px-6 py-2 rounded-lg text-sm cursor-pointer opacity-70" onClick={onSkipScene} title="Langsung ke scene terakhir">
            ⏩ Skip Scene
          </button>
        </div>
        <p className="text-xs text-cyber-muted">
          Tekan <kbd className="px-2 py-1 bg-cyber-dark rounded border border-cyber-cyan/30">ESC</kbd>{" "}
          untuk skip • Tekan{" "}
          <kbd className="px-2 py-1 bg-cyber-dark rounded border border-cyber-cyan/30">Space</kbd>{" "}
          untuk lanjut
        </p>
      </div>
    </div>
  );
}
