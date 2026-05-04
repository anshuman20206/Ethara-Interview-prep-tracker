import { useState } from "react";
import api from "../api";

export default function ResumePage() {
  const user = JSON.parse(localStorage.getItem("authUser"));
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!resumeText.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post("/resume/analyze", { userId: user.userId, resumeText });
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">Resume Analyzer</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Turn your resume into an interview-ready profile</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-500">
            Paste your resume text to check structure, technical keywords, projects, and overall content strength.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          Rule-based feedback with instant suggestions
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="section-card">
          <label className="mb-3 block text-sm font-medium text-slate-500">Resume text</label>
          <textarea
            className="input-shell h-80 resize-none"
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button onClick={analyze} className="primary-button" disabled={loading}>
              {loading ? "Analyzing..." : "Analyze Resume"}
            </button>
            <span className="text-sm text-slate-500">Include skills, projects, experience, and measurable impact.</span>
          </div>
        </section>

        <section className="section-card">
          <h3 className="text-xl font-semibold text-slate-900">Analysis Result</h3>
          <p className="mt-1 text-sm text-slate-500">Your feedback summary appears here after analysis.</p>

          {result ? (
            <div className="mt-5 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Word Count</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{result.wordCount}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Resume Score</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">{result.score}/100</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Suggestions</h4>
                <ul className="mt-3 space-y-3">
                  {result.suggestions.map((item, index) => (
                    <li key={`${item}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-3xl border border-dashed border-slate-200 px-6 py-12 text-center">
              <h4 className="text-lg font-semibold text-slate-900">No analysis yet</h4>
              <p className="mt-2 text-sm text-slate-500">
                Paste resume content and run the analyzer to view suggestions and a score.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
