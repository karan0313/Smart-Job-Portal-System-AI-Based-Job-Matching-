// src/components/ui/Icon.jsx
export const Icon = ({ n, size = 16 }) => {
  const icons = {
    home: "🏠", search: "🔍", briefcase: "💼", user: "👤", chart: "📊",
    plus: "➕", settings: "⚙️", logout: "🚪", bell: "🔔", mail: "✉️",
    star: "⭐", check: "✓", x: "✕", arrow: "→", brain: "🧠",
    building: "🏢", map: "📍", clock: "⏰", people: "👥", fire: "🔥",
    shield: "🛡️", rocket: "🚀", diamond: "💎", zap: "⚡", eye: "👁️",
    edit: "✏️", trash: "🗑️", filter: "🔧", upload: "📤", download: "📥",
    link: "🔗", phone: "📱", globe: "🌐", ai: "🤖", lock: "🔒",
  };
  return <span style={{ fontSize: size, lineHeight: 1 }}>{icons[n] || "•"}</span>;
};

// src/components/ui/Avatar.jsx
export const Avatar = ({ initials, size = 36, color = "#4f7cff" }) => (
  <div
    className="avatar"
    style={{ width: size, height: size, background: `${color}22`, color, fontSize: size * 0.38 }}
  >
    {initials}
  </div>
);

// src/components/ui/MatchBadge.jsx
export const MatchBadge = ({ score }) => {
  const color =
    score >= 90 ? "#00d4aa" :
    score >= 75 ? "#4f7cff" :
    score >= 60 ? "#ffb347" : "#8b92b3";
  return (
    <span className="match-score" style={{ color }}>
      <Icon n="brain" size={13} /> {score}% match
    </span>
  );
};

// src/components/ui/StatCard.jsx
export const StatCard = ({ label, value, change, color = "#4f7cff", icon }) => (
  <div className="stat-card" style={{ "--glow-color": `${color}18` }}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm muted">{label}</span>
      <span style={{ fontSize: 22 }}>{icon}</span>
    </div>
    <div className="stat-val" style={{ color }}>{value}</div>
    {change && (
      <div
        className="stat-change"
        style={{ color: change.startsWith("+") ? "#00d4aa" : "#ff4f6d" }}
      >
        {change}
      </div>
    )}
  </div>
);

// src/components/ui/ProgressBar.jsx
export const ProgressBar = ({ value, color }) => (
  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${value}%`, background: color || undefined }}
    />
  </div>
);
