import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { Search } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ArticleCard } from "@/components/layout/ArticleCard";
import { ARTICLES } from "@/data/articles";
import { ARTICLE_CATEGORIES } from "@/data/navigation";

export default function BlogPage() {
  useEffect(() => {
    document.title = "Cẩm nang nghề nghiệp | IT.JOB";
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const query = searchParams.get("q") ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: key === "q" });
  };

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return ARTICLES.filter(
      (article) => (!category || article.category === category) && (!keyword || `${article.title} ${article.excerpt}`.toLowerCase().includes(keyword)),
    );
  }, [category, query]);

  const isFiltering = Boolean(category || query.trim());
  const [lead, ...rest] = ARTICLES;
  const featured = [lead, ...rest.slice(0, 2)];
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-indigo-600 hover:text-indigo-600"
    }`;

  return (
    <div className="min-h-screen bg-background">
      <PageHero title="Cẩm nang nghề nghiệp" description="Kinh nghiệm tìm việc, lộ trình nghề và kiến thức chuyên ngành dành cho người làm IT.">
        <div className="relative max-w-xl">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setParam("q", event.target.value)}
            placeholder="Tìm bài viết, ví dụ: CV, lương, DevOps"
            aria-label="Tìm bài viết"
            className="h-12 w-full rounded-full border border-slate-300 bg-white pl-11 pr-4 text-base focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20"
          />
        </div>
      </PageHero>

      <div className="container py-8">
        <div className="mb-8 flex flex-wrap gap-2">
          <button type="button" onClick={() => setParam("category", "")} className={chip(!category)}>Tất cả</button>
          {ARTICLE_CATEGORIES.map((item) => (
            <button key={item.value} type="button" onClick={() => setParam("category", item.value)} className={chip(category === item.value)}>
              {item.label}
            </button>
          ))}
        </div>

        {isFiltering ? (
          filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
              Chưa có bài viết khớp. <button type="button" className="font-semibold text-indigo-600" onClick={() => setSearchParams({})}>Xem tất cả bài viết</button>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <li key={article.slug}><ArticleCard article={article} /></li>
              ))}
            </ul>
          )
        ) : (
          <div className="space-y-12">
            <section aria-labelledby="featured">
              <h2 id="featured" className="mb-4 text-xl font-bold text-slate-900">Bài viết nổi bật</h2>
              <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
                <ArticleCard article={lead} featured />
                {featured.slice(1).map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
            {ARTICLE_CATEGORIES.map((item) => {
              const list = ARTICLES.filter((article) => article.category === item.value && !featured.includes(article));
              if (list.length === 0) return null;
              return (
                <section key={item.value} aria-labelledby={item.value}>
                  <div className="mb-4 flex items-baseline justify-between">
                    <h2 id={item.value} className="text-xl font-bold text-slate-900">{item.label}</h2>
                    <Link to={`/blog?category=${item.value}`} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Xem tất cả</Link>
                  </div>
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {list.slice(0, 3).map((article) => (
                      <li key={article.slug}><ArticleCard article={article} /></li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
