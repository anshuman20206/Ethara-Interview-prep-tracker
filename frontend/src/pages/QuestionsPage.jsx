import { useEffect, useState } from "react";
import api from "../api";

const statuses = ["NOT_PRACTICED", "PRACTICED"];

function getStatusClass(status) {
  return status === "PRACTICED" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600";
}

export default function QuestionsPage() {
  const user = JSON.parse(localStorage.getItem("authUser"));
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");

  const fetchQuestions = async () => {
    const { data } = await api.get(`/questions?userId=${user.userId}`);
    setQuestions(data);
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const addQuestion = async (e) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    await api.post("/questions", { userId: user.userId, question: questionText, status: "NOT_PRACTICED" });
    setQuestionText("");
    fetchQuestions();
  };

  const updateStatus = async (question, status) => {
    await api.put(`/questions/${question.id}`, {
      userId: user.userId,
      question: question.question,
      status,
    });
    fetchQuestions();
  };

  const removeQuestion = async (id) => {
    await api.delete(`/questions/${id}?userId=${user.userId}`);
    fetchQuestions();
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-500">Question Bank</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Practice the questions that matter</h2>
          <p className="mt-2 text-sm text-slate-500">
            Save important interview prompts, revisit them often, and mark completed practice sessions.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          {questions.length} saved question{questions.length === 1 ? "" : "s"}
        </div>
      </section>

      <form onSubmit={addQuestion} className="section-card flex flex-col gap-3 md:flex-row">
        <input
          className="input-shell flex-1"
          placeholder="Add interview question"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
        />
        <button className="primary-button md:min-w-36">Add Question</button>
      </form>

      <div className="space-y-4">
        {questions.length ? (
          questions.map((q) => (
            <div key={q.id} className="section-card">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <span className={`status-badge ${getStatusClass(q.status)}`}>{q.status.replaceAll("_", " ")}</span>
                  <p className="mt-4 text-base font-medium leading-7 text-slate-900">{q.question}</p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <select
                    className="input-shell min-w-48"
                    value={q.status}
                    onChange={(e) => updateStatus(q, e.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                  <button className="secondary-button py-3 text-red-600" onClick={() => removeQuestion(q.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="section-card">
            <div className="rounded-3xl border border-dashed border-slate-200 px-6 py-12 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No questions yet</h3>
              <p className="mt-2 text-sm text-slate-500">
                Add commonly asked interview questions and mark them as practiced over time.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
