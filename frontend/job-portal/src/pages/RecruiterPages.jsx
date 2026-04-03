import { useState, useEffect } from "react";
import { jobAPI, applicationAPI } from "../services/api";
import { StatCard, Avatar, Icon } from "../components/ui";

function PostJobModal({ onClose, onPosted }) {
  const [form, setForm] = useState({ title:"", company:"", location:"", type:"Full-time", salary:"", description:"", experience:"", skills:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const update = k => e => setForm({...form, [k]: e.target.value});

  const submit = async () => {
    setLoading(true); setError(null);
    try {
      const payload = { ...form, skills: form.skills.split(",").map(s=>s.trim()).filter(Boolean) };
      await jobAPI.create(payload);
      onPosted();
    } catch(err) {
      setError(err.response?.data?.message || "Failed to post job");
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="flex items-center justify-between mb-4">
          <h3 style={{fontSize:18}}>Post a New Job</h3>
          <button className="btn btn-ghost btn-xs" onClick={onClose}>✕</button>
        </div>
        {error && <div style={{background:"rgba(255,79,109,0.1)",border:"1px solid rgba(255,79,109,0.3)",borderRadius:"var(--r)",padding:"10px 14px",marginBottom:12,fontSize:13,color:"var(--danger)"}}>⚠️ {error}</div>}
        <div className="grid2">
          <div className="field"><label>Job Title *</label><input className="input" placeholder="Senior React Developer" value={form.title} onChange={update("title")}/></div>
          <div className="field"><label>Company *</label><input className="input" placeholder="Your Company" value={form.company} onChange={update("company")}/></div>
          <div className="field"><label>Location *</label><input className="input" placeholder="Remote / City" value={form.location} onChange={update("location")}/></div>
          <div className="field"><label>Job Type</label>
            <select className="input" value={form.type} onChange={update("type")}>
              <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Remote</option><option>Hybrid</option>
            </select>
          </div>
          <div className="field"><label>Salary</label><input className="input" placeholder="$100k–$130k" value={form.salary} onChange={update("salary")}/></div>
          <div className="field"><label>Experience</label><input className="input" placeholder="3+ years" value={form.experience} onChange={update("experience")}/></div>
        </div>
        <div className="field"><label>Required Skills * (comma separated)</label><input className="input" placeholder="React, Node.js, MongoDB" value={form.skills} onChange={update("skills")}/></div>
        <div className="field"><label>Job Description *</label><textarea className="input" style={{minHeight:100}} placeholder="Describe the role…" value={form.description} onChange={update("description")}/></div>
        <div className="flex gap-3">
          <button className="btn btn-ghost" style={{flex:1,justifyContent:"center"}} onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" style={{flex:1,justifyContent:"center"}} onClick={submit} disabled={loading}>{loading?"Posting…":"Post Job 🚀"}</button>
        </div>
      </div>
    </div>
  );
}

export function RecruiterHome({ setPage, user }) {
  const [jobs, setJobs] = useState([]);
  const [showPost, setShowPost] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadJobs = () => {
    jobAPI.getMyJobs().then(r => setJobs(r.data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(loadJobs, []);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div><h2 style={{fontSize:22}}>Recruiter Dashboard</h2><p className="muted text-sm">Welcome back, {user?.name}</p></div>
        <button className="btn btn-primary" onClick={() => setShowPost(true)}>➕ Post Job</button>
      </div>
      <div className="grid4 mb-6">
        <StatCard label="Active Jobs" value={jobs.length} color="#4f7cff" icon="💼"/>
        <StatCard label="Total Applicants" value="—" color="#00d4aa" icon="👥"/>
        <StatCard label="Company" value={user?.companyName||"—"} color="#7c5cff" icon="🏢"/>
        <StatCard label="Status" value="Active" color="#ffb347" icon="✅"/>
      </div>
      <h3 style={{fontSize:16, marginBottom:12}}>My Job Postings</h3>
      {loading ? <div style={{textAlign:"center",padding:"2rem",color:"var(--text2)"}}>Loading…</div>
      : jobs.length === 0 ? (
        <div className="card" style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>
          No jobs posted yet. Click <strong>Post Job</strong> to get started!
        </div>
      ) : (
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {jobs.map(job => (
            <div key={job.id} className="card flex items-center gap-3">
              <div className="company-logo" style={{fontSize:13}}>{job.company?.charAt(0)}{job.company?.charAt(1)}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,fontSize:14}}>{job.title}</div>
                <div className="text-xs muted">{job.location} · {job.type} · {job.experience}</div>
              </div>
              <span className="badge badge-green">Active</span>
              <button className="btn btn-ghost btn-xs" onClick={() => setPage("recruiter-applicants")}>View Applicants</button>
            </div>
          ))}
        </div>
      )}
      {showPost && <PostJobModal onClose={() => setShowPost(false)} onPosted={() => { setShowPost(false); loadJobs(); }}/>}
    </>
  );
}

export function RecruiterJobs({ user }) {
  const [jobs, setJobs] = useState([]);
  const [showPost, setShowPost] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadJobs = () => {
    jobAPI.getMyJobs().then(r => setJobs(r.data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(loadJobs, []);

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try { await jobAPI.delete(id); loadJobs(); } catch(e) { console.error(e); }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 style={{fontSize:22}}>My Job Postings</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setShowPost(true)}>➕ Post New Job</button>
      </div>
      {loading ? <div style={{textAlign:"center",padding:"2rem",color:"var(--text2)"}}>Loading…</div>
      : jobs.length === 0 ? (
        <div className="card" style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>No jobs yet.</div>
      ) : (
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {jobs.map(job => (
            <div key={job.id} className="card flex items-center gap-4">
              <div className="company-logo">{job.company?.charAt(0)}{job.company?.charAt(1)}</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{job.title}</div>
                <div className="text-sm muted">{job.location} · {job.type} · {job.salary}</div>
                <div className="skills-row mt-2">{(job.skills||[]).map(s=><span key={s} className="skill-tag">{s}</span>)}</div>
              </div>
              <span className="badge badge-green">Active</span>
              <button className="btn btn-ghost btn-xs" style={{color:"var(--danger)"}} onClick={() => deleteJob(job.id)}>🗑️</button>
            </div>
          ))}
        </div>
      )}
      {showPost && <PostJobModal onClose={() => setShowPost(false)} onPosted={() => { setShowPost(false); loadJobs(); }}/>}
    </>
  );
}

export function RecruiterApplicants() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    jobAPI.getMyJobs().then(r => { setJobs(r.data); if(r.data.length>0) setSelectedJob(r.data[0].id); }).catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedJob) return;
    setLoading(true);
    applicationAPI.getForJob(selectedJob).then(r => setApplicants(r.data)).catch(console.error).finally(() => setLoading(false));
  }, [selectedJob]);

  const updateStatus = async (appId, status) => {
    try {
      await applicationAPI.updateStatus(appId, status);
      setApplicants(p => p.map(a => a.id===appId ? {...a, status} : a));
    } catch(e) { console.error(e); }
  };

  const statusColors = { PENDING:"badge-orange", SHORTLISTED:"badge-green", REJECTED:"badge-red", HIRED:"badge-purple" };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 style={{fontSize:22}}>Applicants</h2>
        {jobs.length > 0 && (
          <select className="input" style={{width:"auto"}} value={selectedJob||""} onChange={e => setSelectedJob(e.target.value)}>
            {jobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
          </select>
        )}
      </div>

      {jobs.length === 0 ? (
        <div className="card" style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>Post a job first to see applicants.</div>
      ) : loading ? (
        <div style={{textAlign:"center",padding:"2rem",color:"var(--text2)"}}>Loading applicants…</div>
      ) : applicants.length === 0 ? (
        <div className="card" style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>No applicants yet for this job.</div>
      ) : (
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <table className="table">
            <thead><tr><th>Applicant ID</th><th>Match Score</th><th>Applied</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {applicants.map(a => (
                <tr key={a.id}>
                  <td className="text-sm" style={{fontFamily:"var(--font-mono)"}}>{a.seekerId?.slice(0,12)}…</td>
                  <td><span style={{fontFamily:"var(--font-mono)",fontSize:13,color:a.matchScore>=80?"#00d4aa":"#4f7cff"}}>{a.matchScore}%</span></td>
                  <td className="text-sm muted">{new Date(a.appliedAt).toLocaleDateString()}</td>
                  <td><span className={`badge ${statusColors[a.status]||"badge-gray"}`} style={{textTransform:"capitalize"}}>{a.status?.toLowerCase()}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-xs btn-success" onClick={() => updateStatus(a.id,"SHORTLISTED")}>✓ Shortlist</button>
                      <button className="btn btn-xs btn-danger"  onClick={() => updateStatus(a.id,"REJECTED")}>✕ Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
