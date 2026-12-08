import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { ChevronDown, ChevronRight } from "lucide-react";
import { NAV, type NavColumn, type NavLinkItem, type NavSection } from "@/data/navigation";

const CLOSE_DELAY_MS = 120;

const Badge = ({ kind }: { kind: NonNullable<NavLinkItem["badge"]> }) => (
  <span
    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold leading-none ${
      kind === "Pro" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"
    }`}
  >
    {kind}
  </span>
);

const MenuLink = ({ item, withIcon }: { item: NavLinkItem; withIcon: boolean }) => {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className="group/link flex items-center gap-3 rounded-lg px-2 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
    >
      {withIcon && Icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover/link:bg-white">
          <Icon size={18} aria-hidden />
        </span>
      )}
      <span>{item.label}</span>
      {item.badge && <Badge kind={item.badge} />}
    </Link>
  );
};

const Column = ({ column }: { column: NavColumn }) => (
  <div className="min-w-0">
    {column.to ? (
      <Link to={column.to} className="mb-2 flex h-6 items-center gap-1 px-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
        {column.title}
        <ChevronRight size={14} aria-hidden />
      </Link>
    ) : (
      <div className="mb-2 flex h-6 items-center px-2 text-sm font-semibold text-slate-500">{column.title}</div>
    )}
    <ul className="space-y-0.5">
      {column.items.map((item) => (
        <li key={item.to}>
          <MenuLink item={item} withIcon={column.withIcons} />
        </li>
      ))}
    </ul>
  </div>
);

const Panel = ({ section, compact }: { section: NavSection; compact: boolean }) => (
  <div
    className={`animate-menu-in absolute top-full z-50 ${compact ? "left-0 w-80" : "inset-x-0"} border-slate-200 bg-white shadow-pop ${
      compact ? "rounded-xl border" : "border-t"
    }`}
  >
    <div className={compact ? "p-3" : "container py-6"}>
      <div className={compact ? "" : "grid gap-x-10"} style={compact ? undefined : { gridTemplateColumns: `repeat(${section.columns?.length ?? 1}, minmax(0, 300px))` }}>
        {section.columns?.map((column) => (
          <Column key={column.title} column={column} />
        ))}
      </div>
      {section.footer && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <MenuLink item={section.footer} withIcon />
        </div>
      )}
    </div>
  </div>
);

export const MegaNav = () => {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const location = useLocation();

  useEffect(() => setOpenKey(null), [location.pathname, location.search]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = (key: string) => {
    window.clearTimeout(timer.current);
    setOpenKey(key);
  };
  const closeSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenKey(null), CLOSE_DELAY_MS);
  };

  const triggerClass =
    "inline-flex h-full items-center gap-1.5 whitespace-nowrap px-3 text-[15px] font-semibold text-slate-800 transition-colors hover:text-indigo-600";

  return (
    <nav aria-label="Điều hướng chính" className="hidden self-stretch lg:flex">
      <ul className="flex items-stretch" onKeyDown={(event) => event.key === "Escape" && setOpenKey(null)}>
        {NAV.map((section) => {
          if (!section.columns) {
            return (
              <li key={section.key} className="flex">
                <NavLink to={section.to ?? "/"} className={({ isActive }) => `${triggerClass} ${isActive ? "text-indigo-600" : ""}`}>
                  {section.label}
                  {section.badge && <Badge kind={section.badge} />}
                </NavLink>
              </li>
            );
          }
          const expanded = openKey === section.key;
          const compact = section.columns.length === 1;
          return (
            <li
              key={section.key}
              className={`flex ${compact ? "relative" : ""}`}
              onMouseEnter={() => open(section.key)}
              onMouseLeave={closeSoon}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenKey(null);
              }}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-haspopup="true"
                onClick={() => (expanded ? setOpenKey(null) : open(section.key))}
                className={`${triggerClass} ${expanded ? "text-indigo-600" : ""}`}
              >
                {section.label}
                <ChevronDown size={15} aria-hidden className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && <Panel section={section} compact={compact} />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export const MobileNav = ({ onNavigate }: { onNavigate: () => void }) => (
  <div className="space-y-1">
    {NAV.map((section) =>
      section.columns ? (
        <details key={section.key} className="group rounded-lg">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
            {section.label}
            <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="space-y-3 px-2 pb-2">
            {section.columns.map((column) => (
              <div key={column.title}>
                <div className="px-2 pb-1 pt-2 text-xs font-semibold text-slate-500">{column.title}</div>
                {column.items.map((item) => (
                  <Link key={item.to} to={item.to} onClick={onNavigate} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">
                    {item.label}
                    {item.badge && <Badge kind={item.badge} />}
                  </Link>
                ))}
              </div>
            ))}
            {section.footer && (
              <Link to={section.footer.to} onClick={onNavigate} className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-indigo-600">
                {section.footer.label}
              </Link>
            )}
          </div>
        </details>
      ) : (
        <Link key={section.key} to={section.to ?? "/"} onClick={onNavigate} className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
          {section.label}
          {section.badge && <Badge kind={section.badge} />}
        </Link>
      ),
    )}
  </div>
);
