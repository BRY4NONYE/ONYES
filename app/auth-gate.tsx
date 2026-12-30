"use client";

import { FormEvent, ReactNode, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "../lib/supabase/client";

export default function AuthGate({ children }: { children: ReactNode }) {
  const supabase = getSupabaseBrowserClient();
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => listener.subscription.unsubscribe();
  }, [supabase]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!supabase) return;
    setBusy(true); setError(""); setNotice("");
    try {
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({ email: email.trim(), password });
        if (authError) throw authError;
        if (data.session) setSession(data.session);
        else setNotice("Account created. Check your email for the verification link, then log in.");
      } else {
        const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError; setSession(data.session);
      }
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to authenticate. Please try again."); }
    finally { setBusy(false); }
  }
  async function signOut() { if (supabase) await supabase.auth.signOut(); setSession(null); }
  if (checking) return <main className="auth-screen"><div className="auth-card"><div className="auth-logo">O</div><p>Loading your ONYES workspace…</p></div></main>;
  if (session) return <><div className="account-bar"><span>{session.user.email}</span><button onClick={signOut}>Sign out</button></div>{children}</>;
  return <main className="auth-screen"><section className="auth-card">
    <div className="auth-logo">O</div><div className="auth-kicker">YOUR AI WORKSPACE</div>
    <h1>{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
    <p className="auth-subtitle">{mode === "signup" ? "Sign up to get started with ONYES AI." : "Log in to continue to your ONYES workspace."}</p>
    {!supabase ? <div className="auth-setup"><strong>Authentication setup required</strong><p>Create a Supabase project, then add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your hosting environment. See README.md for setup steps.</p></div> : <form className="auth-form" onSubmit={submit}>
      <label htmlFor="auth-email">Email address</label><input id="auth-email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
      <label htmlFor="auth-password">Password</label><input id="auth-password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" />
      {error && <p className="auth-error">{error}</p>}{notice && <p className="auth-notice">{notice}</p>}
      <button className="auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Log in"}</button>
    </form>}
    {supabase && <p className="auth-switch">{mode === "signup" ? "Already have an account?" : "New to ONYES?"} <button onClick={() => { setMode(mode === "signup" ? "login" : "signup"); setError(""); setNotice(""); }}>{mode === "signup" ? "Log in" : "Create an account"}</button></p>}
    <p className="auth-legal">Keep your password private. ONYES will never ask you to share it.</p>
  </section></main>;
}
