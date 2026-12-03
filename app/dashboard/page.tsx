"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type DemoUser = { name: string; email: string };
const items = [
  { icon: "fa-solid fa-house", label: "Overview", href: "#overview" },
  { icon: "fa-solid fa-layer-group", label: "My services", href: "#services" },
  { icon: "fa-solid fa-folder-open", label: "Document vault", href: "#documents" },
  { icon: "fa-solid fa-user", label: "My profile", href: "#profile" },
];
const services = [
  { icon: "fa-solid fa-sack-dollar", title: "Financial services", desc: "Explore loans, insurance and financial assistance", tag: "Phase I", tone: "blue" },
  { icon: "fa-solid fa-scale-balanced", title: "Legal & compliance", desc: "Business registration, tax and documentation", tag: "Phase I", tone: "yellow" },
  { icon: "fa-solid fa-heart-pulse", title: "Healthcare records", desc: "A future home for your health documents", tag: "Coming later", tone: "blue" },
  { icon: "fa-solid fa-plane-departure", title: "Travel planning", desc: "Travel assistance and itinerary planning", tag: "Coming later", tone: "yellow" },
];

export default function DashboardPage() {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);
  const router = useRouter();
  useEffect(() => {
    try { const stored = localStorage.getItem("vedhaishna_demo_user"); if (!stored) { router.replace("/auth?mode=login"); return; } setUser(JSON.parse(stored)); }
    catch { router.replace("/auth?mode=login"); }
    finally { setReady(true); }
  }, [router]);
  function logout() { localStorage.removeItem("vedhaishna_demo_user"); router.replace("/"); }
  if (!ready || !user) return <main className="dashboard-loading"><span className="loader"/> Loading your demo workspace…</main>;
  const initials = user.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  return <main className="dashboard-shell">
    <aside className="sidebar"><Link href="/" className="brand"><span className="brand-mark"><i className="fa-solid fa-v"/></span>Vedhaishna</Link><div className="workspace-label">WORKSPACE</div><nav>{items.map((item, index) => <a key={item.label} className={index === 0 ? "selected" : ""} href={item.href}><i className={item.icon}/>{item.label}</a>)}</nav><div className="sidebar-bottom"><div className="secure-card"><i className="fa-solid fa-shield-halved"/><strong>Your demo space</strong><span>Local browser storage only</span></div><button className="logout-button" onClick={logout}><i className="fa-solid fa-arrow-right-from-bracket"/> Sign out</button></div></aside>
    <section className="dashboard-content" id="overview"><header className="dash-topbar"><div><span className="mobile-brand">Vedhaishna</span><span className="breadcrumb">Workspace <i className="fa-solid fa-chevron-right"/> Overview</span></div><div className="dash-user"><button className="icon-button" aria-label="Notifications"><i className="fa-regular fa-bell"/></button><span className="user-initials">{initials}</span><div><strong>{user.name}</strong><small>Demo account</small></div><button className="logout-small" onClick={logout} aria-label="Sign out"><i className="fa-solid fa-arrow-right-from-bracket"/></button></div></header>
      <div className="dash-main"><div className="welcome-line"><div><span className="kicker">YOUR PERSONAL WORKSPACE</span><h1>Good to see you, {user.name.split(" ")[0]}.</h1><p>Your essential services, brought together in one place.</p></div><span className="demo-pill"><i/> DEMO MODE</span></div>
        <div className="dashboard-notice"><span className="notice-icon"><i className="fa-solid fa-circle-info"/></span><div><strong>This is a demo workspace</strong><p>Service applications and document uploads are not connected yet. Your account profile is saved only in this browser.</p></div><button onClick={() => document.getElementById("services")?.scrollIntoView({behavior:"smooth"})}>Explore <i className="fa-solid fa-arrow-right"/></button></div>
        <section className="dash-section" id="services"><div className="dash-section-head"><div><h2>Explore services</h2><p>Choose an area to learn more about the platform.</p></div><Link href="/">View all <i className="fa-solid fa-arrow-right"/></Link></div><div className="dash-service-grid">{services.map((service) => <article className="dash-service-card" key={service.title}><div className={`dash-service-icon ${service.tone}`}><i className={service.icon}/></div><span className={`phase-tag ${service.tag === "Phase I" ? "available" : "later"}`}>{service.tag}</span><h3>{service.title}</h3><p>{service.desc}</p><Link href="/">Learn more <i className="fa-solid fa-arrow-right"/></Link></article>)}</div></section>
        <div className="dash-lower"><section className="vault-card" id="documents"><div className="vault-icon"><i className="fa-solid fa-folder-open"/></div><div><span className="kicker">YOUR DOCUMENTS</span><h2>Document vault</h2><p>Your secure digital vault experience is planned for a future release.</p><button disabled><i className="fa-solid fa-lock"/> Uploads not enabled</button></div></section><section className="profile-card" id="profile"><span className="kicker">ACCOUNT</span><h2>Profile details</h2><div className="profile-row"><span className="profile-avatar">{initials}</span><div><strong>{user.name}</strong><small>{user.email}</small></div></div><div className="profile-caption"><i className="fa-solid fa-circle-info"/> Demo profile stored in this browser</div></section></div>
        <footer className="dash-footer">Vedhaishna demo platform <span>•</span> No real financial, legal or healthcare services are provided here.</footer>
      </div>
    </section>
  </main>;
}
