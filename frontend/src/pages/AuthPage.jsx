import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const features = [
    "Track topics across DSA, DBMS, OS, and core subjects.",
    "Maintain a question bank with practice status and quick updates.",
    "Analyze resumes with actionable rule-based feedback.",
  ];

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const { data } = await api.post(endpoint, payload);
      localStorage.setItem("authUser", JSON.stringify(data));
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/30 sm:p-10">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-indigo-100">
            Interview Prep Tracker
          </span>
          <h1 className="mt-6 max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
            Practice smarter, track faster, and improve your resume in one dashboard.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-300">
            A modern workspace for technical interview prep with progress tracking, question practice,
            and resume analysis tailored for students and job seekers.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {features.map((feature, index) => (
              <div key={feature} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold text-indigo-200">0{index + 1}</div>
                <p className="mt-3 text-sm leading-6 text-slate-200">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel w-full p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">
              {isLogin ? "Welcome back" : "Create your account"}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">{isLogin ? "Login" : "Sign Up"}</h2>
            <p className="mt-2 text-sm text-slate-500">
              {isLogin
                ? "Continue your interview prep journey from where you left off."
                : "Start tracking topics, questions, and resume improvements."}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            {!isLogin && (
              <input
                className="input-shell"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            )}
            <input
              className="input-shell"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              className="input-shell"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button className="primary-button w-full">
              {isLogin ? "Login to dashboard" : "Create account"}
            </button>
          </form>

          <button className="mt-5 text-sm font-medium text-indigo-600" onClick={() => setIsLogin((prev) => !prev)}>
            {isLogin ? "New user? Create an account" : "Already registered? Login"}
          </button>
        </section>
      </div>
    </div>
  );
}
