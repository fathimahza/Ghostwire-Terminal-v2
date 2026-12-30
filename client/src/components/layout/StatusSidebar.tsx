type StatusSidebarProps = {
  users: Array<{ username: string }>;
  mission: number;
  trust: number;
  missionTitle: string;
};

export default function StatusSidebar({ users, mission, trust, missionTitle }: StatusSidebarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-[10px] text-cyber-muted mb-2">
        <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full" />
        <span>🌐 {users.length} operators online</span>
      </div>
      <div className="panel-border p-3">
        <h3 className="text-cyber-cyan text-xs mb-2 flex items-center gap-2">🎯 Mission {mission}</h3>
        <p className="text-[10px] text-cyber-white">{missionTitle}</p>
        <div className="mt-2 h-1.5 bg-cyber-black rounded-full overflow-hidden border border-cyber-cyan/20">
          <div className="h-full bg-gradient-to-r from-cyber-error via-cyber-purple to-cyber-cyan transition-all duration-500" style={{ width: `${trust}%` }} />
        </div>
        <p className="text-[10px] text-cyber-muted mt-1">Trust: {trust}%</p>
      </div>
    </div>
  );
}
