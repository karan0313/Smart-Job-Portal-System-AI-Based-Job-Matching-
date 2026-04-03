import { useState, useEffect } from "react";
import { jobAPI, applicationAPI, userAPI } from "../services/api";
import { StatCard, ProgressBar, MatchBadge, Avatar, Icon } from "../components/ui";

// ─── Apply Modal ───────────────────────────────────────────────────────────────
function ApplyModal({ job, onClose, onConfirm }) {
  const [step, setStep] = useState(1);
  const [cover, setCover] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async () => {
    setLoading(true); setError(null);
    try {
      await applicationAPI.apply({ jobId: job.id, coverLetter: cover });
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply");
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ fontSize: 18 }}>Apply for {job.title}</h3>
          <button className="btn btn-ghost btn-xs" onClick={onClose}>✕</button>
        </div>

        {step === 1 && (
          <>
            <div className="card mb-4" style={{ background: "var(--bg3)" }}>
              <div className="flex items-center gap-3">
                <div className="company-logo">{job.company?.charAt(0)}{job.company?.charAt(1)}</div>
                <div>
                  <div style={{ fontWeight: 600 }}>{job.title}</div>
                  <div className="text-sm muted">{job.company} · {job.location}</div>
                </div>
              </div>
              <div className="skills-row mt-3">
                {(job.skills || []).map((s) => <span key={s} className="skill-tag">{s}</span>)}
              </div>
            </div>

            {error && (
              <div style={{ background: "rgba(255,79,109,0.1)", border: "1px solid rgba(255,79,109,0.3)",
                borderRadius: "var(--r)", padding: "10px 14px", marginBottom: 12,
                fontSize: 13, color: "var(--danger)" }}>⚠️ {error}</div>
            )}

            <div className="field">
              <label>Cover Letter (Optional)</label>
              <textarea className="input" placeholder="Tell them why you're a great fit…"
                value={cover} onChange={(e) => setCover(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}
                onClick={submit} disabled={loading}>
                {loading ? "Submitting…" : "Submit Application →"}
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>✅</div>
              <h3 style={{ fontSize: 20, marginBottom: 8 }}>Application Submitted!</h3>
              <p className="muted" style={{ fontSize: 14 }}>
                Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong> was sent successfully.
              </p>
            </div>
            <button className="btn btn-primary w-full" style={{ justifyContent: "center" }} onClick={onConfirm}>Done</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Seeker Home ───────────────────────────────────────────────────────────────
export function SeekerHome({ setPage, user }) {
  const [matches, setMatches]   = useState([]);
  const [apps,    setApps]      = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [mRes, aRes] = await Promise.all([
          jobAPI.getMatches(),
          applicationAPI.getMine(),
        ]);
        setMatches(mRes.data.slice(0, 3));
        setApps(aRes.data);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  const shortlisted = apps.filter(a => a.status === "SHORTLISTED").length;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 style={{ fontSize: 22 }}>Good morning, {user?.name?.split(" ")[0]} 👋</h2>
          <p className="muted text-sm">You have <span className="accent">{matches.length} AI job matches</span> today</p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setPage("seeker-jobs")}>🔍 Browse Jobs</button>
      </div>

      <div className="grid4 mb-6">
        <StatCard label="Applications" value={apps.length}   color="#4f7cff" icon="📝" />
        <StatCard label="Shortlisted"  value={shortlisted}   color="#00d4aa" icon="⭐" />
        <StatCard label="AI Matches"   value={matches.length} color="#7c5cff" icon="🧠" />
        <StatCard label="Profile"      value="Active"         color="#ffb347" icon="👤" />
      </div>

      <div className="grid2">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 style={{ fontSize: 16 }}>Top AI Matches</h3>
            <button className="btn btn-ghost btn-xs" onClick={() => setPage("seeker-jobs")}>View all →</button>
          </div>
          {loading ? (
            <div style={{ textAlign:"center", padding:"2rem", color:"var(--text2)" }}>Loading matches…</div>
          ) : matches.length === 0 ? (
            <div className="card" style={{ textAlign:"center", padding:"2rem", color:"var(--text2)" }}>
              No matches yet. Complete your profile with skills!
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {matches.map(({ job, matchScore }) => (
                <div key={job.id} className="job-card" onClick={() => setPage("seeker-jobs")}>
                  <span className="match-score" style={{ color: matchScore>=80?"#00d4aa":"#4f7cff" }}>
                    🧠 {matchScore}% match
                  </span>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="company-logo">{job.company?.charAt(0)}{job.company?.charAt(1)}</div>
                    <div>
                      <div style={{ fontWeight:600, fontSize:14 }}>{job.title}</div>
                      <div className="text-xs muted">{job.company} · {job.salary}</div>
                    </div>
                  </div>
                  <div className="skills-row">
                    {(job.skills||[]).slice(0,3).map(s => <span key={s} className="skill-tag">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 style={{ fontSize:16, marginBottom:12 }}>Recent Applications</h3>
          {apps.length === 0 ? (
            <div className="card" style={{ textAlign:"center", padding:"2rem", color:"var(--text2)" }}>
              No applications yet. Browse jobs and apply!
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {apps.slice(0,5).map((app) => {
                const colors = { PENDING:"badge-orange", SHORTLISTED:"badge-green", REJECTED:"badge-red", HIRED:"badge-purple" };
                return (
                  <div key={app.id} className="card flex items-center gap-3" style={{ padding:"10px 14px" }}>
                    <div style={{ flex:1, fontSize:13 }}>
                      <div style={{ fontWeight:600 }}>{app.jobId}</div>
                      <div className="text-xs muted">Score: {app.matchScore}%</div>
                    </div>
                    <span className={`badge ${colors[app.status]||"badge-gray"}`}
                      style={{ textTransform:"capitalize" }}>{app.status?.toLowerCase()}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Seeker Jobs ───────────────────────────────────────────────────────────────
export function SeekerJobs() {
  const [jobs,       setJobs]      = useState([]);
  const [matches,    setMatches]   = useState([]);
  const [appliedIds, setAppliedIds]= useState(new Set());
  const [showApply,  setShowApply] = useState(null);
  const [loading,    setLoading]   = useState(true);
  const [search,     setSearch]    = useState("");
  const [filterType, setFilter]    = useState("all");
  const [viewMode,   setViewMode]  = useState("all"); // "all" | "matches"

  useEffect(() => {
    const load = async () => {
      try {
        const [jRes, mRes, aRes] = await Promise.all([
          jobAPI.getAll(),
          jobAPI.getMatches(),
          applicationAPI.getMine(),
        ]);
        setJobs(jRes.data);
        setMatches(mRes.data);
        const ids = new Set(aRes.data.map(a => a.jobId));
        setAppliedIds(ids);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    load();
  }, []);

  // Build display list — merge match scores into jobs
  const matchMap = {};
  matches.forEach(({ job, matchScore }) => { matchMap[job.id] = matchScore; });

  const displayJobs = (viewMode === "matches"
    ? matches.map(({ job, matchScore }) => ({ ...job, matchScore }))
    : jobs.map(j => ({ ...j, matchScore: matchMap[j.id] || null }))
  ).filter(j => {
    const q = search.toLowerCase();
    const mQ = !q || j.title?.toLowerCase().includes(q) || j.company?.toLowerCase().includes(q) ||
               (j.skills||[]).some(s => s.toLowerCase().includes(q));
    const mT = filterType === "all" || j.type?.toLowerCase().includes(filterType.toLowerCase());
    return mQ && mT;
  });

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 style={{ fontSize:22 }}>Browse Jobs</h2>
        <div className="tabs">
          <button className={`tab ${viewMode==="all"?"active":""}`} onClick={() => setViewMode("all")}>All Jobs</button>
          <button className={`tab ${viewMode==="matches"?"active":""}`} onClick={() => setViewMode("matches")}>🧠 AI Matches</button>
        </div>
      </div>

      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <div className="search-bar" style={{ flex:1, minWidth:200 }}>
          <span>🔍</span>
          <input placeholder="Search jobs, skills, companies…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input" style={{ width:"auto" }} value={filterType} onChange={e => setFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option value="full">Full-time</option>
          <option value="contract">Contract</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

      {loading ? (
        <div style={{ textAlign:"center", padding:"3rem", color:"var(--text2)" }}>Loading jobs…</div>
      ) : displayJobs.length === 0 ? (
        <div className="card" style={{ textAlign:"center", padding:"3rem", color:"var(--text2)" }}>
          No jobs found. Try a different search.
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {displayJobs.map((job) => {
            const applied = appliedIds.has(job.id);
            return (
              <div key={job.id} className="job-card" style={job.matchScore>=90?{borderColor:"rgba(0,212,170,0.3)"}:{}}>
                {job.matchScore && (
                  <span className="match-score" style={{ color: job.matchScore>=80?"#00d4aa":"#4f7cff" }}>
                    🧠 {job.matchScore}% match
                  </span>
                )}
                <div className="flex gap-3 mb-3">
                  <div className="company-logo">{job.company?.charAt(0)}{job.company?.charAt(1)}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:15, paddingRight:110 }}>{job.title}</div>
                    <div className="text-sm muted">{job.company}</div>
                    <div style={{ display:"flex", gap:12, marginTop:4, flexWrap:"wrap" }}>
                      <span className="text-xs muted">📍 {job.location}</span>
                      <span className="text-xs muted">💼 {job.type}</span>
                      {job.salary && <span className="text-xs muted">💰 {job.salary}</span>}
                      {job.experience && <span className="text-xs muted">🎓 {job.experience}</span>}
                    </div>
                  </div>
                </div>
                <div className="skills-row mb-3">
                  {(job.skills||[]).map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
                <div className="flex gap-2">
                  <button
                    className={`btn ${applied?"btn-ghost":"btn-primary"} btn-sm`}
                    onClick={(e) => { e.stopPropagation(); if (!applied) setShowApply(job); }}
                    disabled={applied}>
                    {applied ? "✓ Applied" : "Apply Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showApply && (
        <ApplyModal
          job={showApply}
          onClose={() => setShowApply(null)}
          onConfirm={() => {
            setAppliedIds(prev => new Set([...prev, showApply.id]));
            setShowApply(null);
          }}
        />
      )}
    </>
  );
}

// ─── Seeker Applications ───────────────────────────────────────────────────────
export function SeekerApplications() {
  const [apps,    setApps]    = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationAPI.getMine()
      .then(res => setApps(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const counts = {
    total:       apps.length,
    shortlisted: apps.filter(a => a.status==="SHORTLISTED").length,
    pending:     apps.filter(a => a.status==="PENDING").length,
    rejected:    apps.filter(a => a.status==="REJECTED").length,
  };

  const statusColors = { PENDING:"badge-orange", SHORTLISTED:"badge-green", REJECTED:"badge-red", HIRED:"badge-purple" };

  return (
    <>
      <h2 style={{ fontSize:22, marginBottom:20 }}>My Applications</h2>
      <div className="grid4 mb-6">
        <StatCard label="Total Applied"  value={counts.total}       color="#4f7cff" icon="📝" />
        <StatCard label="Shortlisted"    value={counts.shortlisted} color="#00d4aa" icon="⭐" />
        <StatCard label="Pending"        value={counts.pending}     color="#ffb347" icon="🔍" />
        <StatCard label="Rejected"       value={counts.rejected}    color="#ff4f6d" icon="❌" />
      </div>

      {loading ? (
        <div style={{ textAlign:"center", padding:"2rem", color:"var(--text2)" }}>Loading…</div>
      ) : apps.length === 0 ? (
        <div className="card" style={{ textAlign:"center", padding:"3rem", color:"var(--text2)" }}>
          No applications yet. Browse jobs and start applying!
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {apps.map(app => (
            <div key={app.id} className="card flex items-center gap-4">
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600 }}>Job ID: {app.jobId}</div>
                <div className="text-xs muted mt-1">
                  Applied: {new Date(app.appliedAt).toLocaleDateString()} · Match Score: {app.matchScore}%
                </div>
              </div>
              <span className={`badge ${statusColors[app.status]||"badge-gray"}`}
                style={{ textTransform:"capitalize" }}>{app.status?.toLowerCase()}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ─── Seeker Profile ────────────────────────────────────────────────────────────
export function SeekerProfile({ user }) {
  const [profile,   setProfile]   = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [editSkills,setEditSkills]= useState("");
  const [saved,     setSaved]     = useState(false);

  useEffect(() => {
    userAPI.getMe()
      .then(res => { setProfile(res.data); setEditSkills((res.data.skills||[]).join(", ")); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const saveSkills = async () => {
    setSaving(true);
    try {
      const skills = editSkills.split(",").map(s=>s.trim()).filter(Boolean);
      const res = await userAPI.updateMe({ skills });
      setProfile(res.data); setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch(e) { console.error(e); }
    finally { setSaving(false); }
  };

  if (loading) return <div style={{ textAlign:"center", padding:"3rem", color:"var(--text2)" }}>Loading profile…</div>;
  if (!profile) return null;

  return (
    <>
      <h2 style={{ fontSize:22, marginBottom:20 }}>My Profile</h2>
      <div className="profile-header mb-4">
        <div className="flex items-center gap-4">
          <Avatar initials={profile.name?.split(" ").map(n=>n[0]).join("").slice(0,2)} size={72} color="#4f7cff" />
          <div>
            <h3 style={{ fontSize:22 }}>{profile.name}</h3>
            <div className="muted">{profile.email}</div>
            {profile.location && <div className="muted text-sm">📍 {profile.location}</div>}
            <div className="flex gap-2 mt-2">
              <span className="badge badge-blue">Role: {profile.role}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tabs mb-4">
        {["overview","skills"].map(t => (
          <button key={t} className={`tab ${activeTab===t?"active":""}`}
            onClick={() => setActiveTab(t)} style={{ textTransform:"capitalize" }}>{t}</button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="grid2">
          <div className="card">
            <div className="font-600 mb-3">About</div>
            <p className="text-sm muted" style={{ lineHeight:1.7 }}>
              {profile.bio || "No bio added yet."}
            </p>
            <div className="divider"/>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {[["✉️", profile.email],["📍", profile.location||"Not set"],["🎓", profile.education||"Not set"],["💼", profile.experience||"Not set"]].map(([i,v]) => (
                <div key={i} className="text-sm flex items-center gap-2"><span>{i}</span><span className="muted">{v}</span></div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="font-600 mb-3">Current Skills</div>
            <div className="skills-row">
              {(profile.skills||[]).length === 0
                ? <span className="muted text-sm">No skills added yet. Go to Skills tab to add.</span>
                : (profile.skills||[]).map(s => <span key={s} className="skill-tag match">{s}</span>)
              }
            </div>
          </div>
        </div>
      )}

      {activeTab === "skills" && (
        <div className="card">
          <div className="font-600 mb-3">Edit Your Skills</div>
          <p className="text-sm muted mb-3">Enter your skills separated by commas. These are used for AI job matching.</p>
          <textarea className="input" style={{ minHeight:100 }}
            placeholder="React, Spring Boot, MongoDB, Docker, TypeScript…"
            value={editSkills} onChange={e => setEditSkills(e.target.value)} />
          <div className="flex gap-3 mt-3">
            <button className="btn btn-primary" onClick={saveSkills} disabled={saving}>
              {saving ? "Saving…" : saved ? "✓ Saved!" : "Save Skills"}
            </button>
          </div>
          {(profile.skills||[]).length > 0 && (
            <>
              <div className="divider"/>
              <div className="font-600 mb-3">Current Skills</div>
              <div className="skills-row">
                {(profile.skills||[]).map(s => <span key={s} className="skill-tag match">{s}</span>)}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
