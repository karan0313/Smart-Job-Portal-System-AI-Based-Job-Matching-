import { Avatar } from "./ui";
import { SIDEBARS } from "../data/mockData";

export default function Navbar({ role, page, setPage, onLogout, onLogoClick, user }) {
  const sidebarItems = role ? (SIDEBARS[role] || []) : [];
  const initials = user?.name?.split(" ").map(n=>n[0]).join("").slice(0,2) || "??";
  const colors = { seeker:"#4f7cff", recruiter:"#7c5cff", admin:"#00d4aa" };

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={onLogoClick}>TalentAI</div>
      <div className="nav-links">
        {sidebarItems.map(item => (
          <button key={item.id} className={`nav-link ${page===item.id?"active":""}`} onClick={() => setPage(item.id)}>
            {item.icon} {item.label}
          </button>
        ))}
      </div>
      <div className="nav-right">
        <div className="flex items-center gap-2" style={{padding:"4px 10px",background:"var(--surface)",borderRadius:"var(--r)",border:"1px solid var(--border)"}}>
          <Avatar initials={initials} size={26} color={colors[role]||"#4f7cff"}/>
          <div>
            <div style={{fontSize:12,fontWeight:600,lineHeight:1.2}}>{user?.name || "User"}</div>
            <div style={{fontSize:10,color:"var(--text3)",textTransform:"capitalize"}}>{role}</div>
          </div>
        </div>
        <button className="btn btn-ghost btn-xs" onClick={onLogout} title="Logout">🚪</button>
      </div>
    </nav>
  );
}
