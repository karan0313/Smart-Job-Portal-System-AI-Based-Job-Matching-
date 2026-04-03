import { SIDEBARS } from "../data/mockData";

export default function Sidebar({ role, page, setPage, onLogout }) {
  const items = role ? SIDEBARS[role] : [];

  return (
    <aside className="sidebar">
      <div className="sidebar-section">Navigation</div>

      {items.map((item) => (
        <button
          key={item.id}
          className={`sidebar-item ${page === item.id ? "active" : ""}`}
          onClick={() => setPage(item.id)}
        >
          <span style={{ fontSize: 16 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}

      <div className="sidebar-bottom">
        <div className="divider" />
        <button
          className="sidebar-item"
          onClick={onLogout}
          style={{ color: "var(--danger)" }}
        >
          <span style={{ fontSize: 16 }}>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}
