import { useEffect, useState } from "react";
import { REGION_MIN_WAGE, type Region } from "@/constants/payroll";
import { calcUnemployment, formatVnd } from "@/utils/payroll";
import { Field, HeadlineResult, NumberInput, ResultTable, SelectInput, ToolLayout } from "@/components/tools/ToolParts";

const REGION_OPTIONS = (Object.keys(REGION_MIN_WAGE) as unknown as Region[]).map((region) => ({
  value: Number(region) as Region,
  label: `Vùng ${region}`,
}));

export default function UnemploymentInsurancePage() {
  useEffect(() => {
    document.title = "Tính bảo hiểm thất nghiệp | IT.JOB";
  }, []);

  const [avgSalary, setAvgSalary] = useState(20_000_000);
  const [months, setMonths] = useState(36);
  const [region, setRegion] = useState<Region>(1);

  const result = calcUnemployment({ avgSalary6Months: avgSalary, contributionMonths: months, region });

  return (
    <ToolLayout
      title="Tính bảo hiểm thất nghiệp"
      description="Ước tính trợ cấp thất nghiệp mỗi tháng và số tháng được hưởng khi nghỉ việc."
      form={
        <>
          <Field label="Lương bình quân 6 tháng gần nhất" hint="Mức lương đóng bảo hiểm thất nghiệp.">
            <NumberInput value={avgSalary} onChange={setAvgSalary} suffix="₫" />
          </Field>
          <Field label="Số tháng đã đóng bảo hiểm thất nghiệp">
            <NumberInput value={months} onChange={setMonths} suffix="tháng" />
          </Field>
          <Field label="Vùng">
            <SelectInput value={region} onChange={setRegion} options={REGION_OPTIONS} />
          </Field>
        </>
      }
      result={
        result.eligible ? (
          <>
            <HeadlineResult label="Tổng trợ cấp ước tính" value={formatVnd(result.total)} sub={`${formatVnd(result.monthlyBenefit)} mỗi tháng trong ${result.months} tháng`} />
            <ResultTable
              rows={[
                { label: "Mức hưởng mỗi tháng (60% lương bình quân)", value: formatVnd(result.monthlyBenefit) },
                { label: "Số tháng được hưởng", value: `${result.months} tháng`, strong: true },
                { label: "Mức trần (5 lần lương tối thiểu vùng)", value: formatVnd(REGION_MIN_WAGE[region] * 5), muted: true },
              ]}
            />
            {result.capped && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Mức hưởng đang bị giới hạn ở mức trần của vùng.</p>}
          </>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            Cần đóng tối thiểu 12 tháng bảo hiểm thất nghiệp mới đủ điều kiện hưởng trợ cấp.
          </div>
        )
      }
      notes={
        <p>
          Công thức ước tính: mỗi tháng hưởng 60% lương bình quân 6 tháng gần nhất (tối đa 5 lần lương tối thiểu vùng). Đóng đủ 12 đến 36 tháng được hưởng 3 tháng, sau đó cứ thêm 12 tháng được cộng 1 tháng,
          tối đa 12 tháng. Điều kiện thực tế (thời hạn nộp hồ sơ, loại hợp đồng) cần kiểm tra tại cơ quan bảo hiểm.
        </p>
      }
    />
  );
}
