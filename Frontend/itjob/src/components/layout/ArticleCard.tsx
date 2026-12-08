import { Link } from "react-router";
import { BookOpen, Banknote, BriefcaseBusiness, Compass, LineChart, type LucideIcon } from "lucide-react";
import { categoryLabel, type ArticleCategory } from "@/data/navigation";
import { formatArticleDate, type Article } from "@/data/articles";

const CATEGORY_STYLE: Record<ArticleCategory, { icon: LucideIcon; tint: string }> = {
  "dinh-huong": { icon: Compass, tint: "bg-indigo-50 text-indigo-600" },
  "bi-kip": { icon: BriefcaseBusiness, tint: "bg-sky-50 text-sky-700" },
  "luong-thuong": { icon: Banknote, tint: "bg-emerald-50 text-emerald-700" },
  "kien-thuc": { icon: BookOpen, tint: "bg-amber-50 text-amber-700" },
  "xu-huong": { icon: LineChart, tint: "bg-rose-50 text-rose-700" },
};

export const ArticleCover = ({ category, large = false }: { category: ArticleCategory; large?: boolean }) => {
  const { icon: Icon, tint } = CATEGORY_STYLE[category];
  return (
    <div className={`flex items-center justify-center ${tint} ${large ? "aspect-[16/9]" : "aspect-[16/7]"}`} aria-hidden>
      <Icon size={large ? 56 : 40} strokeWidth={1.5} />
    </div>
  );
};

export const ArticleCard = ({ article, featured = false }: { article: Article; featured?: boolean }) => (
  <Link
    to={`/blog/${article.slug}`}
    className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-all hover:border-indigo-200 hover:shadow-card-hover"
  >
    <ArticleCover category={article.category} large={featured} />
    <div className="flex flex-1 flex-col p-5">
      <div className="mb-2 text-xs font-semibold text-indigo-600">{categoryLabel(article.category)}</div>
      <h3 className={`font-semibold leading-snug text-slate-900 group-hover:text-indigo-600 ${featured ? "text-xl" : "text-base"}`}>{article.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
      <div className="mt-auto pt-4 text-xs text-slate-500">
        {formatArticleDate(article.date)} · {article.readMinutes} phút đọc
      </div>
    </div>
  </Link>
);
