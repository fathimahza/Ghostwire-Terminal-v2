import { useCallback, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/types/game";
import ParticleCanvas from "@/components/effects/ParticleCanvas";

type LoginPageProps = {
  login: (username: string, password: string) => Promise<{ id: string; username: string }>;
  register: (username: string, email: string, password: string) => Promise<{ id: string; username: string }>;
  loading: boolean;
  error: string | null;
  onSuccess: (user: User) => void;
};
export default function LoginPage({ login, register, loading, error, onSuccess }: LoginPageProps) {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    try {
      if (authMode === "signup") {
        if (!email || !password || !displayName) {
          setMessage("Lengkapi email, password, dan nama operator.");
          return;
        }
        const data = await register(displayName, email, password);
        onSuccess({ id: data.id, name: data.username });
        return;
      }
      if (!email || !password) {
        setMessage("Isi email dan password untuk masuk.");
        return;
      }
      const data = await login(email, password);
      onSuccess({ id: data.id, name: data.username });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Gagal memproses autentikasi.");
    }
  }, [authMode, login, register, email, password, displayName, onSuccess]);

  return (
      <div className="min-h-screen bg-cyber-black text-cyber-white font-mono relative overflow-hidden">
        <ParticleCanvas />
        <div className="scanline"></div>
        <div className="vignette"></div>
      <div className="relative z-30 min-h-screen flex items-center justify-center p-4">
        <div className="panel-border rounded-2xl p-8 max-w-md w-full text-center animate-fadeIn">
          <div className="mb-6">
            <h1 className="font-display text-5xl font-black mb-2 text-white text-glow-ultra animate-pulse-slow">
              GHOSTWIRE
            </h1>
            <p className="text-cyber-purple text-sm tracking-[0.3em]">TERMINAL v2.0</p>
          </div>
          <div className="mb-8 text-left">
            <p className="text-cyber-muted mb-4 text-sm">
              Masuk atau daftar. Untuk daftar, verifikasi email sebelum masuk.
            </p>
            <div className="flex gap-2 justify-center mb-4">
              <button
                className={`btn-cyber px-4 py-2 rounded-lg text-sm ${authMode === "login" ? "bg-cyber-cyan text-black" : "bg-cyber-dark/60"}`}
                onClick={() => setAuthMode("login")}
              >
                Sign In
              </button>
              <button
                className={`btn-cyber px-4 py-2 rounded-lg text-sm ${authMode === "signup" ? "bg-cyber-cyan text-black" : "bg-cyber-dark/60"}`}
                onClick={() => setAuthMode("signup")}
              >
                Sign Up
              </button>
            </div>
            {authMode === "signup" && (
              <>
                <input
                  className="input-cyber w-full rounded-lg mb-4 py-3 px-4 text-lg"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Nama Operator"
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  autoFocus
                />
              </>
            )}
            <input
              className="input-cyber w-full rounded-lg mb-4 py-3 px-4 text-lg"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@domain.com"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <input
              className="input-cyber w-full rounded-lg mb-4 py-3 px-4 text-lg"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
            {message && <p className="text-green-400 text-sm mb-3">{message}</p>}
            <button
              className="btn-cyber w-full rounded-lg py-3 text-lg font-bold tracking-wide cursor-pointer active:scale-95 transition-transform disabled:opacity-50"
              onClick={handleSubmit}
              disabled={
                loading ||
                !email.trim() ||
                !password.trim() ||
                (authMode === "signup" && !displayName.trim())
              }
            >
              {loading ? "Memproses..." : authMode === "signup" ? "DAFTAR & MULAI" : "MASUK & LANJUTKAN"}
            </button>
          </div>
          <div className="text-xs text-cyber-muted space-y-1 border-t border-cyber-purple/30 pt-4">
            <p>🔒 Proxy AI di backend - kunci API tidak terekspos ke browser</p>
            <p>🌌 GhostWire Terminal v2 - Sektor 7</p>
          </div>
        </div>
      </div>
    </div>
  );
}
