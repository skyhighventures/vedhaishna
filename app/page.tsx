import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

const services = [
  { icon: "fa-solid fa-sack-dollar", title: "Finance", text: "Loans, insurance and investment assistance", accent: "blue" },
  { icon: "fa-solid fa-scale-balanced", title: "Legal", text: "Registrations, compliance and documentation", accent: "yellow" },
  { icon: "fa-solid fa-heart-pulse", title: "Healthcare", text: "Records, transcription and telemedicine", accent: "blue" },
  { icon: "fa-solid fa-plane-departure", title: "Travel", text: "Flights, stays, visas and holiday planning", accent: "yellow" },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#" aria-label="Vedhaishna home">
            <span className="brand-mark"><i className="fa-solid fa-v" /></span>
            <span>Vedhaishna</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#ai">AI Assistant</a>
            <a href="#why-us">Why Us</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <button className="btn btn-ghost">Sign in</button>
            <button className="btn btn-primary">Get started <i className="fa-solid fa-arrow-right" /></button>
          </div>
          <button className="menu-button" aria-label="Open menu"><i className="fa-solid fa-bars" /></button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow"><span /> One platform. Every essential service.</div>
            <h1>Life’s essential services, <em>simplified.</em></h1>
            <p className="hero-lead">Access financial, legal, healthcare and travel solutions with AI-powered assistance—all from one secure platform.</p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large">Explore services <i className="fa-solid fa-arrow-right" /></button>
              <button className="btn btn-outline btn-large"><i className="fa-solid fa-circle-play" /> Watch how it works</button>
            </div>
            <div className="trust-row">
              <div className="avatars" aria-hidden="true">
                <span>RK</span><span>BT</span><span>VS</span>
              </div>
              <div><strong>Built on trust</strong><small>Secure • Transparent • Reliable</small></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Vedhaishna digital platform preview">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="dashboard-card">
              <div className="dashboard-head">
                <div><small>GOOD MORNING</small><strong>Welcome back, Rewat</strong></div>
                <span className="profile-dot">RK</span>
              </div>
              <div className="progress-card">
                <div className="progress-icon"><i className="fa-solid fa-shield-halved" /></div>
                <div><small>Profile completion</small><strong>72% complete</strong></div>
                <div className="ring">72</div>
              </div>
              <div className="quick-label">Explore services</div>
              <div className="mini-grid">
                {services.map((service) => (
                  <div className="mini-service" key={service.title}>
                    <span className={service.accent}><i className={service.icon} /></span>
                    <strong>{service.title}</strong>
                    <small>Explore <i className="fa-solid fa-chevron-right" /></small>
                  </div>
                ))}
              </div>
            </div>
            <div className="floating-badge badge-top"><i className="fa-solid fa-lock" /><span><small>Document Vault</small><strong>Protected</strong></span></div>
            <div className="floating-badge badge-bottom"><i className="fa-solid fa-wand-magic-sparkles" /><span><small>AI Assistant</small><strong>Ready to help</strong></span></div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div><span className="kicker">Everything you need</span><h2>One ecosystem. <em>Four powerful pillars.</em></h2></div>
            <p>Purpose-built services that work better together, supported by intelligent automation and human expertise.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className={`card-number ${service.accent}`}>0{index + 1}</span>
                <div className={`service-icon ${service.accent}`}><i className={service.icon} /></div>
                <h3>{service.title}</h3><p>{service.text}</p>
                <a href="#contact">Discover more <i className="fa-solid fa-arrow-right" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-section" id="ai">
        <div className="container ai-grid">
          <div className="ai-panel">
            <div className="chat-head"><span className="ai-avatar"><i className="fa-solid fa-wand-magic-sparkles" /></span><div><strong>Vedha AI</strong><small><span /> Online</small></div></div>
            <div className="chat-body">
              <div className="chat-message">How can I help you today?</div>
              <div className="chat-chip">Check my loan eligibility</div>
              <div className="chat-chip">Find GST registration services</div>
              <div className="chat-chip">Plan my next trip</div>
            </div>
            <div className="chat-input">Ask Vedha AI anything… <i className="fa-solid fa-paper-plane" /></div>
          </div>
          <div className="ai-copy">
            <span className="kicker">Your intelligent assistant</span>
            <h2>Support that’s always <em>one message away.</em></h2>
            <p>Get guidance across every service, track applications and organize documents through a secure AI-powered conversation.</p>
            <ul><li><i className="fa-solid fa-check" /> 24×7 multilingual support</li><li><i className="fa-solid fa-check" /> Human review for critical decisions</li><li><i className="fa-solid fa-check" /> Secure document understanding</li></ul>
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container cta-box">
          <div><span className="kicker light">Start your journey</span><h2>Bring every essential service together.</h2></div>
          <button className="btn btn-white btn-large">Create your account <i className="fa-solid fa-arrow-right" /></button>
        </div>
      </section>

      <footer><div className="container footer-inner"><a className="brand" href="#"><span className="brand-mark"><i className="fa-solid fa-v" /></span><span>Vedhaishna</span></a><p>© 2026 Vedhaishna Solutions LLP. All rights reserved.</p></div></footer>
    </main>
  );
}
