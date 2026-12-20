import "./mockupLanding.css";

const capabilities = [
  {
    title: "AI models and agents",
    text: "Training and deployment support for AI models and agents.",
  },
  {
    title: "AI evaluation and safety",
    text: "RLHF output evaluation, AI safety testing, and model behaviour assessment.",
  },
  {
    title: "IT consultancy",
    text: "Practical technology advice and support for individuals and organisations.",
  },
  {
    title: "Software delivery",
    text: "Development and testing support for websites, applications, and internal tools.",
  },
  {
    title: "Security awareness",
    text: "Guidance on everyday security practices and digital risks.",
  },
  {
    title: "Training and mentoring",
    text: "Technical learning and practical guidance for individuals and teams.",
  },
];

const principles = [
  {
    title: "Practical first",
    text: "Advice should map to implementation and be realistic for the size of the organisation receiving it.",
  },
  {
    title: "Clear communication",
    text: "Technical work is most useful when decisions, tradeoffs, and next steps are easy to understand.",
  },
  {
    title: "Build and support",
    text: "The work spans strategy, implementation, QA, and operational help rather than stopping at diagnosis.",
  },
];

export default function About() {
  return (
    <div className="mockup-landing page-shell">
      <section className="page-hero">
        <div className="page-grid"></div>
        <div className="page-glow"></div>
        <div className="page-wrap">
          <div className="page-copy">
            <div className="hero-badge">About Gue Cyber · Worldwide</div>
            <h1>Practical Technology, Built Around Your Needs</h1>
            <p>
              Gue Cyber Limited is an Irish company providing AI model and agent training, deployment, and evaluation,
              alongside software development, IT consultancy, and security awareness for clients worldwide.
            </p>
            <div className="hero-actions" style={{ marginTop: "32px" }}>
              <a href="/contact" className="btn-primary">Start a Conversation</a>
              <a href="/services" className="btn-ghost">View Services</a>
            </div>
          </div>

          <aside className="page-panel">
            <div className="section-label">// Snapshot</div>
            <h2>Gue Cyber today</h2>
            <ul className="page-list">
              <li><strong>Worldwide focus</strong>Practical technology services for organisations and individuals around the world.</li>
              <li><strong>Cross-functional work</strong>AI models and agents, evaluation, software delivery, IT support, and security guidance.</li>
              <li><strong>Built around clarity</strong>Small teams benefit most from fewer layers and faster communication.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="compact-section">
        <div className="section-label">// Background</div>
        <div className="section-title">Technical Delivery With Security Context</div>
        <p className="section-sub">
          Our approach brings technical, product, and operational discussions together, with an emphasis on useful
          outcomes and straightforward collaboration.
        </p>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-num">2026</div>
            <div className="why-title">Incorporated in Ireland</div>
            <p className="why-desc">Gue Cyber Limited is an Irish incorporated company with a continued presence in Belgium.</p>
          </div>
          <div className="why-card">
            <div className="why-num">IT</div>
            <div className="why-title">Security-Aware Technology</div>
            <p className="why-desc">Security awareness is part of our wider approach to IT support and software delivery.</p>
          </div>
          <div className="why-card">
            <div className="why-num">QA</div>
            <div className="why-title">Quality and Clarity</div>
            <p className="why-desc">Testing and clear communication help make technical work easier to understand and use.</p>
          </div>
          <div className="why-card">
            <div className="why-num">01</div>
            <div className="why-title">Direct Collaboration</div>
            <p className="why-desc">We keep communication clear and connect recommendations to practical delivery.</p>
          </div>
        </div>

        <div className="about-stats" style={{ marginTop: "56px", maxWidth: "720px" }}>
          <div className="stat-card"><div className="stat-val">Global</div><strong>Client focus</strong><div className="stat-label">Technology support for organisations and individuals worldwide.</div></div>
          <div className="stat-card"><div className="stat-val">SME</div><strong>Client fit</strong><div className="stat-label">Built for smaller organisations that need direct, adaptable support.</div></div>
          <div className="stat-card"><div className="stat-val">QA</div><strong>Delivery range</strong><div className="stat-label">From product support and testing through to implementation help.</div></div>
          <div className="stat-card"><div className="stat-val">NIS2</div><strong>Security awareness</strong><div className="stat-label">Practical guidance on NIS2 and GDPR where relevant.</div></div>
        </div>
      </section>

      <section className="services-bg compact-section">
        <div className="section-label">// Capabilities</div>
        <div className="section-title">Practical Services, Focused On Your Needs</div>
        <div className="page-columns" style={{ marginTop: "40px" }}>
          {capabilities.map((capability) => (
            <div className="service-card" key={capability.title}>
              <div className="service-title">{capability.title}</div>
              <p className="service-desc">{capability.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="compact-section">
        <div className="section-label">// Working Principles</div>
        <div className="section-title">How Gue Cyber Approaches Client Work</div>
        <div className="page-columns" style={{ marginTop: "40px" }}>
          {principles.map((principle) => (
            <div className="why-card" key={principle.title}>
              <div className="why-title">{principle.title}</div>
              <p className="why-desc">{principle.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="section-label">// Next Step</div>
        <div className="section-title">If You Need A Direct Technical Partner, Start There</div>
        <p className="section-sub">The fastest way to work out fit is a short conversation around your current problem, project, or delivery bottleneck.</p>
        <div className="cta-actions">
          <a href="/contact" className="btn-primary">Contact Gue Cyber</a>
          <a href="/assessment" className="btn-ghost">Book an Assessment</a>
        </div>
      </section>
    </div>
  );
}
