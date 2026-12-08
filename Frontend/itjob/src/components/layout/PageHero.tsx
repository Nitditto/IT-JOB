import type { ReactNode } from "react";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}

export const PageHero = ({ title, description, crumbs, children }: PageHeroProps) => (
  <section className="border-b border-slate-200 bg-white">
    <div className="container py-10 md:py-14">
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500">
          {crumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-1">
              {index > 0 && <ChevronRight size={14} aria-hidden />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-indigo-600">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-700">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">{description}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  </section>
);
