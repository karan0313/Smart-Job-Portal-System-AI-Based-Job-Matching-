import { useState, useEffect } from "react";
import { adminAPI } from "../services/api";
import { StatCard, ProgressBar, Icon } from "../components/ui";

export function AdminHome() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getAnalytics().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>Loading analytics…</div>;
  if (!stats)  return <div style={{textAlign:"center",padding:"3rem",color:"var(--danger)"}}>Failed to load analytics.</div>;

  return (
    <>
      <div className="mb-6">
        <h2 style={{fontSize:22}}>Admin Dashboard</h2>
        <p className="muted text-sm">Live platform statistics from MongoDB</p>
      </div>
      <div className="grid4 mb-6">
        <StatCard label="Total Users"     value={stats.totalUsers}        color="#4f7cff" icon="👥"/>
        <StatCard label="Jobs Posted"     value={stats.totalJobs}         color="#00d4aa" icon="💼"/>
        <StatCard label="Applications"    value={stats.totalApplications} color="#7c5cff" icon="📝"/>
        <StatCard label="Hired"           value={stats.hiredApplications} color="#ffb347" icon="🎉"/>
      </div>
      <div className="grid2 mb-6">
        <div className="card">
          <div className="font-600 mb-4">User Breakdown</div>
          {[["Job Seekers", stats.totalSeekers, "#4f7cff"],["Recruiters", stats.totalRecruiters, "#7c5cff"]].map(([l,v,c]) => (
            <div key={l} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>{l} <span style={{color:"var(--text3)"}}>{v}</span></span></div>
              <ProgressBar value={stats.totalUsers > 0 ? Math.round(v/stats.totalUsers*100) : 0} color={c}/>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="font-600 mb-4">Application Status</div>
          {[["Pending", stats.pendingApplications,"#ffb347"],["Shortlisted", stats.shortlistedApplications,"#00d4aa"],["Hired", stats.hiredApplications,"#4f7cff"]].map(([l,v,c]) => (
            <div key={l} style={{textAlign:"center",padding:12,background:"var(--bg3)",borderRadius:"var(--r)",marginBottom:8}}>
              <div style={{fontFamily:"var(--font-display)",fontSize:24,color:c}}>{v}</div>
              <div style={{fontSize:12,color:"var(--text3)"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function AdminUsers() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    adminAPI.getAllUsers().then(r => setUsers(r.data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const toggle = async (id) => {
    try { await adminAPI.toggleUserStatus(id); load(); } catch(e) { console.error(e); }
  };
  const del = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try { await adminAPI.deleteUser(id); load(); } catch(e) { console.error(e); }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 style={{fontSize:22}}>User Management</h2>
        <span className="text-sm muted">{users.length} total users</span>
      </div>
      {loading ? <div style={{textAlign:"center",padding:"2rem",color:"var(--text2)"}}>Loading…</div>
      : (
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{fontWeight:500}}>{u.name}</td>
                  <td className="muted text-sm">{u.email}</td>
                  <td><span className={`badge ${u.role==="ADMIN"?"badge-purple":u.role==="RECRUITER"?"badge-blue":"badge-gray"}`} style={{textTransform:"capitalize"}}>{u.role?.toLowerCase()}</span></td>
                  <td><span className={`badge ${u.active?"badge-green":"badge-red"}`}>{u.active?"Active":"Suspended"}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-xs btn-ghost" onClick={() => toggle(u.id)}>{u.active?"🔒":"🔓"}</button>
                      <button className="btn btn-xs btn-ghost" style={{color:"var(--danger)"}} onClick={() => del(u.id)}>🗑️</button>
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

export function AdminAnalytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getAnalytics().then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{textAlign:"center",padding:"3rem",color:"var(--text2)"}}>Loading…</div>;
  if (!stats)  return null;

  return (
    <>
      <h2 style={{fontSize:22, marginBottom:20}}>Platform Analytics</h2>
      <div className="grid4 mb-6">
        <StatCard label="Total Users"      value={stats.totalUsers}              color="#4f7cff" icon="👥"/>
        <StatCard label="Active Jobs"      value={stats.activeJobs}              color="#00d4aa" icon="💼"/>
        <StatCard label="Total Apps"       value={stats.totalApplications}       color="#7c5cff" icon="📝"/>
        <StatCard label="Shortlisted"      value={stats.shortlistedApplications} color="#ffb347" icon="⭐"/>
      </div>
      <div className="grid2">
        <div className="card">
          <div className="font-600 mb-4">Users by Role</div>
          {[["Seekers",stats.totalSeekers,"#4f7cff"],["Recruiters",stats.totalRecruiters,"#7c5cff"]].map(([l,v,c])=>(
            <div key={l} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>{l}</span><span style={{color:c}}>{v}</span></div>
              <ProgressBar value={stats.totalUsers>0?Math.round(v/stats.totalUsers*100):0} color={c}/>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="font-600 mb-4">Applications by Status</div>
          {[["Pending",stats.pendingApplications,"#ffb347"],["Shortlisted",stats.shortlistedApplications,"#00d4aa"],["Hired",stats.hiredApplications,"#4f7cff"]].map(([l,v,c])=>(
            <div key={l} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>{l}</span><span style={{color:c}}>{v}</span></div>
              <ProgressBar value={stats.totalApplications>0?Math.round(v/stats.totalApplications*100):0} color={c}/>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
