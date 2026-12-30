import { useEffect, useRef } from "react";
import { connectSocket, disconnectSocket } from "../lib/socket";

export function usePresence(
  userId: string | null,
  username: string | null,
  onUsers: (users: Array<{ userId: string; username: string }>) => void,
) {
  const cbRef = useRef(onUsers);
  cbRef.current = onUsers;

  useEffect(() => {
    if (!userId || !username) return;
    const socket = connectSocket(userId, username, (users) => {
      cbRef.current(users);
    });
    return () => {
      disconnectSocket();
    };
  }, [userId, username]);
}
