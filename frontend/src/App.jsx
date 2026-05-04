import { NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import TopicsPage from "./pages/TopicsPage";
import QuestionsPage from "./pages/QuestionsPage";
import ResumePage from "./pages/ResumePage";

function getUser() {
  const raw = localStorage.getItem("authUser");
  return raw ? JSON.parse(raw) : null;
}

function ProtectedLayout({ children }) {
  const user = getUser();
  const navigate = useNavigate();
  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: "01" },
    { to: "/topics", label: "Topics", icon: "02" },
    { to: "/questions", label: "Questions", icon: "03" },
    { to: "/resume", label: "Resume Analyzer", icon: "04" },
  ];

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const logout = () => {
    localStorage.removeItem("authUser");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="glass-panel flex flex-col justify-between p-5">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex rounded-2xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white">
                Interview Prep
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">
                  Welcome back
                </p>
                <h1 className="mt-2 text-2xl font-bold text-slate-900">{user.name}</h1>
                <p className="mt-1 text-sm text-slate-500">{user.email}</p>
              </div>
            </div>

            <div className="space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-slate-950 text-white shadow-lg shadow-slate-900/15"
                        : "text-slate-600 hover:bg-white hover:text-slate-900"
                    }`
                  }
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-xs font-bold">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 p-[1px]">
              <div className="rounded-[calc(1.5rem-1px)] bg-slate-950/90 p-5 text-white">
                <p className="text-sm font-semibold">Stay consistent</p>
                <p className="mt-2 text-sm text-white/70">
                  Track topics, practice common questions, and polish your resume from one place.
                </p>
              </div>
            </div>
          </div>

          <button onClick={logout} className="secondary-button mt-8 w-full">
            Logout
          </button>
        </aside>

        <main className="glass-panel overflow-hidden">
          <div className="border-b border-slate-200/70 px-5 py-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Personal Interview Workspace
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">Build interview confidence daily</h2>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
                Progress feels better when everything is visible.
              </div>
            </div>
          </div>
          <div className="p-5 sm:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const user = useMemo(() => getUser(), []);

  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedLayout>
            <DashboardPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/topics"
        element={
          <ProtectedLayout>
            <TopicsPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/questions"
        element={
          <ProtectedLayout>
            <QuestionsPage />
          </ProtectedLayout>
        }
      />
      <Route
        path="/resume"
        element={
          <ProtectedLayout>
            <ResumePage />
          </ProtectedLayout>
        }
      />
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/auth"} replace />} />
    </Routes>
  );
}
