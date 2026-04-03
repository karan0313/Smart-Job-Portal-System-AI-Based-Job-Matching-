import { useState } from "react";

export default function AuthPage({ mode, onNav, onLogin, onRegister, error, loading }) {
  const [tab,  setTab]  = useState("SEEKER");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "SEEKER" });

  const isLogin = mode === "login";

  const handleSubmit = () => {
    if (isLogin) {
      onLogin({ email: form.email, password: form.password });
    } else {
      onRegister({ name: form.name, email: form.email, password: form.password, role: tab });
    }
  };

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="auth-page">
      <div style={{ width: "100%", maxWidth: 440, position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div className="nav-logo" style={{ fontSize: 26, display: "inline-block", marginBottom: 8 }}>TalentAI</div>
          <h2 style={{ fontSize: 24, fontWeight: 600 }}>{isLogin ? "Welcome back" : "Create your account"}</h2>
          <p style={{ color: "var(--text2)", fontSize: 14, marginTop: 4 }}>
            {isLogin ? "Sign in to continue" : "Start matching with great opportunities"}
          </p>
        </div>

        {/* Role tabs — register only */}
        {!isLogin && (
          <div className="tabs mb-4">
            {[["SEEKER","👤 Job Seeker"],["RECRUITER","🏢 Recruiter"],["ADMIN","🛡️ Admin"]].map(([r, l]) => (
              <button key={r} className={`tab ${tab === r ? "active" : ""}`}
                onClick={() => setTab(r)} style={{ flex: 1 }}>{l}</button>
            ))}
          </div>
        )}

        <div className="card auth-card">
          {/* Error banner */}
          {error && (
            <div style={{ background: "rgba(255,79,109,0.1)", border: "1px solid rgba(255,79,109,0.3)",
              borderRadius: "var(--r)", padding: "10px 14px", marginBottom: 16,
              fontSize: 13, color: "var(--danger)" }}>
              ⚠️ {error}
            </div>
          )}

          {!isLogin && (
            <div className="field">
              <label>Full Name</label>
              <input className="input" placeholder="John Doe" value={form.name} onChange={update("name")} />
            </div>
          )}
          <div className="field">
            <label>Email Address</label>
            <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={update("email")} />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" type="password" placeholder="••••••••" value={form.password} onChange={update("password")} />
          </div>

          {isLogin && (
            <div style={{ textAlign: "right", marginTop: -8, marginBottom: 14 }}>
              <span style={{ fontSize: 13, color: "var(--accent)", cursor: "pointer" }}>Forgot password?</span>
            </div>
          )}

          <button className="btn btn-primary w-full" style={{ justifyContent: "center", padding: "11px" }}
            onClick={handleSubmit} disabled={loading}>
            {loading
              ? <span style={{ animation: "pulse 1s infinite" }}>Please wait…</span>
              : isLogin ? "Sign In" : `Create ${tab.charAt(0) + tab.slice(1).toLowerCase()} Account`}
          </button>
        </div>

        <p style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: "var(--text2)" }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span style={{ color: "var(--accent)", cursor: "pointer" }}
            onClick={() => onNav(isLogin ? "register" : "login")}>
            {isLogin ? "Sign up" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  );
}
