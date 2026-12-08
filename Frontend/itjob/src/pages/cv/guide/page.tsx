import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Check, X } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

const STEPS = [
  {
    id: "cau-truc",
    title: "Chọn cấu trúc CV",
    body: [
      "Với dưới 3 năm kinh nghiệm, hãy giữ CV trong một trang. Thứ tự gợi ý: thông tin liên hệ, tóm tắt, kỹ năng, kinh nghiệm hoặc dự án, học vấn.",
      "Dùng một font dễ đọc, cỡ chữ 10 đến 12, lề đều và cách dòng thoáng. Lưu thành PDF để định dạng không bị vỡ.",
    ],
  },
  {
    id: "thong-tin",
    title: "Thông tin liên hệ",
    body: [
      "Họ tên, số điện thoại, email chuyên nghiệp, thành phố đang sống. Thêm đường dẫn GitHub, LinkedIn hoặc portfolio nếu có sản phẩm để xem.",
      "Ảnh đại diện không bắt buộc. Nếu dùng, chọn ảnh rõ mặt, nền đơn giản.",
    ],
  },
  {
    id: "tom-tat",
    title: "Tóm tắt bản thân",
    body: ["Hai đến ba câu: bạn là ai, mạnh ở công nghệ nào, và bạn muốn làm vị trí nào. Điều chỉnh câu này theo từng tin tuyển dụng."],
    before: "Tôi là người chăm chỉ, ham học hỏi, mong muốn làm việc trong môi trường năng động.",
    after: "Backend Developer 2 năm kinh nghiệm với Java và Spring Boot, đã xây dựng API xử lý 50.000 đơn hàng mỗi ngày. Mong muốn làm việc ở vị trí Backend tại công ty sản phẩm.",
  },
  {
    id: "kinh-nghiem",
    title: "Kinh nghiệm làm việc",
    body: [
      "Mỗi vị trí gồm tên công ty, chức danh, thời gian và 3 đến 5 gạch đầu dòng. Mỗi dòng bắt đầu bằng động từ, nêu việc bạn làm, công nghệ và kết quả đo được.",
    ],
    before: "Tham gia phát triển hệ thống quản lý đơn hàng.",
    after: "Tối ưu truy vấn danh sách đơn hàng bằng index và phân trang, giảm thời gian phản hồi từ 2,4 giây xuống 0,6 giây.",
  },
  {
    id: "ky-nang",
    title: "Kỹ năng",
    body: [
      "Nhóm kỹ năng theo loại (ngôn ngữ, framework, cơ sở dữ liệu, công cụ) và đặt công nghệ liên quan nhất tới vị trí lên đầu. Chỉ ghi những gì bạn sẵn sàng trả lời phỏng vấn.",
    ],
  },
  {
    id: "du-an",
    title: "Dự án cá nhân",
    body: [
      "Đặc biệt quan trọng với người mới. Mỗi dự án nêu mục tiêu, công nghệ, vai trò của bạn và đường dẫn tới mã nguồn hoặc bản chạy thử.",
    ],
  },
  {
    id: "ats",
    title: "Qua vòng lọc tự động (ATS)",
    body: [
      "Nhiều công ty dùng phần mềm lọc CV theo từ khóa. Dùng đúng tên công nghệ như trong tin tuyển dụng, tránh đặt nội dung quan trọng trong ảnh hoặc bảng phức tạp, và dùng tiêu đề mục quen thuộc như Kinh nghiệm, Kỹ năng, Học vấn.",
    ],
  },
] as const;

const CHECKLIST = [
  "CV tối đa một đến hai trang, lưu dạng PDF",
  "Có email chuyên nghiệp và đường dẫn GitHub hoặc portfolio",
  "Phần tóm tắt được viết riêng cho vị trí này",
  "Mỗi gạch đầu dòng kinh nghiệm có kết quả hoặc con số",
  "Kỹ năng khớp với yêu cầu trong tin tuyển dụng",
  "Đã soát lỗi chính tả và định dạng nhất quán",
  "Đặt tên file rõ ràng, ví dụ NguyenVanA-Backend.pdf",
];

export default function CVGuidePage() {
  useEffect(() => {
    document.title = "Hướng dẫn viết CV | IT.JOB";
  }, []);

  const [checked, setChecked] = useState<Set<string>>(new Set());
  const toggle = (item: string) =>
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Hướng dẫn viết CV IT"
        description="Từng bước viết một CV ngắn gọn, rõ ràng và đúng với vị trí bạn ứng tuyển."
        crumbs={[{ label: "Tạo CV", to: "/cv/templates" }, { label: "Hướng dẫn viết CV" }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/cv/templates" className="rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white hover:bg-indigo-700">Chọn mẫu CV</Link>
          <Link to="/cv/upload-review" className="rounded-full border border-indigo-600 px-6 py-2.5 font-semibold text-indigo-600 hover:bg-indigo-50">AI đánh giá CV của bạn</Link>
        </div>
      </PageHero>

      <div className="container grid gap-10 py-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="Mục lục" className="sticky top-24">
            <ul className="space-y-1 border-l border-slate-200">
              {STEPS.map((step) => (
                <li key={step.id}>
                  <a href={`#${step.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-slate-600 hover:border-indigo-600 hover:text-indigo-700">{step.title}</a>
                </li>
              ))}
              <li><a href="#checklist" className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm font-semibold text-slate-700 hover:border-indigo-600 hover:text-indigo-700">Danh sách kiểm tra</a></li>
            </ul>
          </nav>
        </aside>

        <div className="max-w-3xl space-y-10">
          {STEPS.map((step) => {
            const example = "before" in step ? step : null;
            return (
              <section key={step.id} id={step.id} className="scroll-mt-24">
                <h2 className="mb-3 text-2xl font-bold text-slate-900">{step.title}</h2>
                {step.body.map((text) => (
                  <p key={text} className="mb-3 text-[17px] leading-8 text-slate-700">{text}</p>
                ))}
                {example && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                      <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-red-700"><X size={16} aria-hidden />Chưa tốt</div>
                      <p className="text-sm leading-relaxed text-slate-700">{example.before}</p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                      <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-emerald-700"><Check size={16} aria-hidden />Tốt hơn</div>
                      <p className="text-sm leading-relaxed text-slate-700">{example.after}</p>
                    </div>
                  </div>
                )}
              </section>
            );
          })}

          <section id="checklist" className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Danh sách kiểm tra trước khi nộp</h2>
              <span className="text-sm font-semibold text-indigo-600">{checked.size}/{CHECKLIST.length}</span>
            </div>
            <ul className="space-y-1">
              {CHECKLIST.map((item) => (
                <li key={item}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 hover:bg-slate-50">
                    <input type="checkbox" checked={checked.has(item)} onChange={() => toggle(item)} className="mt-1 h-4 w-4 accent-indigo-600" />
                    <span className={checked.has(item) ? "text-slate-400 line-through" : "text-slate-800"}>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
