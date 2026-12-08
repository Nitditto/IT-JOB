import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

interface Fields {
  name: string;
  position: string;
  company: string;
  skills: string;
}

interface Template {
  id: string;
  label: string;
  description: string;
  build: (fields: Fields) => string;
}

const TEMPLATES: Template[] = [
  {
    id: "standard",
    label: "Ứng tuyển thông thường",
    description: "Dùng cho hầu hết tin tuyển dụng.",
    build: ({ name, position, company, skills }) =>
      `Kính gửi Bộ phận Tuyển dụng ${company},\n\nTôi là ${name}, xin gửi hồ sơ ứng tuyển vị trí ${position} tại ${company}.\n\nTôi có kinh nghiệm làm việc với ${skills}, và đã vận dụng những kỹ năng này để hoàn thành các dự án có kết quả đo lường được. Tôi đặc biệt quan tâm tới ${company} vì cơ hội đóng góp vào sản phẩm và học hỏi từ đội ngũ kỹ thuật.\n\nTôi rất mong có cơ hội trao đổi thêm về vị trí này. Xin chân thành cảm ơn Quý công ty đã dành thời gian xem xét hồ sơ.\n\nTrân trọng,\n${name}`,
  },
  {
    id: "fresher",
    label: "Sinh viên mới ra trường",
    description: "Nhấn mạnh dự án và khả năng học nhanh.",
    build: ({ name, position, company, skills }) =>
      `Kính gửi Bộ phận Tuyển dụng ${company},\n\nTôi là ${name}, vừa hoàn thành chương trình học và mong muốn bắt đầu sự nghiệp ở vị trí ${position} tại ${company}.\n\nTrong quá trình học, tôi đã xây dựng các dự án cá nhân sử dụng ${skills}, từ thiết kế đến triển khai. Dù chưa có nhiều năm kinh nghiệm, tôi học nhanh, chủ động tìm hiểu và sẵn sàng nhận phản hồi để cải thiện.\n\nTôi rất mong được tham gia phỏng vấn để trao đổi chi tiết hơn về các dự án của mình.\n\nTrân trọng,\n${name}`,
  },
  {
    id: "switch",
    label: "Chuyển sang ngành IT",
    description: "Kết nối kinh nghiệm cũ với vị trí mới.",
    build: ({ name, position, company, skills }) =>
      `Kính gửi Bộ phận Tuyển dụng ${company},\n\nTôi là ${name}, đang chuyển hướng sang lĩnh vực công nghệ và ứng tuyển vị trí ${position} tại ${company}.\n\nSong song với công việc trước đây, tôi đã tự học ${skills} và hoàn thành các dự án thực hành. Kinh nghiệm làm việc với khách hàng và quản lý thời gian ở môi trường cũ giúp tôi hiểu rõ nhu cầu người dùng và làm việc hiệu quả trong nhóm.\n\nTôi mong muốn được trao đổi để chứng minh khả năng của mình ở vị trí này.\n\nTrân trọng,\n${name}`,
  },
  {
    id: "senior",
    label: "Vị trí Senior hoặc Lead",
    description: "Nhấn mạnh ảnh hưởng và dẫn dắt.",
    build: ({ name, position, company, skills }) =>
      `Kính gửi Bộ phận Tuyển dụng ${company},\n\nTôi là ${name}, ứng tuyển vị trí ${position} tại ${company}.\n\nTôi có nhiều năm kinh nghiệm thiết kế và vận hành hệ thống với ${skills}, từng dẫn dắt nhóm giao các dự án đúng hạn và cải thiện chất lượng mã nguồn thông qua review và tài liệu hóa. Tôi quan tâm tới các thách thức kỹ thuật và quy mô sản phẩm của ${company}.\n\nTôi rất mong được trao đổi về định hướng kỹ thuật của nhóm và cách tôi có thể đóng góp.\n\nTrân trọng,\n${name}`,
  },
  {
    id: "referral",
    label: "Được giới thiệu nội bộ",
    description: "Dùng khi có người quen tại công ty.",
    build: ({ name, position, company, skills }) =>
      `Kính gửi Bộ phận Tuyển dụng ${company},\n\nTôi là ${name}. Qua sự giới thiệu của một đồng nghiệp tại ${company}, tôi xin ứng tuyển vị trí ${position}.\n\nTôi có kinh nghiệm với ${skills} và tin rằng kỹ năng của mình phù hợp với yêu cầu của vị trí. Tôi đã tìm hiểu về văn hóa kỹ thuật của ${company} và mong có cơ hội trao đổi trực tiếp.\n\nXin cảm ơn Quý công ty đã xem xét hồ sơ.\n\nTrân trọng,\n${name}`,
  },
];

const inputClass = "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20";

export default function CoverLettersPage() {
  useEffect(() => {
    document.title = "Mẫu Cover Letter | IT.JOB";
  }, []);

  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const [fields, setFields] = useState<Fields>({ name: "", position: "", company: "", skills: "" });
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const template = TEMPLATES.find((item) => item.id === templateId) ?? TEMPLATES[0];
  const text = template.build({
    name: fields.name || "[Họ và tên]",
    position: fields.position || "[Vị trí ứng tuyển]",
    company: fields.company || "[Tên công ty]",
    skills: fields.skills || "[các công nghệ bạn dùng]",
  });

  const setField = (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement>) => setFields((current) => ({ ...current, [key]: event.target.value }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Mẫu Cover Letter"
        description="Chọn mẫu, điền thông tin của bạn và sao chép thư xin việc đã được điền sẵn."
        crumbs={[{ label: "Tạo CV", to: "/cv/templates" }, { label: "Mẫu Cover Letter" }]}
      />
      <div className="container grid items-start gap-6 py-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <div className="space-y-6">
          <fieldset className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
            <legend className="px-1 text-sm font-semibold text-slate-500">Chọn mẫu</legend>
            <div className="space-y-2">
              {TEMPLATES.map((item) => (
                <label key={item.id} className={`block cursor-pointer rounded-lg border p-3 transition-colors ${templateId === item.id ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-indigo-300"}`}>
                  <input type="radio" name="template" value={item.id} checked={templateId === item.id} onChange={() => setTemplateId(item.id)} className="sr-only" />
                  <span className="block font-semibold text-slate-900">{item.label}</span>
                  <span className="block text-sm text-slate-600">{item.description}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-card">
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-800">Họ và tên</span><input className={inputClass} value={fields.name} onChange={setField("name")} /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-800">Vị trí ứng tuyển</span><input className={inputClass} value={fields.position} onChange={setField("position")} placeholder="Backend Developer" /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-800">Tên công ty</span><input className={inputClass} value={fields.company} onChange={setField("company")} /></label>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold text-slate-800">Công nghệ nổi bật</span><input className={inputClass} value={fields.skills} onChange={setField("skills")} placeholder="Java, Spring Boot, PostgreSQL" /></label>
          </div>
        </div>

        <section aria-label="Thư xin việc" className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900">Bản xem trước</h2>
            <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
              {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              {copied ? "Đã sao chép" : "Sao chép"}
            </button>
          </div>
          {copyFailed && <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">Trình duyệt chặn sao chép tự động. Hãy chọn văn bản bên dưới và sao chép thủ công.</p>}
          <pre className="whitespace-pre-wrap font-sans text-[16px] leading-8 text-slate-800">{text}</pre>
          <p className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-500">Hãy chỉnh sửa lại để thể hiện thành tựu cụ thể của bạn. Thư gửi chung cho mọi công ty thường kém hiệu quả.</p>
        </section>
      </div>
    </div>
  );
}
