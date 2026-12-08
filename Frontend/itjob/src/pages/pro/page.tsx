import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Search } from "lucide-react";
import api from "@/utils/api";
import { CardJobItem } from "@/components/card/CardJobItem";
import { Badge } from "@/components/ui/badge";

const PAGE_SIZE = 12;

const TABS = [
  { value: "manager", label: "Việc quản lý", description: "Trưởng nhóm, trưởng phòng, giám đốc kỹ thuật" },
  { value: "senior", label: "Việc chuyên gia", description: "Senior, kiến trúc sư, chuyên gia kỹ thuật" },
] as const;

type TabValue = (typeof TABS)[number]["value"];

export default function ProPage() {
  useEffect(() => {
    document.title = "IT.JOB Pro - Việc làm cấp cao | IT.JOB";
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const tab: TabValue = searchParams.get("tab") === "senior" ? "senior" : "manager";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const query = searchParams.get("q") ?? "";

  const [draft, setDraft] = useState(query);
  const [jobs, setJobs] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoading(true);
    setFailed(false);
    api
      .get("/jobs", { params: { position: [tab], ...(query && { query }) }, paramsSerializer: { indexes: null } })
      .then((res) => setJobs(Array.isArray(res.data) ? res.data : []))
      .catch(() => {
        setJobs([]);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, [tab, query]);

  const update = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams);
    mutate(next);
    setSearchParams(next);
  };

  const pageCount = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));
  const visible = useMemo(() => jobs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [jobs, page]);

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-slate-200 bg-white">
        <div className="container py-10 md:py-14">
          <Badge className="mb-4 bg-amber-100 text-amber-800 hover:bg-amber-100">Pro</Badge>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">Việc làm cấp cao cho người đã có kinh nghiệm</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            Tập hợp các tin tuyển dụng vị trí quản lý và chuyên gia trên IT.JOB, để bạn không phải lọc từng trang kết quả.
          </p>
          <form
            className="relative mt-6 max-w-xl"
            onSubmit={(event) => {
              event.preventDefault();
              update((next) => {
                if (draft.trim()) next.set("q", draft.trim());
                else next.delete("q");
                next.delete("page");
              });
            }}
          >
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
            <input
              type="search"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Tìm kiếm theo tên vị trí"
              aria-label="Tìm kiếm theo tên vị trí"
              className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-28 text-base focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
            />
            <button type="submit" className="absolute right-1.5 top-1.5 h-9 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700">
              Tìm kiếm
            </button>
          </form>
        </div>
      </section>

      <div className="container py-8">
        <div role="tablist" aria-label="Nhóm việc làm" className="mb-6 flex flex-wrap gap-3">
          {TABS.map((item) => (
            <button
              key={item.value}
              role="tab"
              type="button"
              aria-selected={tab === item.value}
              onClick={() => update((next) => { next.set("tab", item.value); next.delete("page"); })}
              className={`rounded-xl border px-5 py-3 text-left transition-colors ${
                tab === item.value ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300"
              }`}
            >
              <span className={`block font-semibold ${tab === item.value ? "text-indigo-700" : "text-slate-900"}`}>{item.label}</span>
              <span className="block text-sm text-slate-600">{item.description}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-xl bg-slate-200/70" />
            ))}
          </div>
        ) : failed ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">Không tải được danh sách việc làm. Hãy thử tải lại trang.</div>
        ) : visible.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            <p>{query ? `Chưa có việc làm cấp cao khớp với “${query}”.` : "Hiện chưa có tin tuyển dụng nào ở nhóm này."}</p>
            <Link to="/search" className="mt-4 inline-flex rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">Tìm trong tất cả việc làm</Link>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-600">{jobs.length} việc làm</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((job, index) => (
                <CardJobItem key={(job as { id?: number }).id ?? index} jobInfo={job} />
              ))}
            </div>
            {pageCount > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button type="button" disabled={page <= 1} onClick={() => update((next) => next.set("page", String(page - 1)))} className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:border-indigo-600 disabled:opacity-40">Trang trước</button>
                <span className="text-sm text-slate-600">Trang {page} / {pageCount}</span>
                <button type="button" disabled={page >= pageCount} onClick={() => update((next) => next.set("page", String(page + 1)))} className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 hover:border-indigo-600 disabled:opacity-40">Trang sau</button>
              </div>
            )}
          </>
        )}

        <section className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Bạn đang tuyển vị trí cấp cao?</h2>
            <p className="text-sm text-slate-600">Đăng tin với cấp bậc Senior hoặc Manager để tin xuất hiện tại đây.</p>
          </div>
          <Link to="/company-register" className="shrink-0 whitespace-nowrap rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">Đăng ký nhà tuyển dụng</Link>
        </section>
      </div>
    </div>
  );
}
