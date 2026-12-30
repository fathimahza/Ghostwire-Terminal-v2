import { Server as SocketIOServer, Socket } from "socket.io";

export interface PresenceUser {
  userId: string;
  username: string;
}

export function setupPresence(io: SocketIOServer): void {
  const online = new Map<string, PresenceUser>();

  io.on("connection", (socket: Socket) => {
    socket.on("presence:join", (data: PresenceUser) => {
      online.set(socket.id, { userId: data.userId, username: data.username });
      io.emit("presence:users", Array.from(online.values()));
    });

    socket.on("disconnect", () => {
      online.delete(socket.id);
      io.emit("presence:users", Array.from(online.values()));
    });
  });
}
