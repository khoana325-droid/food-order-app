"use client";
import { useState } from "react";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [log, setLog] = useState([]);

  async function send(e) {
    e.preventDefault();
    const message = input;
    setInput("");
    setLog((l) => [...l, "Bạn: " + message]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const { reply } = await res.json();
      setLog((l) => [...l, "Bot: " + reply]);
    } catch {
      setLog((l) => [...l, "Bot: Lỗi kết nối, bạn thử lại nhé."]);
    }
  }

  return (
    <div style={{ position: "fixed", right: 16, bottom: 16, zIndex: 1000, textAlign: "right" }}>
      {open && (
        <div style={{ width: 280, background: "#fff", color: "#000", border: "1px solid #ccc", borderRadius: 8, padding: 8, marginBottom: 8, textAlign: "left" }}>
          <div style={{ height: 250, overflow: "auto" }}>
            {log.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <form onSubmit={send}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Hôm nay ăn gì?" required />
            <button>Gửi</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} style={{ background: "#fff", color: "#000", border: "1px solid #ccc", borderRadius: 20, padding: "8px 14px" }}>💬 Hỏi món</button>
    </div>
  );
}
