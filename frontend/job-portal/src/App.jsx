import "./styles/global.css";
import "./styles/components.css";
import "./styles/layout.css";

import { useAuth }   from "./hooks/useAuth";
import Navbar        from "./components/Navbar";
import Sidebar       from "./components/Sidebar";
import Landing       from "./pages/Landing";
import AuthPage      from "./pages/AuthPage";

import { SeekerHome, SeekerJobs, SeekerApplications, SeekerProfile } from "./pages/SeekerPages";
import { RecruiterHome, RecruiterJobs, RecruiterApplicants }          from "./pages/RecruiterPages";
import { AdminHome, AdminUsers, AdminAnalytics }                      from "./pages/AdminPages";

function PageRouter({ role, page, setPage, user }) {
  switch (page) {
    case "seeker-home":         return <SeekerHome         setPage={setPage} user={user}/>;
    case "seeker-jobs":         return <SeekerJobs />;
    case "seeker-applications": return <SeekerApplications />;
    case "seeker-profile":      return <SeekerProfile      user={user}/>;
    case "recruiter-home":      return <RecruiterHome      setPage={setPage} user={user}/>;
    case "recruiter-jobs":      return <RecruiterJobs      user={user}/>;
    case "recruiter-applicants":return <RecruiterApplicants/>;
    case "admin-home":          return <AdminHome/>;
    case "admin-users":         return <AdminUsers/>;
    case "admin-analytics":     return <AdminAnalytics/>;
    default: return <div style={{padding:"2rem",color:"var(--text2)"}}>Page not found.</div>;
  }
}

export default function App() {
  const { screen, role, page, user, error, loading, login, register, logout, navigate, setPage } = useAuth();

  if (screen === "landing") return <Landing onNav={navigate}/>;

  if (screen === "login" || screen === "register") return (
    <AuthPage
      mode={screen}
      onNav={navigate}
      onLogin={login}
      onRegister={register}
      error={error}
      loading={loading}
    />
  );

  return (
    <>
      <Navbar
        role={role}
        page={page}
        setPage={setPage}
        onLogout={logout}
        onLogoClick={() => navigate("landing")}
        user={user}
      />
      <div className="layout">
        <Sidebar role={role} page={page} setPage={setPage} onLogout={logout}/>
        <main className="main">
          <PageRouter role={role} page={page} setPage={setPage} user={user}/>
        </main>
      </div>
    </>
  );
}
