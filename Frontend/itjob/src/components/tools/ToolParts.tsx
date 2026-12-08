import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export const ToolLayout = ({
  title,
  description,
  form,
  result,
  notes,
}: {
  title: string;
  description: string;
  form: ReactNode;
  result: ReactNode;
  notes?: ReactNode;
}) => (
  <div className="min-h-screen bg-background">
    <PageHero
      title={title}
      description={description}
      crumbs={[{ label: "Công cụ", to: "/tools" }, { label: title }]}
    />
    <div className="container py-8 md:py-10">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <section aria-label="Thông tin đầu vào" className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-card md:p-6">
          <div className="space-y-5">{form}</div>
        </section>
        <section aria-live="polite" aria-label="Kết quả" className="min-w-0 space-y-4">
          {result}
        </section>
      </div>
      {notes && <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600">{notes}</div>}
      <Link to="/tools" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
        <ArrowLeft size={16} /> Tất cả công cụ
      </Link>
    </div>
  </div>
);

export const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-slate-800">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
  </label>
);

const inputClass =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20";

export const NumberInput = ({
  value,
  onChange,
  suffix,
  placeholder,
}: {
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  placeholder?: string;
}) => (
  <div className="relative">
    <input
      inputMode="numeric"
      value={value === 0 ? "" : value.toLocaleString("vi-VN")}
      placeholder={placeholder ?? "0"}
      onChange={(event) => onChange(Number(event.target.value.replace(/\D/g, "")))}
      className={`${inputClass} ${suffix ? "pr-14" : ""}`}
    />
    {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">{suffix}</span>}
  </div>
);

export const DecimalInput = ({ value, onChange, suffix }: { value: number; onChange: (value: number) => void; suffix?: string }) => (
  <div className="relative">
    <input
      type="number"
      min={0}
      step="0.1"
      value={value}
      onChange={(event) => onChange(Math.max(0, Number(event.target.value)))}
      className={`${inputClass} ${suffix ? "pr-14" : ""}`}
    />
    {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">{suffix}</span>}
  </div>
);

export const SelectInput = <T extends string | number>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) => (
  <select
    value={value}
    onChange={(event) => {
      const picked = options.find((option) => String(option.value) === event.target.value);
      if (picked) onChange(picked.value);
    }}
    className={inputClass}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

export const Segmented = <T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) => (
  <div role="radiogroup" className="grid auto-cols-fr grid-flow-col gap-1 rounded-full bg-slate-100 p-1">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        role="radio"
        aria-checked={value === option.value}
        onClick={() => onChange(option.value)}
        className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
          value === option.value ? "bg-white text-indigo-700 shadow-card" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export const Stepper = ({ value, onChange, max = 10 }: { value: number; onChange: (value: number) => void; max?: number }) => (
  <div className="inline-flex items-center rounded-full border border-slate-300 bg-white">
    <button
      type="button"
      aria-label="Giảm"
      disabled={value <= 0}
      onClick={() => onChange(value - 1)}
      className="h-10 w-10 text-lg font-semibold text-slate-700 hover:text-indigo-600 disabled:text-slate-300"
    >
      −
    </button>
    <span className="w-10 text-center font-semibold text-slate-900">{value}</span>
    <button
      type="button"
      aria-label="Tăng"
      disabled={value >= max}
      onClick={() => onChange(value + 1)}
      className="h-10 w-10 text-lg font-semibold text-slate-700 hover:text-indigo-600 disabled:text-slate-300"
    >
      +
    </button>
  </div>
);

export const HeadlineResult = ({ label, value, sub }: { label: string; value: string; sub?: string }) => (
  <div className="rounded-xl bg-indigo-600 p-6 text-white shadow-card">
    <div className="text-sm font-medium text-white/80">{label}</div>
    <div className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">{value}</div>
    {sub && <div className="mt-2 text-sm text-white/80">{sub}</div>}
  </div>
);

export const ResultTable = ({
  title,
  rows,
}: {
  title?: string;
  rows: { label: string; value: string; strong?: boolean; muted?: boolean }[];
}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
    {title && <h2 className="mb-3 text-base font-semibold text-slate-900">{title}</h2>}
    <dl className="divide-y divide-slate-100">
      {rows.map((row) => (
        <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className={`text-sm ${row.muted ? "text-slate-500" : "text-slate-700"}`}>{row.label}</dt>
          <dd className={`text-right tabular-nums ${row.strong ? "font-bold text-slate-900" : "font-medium text-slate-800"}`}>{row.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);
