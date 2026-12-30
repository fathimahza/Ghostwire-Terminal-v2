import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";
import cors from "cors";
import { env } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { rateLimit } from "./middleware/rateLimit";
import authRoutes from "./routes/auth";
import saveRoutes from "./routes/save";
import aiRoutes from "./routes/ai";
import { setupPresence } from "./socket/presence";

const app = express();
const httpServer = createServer(app);

const io = new SocketIOServer(httpServer, {
  cors: {
    origin: env.CORS_ORIGIN,
    credentials: true,
    methods: ["GET", "POST"],
  },
});

app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(rateLimit);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ghostwire-server", env: env.NODE_ENV });
});

app.use("/auth", authRoutes);
app.use("/save", saveRoutes);
app.use("/ai", aiRoutes);

app.use(errorHandler);

setupPresence(io);

const port = Number(env.PORT);
httpServer.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`GhostWire server listening on :${port} (${env.NODE_ENV})`);
});
