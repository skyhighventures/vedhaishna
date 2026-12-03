"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type DemoUser = { name: string; email: string };

export default function AuthPage() {
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "login" ? "login" : "signup");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    const name = String(form.get("name") || "").trim();
    if (!email || !password || (mode === "signup" && !name)) {
      setError("Please complete all required fields."); return;
    }
    if (password.length < 6) { setError("For this demo, use a password with at least 6 characters."); return; }
    setBusy(true);
    try {
      const users: Record<string, { name: string; email: string; password: string }> = JSON.parse(localStorage.getItem("vedhaishna_demo_users") || "{}");
      if (mode === "signup") {
        if (users[email]) { setError("An account with this email already exists. Please sign in."); setBusy(false); return; }
        users[email] = { name, email, password };
        localStorage.setItem("vedhaishna_demo_users", JSON.stringify(users));
      } else {
        if (!users[email] || users[email].password !== password) { setError("Email or password is incorrect. Create a demo account if you are new."); setBusy(false); return; }
      }
      const user: DemoUser = { name: mode === "signup" ? name : users[email].name, email };
      localStorage.setItem("vedhaishna_demo_user", JSON.stringify(user));
      router.push("/dashboard");
    } catch { setError("Your browser storage is unavailable. Please enable local storage and try again."); setBusy(false); }
  }

  return <main className="auth-page"><div className="auth-aside"><Link href="/" className="brand"><span className="brand-mark"><i className="fa-solid fa-v"/></span>Vedhaishna</Link><div className="auth-pitch"><span className="kicker light">One platform. Endless solutions.</span><h1>Make room for <em>what matters.</em></h1><p>Manage your essential services with more clarity, convenience and control.</p><div className="auth-points"><span><i className="fa-solid fa-shield-halved"/> Privacy-minded by design</span><span><i className="fa-solid fa-wand-magic-sparkles"/> Helpful AI, human-led decisions</span><span><i className="fa-solid fa-layer-group"/> Finance, legal, health and travel</span></div></div><small className="auth-disclaimer">Demo only — account details stay in this browser.</small></div>
    <section className="auth-main"><Link href="/" className="auth-back"><i className="fa-solid fa-arrow-left"/> Back to home</Link><div className="auth-card"><span className="kicker">Your Vedhaishna account</span><h2>{mode === "signup" ? "Create your account" : "Welcome back"}</h2><p className="auth-subtitle">{mode === "signup" ? "Start exploring the demo platform." : "Sign in to your local demo account."}</p>
      <div className="auth-tabs"><button className={mode === "signup" ? "active" : ""} onClick={() => {setMode("signup");setError("");}}>Create account</button><button className={mode === "login" ? "active" : ""} onClick={() => {setMode("login");setError("");}}>Sign in</button></div>
      <form onSubmit={submit}>
        {mode === "signup" && <label>Full name<input name="name" autoComplete="name" placeholder="Your name" required/></label>}
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label>
        <label>Password<input name="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="At least 6 characters" minLength={6} required/></label>
        {error && <div className="form-error" role="alert"><i className="fa-solid fa-circle-exclamation"/> {error}</div>}
        <button className="btn btn-primary auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create demo account" : "Sign in"}<i className="fa-solid fa-arrow-right"/></button>
      </form>
      <div className="demo-note"><i className="fa-solid fa-circle-info"/><span>Demo authentication only. Do not use a real or reused password. Data is stored locally in this browser and is not securely authenticated.</span></div>
      <p className="auth-switch">{mode === "signup" ? "Already have an account?" : "New to Vedhaishna?"} <button onClick={() => {setMode(mode === "signup" ? "login" : "signup");setError("");}}>{mode === "signup" ? "Sign in" : "Create an account"}</button></p>
    </div><div className="auth-footer">By continuing, you agree to the demo experience. <Link href="/">Privacy notice</Link></div></section></main>;
}
