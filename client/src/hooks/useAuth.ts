import { useEffect, useState, useCallback } from "react";
import {
  authLogin,
  authRegister,
  authMe,
  ApiError,
} from "../lib/api";

export function useAuth() {
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (username: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await authLogin(username, password);
        localStorage.setItem("gw_token", data.token);
        setUser({ id: data.user.id, name: data.user.username });
        return data;
      } catch (err) {
        const msg =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
            : "Login gagal";
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const register = useCallback(
    async (username: string, email: string, password: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await authRegister(username, email, password);
        localStorage.setItem("gw_token", data.token);
        setUser({ id: data.user.id, name: data.user.username });
        return data;
      } catch (err) {
        const msg =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
            : "Pendaftaran gagal";
        setError(msg);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const me = useCallback(async () => {
    const data = await authMe();
    setUser({ id: data.user.id, name: data.user.username });
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("gw_token");
    setUser(null);
    setError(null);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("gw_token")) {
      void me();
    }
  }, []);

  return { user, loading, error, login, register, me, logout, setError, setUser };
}
