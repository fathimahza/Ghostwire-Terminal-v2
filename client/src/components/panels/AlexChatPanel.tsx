import type { AlexMood, Message } from "@/types/game";

type AlexChatPanelProps = {
  focusedPanel: "left" | "center" | "right" | null;
  setFocusedPanel: (v: "left" | "center" | "right" | null) => void;
  alexMood: AlexMood;
  getAlexEmoji: (mood: AlexMood) => string;
  logs: Message[];
  unlockedTools: string[];
  currentMission: number;
  step: number;
  showNewPlayerTips: boolean;
  setShowNewPlayerTips: (v: boolean) => void;
  onQuickCommand: (c: string) => void;
  aiLoading: boolean;
};

export default function AlexChatPanel({
  focusedPanel,
  setFocusedPanel,
  alexMood,
  getAlexEmoji,
  logs,
  unlockedTools,
  currentMission,
  step,
  showNewPlayerTips,
  setShowNewPlayerTips,
  onQuickCommand,
  aiLoading,
}: AlexChatPanelProps) {
  const alexLogs = logs.filter((l) => l.sender === "alex");

  return (
    <aside
      className={`panel-border p-4 flex flex-col transition-all duration-300 ease-out overflow-hidden pointer-events-auto ${
        focusedPanel === "right"
          ? "basis-[70%] border-cyber-purple shadow-[0_0_15px_rgba(157,78,221,0.3)]"
          : focusedPanel
            ? "basis-[15%] opacity-60"
            : "w-80 flex-shrink-0"
      }`}
    >
      <div
        className="flex justify-between items-center mb-4 cursor-pointer select-none"
        onDoubleClick={() => setFocusedPanel(focusedPanel === "right" ? null : "right")}
      >
        <h2 className="font-display text-cyber-purple flex items-center gap-2 text-sm">
          <div
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
              alexMood === "happy"
                ? "border-cyber-cyan shadow-[0_0_10px_#00f5d4]"
                : alexMood === "warning"
                  ? "border-cyber-error shadow-[0_0_10px_#ff4d6a]"
                  : "border-cyber-purple shadow-[0_0_10px_#9d4edd]"}
            `}
          >
            <span className="text-lg ghost-float">{getAlexEmoji(alexMood)}</span>
          </div>{" "}
          ALEX
        </h2>
        <button
          className="text-xs text-cyber-muted hover:text-cyber-cyan transition cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setFocusedPanel(focusedPanel === "right" ? null : "right");
          }}
        >
          {focusedPanel === "right" ? "🔽" : "⤢"}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto mb-4 space-y-2 pr-2 min-h-0">
        {alexLogs.slice(-10).map((msg) => (
          <div key={msg.id} className="chat-bubble text-[11px] break-words max-w-full animate-fadeIn">
            {msg.text}
          </div>
        ))}
        {alexLogs.length === 0 && (
          <div className="text-center py-8 text-cyber-muted">
            <p className="text-3xl mb-1">👋</p>
            <p className="text-[10px]">Alex waiting...</p>
          </div>
        )}
      </div>
      <div className="space-y-1.5">
        <p className="text-[9px] text-cyber-muted mb-1">⚡ QUICK:</p>
        <div className="grid grid-cols-2 gap-1.5">
          <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("hint")}>💡 Hint</button>
          <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("progress")}>📊 Progress</button>
          <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("guide")}>📖 Panduan</button>
          <button className="btn-cyber text-[9px] py-1.5 rounded col-span-2 cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("tutorial")}>🎓 Tutorial</button>
        </div>
      </div>
      {showNewPlayerTips ? (
        <div className="mt-4 p-4 bg-cyber-dark/70 border border-cyber-cyan/20 rounded-2xl space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-cyber-muted mb-1">New Player Guide</p>
              <p className="text-[11px] text-cyber-white">Mulai dari langkah mudah ini supaya nggak bingung.</p>
            </div>
            <button className="text-[10px] text-cyber-muted hover:text-cyber-cyan" onClick={() => setShowNewPlayerTips(false)}>Hide</button>
          </div>
          <ol className="list-decimal list-inside text-[11px] text-cyber-muted space-y-1">
            <li>Klik folder <span className="text-cyber-white">case_files</span></li>
            <li>Baca <span className="text-cyber-white">case_001_report.txt</span></li>
            <li>Buka <span className="text-cyber-white">personal/notes.txt</span></li>
            <li>Decrypt <span className="text-cyber-white">encrypted_data.bin</span></li>
          </ol>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("ls")}>ls</button>
            <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("cat case_001_report.txt")}>cat report</button>
            <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("hint")}>hint</button>
            <button className="btn-cyber text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => onQuickCommand("guide")}>guide</button>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <button className="btn-cyber w-full text-[9px] py-1.5 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => setShowNewPlayerTips(true)}>Show New Player Guide</button>
        </div>
      )}
      <div className="mt-4 pt-3 border-t border-cyber-purple/30">
        <div className="flex justify-between text-[9px] mb-1">
          <span className="text-cyber-muted">Trust</span>
          <span className="text-cyber-cyan">{Math.min(step * 20, 100)}%</span>
        </div>
        <div className="h-1.5 bg-cyber-black rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyber-purple to-cyber-cyan transition-all duration-500" style={{ width: `${Math.min(step * 20, 100)}%` }} />
        </div>
      </div>
      {aiLoading && (
        <div className="mt-3 text-[10px] text-cyber-cyan animate-pulse">Alex sedang mengetik...</div>
      )}
    </aside>
  );
}
