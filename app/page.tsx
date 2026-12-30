"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import AuthGate from "./auth-gate";
import { getSupabaseBrowserClient } from "../lib/supabase/client";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  { icon: "✦", title: "Explain something", prompt: "Explain how artificial intelligence works in simple terms." },
  { icon: "⌘", title: "Write some code", prompt: "Help me build a simple responsive website. Explain each step." },
  { icon: "✎", title: "Create something", prompt: "Give me five creative ideas for a technology project." },
  { icon: "◎", title: "Explore an idea", prompt: "Help me plan a small technology startup from the beginning." }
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
        <div className="side-label">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          <button className="nav-item active"><span>◈</span> AI Chat <span className="nav-dot" /></button>
          <button className="nav-item" title="Image creation is planned for a future release"><span>▧</span> Image Studio <small>SOON</small></button>
          <button className="nav-item" title="Video creation is planned for a future release"><span>▷</span> Video Studio <small>SOON</small></button>
          <button className="nav-item" title="Voice features are planned for a future release"><span>◖</span> Voice <small>SOON</small></button>
          <button className="nav-item" title="More tools are coming"><span>⌘</span> Developer <small>SOON</small></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="status-card"><span className="status-light" /><div><strong>ONYES is getting started</strong><p>Your AI workspace, built to grow.</p></div></div>
          <div className="profile"><div className="avatar">O</div><div><strong>ONYES User</strong><p>Starter workspace</p></div><span className="more">···</span></div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">O</span> ONYES AI</div>
          <div className="breadcrumb">Workspace <span>/</span> <strong>AI Chat</strong></div>
          <div className="top-actions"><span className="model-pill"><i /> ONYES Assistant</span><span className="top-avatar">O</span></div>
        </header>

        <div className="conversation-area">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="orb-wrap"><div className="orb"><span>O</span></div><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /></div>
              <div className="eyebrow"><span /> YOUR AI WORKSPACE</div>
              <h1>Ideas start here.<br /><span>Imagine what’s next.</span></h1>
              <p className="welcome-copy">I’m ONYES, your AI assistant. Ask questions, explore ideas, learn something new or get help bringing a project to life.</p>
              <div className="suggestion-grid">
                {suggestions.map((item) => (
                  <button className="suggestion" key={item.title} onClick={() => void sendMessage(item.prompt)}>
                    <span className="suggestion-icon">{item.icon}</span><span><strong>{item.title}</strong><small>{item.prompt}</small></span><b>↗</b>
                  </button>
                ))}
              </div>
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
            <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} placeholder="Message ONYES..." rows={1} aria-label="Message ONYES" />
            <div className="composer-footer"><div className="composer-hint"><span>✧</span> AI can make mistakes. Check important information.</div><button className="send-button" type="submit" disabled={!input.trim() || loading} aria-label="Send message">{loading ? "…" : "↑"}</button></div>
          </form>
          <p className="footer-note">ONYES AI · One AI. Endless Possibilities.</p>
        </div>
      </section>
    </main>
  );
}

export default function Home() { return <AuthGate><ChatWorkspace /></AuthGate>; }
