import { io, type Socket } from "socket.io-client";

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket: Socket | null = null;

export function connectSocket(
  userId: string,
  username: string,
  onUsers: (users: Array<{ userId: string; username: string }>) => void,
): Socket {
  socket = io(SOCKET_URL, { transports: ["websocket", "polling"] });
  socket.on("connect", () => {
    void socket!.emit("presence:join", { userId, username });
  });
  socket.on("presence:users", onUsers);
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket(): Socket | null {
  return socket;
}
