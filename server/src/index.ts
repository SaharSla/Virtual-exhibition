// server/src/index.ts
// Express + Socket.IO with in-memory chat history per picture.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server as IOServer } from "socket.io";

dotenv.config();

const app = express();

// CORS for Vite dev servers and Socket.IO
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
  })
);

app.use(express.json());

// Static assets (/static -> server/public)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use("/static", express.static(path.join(__dirname, "..", "public")));

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));

// Pictures API (hardcoded)
import picturesRouter from "./routes/pictures.js";
app.use("/api/pictures", picturesRouter);

// Create HTTP + Socket.IO
const httpServer = createServer(app);
const io = new IOServer(httpServer, {
  cors: { origin: ["http://localhost:5173", "http://localhost:5174"] },
});

// ---- Chat types & in-memory history ----
type ChatMessage = {
  id: string;
  pictureId: string;
  author: string;
  text: string;
  time: string; // "01:26 PM"
};

// pictureId -> messages
const history = new Map<string, ChatMessage[]>();

function addToHistory(msg: ChatMessage) {
  const arr = history.get(msg.pictureId) ?? [];
  arr.push(msg);
  if (arr.length > 100) arr.splice(0, arr.length - 100); // keep last 100
  history.set(msg.pictureId, arr);
}

io.on("connection", (socket) => {
  // per-socket username from handshake.auth
  socket.data.username =
    (socket.handshake.auth && (socket.handshake.auth as any).username) ||
    "Anonymous";

  socket.on("join", (pictureId: string) => {
    const room = `picture:${pictureId}`;
    socket.join(room);
    // send existing history only to this socket
    const arr = history.get(String(pictureId)) ?? [];
    socket.emit("history", arr);
  });

  socket.on("leave", (pictureId: string) => {
    const room = `picture:${pictureId}`;
    socket.leave(room);
  });

  // Incoming chat message -> broadcast to the room
  socket.on("message", (msg: Partial<ChatMessage>) => {
    if (!msg?.pictureId || !msg?.text) return;

    const safe: ChatMessage = {
      id: msg.id ?? String(Date.now()),
      pictureId: String(msg.pictureId),
      author: msg.author ?? (socket.data.username as string) ?? "Anonymous",
      text: String(msg.text),
      time:
        msg.time ??
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    addToHistory(safe);
    io.to(`picture:${safe.pictureId}`).emit("message", safe);
  });
});

const PORT = Number(process.env.PORT ?? 3000);
httpServer.listen(PORT, () => {
  console.log(`API + WS running on http://localhost:${PORT}`);
});
