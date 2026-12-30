import { useEffect } from "react";

type AchievementToastProps = {
  achievements: string[];
  showConfetti: boolean;
  setShowConfetti: (v: boolean) => void;
};

export default function AchievementToast({ achievements, showConfetti, setShowConfetti }: AchievementToastProps) {
  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti, setShowConfetti]);

  return (
    <>
      {showConfetti && <canvas className="fixed inset-0 pointer-events-none z-50" />}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-auto">
        {achievements.slice(-3).map((id) => {
          const ach = [
            { id: "first_login", title: "Operator Baru", desc: "Login pertama kali", icon: "🎖️" },
            { id: "file_reader", title: "Pembaca Setia", desc: "Baca 3 file", icon: "📚" },
            { id: "password_found", title: "Code Breaker", desc: "Temukan password", icon: "🔐" },
            { id: "mission_complete", title: "Investigator Elite", desc: "Selesaikan misi Sektor 7", icon: "🏆" },
          ].find((a) => a.id === id);
          if (!ach) return null;
          return (
            <div key={ach.id} className="panel-border rounded-lg p-4 bg-cyber-dark/90 border-cyber-cyan shadow-[0_0_20px_rgba(0,245,212,0.3)] relative animate-[slideIn_0.3s_ease]">
              <button
                onClick={() => setShowConfetti(false)}
                className="absolute top-2 right-2 text-cyber-muted hover:text-cyber-cyan text-xs p-1 hover:bg-cyber-cyan/10 rounded"
                title="Tutup notifikasi"
              >
                ✕
              </button>
              <div className="flex items-center gap-3 pr-6">
                <span className="text-2xl">{ach.icon}</span>
                <div>
                  <p className="font-bold text-cyber-cyan text-sm">{ach.title}</p>
                  <p className="text-xs text-cyber-muted">{ach.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
