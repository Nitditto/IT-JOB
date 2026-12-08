import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Search } from "lucide-react";
import api from "@/utils/api";
import { PageHero } from "@/components/layout/PageHero";

interface SalaryStat {
  tag: string;
  currency: string | null;
  jobCount: number;
  minSalary: number;
  maxSalary: number;
  avgSalary: number;
}

// BE mặc định chỉ trả 8 tag đông nhất, tối đa 50
const SALARY_STATS_LIMIT = 50;

const money = (value: number, currency: string | null) => `${Math.round(value).toLocaleString("vi-VN")} ${currency ?? ""}`.trim();

export default function SalaryLookupPage() {
  useEffect(() => {
    document.title = "Tra cứu lương IT | IT.JOB";
  }, []);

  const [stats, setStats] = useState<SalaryStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api
      .get<SalaryStat[]>("/jobs/stats/salary", { params: { limit: SALARY_STATS_LIMIT } })
      .then((res) => setStats(Array.isArray(res.data) ? res.data : []))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return stats.filter((item) => !keyword || item.tag.toLowerCase().includes(keyword)).sort((a, b) => b.avgSalary - a.avgSalary);
  }, [stats, query]);

  const scaleMax = Math.max(1, ...rows.map((item) => item.maxSalary));

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Tra cứu lương IT"
        description="Mức lương thực tế từ các tin đang tuyển trên IT.JOB, tính theo từng công nghệ."
        crumbs={[{ label: "Công cụ", to: "/tools" }, { label: "Tra cứu lương" }]}
      >
        <div className="relative max-w-xl">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Lọc theo công nghệ, ví dụ: Java, React"
            aria-label="Lọc theo công nghệ"
            className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 text-base focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </PageHero>

      <div className="container py-8">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-xl bg-slate-200/70" />
            ))}
          </div>
        ) : failed ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">Không tải được dữ liệu lương. Kiểm tra kết nối rồi tải lại trang.</div>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
            {query ? `Chưa có dữ liệu lương cho “${query}”.` : "Chưa có tin tuyển dụng nào công bố mức lương."}
          </div>
        ) : (
          <ul className="space-y-3">
            {rows.map((item) => (
              <li key={`${item.tag}-${item.currency}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-900">{item.tag}</h2>
                  <Link to={`/search?tags=${encodeURIComponent(item.tag)}`} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                    Xem {item.jobCount} việc làm
                  </Link>
                </div>
                <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                  <span className="bg-transparent" style={{ width: `${(item.minSalary / scaleMax) * 100}%` }} />
                  <span className="rounded-full bg-indigo-600" style={{ width: `${((item.maxSalary - item.minSalary) / scaleMax) * 100}%` }} />
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
                  <div><dt className="text-slate-500">Thấp nhất</dt><dd className="font-semibold text-slate-900">{money(item.minSalary, item.currency)}</dd></div>
                  <div><dt className="text-slate-500">Trung bình</dt><dd className="font-semibold text-indigo-700">{money(item.avgSalary, item.currency)}</dd></div>
                  <div><dt className="text-slate-500">Cao nhất</dt><dd className="font-semibold text-slate-900">{money(item.maxSalary, item.currency)}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
