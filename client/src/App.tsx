import { useCallback, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { saveGet } from "@/lib/api";
import type { SaveState } from "@/types/game";
import LoginPage from "@/components/pages/LoginPage";
import GamePage from "@/components/pages/GamePage";

export default function App() {
  const { user, login, register, loading, error } = useAuth();
  const [pending, setPending] = useState<SaveState | null>(null);
  const [resume, setResume] = useState(false);

  const fetchSavedState = useCallback(async (): Promise<SaveState | null> => {
    try {
      const data = await saveGet();
      if (data.state) return JSON.parse(data.state) as SaveState;
    } catch {
      // ignore
    }
    return null;
  }, []);

  const handleSuccess = useCallback(async (u: { id: string; name: string }) => {
    const restored = await fetchSavedState();
    if (restored) {
      setPending(restored);
      setResume(true);
    }
  }, [fetchSavedState]);

  if (!user) {
    return (
      <main className="min-h-screen bg-cyber-black text-cyber-white font-mono">
        <LoginPage
          login={async (u, p) => {
            const d = await login(u, p);
            return { id: d.user.id, username: d.user.username };
          }}
          register={async (u, e, p) => {
            const d = await register(u, e, p);
            return { id: d.user.id, username: d.user.username };
          }}
          loading={loading}
          error={error}
          onSuccess={handleSuccess}
        />
      </main>
    );
  }

  return (
    <GamePage
      user={user}
      initialPending={pending}
      initialResume={resume}
    />
  );
}
