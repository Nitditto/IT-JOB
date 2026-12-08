import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ArticleCard, ArticleCover } from "@/components/layout/ArticleCard";
import { categoryLabel } from "@/data/navigation";
import { ARTICLES, formatArticleDate, getArticle } from "@/data/articles";

export default function BlogDetailPage() {
  const { slug } = useParams();
  const article = getArticle(slug);

  useEffect(() => {
    document.title = article ? `${article.title} | IT.JOB` : "Không tìm thấy bài viết | IT.JOB";
    window.scrollTo({ top: 0 });
  }, [article]);

  if (!article) {
    return (
      <div className="container py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Không tìm thấy bài viết</h1>
        <p className="mt-2 text-slate-600">Bài viết có thể đã bị xóa hoặc đường dẫn chưa đúng.</p>
        <Link to="/blog" className="mt-6 inline-flex rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">Về Cẩm nang nghề nghiệp</Link>
      </div>
    );
  }

  const related = ARTICLES.filter((item) => item.slug !== article.slug && item.category === article.category)
    .concat(ARTICLES.filter((item) => item.slug !== article.slug && item.category !== article.category))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title={article.title}
        description={article.excerpt}
        crumbs={[{ label: "Cẩm nang nghề nghiệp", to: "/blog" }, { label: categoryLabel(article.category), to: `/blog?category=${article.category}` }]}
      >
        <div className="text-sm text-slate-500">
          IT.JOB · {formatArticleDate(article.date)} · {article.readMinutes} phút đọc
        </div>
      </PageHero>

      <div className="container grid gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="Mục lục" className="sticky top-24">
            <div className="mb-3 text-sm font-semibold text-slate-500">Nội dung bài viết</div>
            <ul className="space-y-1 border-l border-slate-200">
              {article.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#s${index}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate-600 hover:border-indigo-600 hover:text-indigo-700">
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="max-w-3xl">
          <div className="mb-8 overflow-hidden rounded-xl border border-slate-200">
            <ArticleCover category={article.category} large />
          </div>
          {article.sections.map((section, index) => (
            <section key={section.heading} id={`s${index}`} className="mb-8 scroll-mt-24">
              <h2 className="mb-3 text-2xl font-bold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="mb-4 text-[17px] leading-8 text-slate-700">{text}</p>
              ))}
              {section.bullets && (
                <ul className="mb-4 list-disc space-y-2 pl-6 text-[17px] leading-8 text-slate-700 marker:text-indigo-600">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-indigo-100 bg-indigo-50 p-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-semibold text-slate-900">Sẵn sàng tìm công việc tiếp theo?</div>
              <div className="text-sm text-slate-600">Xem các tin tuyển dụng IT mới nhất trên IT.JOB.</div>
            </div>
            <Link to="/search" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">
              Tìm việc làm <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </article>
      </div>

      <section className="border-t border-slate-200 bg-white" aria-labelledby="related">
        <div className="container py-10">
          <h2 id="related" className="mb-5 text-xl font-bold text-slate-900">Bài viết liên quan</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}><ArticleCard article={item} /></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
