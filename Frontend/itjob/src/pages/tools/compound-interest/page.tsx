import { useEffect, useState } from "react";
import { calcCompound, formatVnd } from "@/utils/payroll";
import { DecimalInput, Field, HeadlineResult, NumberInput, ResultTable, ToolLayout } from "@/components/tools/ToolParts";

export default function CompoundInterestPage() {
  useEffect(() => {
    document.title = "Tính lãi suất kép | IT.JOB";
  }, []);

  const [principal, setPrincipal] = useState(50_000_000);
  const [monthly, setMonthly] = useState(5_000_000);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(10);

  const rows = calcCompound({ principal, monthly, annualRate: rate, years: Math.min(Math.max(years, 1), 50) });
  const last = rows[rows.length - 1];
  const peak = last?.balance ?? 1;

  return (
    <ToolLayout
      title="Tính lãi suất kép"
      description="Xem số tiền tăng thế nào khi lãi được cộng dồn vào gốc mỗi tháng."
      form={
        <>
          <Field label="Số tiền ban đầu">
            <NumberInput value={principal} onChange={setPrincipal} suffix="₫" />
          </Field>
          <Field label="Gửi thêm mỗi tháng">
            <NumberInput value={monthly} onChange={setMonthly} suffix="₫" />
          </Field>
          <Field label="Lãi suất năm">
            <DecimalInput value={rate} onChange={setRate} suffix="%/năm" />
          </Field>
          <Field label="Thời gian">
            <NumberInput value={years} onChange={setYears} suffix="năm" />
          </Field>
        </>
      }
      result={
        last && (
          <>
            <HeadlineResult label={`Số dư sau ${last.year} năm`} value={formatVnd(last.balance)} sub={`Tiền lãi ${formatVnd(last.interest)}`} />
            <ResultTable
              rows={[
                { label: "Tổng tiền gốc đã gửi", value: formatVnd(last.deposited) },
                { label: "Tiền lãi sinh ra", value: formatVnd(last.interest), strong: true },
              ]}
            />
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="mb-4 text-base font-semibold text-slate-900">Tăng trưởng theo năm</h2>
              <ul className="space-y-2">
                {rows.map((row) => (
                  <li key={row.year} className="grid grid-cols-[3rem_1fr_9rem] items-center gap-3 text-sm">
                    <span className="text-slate-500">Năm {row.year}</span>
                    <span className="flex h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                      <span className="bg-indigo-600" style={{ width: `${(row.deposited / peak) * 100}%` }} />
                      <span className="bg-sky-300" style={{ width: `${(row.interest / peak) * 100}%` }} />
                    </span>
                    <span className="text-right tabular-nums text-slate-800">{formatVnd(row.balance)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />Tiền gốc</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sky-300" />Tiền lãi</span>
              </div>
            </div>
          </>
        )
      }
      notes={<p>Lãi được cộng vào gốc mỗi tháng, tiền gửi thêm tính vào cuối mỗi tháng. Lãi suất thực tế thay đổi theo sản phẩm, kết quả chỉ để tham khảo.</p>}
    />
  );
}
