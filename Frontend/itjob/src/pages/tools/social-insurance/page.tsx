import { useEffect, useState } from "react";
import { calcLumpSumSocial, formatVnd } from "@/utils/payroll";
import { Field, HeadlineResult, NumberInput, ResultTable, ToolLayout } from "@/components/tools/ToolParts";

export default function SocialInsurancePage() {
  useEffect(() => {
    document.title = "Tính bảo hiểm xã hội một lần | IT.JOB";
  }, []);

  const [before, setBefore] = useState(0);
  const [from, setFrom] = useState(60);
  const [avg, setAvg] = useState(15_000_000);

  const result = calcLumpSumSocial({ monthsBefore2014: before, monthsFrom2014: from, avgSalary: avg });

  return (
    <ToolLayout
      title="Tính bảo hiểm xã hội một lần"
      description="Ước tính số tiền nhận được khi rút bảo hiểm xã hội một lần, theo thời gian đã đóng."
      form={
        <>
          <Field label="Số tháng đóng trước năm 2014">
            <NumberInput value={before} onChange={setBefore} suffix="tháng" />
          </Field>
          <Field label="Số tháng đóng từ năm 2014 trở đi">
            <NumberInput value={from} onChange={setFrom} suffix="tháng" />
          </Field>
          <Field label="Mức bình quân tiền lương tháng đóng" hint="Bình quân toàn bộ thời gian đóng, đã quy đổi theo hệ số trượt giá.">
            <NumberInput value={avg} onChange={setAvg} suffix="₫" />
          </Field>
        </>
      }
      result={
        <>
          <HeadlineResult label="Số tiền ước tính nhận một lần" value={formatVnd(result.total)} sub={`Tương đương ${result.multiplier.toLocaleString("vi-VN")} tháng lương bình quân`} />
          <ResultTable
            rows={[
              { label: "Số năm đóng trước 2014 (hệ số 1,5)", value: `${result.yearsBefore.toLocaleString("vi-VN", { maximumFractionDigits: 2 })} năm` },
              { label: "Số năm đóng từ 2014 (hệ số 2)", value: `${result.yearsFrom.toLocaleString("vi-VN")} năm` },
              { label: "Tổng hệ số", value: result.multiplier.toLocaleString("vi-VN"), strong: true },
            ]}
          />
        </>
      }
      notes={
        <p>
          Quy ước làm tròn: số tháng lẻ từ 1 đến 6 tính nửa năm, từ 7 đến 11 tính một năm. Mỗi năm đóng trước 2014 được 1,5 tháng lương bình quân, mỗi năm đóng từ 2014 được 2 tháng. Đây là ước tính để tham khảo,
          số tiền chính thức do cơ quan bảo hiểm xã hội xác nhận.
        </p>
      }
    />
  );
}
