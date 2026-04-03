const FEATURES = [
  { icon: "🤖", title: "AI-Powered Matching",  desc: "Our smart engine analyzes your skills, experience, and preferences to surface the most relevant opportunities.", color: "rgba(79,124,255,0.15)" },
  { icon: "🔒", title: "Secure & Private",      desc: "JWT authentication and role-based access control keep your data safe and your profile visible only to the right people.", color: "rgba(124,92,255,0.15)" },
  { icon: "⚡", title: "Real-time Updates",     desc: "Get instant notifications when recruiters view your profile, shortlist you, or your application status changes.", color: "rgba(0,212,170,0.15)" },
  { icon: "📊", title: "Analytics Dashboard",   desc: "Track your application progress, profile views, and match rates with detailed visual analytics.", color: "rgba(255,179,71,0.15)" },
  { icon: "🏢", title: "Top Companies",         desc: "Access opportunities from leading startups and enterprises. Recruiters post verified, quality job openings.", color: "rgba(255,79,109,0.15)" },
  { icon: "📱", title: "Fully Responsive",       desc: "Apply from anywhere — the portal is optimized for desktop, tablet, and mobile experiences.", color: "rgba(79,124,255,0.15)" },
];

const STATS = [
  { val: "12,400+", label: "Active Jobs"   },
  { val: "3,200+",  label: "Companies"     },
  { val: "89%",     label: "Match Rate"    },
  { val: "45k+",    label: "Placements"    },
];

export default function Landing({ onNav }) {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* ── Navbar ── */}
      <nav className="nav">
        <div className="nav-logo">TalentAI</div>
        <div className="nav-links">
          <button className="nav-link">Features</button>
          <button className="nav-link">For Recruiters</button>
          <button className="nav-link">Pricing</button>
        </div>
        <div className="nav-right">
          <button className="btn btn-ghost btn-sm" onClick={() => onNav("login")}>Sign In</button>
          <button className="btn btn-primary btn-sm" onClick={() => onNav("register")}>Get Started</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-grid" />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 720 }}>
          <div className="hero-eyebrow">AI-Powered Job Matching Platform</div>
          <h1 className="hero-title">
            Find Your Dream Job<br />
            <span className="highlight">Matched by AI</span>
          </h1>
          <p className="hero-sub">
            Our intelligent matching engine analyzes your skills and experience to connect
            you with opportunities that truly fit — not just keyword searches.
          </p>
          <div className="hero-cta">
            <button
              className="btn btn-primary"
              style={{ fontSize: 15, padding: "12px 28px" }}
              onClick={() => onNav("register")}
            >
              🚀 Start for Free
            </button>
            <button
              className="btn btn-ghost"
              style={{ fontSize: 15, padding: "12px 28px" }}
              onClick={() => onNav("jobs")}
            >
              🔍 Browse Jobs
            </button>
          </div>

          {/* Hero stats */}
          <div className="hero-stats">
            {STATS.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div className="hero-stat-val">{s.val}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section" style={{ background: "var(--bg2)" }}>
        <h2 className="section-title">Everything You Need</h2>
        <p className="section-sub">
          From smart matching to analytics — built for modern job seekers and recruiters.
        </p>
        <div className="grid3" style={{ maxWidth: 1000, margin: "0 auto" }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
              <h3 style={{ fontSize: 17, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ textAlign: "center" }}>
        <div
          style={{
            maxWidth: 560, margin: "0 auto",
            background: "var(--surface)", borderRadius: 24,
            padding: "3rem 2rem",
            border: "1px solid var(--border2)",
            boxShadow: "var(--glow)",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>Ready to Get Matched?</h2>
          <p style={{ color: "var(--text2)", marginBottom: 24 }}>
            Join thousands of professionals who found their perfect role with TalentAI.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={() => onNav("register")}>
              Create Free Account
            </button>
            <button className="btn btn-ghost" onClick={() => onNav("login")}>
              Already a Member?
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
