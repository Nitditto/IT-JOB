import { useEffect, useState } from "react";
import { TAX_REGIMES, type TaxRegime } from "@/constants/payroll";
import { calcTax, formatVnd, getRegime } from "@/utils/payroll";
import { Field, HeadlineResult, NumberInput, ResultTable, Segmented, Stepper, ToolLayout } from "@/components/tools/ToolParts";

export default function IncomeTaxPage() {
  useEffect(() => {
    document.title = "Tính thuế thu nhập cá nhân | IT.JOB";
  }, []);

  const [income, setIncome] = useState(40_000_000);
  const [insurance, setInsurance] = useState(4_200_000);
  const [dependents, setDependents] = useState(0);
  const [regimeId, setRegimeId] = useState<TaxRegime["id"]>("2026");

  const regime = getRegime(regimeId);
  const deduction = regime.personalDeduction + dependents * regime.dependentDeduction;
  const taxable = Math.max(0, income - insurance - deduction);
  const { total, lines } = calcTax(taxable, regime);
  const effective = income > 0 ? (total / income) * 100 : 0;

  return (
    <ToolLayout
      title="Tính thuế thu nhập cá nhân"
      description="Nhập thu nhập chịu thuế trong tháng để xem thuế TNCN theo từng bậc lũy tiến."
      form={
        <>
          <Field label="Tổng thu nhập chịu thuế (tháng)">
            <NumberInput value={income} onChange={setIncome} suffix="₫" />
          </Field>
          <Field label="Bảo hiểm bắt buộc đã đóng" hint="Tổng BHXH, BHYT, BHTN trong tháng. Nếu chưa biết, hãy dùng công cụ Gross - Net.">
            <NumberInput value={insurance} onChange={setInsurance} suffix="₫" />
          </Field>
          <Field label="Số người phụ thuộc">
            <Stepper value={dependents} onChange={setDependents} />
          </Field>
          <Field label="Biểu thuế áp dụng">
            <Segmented value={regimeId} onChange={setRegimeId} options={TAX_REGIMES.map((item) => ({ value: item.id, label: item.id === "2026" ? "Từ 2026" : "Trước 2026" }))} />
          </Field>
        </>
      }
      result={
        <>
          <HeadlineResult label="Thuế TNCN phải nộp" value={formatVnd(total)} sub={`Thuế suất bình quân ${effective.toFixed(1)}% trên tổng thu nhập`} />
          <ResultTable
            rows={[
              { label: "Tổng thu nhập chịu thuế", value: formatVnd(income) },
              { label: "Bảo hiểm bắt buộc", value: `− ${formatVnd(insurance)}` },
              { label: "Giảm trừ bản thân và người phụ thuộc", value: `− ${formatVnd(deduction)}` },
              { label: "Thu nhập tính thuế", value: formatVnd(taxable), strong: true },
            ]}
          />
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
            <table className="w-full min-w-[480px] text-sm">
              <caption className="p-5 pb-3 text-left text-base font-semibold text-slate-900">Thuế theo từng bậc</caption>
              <thead className="text-left text-slate-500">
                <tr>
                  <th className="px-5 py-2 font-medium">Bậc</th>
                  <th className="px-3 py-2 font-medium">Thu nhập tính thuế</th>
                  <th className="px-3 py-2 font-medium">Thuế suất</th>
                  <th className="px-5 py-2 text-right font-medium">Tiền thuế</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lines.map((line, index) => (
                  <tr key={line.from} className={line.taxable > 0 ? "bg-indigo-50/50 font-medium text-slate-900" : "text-slate-500"}>
                    <td className="px-5 py-2.5">{index + 1}</td>
                    <td className="px-3 py-2.5">
                      {line.to === Infinity ? `Trên ${(line.from / 1e6).toLocaleString("vi-VN")} triệu` : `${(line.from / 1e6).toLocaleString("vi-VN")} – ${(line.to / 1e6).toLocaleString("vi-VN")} triệu`}
                    </td>
                    <td className="px-3 py-2.5">{line.rate * 100}%</td>
                    <td className="px-5 py-2.5 text-right tabular-nums">{formatVnd(line.tax)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}
