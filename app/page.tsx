import Link from "next/link";

const services = [
  { icon: "fa-solid fa-sack-dollar", title: "Finance", detail: "Loans, insurance and investment assistance", tone: "blue" },
  { icon: "fa-solid fa-scale-balanced", title: "Legal", detail: "Registrations, compliance and documentation", tone: "yellow" },
  { icon: "fa-solid fa-heart-pulse", title: "Healthcare", detail: "Records, transcription and telemedicine", tone: "blue" },
  { icon: "fa-solid fa-plane-departure", title: "Travel", detail: "Flights, stays, visas and holiday planning", tone: "yellow" },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap"><nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home"><span className="brand-mark"><i className="fa-solid fa-v" /></span>Vedhaishna</a>
        <div className="nav-links"><a href="#services">Services</a><a href="#ai">AI Assistant</a><a href="#why-us">Why Vedhaishna</a></div>
        <div className="nav-actions"><Link className="btn btn-ghost" href="/auth?mode=login">Sign in</Link><Link className="btn btn-primary" href="/auth">Get started <i className="fa-solid fa-arrow-right" /></Link></div>
        <Link className="menu-button" href="/auth" aria-label="Open sign in"><i className="fa-solid fa-bars" /></Link>
      </nav></header>
      <section className="hero" id="home"><div className="hero-grid container">
        <div className="hero-copy"><div className="eyebrow"><span /> One platform. Every essential service.</div><h1>Life’s essential services, <em>simplified.</em></h1>
          <p className="hero-lead">Access financial, legal, healthcare and travel solutions with AI-powered assistance—all from one secure platform.</p>
          <div className="hero-actions"><Link className="btn btn-primary btn-large" href="/auth">Explore services <i className="fa-solid fa-arrow-right" /></Link><a className="btn btn-outline btn-large" href="#services"><i className="fa-solid fa-circle-play" /> Discover the platform</a></div>
          <div className="trust-row"><div className="avatars"><span>RK</span><span>BT</span><span>VS</span></div><div><strong>Built on trust</strong><small>Secure • Transparent • Reliable</small></div></div>
        </div>
        <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="dashboard-card">
          <div className="dashboard-head"><div><small>YOUR SERVICES, TOGETHER</small><strong>A simpler way to get things done</strong></div><span className="profile-dot"><i className="fa-solid fa-user"/></span></div>
          <div className="progress-card"><div className="progress-icon"><i className="fa-solid fa-shield-halved"/></div><div><small>One secure platform</small><strong>Here for life’s next steps</strong></div><span className="ring"><i className="fa-solid fa-check"/></span></div>
          <div className="quick-label">Explore service areas</div><div className="mini-grid">{services.map((service) => <div className="mini-service" key={service.title}><span className={service.tone}><i className={service.icon}/></span><strong>{service.title}</strong><small>Explore <i className="fa-solid fa-chevron-right"/></small></div>)}</div>
        </div><div className="floating-badge badge-top"><i className="fa-solid fa-lock"/><span><small>Document Vault</small><strong>Designed for privacy</strong></span></div><div className="floating-badge badge-bottom"><i className="fa-solid fa-wand-magic-sparkles"/><span><small>Vedha AI</small><strong>Ready to help</strong></span></div></div>
      </div></section>
      <section className="services-section" id="services"><div className="container"><div className="section-heading"><div><span className="kicker">Everything you need</span><h2>One ecosystem. <em>Four powerful pillars.</em></h2></div><p>Purpose-built services that work better together, supported by intelligent automation and human expertise.</p></div><div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><span className={`card-number ${service.tone}`}>0{index+1}</span><div className={`service-icon ${service.tone}`}><i className={service.icon}/></div><h3>{service.title}</h3><p>{service.detail}</p><Link href="/auth">Discover more <i className="fa-solid fa-arrow-right"/></Link></article>)}</div></div></section>
      <section className="ai-section" id="ai"><div className="container ai-grid"><div className="ai-panel"><div className="chat-head"><span className="ai-avatar"><i className="fa-solid fa-wand-magic-sparkles"/></span><div><strong>Vedha AI</strong><small><span/> Demo preview</small></div></div><div className="chat-body"><div className="chat-message">How can I help you today?</div><div className="chat-chip">Check my loan eligibility</div><div className="chat-chip">Find GST registration services</div><div className="chat-chip">Plan my next trip</div></div><div className="chat-input">Your assistant, across services <i className="fa-solid fa-lock"/></div></div><div className="ai-copy"><span className="kicker">Your intelligent assistant</span><h2>Support that’s always <em>one message away.</em></h2><p>Get guidance across services, track applications and organize documents through a secure AI-powered experience.</p><ul><li><i className="fa-solid fa-check"/> 24×7 multilingual support planned</li><li><i className="fa-solid fa-check"/> Human review for critical decisions</li><li><i className="fa-solid fa-check"/> Privacy designed into the experience</li></ul></div></div></section>
      <section className="cta-section" id="why-us"><div className="container cta-box"><div><span className="kicker light">Start your journey</span><h2>Bring every essential service together.</h2></div><Link className="btn btn-white btn-large" href="/auth">Create demo account <i className="fa-solid fa-arrow-right"/></Link></div></section>
      <footer id="contact"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark"><i className="fa-solid fa-v"/></span>Vedhaishna</a><p>© 2026 Vedhaishna Solutions LLP. Demo platform; services shown are illustrative.</p></div></footer>
    </main>
  );
}
