import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { INTERVIEW_QUESTIONS, INTERVIEW_TOPICS, type InterviewTopic } from "@/data/interviewQuestions";

export default function InterviewQuestionsPage() {
  useEffect(() => {
    document.title = "Bộ câu hỏi phỏng vấn IT | IT.JOB";
  }, []);

  const [topic, setTopic] = useState<InterviewTopic | "all">("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const questions = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter(
      (item) => (topic === "all" || item.topic === topic) && (!keyword || `${item.question} ${item.answer}`.toLowerCase().includes(keyword)),
    );
  }, [topic, query]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-indigo-600 hover:text-indigo-600"
    }`;

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Bộ câu hỏi phỏng vấn IT"
        description="Các câu hỏi hay gặp kèm gợi ý trả lời. Tự trả lời trước, rồi mở đáp án để so sánh."
        crumbs={[{ label: "Công cụ", to: "/tools" }, { label: "Câu hỏi phỏng vấn" }]}
      >
        <div className="relative max-w-xl">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm câu hỏi, ví dụ: transaction, React, STAR"
            aria-label="Tìm câu hỏi"
            className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 text-base focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </PageHero>

      <div className="container py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setTopic("all")} className={chip(topic === "all")}>Tất cả</button>
          {INTERVIEW_TOPICS.map((item) => (
            <button key={item.value} type="button" onClick={() => setTopic(item.value)} className={chip(topic === item.value)}>
              {item.label}
            </button>
          ))}
        </div>

        {questions.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            Không có câu hỏi khớp với “{query}”. Thử từ khóa khác hoặc chọn chủ đề Tất cả.
          </div>
        ) : (
          <ul className="max-w-3xl space-y-3">
            {questions.map((item) => {
              const open = openId === item.id;
              return (
                <li key={item.id} className="rounded-xl border border-slate-200 bg-white shadow-card">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-slate-900">{item.question}</span>
                    <ChevronDown size={20} className={`mt-0.5 shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  {open && (
                    <div className="border-t border-slate-100 px-5 pb-5 pt-4">
                      <div className="mb-1 text-sm font-semibold text-indigo-700">Gợi ý trả lời</div>
                      <p className="leading-relaxed text-slate-700">{item.answer}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
