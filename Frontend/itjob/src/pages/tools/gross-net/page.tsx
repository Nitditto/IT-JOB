import { useEffect, useState } from "react";
import { REGION_MIN_WAGE, TAX_REGIMES, type Region, type TaxRegime } from "@/constants/payroll";
import { calcPayroll, formatVnd, grossFromNet } from "@/utils/payroll";
import { Field, HeadlineResult, NumberInput, ResultTable, Segmented, SelectInput, Stepper, ToolLayout } from "@/components/tools/ToolParts";

type Direction = "gross" | "net";

const REGION_OPTIONS = (Object.keys(REGION_MIN_WAGE) as unknown as Region[]).map((region) => ({
  value: Number(region) as Region,
  label: `Vùng ${region}`,
}));

export default function GrossNetPage() {
  useEffect(() => {
    document.title = "Tính lương Gross - Net | IT.JOB";
  }, []);

  const [direction, setDirection] = useState<Direction>("gross");
  const [amount, setAmount] = useState(30_000_000);
  const [dependents, setDependents] = useState(0);
  const [region, setRegion] = useState<Region>(1);
  const [regime, setRegime] = useState<TaxRegime["id"]>("2026");

  const gross = direction === "gross" ? amount : grossFromNet(amount, { dependents, region, regime });
  const result = calcPayroll({ gross, dependents, region, regime });

  return (
    <ToolLayout
      title="Tính lương Gross - Net"
      description="Đổi qua lại giữa lương Gross và Net, xem rõ bảo hiểm và thuế thu nhập cá nhân bị trừ bao nhiêu."
      form={
        <>
          <Segmented
            value={direction}
            onChange={setDirection}
            options={[
              { value: "gross", label: "Gross → Net" },
              { value: "net", label: "Net → Gross" },
            ]}
          />
          <Field label={direction === "gross" ? "Lương Gross (tháng)" : "Lương Net (tháng)"}>
            <NumberInput value={amount} onChange={setAmount} suffix="₫" />
          </Field>
          <Field label="Số người phụ thuộc">
            <Stepper value={dependents} onChange={setDependents} />
          </Field>
          <Field label="Vùng đóng bảo hiểm thất nghiệp" hint="Quyết định mức trần đóng bảo hiểm thất nghiệp.">
            <SelectInput value={region} onChange={setRegion} options={REGION_OPTIONS} />
          </Field>
          <Field label="Biểu thuế áp dụng">
            <SelectInput value={regime} onChange={setRegime} options={TAX_REGIMES.map((item) => ({ value: item.id, label: item.label }))} />
          </Field>
        </>
      }
      result={
        <>
          <HeadlineResult
            label={direction === "gross" ? "Lương Net nhận về" : "Lương Gross cần có"}
            value={formatVnd(direction === "gross" ? result.net : result.gross)}
            sub={`Thuế TNCN ${formatVnd(result.tax)} · Bảo hiểm ${formatVnd(result.insuranceTotal)}`}
          />
          <ResultTable
            title="Chi tiết khoản trừ"
            rows={[
              { label: "Lương Gross", value: formatVnd(result.gross), strong: true },
              { label: "Bảo hiểm xã hội (8%)", value: `− ${formatVnd(result.social)}` },
              { label: "Bảo hiểm y tế (1,5%)", value: `− ${formatVnd(result.health)}` },
              { label: "Bảo hiểm thất nghiệp (1%)", value: `− ${formatVnd(result.unemployment)}` },
              { label: "Giảm trừ bản thân", value: formatVnd(result.personalDeduction), muted: true },
              { label: "Giảm trừ người phụ thuộc", value: formatVnd(result.dependentDeduction), muted: true },
              { label: "Thu nhập tính thuế", value: formatVnd(result.taxableIncome), muted: true },
              { label: "Thuế thu nhập cá nhân", value: `− ${formatVnd(result.tax)}` },
              { label: "Lương Net", value: formatVnd(result.net), strong: true },
            ]}
          />
          <ResultTable
            title="Chi phí phía nhà tuyển dụng"
            rows={[
              { label: "Bảo hiểm công ty đóng (21,5%)", value: formatVnd(result.employerContribution) },
              { label: "Tổng chi phí công ty trả", value: formatVnd(result.employerCost), strong: true },
            ]}
          />
        </>
      }
      notes={
        <p>
          Kết quả là ước tính theo quy định phổ biến: bảo hiểm tính trên toàn bộ lương Gross, trong mức trần 20 lần lương cơ sở (BHXH, BHYT) và 20 lần lương tối thiểu vùng (BHTN). Hợp đồng
          thực tế có thể khác (lương đóng bảo hiểm riêng, phụ cấp miễn thuế). Hãy đối chiếu với bảng lương của công ty.
        </p>
      }
    />
  );
}
