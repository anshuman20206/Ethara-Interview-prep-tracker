import { useEffect, useState } from "react";
import api from "../api";

const statuses = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED"];

function getStatusClass(status) {
  if (status === "COMPLETED") return "bg-emerald-100 text-emerald-700";
  if (status === "IN_PROGRESS") return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-600";
}

export default function TopicsPage() {
  const user = JSON.parse(localStorage.getItem("authUser"));
  const [topics, setTopics] = useState([]);
  const [topicName, setTopicName] = useState("");

  const fetchTopics = async () => {
    const { data } = await api.get(`/topics?userId=${user.userId}`);
    setTopics(data);
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const addTopic = async (e) => {
    e.preventDefault();
    if (!topicName.trim()) return;
    await api.post("/topics", { userId: user.userId, topicName, status: "NOT_STARTED" });
    setTopicName("");
    fetchTopics();
  };

  const updateStatus = async (topic, status) => {
    await api.put(`/topics/${topic.id}`, { userId: user.userId, topicName: topic.topicName, status });
    fetchTopics();
  };

  const removeTopic = async (id) => {
    await api.delete(`/topics/${id}?userId=${user.userId}`);
    fetchTopics();
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">Topic Planner</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Track your core subjects</h2>
          <p className="mt-2 text-sm text-slate-500">
            Organize the interview topics you want to cover and update progress as you study.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          {topics.length} topic{topics.length === 1 ? "" : "s"} in your plan
        </div>
      </section>

      <form onSubmit={addTopic} className="section-card flex flex-col gap-3 md:flex-row">
        <input
          className="input-shell flex-1"
          placeholder="Add topic (DSA, DBMS, OS...)"
          value={topicName}
          onChange={(e) => setTopicName(e.target.value)}
        />
        <button className="primary-button md:min-w-32">Add Topic</button>
      </form>

      <div className="grid gap-4 xl:grid-cols-2">
        {topics.length ? (
          topics.map((topic) => (
            <div key={topic.id} className="section-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className={`status-badge ${getStatusClass(topic.status)}`}>
                    {topic.status.replaceAll("_", " ")}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{topic.topicName}</h3>
                </div>
                <button className="secondary-button py-2 text-red-600" onClick={() => removeTopic(topic.id)}>
                  Delete
                </button>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-slate-500">Update status</label>
                <select
                  className="input-shell"
                  value={topic.status}
                  onChange={(e) => updateStatus(topic, e.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))
        ) : (
          <div className="section-card xl:col-span-2">
            <div className="rounded-3xl border border-dashed border-slate-200 px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No topics yet</h3>
              <p className="mt-2 text-sm text-slate-500">
                Add topics like DSA, DBMS, OS, CN, or aptitude to start tracking your preparation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
