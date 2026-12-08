import { useEffect, useState } from "react";
import { calcMonthlySaving, formatVnd } from "@/utils/payroll";
import { DecimalInput, Field, HeadlineResult, NumberInput, ResultTable, ToolLayout } from "@/components/tools/ToolParts";

export default function SavingsPlanPage() {
  useEffect(() => {
    document.title = "Lập kế hoạch tiết kiệm | IT.JOB";
  }, []);

  const [target, setTarget] = useState(500_000_000);
  const [initial, setInitial] = useState(0);
  const [rate, setRate] = useState(6);
  const [years, setYears] = useState(5);

  const safeYears = Math.min(Math.max(years, 1), 50);
  const monthly = calcMonthlySaving({ target, initial, annualRate: rate, years: safeYears });
  const deposited = initial + monthly * safeYears * 12;

  return (
    <ToolLayout
      title="Lập kế hoạch tiết kiệm"
      description="Đặt mục tiêu số tiền và thời hạn, công cụ cho biết mỗi tháng cần để dành bao nhiêu."
      form={
        <>
          <Field label="Mục tiêu cần đạt">
            <NumberInput value={target} onChange={setTarget} suffix="₫" />
          </Field>
          <Field label="Số tiền đã có">
            <NumberInput value={initial} onChange={setInitial} suffix="₫" />
          </Field>
          <Field label="Lãi suất năm">
            <DecimalInput value={rate} onChange={setRate} suffix="%/năm" />
          </Field>
          <Field label="Thời hạn">
            <NumberInput value={years} onChange={setYears} suffix="năm" />
          </Field>
        </>
      }
      result={
        <>
          <HeadlineResult label="Cần để dành mỗi tháng" value={formatVnd(monthly)} sub={`Để đạt ${formatVnd(target)} sau ${safeYears} năm`} />
          <ResultTable
            rows={[
              { label: "Tổng tiền gốc bạn bỏ ra", value: formatVnd(deposited) },
              { label: "Tiền lãi dự kiến", value: formatVnd(Math.max(0, target - deposited)), strong: true },
            ]}
          />
        </>
      }
      notes={<p>Giả định lãi cộng dồn hàng tháng và bạn gửi đều đặn vào cuối mỗi tháng. Lạm phát chưa được tính vào kết quả.</p>}
    />
  );
}
