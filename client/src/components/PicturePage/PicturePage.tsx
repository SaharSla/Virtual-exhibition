// client/src/components/PicturePage/PicturePage.tsx
// Artwork page with real-time chat (Socket.IO) + per-tab username + history.

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api, API } from "../../api";
import { io, Socket } from "socket.io-client";
import "./PicturePage.css";

type Picture = {
  id: string;
  src: string;      // may be relative (/static/...) -> we will convert to absolute
  title: string;
  artist: string;
  description: string;
  year?: number;
  medium?: string;
};

type ChatMessage = {
  id: string | number;
  pictureId: string;
  author: string;
  text: string;
  time: string; // "01:26 PM"
};

// Create a username unique per TAB (sessionStorage); optional override via localStorage
function getUsername(): string {
  const chosen = localStorage.getItem("artapp:displayName");
  if (chosen) return chosen;

  const key = "artapp:sessionName";
  const existing = sessionStorage.getItem(key);
  if (existing) return existing;

  const rand =
    (typeof crypto !== "undefined" && "randomUUID" in crypto)
      ? (crypto as any).randomUUID().slice(0, 4)
      : Math.floor(1000 + Math.random() * 9000).toString();
  const name = `Guest-${rand}`;
  sessionStorage.setItem(key, name);
  return name;
}

export default function PicturePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [pic, setPic] = useState<Picture | null>(null);
  const [err, setErr] = useState("");

  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const socketRef = useRef<Socket | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const username = useMemo(getUsername, []);

  function fmtNow(): string {
    const d = new Date();
    const m = d.getMinutes().toString().padStart(2, "0");
    let h = d.getHours();
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h.toString().padStart(2, "0")}:${m} ${ampm}`;
  }

  // Load picture
  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const data = await api<Picture>(`/api/pictures/${id}`);
        setPic(data);
      } catch (e: any) {
        setErr(e.message || "Failed to load picture");
      }
    })();
  }, [id]);

  // Socket.IO: join room, receive history + messages
  useEffect(() => {
    if (!id) return;

    const s = io(API, {
      transports: ["websocket"],
      auth: { username }, // pass per-tab username to server
    });
    socketRef.current = s;

    s.on("connect", () => {
      s.emit("join", id);
    });

    s.on("history", (arr: ChatMessage[]) => {
      setMsgs(arr);
    });

    s.on("message", (m: ChatMessage) => {
      if (String(m.pictureId) === String(id)) {
        setMsgs((prev) => [...prev, m]);
      }
    });

    return () => {
      s.emit("leave", id);
      s.disconnect();
      socketRef.current = null;
    };
  }, [id, username]);

  // Auto scroll to bottom on new messages
  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [msgs.length]);

  // Send message
  function onSend(e: React.FormEvent) {
    e.preventDefault();
    const t = draft.trim();
    if (!t || !id || !socketRef.current) return;

    const msg: ChatMessage = {
      id: Date.now(),
      pictureId: id,
      author: username,
      text: t,
      time: fmtNow(),
    };

    socketRef.current.emit("message", msg); // server will broadcast (including to me)
    setDraft("");
  }

  // Build absolute image URL for /static paths
  function fullImgSrc(p: Picture): string {
    if (!p.src) return "";
    return p.src.startsWith("http")
      ? p.src
      : new URL(p.src, API).toString(); // e.g. http://localhost:3000/static/...
  }

  if (err) {
    return (
      <div className="pp-container">
        <a className="pp-backlink" href="/" onClick={(e) => { e.preventDefault(); navigate(-1); }}>
          <span className="pp-backicon">←</span> Back to Gallery
        </a>
        <p className="pp-error">Error: {err}</p>
      </div>
    );
  }

  if (!pic) {
    return (
      <div className="pp-container">
        <a className="pp-backlink" href="/" onClick={(e) => { e.preventDefault(); navigate(-1); }}>
          <span className="pp-backicon">←</span> Back to Gallery
        </a>
        <p className="pp-loading">Loading…</p>
      </div>
    );
  }

  return (
    <div className="pp-container">
      <a className="pp-backlink" href="/" onClick={(e) => { e.preventDefault(); navigate(-1); }}>
        <span className="pp-backicon">←</span> Back to Gallery
      </a>
      <hr className="pp-top-sep" />

      <div className="pp-grid">
        {/* LEFT: artwork */}
        <article className="pp-artcard">
          <img className="pp-artimg" src={fullImgSrc(pic)} alt={pic.title} />
          <div className="pp-artbody">
            <div className="pp-title-row">
              <h1 className="pp-title">{pic.title}</h1>
              {pic.year ? <span className="pp-year">{pic.year}</span> : null}
            </div>

            <div className="pp-meta">
              <span className="pp-artist">{pic.artist}</span>
              <span className="pp-spacer" />
              <em className="pp-medium">{pic.medium ?? "Oil on Canvas"}</em>
            </div>

            <div className="pp-divider" />

            <h2 className="pp-section-title">About this artwork</h2>
            <p className="pp-desc">{pic.description}</p>
          </div>
        </article>

        {/* RIGHT: chat */}
        <aside className="pp-chatcard">
          <h3 className="pp-chat-heading">Discussion</h3>

          <ul className="pp-msglist" ref={listRef}>
            {msgs.map((m) => (
              <li key={m.id} className="pp-msg">
                <div className="pp-msg-head">
                  <strong className="pp-author">
                    {m.author === username ? "You" : m.author}
                  </strong>
                  <span className="pp-time">{m.time}</span>
                </div>
                <div className="pp-bubble">{m.text}</div>
              </li>
            ))}
          </ul>

          <form className="pp-inputrow" onSubmit={onSend}>
            <input
              className="pp-input"
              type="text"
              placeholder="Share your thoughts about this artwork…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Chat message"
            />
            <button className="pp-send" type="submit" aria-label="Send message">
              ✈
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
