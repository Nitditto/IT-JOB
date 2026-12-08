import { useEffect } from "react";
import { Link } from "react-router";
import { PageHero } from "@/components/layout/PageHero";
import { TOOLS } from "@/data/navigation";

const GROUPS = ["Lương và thuế", "Tài chính cá nhân", "Nghề nghiệp"];

export default function ToolsPage() {
  useEffect(() => {
    document.title = "Công cụ | IT.JOB";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <PageHero title="Công cụ cho người đi làm" description="Tính lương, thuế, bảo hiểm và chuẩn bị phỏng vấn ngay trên trình duyệt, không cần đăng nhập." />
      <div className="container space-y-10 py-10">
        {GROUPS.map((group) => (
          <section key={group} aria-labelledby={`group-${group}`}>
            <h2 id={`group-${group}`} className="mb-4 text-xl font-bold text-slate-900">{group}</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.filter((tool) => tool.group === group).map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.to}>
                    <Link
                      to={tool.to}
                      className="group flex h-full gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-all hover:border-indigo-200 hover:shadow-card-hover"
                    >
                      {Icon && (
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <Icon size={22} aria-hidden />
                        </span>
                      )}
                      <span>
                        <span className="flex items-center gap-2 font-semibold text-slate-900 group-hover:text-indigo-600">
                          {tool.label}
                          {tool.badge && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">{tool.badge}</span>}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-slate-600">{tool.description}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
