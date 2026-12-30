import { MISSIONS } from "@/data/missions";

type MissionTrackerProps = {
  currentMission: number;
  step: number;
};

export default function MissionTracker({ currentMission, step }: MissionTrackerProps) {
  const mission = MISSIONS.find((m) => m.id === currentMission);
  const objective = (() => {
    switch (currentMission) {
      case 1:
        if (step === 1) return "Open 'case_001_report.txt' to start the investigation.";
        if (step === 2) return "Find the password inside 'personal/notes.txt'.";
        if (step === 3) return "Decrypt 'encrypted_data.bin' and submit coordinates with 'jawab [koordinat]'.";
        if (step === 4) return "Submit the decrypted coordinates with 'jawab [koordinat]'.";
        return mission?.description ?? "-";
      case 2:
        return "Open 'case_002_warning.txt', read 'underground_server/auth_codes.txt', then type 'puzzle morse_code'.";
      case 3:
        return "Read the final briefing and choose Alex's fate with 'isolate', 'merge', or 'negotiate'.";
      default:
        return "Use 'help', 'hint', or 'progress' to see the next step.";
    }
  })();

  return (
    <div className="px-4 py-3 bg-cyber-dark/60 border-b border-cyber-cyan/20 relative z-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[11px] text-cyber-muted uppercase tracking-[0.2em] mb-1">NEXT ACTION</p>
          <p className="text-sm text-cyber-white">{objective}</p>
        </div>
        <div className="text-[11px] text-cyber-purple">Tip: ketik 'hint' atau 'progress' untuk panduan lebih.</div>
      </div>
    </div>
  );
}
