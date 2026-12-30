type HUDHeaderProps = {
  user: { id: string; name: string };
  mission: number;
  trust: number;
  onLogout: () => void;
};

export default function HUDHeader({ user, mission, trust, onLogout }: HUDHeaderProps) {
  return (
    <header className="header-cyber px-4 py-3 flex justify-between items-center relative z-10">
      <div className="flex items-center gap-4">
        <h1 className="font-display text-xl font-bold text-cyber-cyan text-glow">
          GHOSTWIRE
        </h1>
        <span className="text-xs text-cyber-muted">|</span>
        <span className="text-sm text-cyber-purple">👤 {user.name}</span>
      </div>
      <div className="flex items-center gap-4 text-xs">
        <span className="text-cyber-cyan">🎯 MISSION {mission}</span>
        <span className="text-cyber-muted">•</span>
        <span className="text-cyber-purple">💙 Trust: {trust}%</span>
        <button className="text-cyber-purple hover:text-cyber-cyan transition cursor-pointer" onClick={onLogout}>
          🔓 Logout
        </button>
      </div>
    </header>
  );
}
