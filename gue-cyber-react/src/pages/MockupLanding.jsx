import { useEffect, useState } from "react";
import "./mockupLanding.css";

export default function MockupLanding() {
  const [threatFeed, setThreatFeed] = useState({ status: "loading" });

  useEffect(() => {
    let active = true;
    let refreshTimer;
    let controller;

    async function refreshFeed() {
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch("https://kuber.guecyber.com/api/public/cisa-kev", {
          signal: controller.signal,
          credentials: "omit",
        });
        if (!response.ok) throw new Error("Threat feed request failed");
        const data = await response.json();
        if (
          !Array.isArray(data.entries) ||
          typeof data.updated_at !== "string" ||
          Number.isNaN(Date.parse(data.updated_at)) ||
          !data.entries.every((entry) =>
            typeof entry.id === "string" &&
            typeof entry.title === "string" &&
            typeof entry.date_added === "string"
          )
        ) {
          throw new Error("Invalid threat feed response");
        }
        if (active) setThreatFeed({ status: "ready", data });
      } catch {
        if (active) setThreatFeed({ status: "error" });
      } finally {
        clearTimeout(timeout);
        if (active) refreshTimer = setTimeout(refreshFeed, 300000);
      }
    }

    refreshFeed();
    return () => {
      active = false;
      clearTimeout(refreshTimer);
      controller?.abort();
    };
  }, []);

  return (
    <div className="mockup-landing">
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="hero-badge">Gue Cyber Limited · Technology Without Borders</div>
          <h1>
            <span className="hero-line">AI, Software &amp;</span>
            <span className="hero-line">Cybersecurity</span>
            <span className="hero-line">Partner <em>Worldwide</em></span>
          </h1>
          <p className="hero-sub">
            We help organisations train, evaluate, and deploy AI models and agents, alongside software development,
            IT consultancy, and practical security support.
          </p>
          <div className="hero-nis2">
            ℹ️ <strong>NIS2 &amp; GDPR awareness matters.</strong> We can help your team understand the basics and point you to the
            right resources and certified partners for full compliance delivery.
          </div>
          <div className="hero-actions">
            <a href="/assessment" className="btn-primary">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
              Book a Free Assessment
            </a>
            <a href="/services" className="btn-ghost">Explore AI Services →</a>
            <a href="#gueinsight" className="btn-ghost">See GueInsight →</a>
          </div>
        </div>
      </section>

      <div className="trust-bar">
        <div className="trust-item">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          Supporting clients worldwide
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></svg>
          AI models, agents &amp; safety
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 13c0 6.075-4.925 11-11 11S1 19.075 1 13c0-.65.062-1.285.18-1.9L12 14z" /></svg>
          IT consultancy &amp; software delivery
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
          GueInsight — Own Threat Platform
        </div>
      </div>

      <section id="services" className="services-bg">
        <div className="section-label">// What We Do</div>
        <div className="section-title">AI &amp; Technology Services<br />Built for Your Organisation</div>
        <p className="section-sub">From AI model and agent development to software, cloud, and security awareness — practical technology services for organisations and individuals worldwide.</p>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🤖</div>
            <div className="service-title">AI Models &amp; Agents</div>
            <p className="service-desc">Training and deployment support for AI models and agents, helping turn AI capabilities into practical solutions.</p>
            <span className="service-tag">MODELS · AGENTS · DEPLOYMENT</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🧪</div>
            <div className="service-title">AI Evaluation &amp; Safety</div>
            <p className="service-desc">Reinforcement Learning from Human Feedback (RLHF) output evaluation, AI safety testing, and model behaviour assessment.</p>
            <span className="service-tag">RLHF · SAFETY · EVALUATION</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🛡️</div>
            <div className="service-title">IT Consultancy</div>
            <p className="service-desc">Practical IT support and technology advice for individuals and small businesses. Software setup, systems help, hardware troubleshooting, and technology guidance.</p>
            <span className="service-tag">CONSULTANCY · ON-DEMAND</span>
          </div>
          <div className="service-card">
            <div className="service-icon">📋</div>
            <div className="service-title">Software Development</div>
            <p className="service-desc">Full-stack development using .NET, Blazor, .NET MAUI, and web technologies. From small business websites to custom internal tools and cross-platform apps.</p>
            <span className="service-tag">.NET · BLAZOR · MAUI · WEB</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🔍</div>
            <div className="service-title">Software Testing &amp; QA</div>
            <p className="service-desc">Manual, exploratory, and regression testing for web and mobile applications. Clear bug reports with reproduction steps, screenshots, and videos.</p>
            <span className="service-tag">MANUAL · EXPLORATORY · REGRESSION</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🏗️</div>
            <div className="service-title">Cloud &amp; DevOps Support</div>
            <p className="service-desc">Help setting up Azure, GitHub Actions, CI/CD pipelines, and cloud infrastructure for small teams and projects. Practical, hands-on assistance.</p>
            <span className="service-tag">AZURE · GITHUB ACTIONS · CI/CD</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🚨</div>
            <div className="service-title">Security Awareness</div>
            <p className="service-desc">Basic security awareness guidance for small teams: good practices, password hygiene, phishing awareness, and understanding your digital risk.</p>
            <span className="service-tag">AWARENESS · EDUCATION · BASICS</span>
          </div>
          <div className="service-card">
            <div className="service-icon">🎓</div>
            <div className="service-title">IT Training &amp; Mentoring</div>
            <p className="service-desc">Technology and software development training and mentoring for individuals and teams.</p>
            <span className="service-tag">TRAINING · MENTORING · BOOTCAMP</span>
          </div>
        </div>
      </section>

      <section id="nis2">
        <div className="nis2-banner">
          <div className="nis2-text">
            <h3>ℹ️ Curious About NIS2 or GDPR?</h3>
            <p>NIS2 and GDPR affect many European businesses. We can help you understand the basics and what questions to ask. For full compliance delivery, we can connect you with certified specialists.</p>
          </div>
          <a href="/assessment" className="btn-primary" style={{ flexShrink: 0 }}>Ask Us About NIS2 →</a>
        </div>
      </section>

      <section id="gueinsight" className="insight-section">
        <div className="insight-inner">
          <div>
            <div className="insight-badge">⚡ OUR PRODUCT</div>
            <div className="section-label">// Built In-House</div>
            <div className="section-title" style={{ marginBottom: "16px" }}>GueInsight</div>
            <p style={{ color: "var(--gray)", lineHeight: 1.75, marginBottom: "24px", fontSize: "1.05rem" }}>
              A subscription-based threat intelligence platform that gives your team and organisation real-time cybersecurity insights — built and operated entirely by Gue Cyber.
            </p>
            <p style={{ color: "var(--gray)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "32px" }}>
              Most cybersecurity consultants sell you their time. We also give you a tool. GueInsight delivers continuous threat analysis, security alerts, and intelligence reporting — so your team stays aware between engagements.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a href="https://insights.guecyber.com" target="_blank" rel="noreferrer" className="btn-primary">Try GueInsight →</a>
              <a href="#contact" className="btn-ghost">Request a Demo</a>
            </div>
          </div>
          <div className="insight-screen">
            <div className="screen-bar">
              <div className="screen-dot" style={{ background: "#FF5F57" }}></div>
              <div className="screen-dot" style={{ background: "#FFBD2E" }}></div>
              <div className="screen-dot" style={{ background: "#28CA41" }}></div>
              <div className="screen-url">insights.guecyber.com · Dashboard</div>
            </div>
            <div className="screen-body" aria-live="polite">
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--cyan)", marginBottom: "16px" }}>
                PUBLIC THREAT INTELLIGENCE — CISA KEV CATALOG
              </div>
              {threatFeed.status === "loading" && <div className="threat-label">Loading public threat feed…</div>}
              {threatFeed.status === "error" && <div className="threat-label">Public threat feed temporarily unavailable.</div>}
              {threatFeed.status === "ready" && (
                <>
                  {threatFeed.data.entries.length === 0 && <div className="threat-label">No catalog entries available.</div>}
                  {threatFeed.data.entries.map((entry) => (
                    <div className="screen-row" key={entry.id}>
                      <span className="threat-label"><strong>{entry.id}</strong> — {entry.title}</span>
                      <span className="threat-label">{entry.date_added}</span>
                    </div>
                  ))}
                  <div className="screen-metric">
                    <div className="metric-label">
                      Catalog updated: {threatFeed.data.updated_at.slice(0, 10)}
                    </div>
                    <a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noreferrer">
                      Source: CISA KEV
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="section-label">// Why Gue Cyber</div>
        <div className="section-title">Practical Expertise<br />With a Personal Approach</div>
        <p className="section-sub">Gue Cyber combines technical delivery and security awareness with clear communication and a practical approach to client needs.</p>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-num">2026</div>
            <div className="why-title">A Company With Global Ambition</div>
            <p className="why-desc">Gue Cyber Limited brings practical technology support to organisations wherever they operate.</p>
          </div>
          <div className="why-card">
            <div className="why-num">IT</div>
            <div className="why-title">Technology and Security Together</div>
            <p className="why-desc">Our services bring IT consultancy, software development, and security awareness together around your needs.</p>
          </div>
          <div className="why-card">
            <div className="why-num">🌐</div>
            <div className="why-title">A Worldwide Outlook</div>
            <p className="why-desc">Our services are designed for clients around the world, with solutions tailored to their needs.</p>
          </div>
          <div className="why-card">
            <div className="why-num">01</div>
            <div className="why-title">Clear, Direct Collaboration</div>
            <p className="why-desc">We focus on accessible communication, practical recommendations, and delivery tailored to each client's needs.</p>
          </div>
        </div>

        <div className="about-stats" style={{ marginTop: "56px", maxWidth: "680px" }}>
          <div className="stat-card"><div className="stat-val">2026</div><div className="stat-label">Gue Cyber Limited incorporated in Ireland</div></div>
          <div className="stat-card"><div className="stat-val">NIS2</div><div className="stat-label">Security and compliance awareness</div></div>
          <div className="stat-card"><div className="stat-val">Global</div><div className="stat-label">Services for clients worldwide</div></div>
          <div className="stat-card"><div className="stat-val">IT</div><div className="stat-label">Practical technology support</div></div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="section-label">// Get Started</div>
        <div className="section-title">Ready to Secure<br />Your Organisation?</div>
        <p className="section-sub">Start with a free security assessment. We'll identify your biggest risks and show you exactly where to focus.</p>
        <div className="cta-actions">
          <a href="/assessment" className="btn-primary">📧 Book a Free Security Assessment</a>
          <a href="https://insights.guecyber.com" target="_blank" rel="noreferrer" className="btn-ghost">Try GueInsight →</a>
        </div>
        <p style={{ marginTop: "28px", fontSize: "0.82rem", color: "var(--gray)" }}>
          Or connect on <a href="https://www.linkedin.com/company/gue-cyber/home/?viewAsMember=true" target="_blank" rel="noreferrer" style={{ color: "var(--cyan)", textDecoration: "none" }}>LinkedIn</a>
          {' '}· Worldwide
        </p>
      </section>

    </div>
  );
}
