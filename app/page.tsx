"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import AuthGate from "./auth-gate";
import { getSupabaseBrowserClient } from "../lib/supabase/client";

type Message = { role: "user" | "assistant"; content: string };

const launchpads = [
  { number: "01", icon: "⌘", title: "Web & app lab", detail: "Turn a rough idea into a working code starting point.", prompt: "Help me design and code a polished website or app. Start by proposing the project structure and then build it step by step." },
  { number: "02", icon: "▱", title: "Game forge", detail: "Prototype game worlds, mechanics and scripts.", prompt: "Help me prototype a game. Ask me for the game idea only if needed, then create a clear game design and starter code for Roblox Studio or Godot." },
  { number: "03", icon: "◫", title: "Data canvas", detail: "Make sense of numbers with charts and insights.", prompt: "Help me turn my data into a clear chart. Ask me to paste or upload the data and recommend the right chart." },
  { number: "04", icon: "⌁", title: "Blueprint desk", detail: "Map systems, spaces and technical concepts.", prompt: "Help me create a clear conceptual blueprint or system diagram. Explain assumptions and flag anything that needs professional review." }
];

function ChatWorkspace() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(text: string) {
    const prompt = text.trim();
    if (!prompt || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: prompt }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData } = await supabase!.auth.getSession();
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${sessionData.session?.access_token || ""}` },
        body: JSON.stringify({ messages: nextMessages })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "ONYES could not complete that request.");
      setMessages([...nextMessages, { role: "assistant", content: data.text }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="ONYES home">
          <span className="brand-mark">O</span>
          <span>ONYES<span className="brand-ai"> AI</span></span>
        </a>
        <button className="new-chat" onClick={() => { setMessages([]); setError(""); }}>
          <span>＋</span> New conversation
        </button>
        <div className="side-label">THE ONYES UNIVERSE</div>
        <nav className="nav-list" aria-label="Main navigation">
          <button className="nav-item active"><span>◈</span> Command centre <span className="nav-dot" /></button>
          <button className="nav-item" title="Visual creation tools are planned"><span>✳</span> Visual lab <small>SOON</small></button>
          <button className="nav-item" title="Motion tools are planned"><span>▷</span> Motion lab <small>SOON</small></button>
          <button className="nav-item" title="Voice tools are planned"><span>◖</span> Voice link <small>SOON</small></button>
          <button className="nav-item" title="Project tools are planned"><span>⌘</span> Project vault <small>SOON</small></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="status-card"><span className="status-light" /><div><strong>Creation universe online</strong><p>One place to think, design and build.</p></div></div>
          <div className="profile"><div className="avatar">O</div><div><strong>ONYES User</strong><p>Starter workspace</p></div><span className="more">···</span></div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">O</span> ONYES AI</div>
          <div className="breadcrumb">ONYES universe <span>/</span> <strong>Command centre</strong></div>
          <div className="top-actions"><span className="model-pill"><i /> ONYES CORE · PREVIEW</span><span className="top-avatar">O</span></div>
        </header>

        <div className="conversation-area">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="orb-wrap"><div className="orb"><span>O</span></div><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /><div className="orb-spark spark-a" /><div className="orb-spark spark-b" /></div>
              <div className="eyebrow"><span /> THE CREATION UNIVERSE</div>
              <h1>Don't just ask AI.<br /><span>Make something real.</span></h1>
              <p className="welcome-copy">One starting point for bold ideas. Think through a problem, shape a concept, or start building your next big thing with ONYES.</p>
              <div className="launchpad-heading"><span>CHOOSE A STARTING POINT</span><small>YOUR IDEA. YOUR DIRECTION.</small></div>
              <div className="launchpad-grid">
                {launchpads.map((item) => (
                  <button className="launchpad" key={item.number} onClick={() => void sendMessage(item.prompt)}>
                    <div className="launchpad-top"><span className="launchpad-icon">{item.icon}</span><span className="launchpad-number">{item.number}</span></div>
                    <strong>{item.title}</strong><small>{item.detail}</small><span className="launchpad-action">START A PROJECT <b>↗</b></span>
                  </button>
                ))}
              </div>
              <div className="signature-line"><span /> BUILT FOR THE CURIOUS. DESIGNED FOR THE DOERS. <span /></div>
            </div>
          ) : (
            <div className="messages">
              {messages.map((message, index) => (
                <article className={`message ${message.role}`} key={index}>
                  <div className="message-avatar">{message.role === "assistant" ? "O" : "Y"}</div>
                  <div className="message-body"><div className="message-name">{message.role === "assistant" ? "ONYES" : "YOU"}</div><p>{message.content}</p></div>
                </article>
              ))}
              {loading && <article className="message assistant"><div className="message-avatar">O</div><div className="message-body"><div className="message-name">ONYES</div><div className="typing"><i /><i /><i /></div></div></article>}
              <div id="message-end" />
            </div>
          )}
        </div>

        <div className="composer-wrap">
          {error && <div className="error-message">{error}</div>}
          <form className="composer" onSubmit={handleSubmit}>
            <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder="Tell ONYES what you want to make, solve or explore..." rows={1} aria-label="Message ONYES" />
            <div className="composer-footer"><div className="composer-hint"><span>✧</span> Think it. Shape it. Build it. · AI can make mistakes.</div><button className="send-button" type="submit" disabled={!input.trim() || loading} aria-label="Send message">{loading ? "…" : "↑"}</button></div>
          </form>
          <p className="footer-note">ONYES UNIVERSE · THINK / DESIGN / BUILD</p>
        </div>
      </section>
    </main>
  );
}

export default function Home() { return <AuthGate><ChatWorkspace /></AuthGate>; }
