import { useEffect, useState } from "react";
import api from "../api";

export default function DashboardPage() {
  const user = JSON.parse(localStorage.getItem("authUser"));
  const [stats, setStats] = useState({
    totalTopics: 0,
    completedTopics: 0,
    pendingTopics: 0,
    practiceProgress: 0,
  });
  const [recent, setRecent] = useState({ topics: [], questions: [] });

  useEffect(() => {
    const load = async () => {
      const [{ data: topics }, { data: questions }] = await Promise.all([
        api.get(`/topics?userId=${user.userId}`),
        api.get(`/questions?userId=${user.userId}`),
      ]);

      const completedTopics = topics.filter((t) => t.status === "COMPLETED").length;
      const practiced = questions.filter((q) => q.status === "PRACTICED").length;
      const practiceProgress = questions.length ? Math.round((practiced / questions.length) * 100) : 0;

      setStats({
        totalTopics: topics.length,
        completedTopics,
        pendingTopics: topics.length - completedTopics,
        practiceProgress,
      });
      setRecent({
        topics: topics.slice(0, 4),
        questions: questions.slice(0, 3),
      });
    };
    load();
  }, [user.userId]);

  const cards = [
    { label: "Total Topics", value: stats.totalTopics, tone: "from-sky-500 to-cyan-400" },
    { label: "Completed Topics", value: stats.completedTopics, tone: "from-emerald-500 to-teal-400" },
    { label: "Pending Topics", value: stats.pendingTopics, tone: "from-amber-500 to-orange-400" },
    { label: "Practice Progress", value: `${stats.practiceProgress}%`, tone: "from-violet-500 to-fuchsia-500" },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-slate-950 px-6 py-8 text-white sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200">Overview</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold">Keep your interview plan moving</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Hello {user.name}, your dashboard combines preparation progress, practiced questions, and
              weak areas into a single snapshot.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-5 py-4 text-sm text-slate-200">
            Practice progress is currently <span className="font-semibold text-white">{stats.practiceProgress}%</span>.
          </div>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="section-card overflow-hidden">
            <div className={`h-1 rounded-full bg-gradient-to-r ${card.tone}`} />
            <p className="mt-4 text-sm font-medium text-slate-500">{card.label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="section-card">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Recent Topics</h3>
              <p className="mt-1 text-sm text-slate-500">Track the subjects that need your attention first.</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {recent.topics.length ? (
              recent.topics.map((topic) => (
                <div key={topic.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4">
                  <div>
                    <p className="font-semibold text-slate-900">{topic.topicName}</p>
                    <p className="mt-1 text-sm text-slate-500">Preparation status</p>
                  </div>
                  <span className="status-badge bg-slate-900 text-white">{topic.status.replaceAll("_", " ")}</span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
                No topics added yet. Start with DSA, DBMS, or OS.
              </div>
            )}
          </div>
        </section>

        <section className="section-card">
          <h3 className="text-xl font-semibold text-slate-900">Question Practice</h3>
          <p className="mt-1 text-sm text-slate-500">Recent questions from your practice bank.</p>

          <div className="mt-5 space-y-3">
            {recent.questions.length ? (
              recent.questions.map((question) => (
                <div key={question.id} className="rounded-2xl bg-slate-50 px-4 py-4">
                  <p className="text-sm font-medium leading-6 text-slate-800">{question.question}</p>
                  <span className="status-badge mt-3 bg-emerald-100 text-emerald-700">
                    {question.status.replaceAll("_", " ")}
                  </span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
                No questions added yet. Build your question bank to measure practice.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
