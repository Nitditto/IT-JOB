import {
  BadgeCheck,
  Banknote,
  BookOpen,
  Bookmark,
  Briefcase,
  Building2,
  Calculator,
  CalendarClock,
  FilePenLine,
  FileText,
  FileUp,
  FolderOpen,
  Landmark,
  LayoutTemplate,
  LineChart,
  MessagesSquare,
  PiggyBank,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface NavLinkItem {
  label: string;
  to: string;
  icon?: LucideIcon;
  badge?: "Mới" | "Pro";
}

export interface NavColumn {
  title: string;
  /** Liên kết ở tiêu đề cột (không bắt buộc) */
  to?: string;
  /** Hiển thị icon trong ô nền xanh nhạt; cột liên kết dạng văn bản thì để false */
  withIcons: boolean;
  items: NavLinkItem[];
}

export interface NavSection {
  key: string;
  label: string;
  /** Có columns thì mở mega menu, không có thì là liên kết trực tiếp */
  to?: string;
  badge?: "Pro";
  columns?: NavColumn[];
  footer?: NavLinkItem;
}

export const TOOLS: (NavLinkItem & { description: string; group: string })[] = [
  { label: "Tính lương Gross - Net", to: "/tools/gross-net", icon: Banknote, group: "Lương và thuế", description: "Đổi qua lại Gross và Net, xem bảo hiểm và thuế bị trừ." },
  { label: "Tính thuế thu nhập cá nhân", to: "/tools/income-tax", icon: Receipt, group: "Lương và thuế", description: "Thuế TNCN theo từng bậc lũy tiến, có biểu thuế cũ và mới." },
  { label: "Tính bảo hiểm thất nghiệp", to: "/tools/unemployment-insurance", icon: ShieldCheck, group: "Lương và thuế", description: "Ước tính trợ cấp mỗi tháng và số tháng được hưởng." },
  { label: "Tính bảo hiểm xã hội một lần", to: "/tools/social-insurance", icon: Landmark, group: "Lương và thuế", description: "Số tiền nhận khi rút bảo hiểm xã hội một lần." },
  { label: "Tính lãi suất kép", to: "/tools/compound-interest", icon: TrendingUp, group: "Tài chính cá nhân", description: "Xem tiền tăng trưởng thế nào khi lãi cộng dồn." },
  { label: "Lập kế hoạch tiết kiệm", to: "/tools/savings-plan", icon: PiggyBank, group: "Tài chính cá nhân", description: "Đặt mục tiêu, biết mỗi tháng cần để dành bao nhiêu." },
  { label: "Tra cứu lương IT", to: "/tools/salary-lookup", icon: LineChart, badge: "Mới", group: "Nghề nghiệp", description: "Mức lương thực tế từ tin tuyển dụng, theo từng công nghệ." },
  { label: "Bộ câu hỏi phỏng vấn", to: "/tools/interview-questions", icon: MessagesSquare, badge: "Mới", group: "Nghề nghiệp", description: "Câu hỏi hay gặp kèm gợi ý trả lời." },
];

const toolByPath = (to: string): NavLinkItem => {
  const tool = TOOLS.find((item) => item.to === to);
  if (!tool) throw new Error(`Tool không tồn tại: ${to}`);
  return { label: tool.label, to: tool.to, icon: tool.icon, badge: tool.badge };
};

export const ARTICLE_CATEGORIES = [
  { value: "dinh-huong", label: "Định hướng nghề nghiệp" },
  { value: "bi-kip", label: "Bí kíp tìm việc" },
  { value: "luong-thuong", label: "Chế độ lương thưởng" },
  { value: "kien-thuc", label: "Kiến thức chuyên ngành" },
  { value: "xu-huong", label: "Thị trường và xu hướng" },
] as const;
export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number]["value"];

export const categoryLabel = (value: ArticleCategory): string => ARTICLE_CATEGORIES.find((item) => item.value === value)?.label ?? value;

export const NAV: NavSection[] = [
  {
    key: "jobs",
    label: "Việc làm",
    columns: [
      {
        title: "Việc làm",
        withIcons: true,
        items: [
          { label: "Tìm việc làm", to: "/search", icon: Search },
          { label: "Việc làm đã lưu", to: "/dashboard/saved-jobs", icon: Bookmark },
          { label: "Việc làm đã ứng tuyển", to: "/dashboard/cv", icon: BadgeCheck },
          { label: "Việc làm phù hợp", to: "/recommended", icon: ThumbsUp },
          { label: "Công ty", to: "/companies", icon: Building2 },
        ],
      },
      {
        title: "Việc làm IT theo vị trí",
        withIcons: false,
        items: [
          { label: "Backend Developer", to: "/search?query=Backend" },
          { label: "Frontend Developer", to: "/search?query=Frontend" },
          { label: "Fullstack Developer", to: "/search?query=Fullstack" },
          { label: "Mobile Developer", to: "/search?query=Mobile" },
          { label: "DevOps / Cloud", to: "/search?query=DevOps" },
          { label: "QA / Tester", to: "/search?query=Tester" },
          { label: "Data / AI", to: "/search?query=Data" },
          { label: "Business Analyst", to: "/search?query=Business%20Analyst" },
        ],
      },
      {
        title: "Theo cấp bậc và hình thức",
        withIcons: false,
        items: [
          { label: "Thực tập sinh", to: "/search?position=intern" },
          { label: "Fresher", to: "/search?position=fresher" },
          { label: "Junior", to: "/search?position=junior" },
          { label: "Senior", to: "/search?position=senior" },
          { label: "Quản lý", to: "/search?position=manager" },
          { label: "Làm từ xa", to: "/search?workstyle=remote" },
          { label: "Tuyển gấp", to: "/search?urgent=true" },
          { label: "Nổi bật", to: "/search?featured=true" },
        ],
      },
    ],
  },
  {
    key: "cv",
    label: "Tạo CV",
    columns: [
      {
        title: "Mẫu CV theo ngành",
        to: "/cv/templates",
        withIcons: true,
        items: [
          { label: "Mẫu CV IT / Phần mềm", to: "/cv/templates?tag=IT", icon: LayoutTemplate },
          { label: "Mẫu CV Kinh doanh / Marketing", to: "/cv/templates?tag=Kinh%20doanh", icon: LayoutTemplate },
          { label: "Mẫu CV Quản lý", to: "/cv/templates?tag=Quản%20lý", icon: LayoutTemplate },
          { label: "Mẫu CV Tối giản", to: "/cv/templates?tag=Tối%20giản", icon: LayoutTemplate },
        ],
      },
      {
        title: "Công cụ CV",
        withIcons: true,
        items: [
          { label: "Quản lý CV", to: "/dashboard/cv", icon: FolderOpen },
          { label: "Tải CV lên và AI đánh giá", to: "/cv/upload-review", icon: FileUp },
          { label: "Hướng dẫn viết CV", to: "/cv/guide", icon: FilePenLine },
          { label: "Mẫu Cover Letter", to: "/cv/cover-letters", icon: FileText },
        ],
      },
    ],
    footer: { label: "Tạo CV từ đầu", to: "/cv/builder", icon: Sparkles },
  },
  {
    key: "tools",
    label: "Công cụ",
    columns: [
      {
        title: "Khám phá và nâng cấp bản thân",
        withIcons: true,
        items: [toolByPath("/tools/interview-questions"), toolByPath("/tools/salary-lookup")],
      },
      {
        title: "Lương và thuế",
        withIcons: true,
        items: [
          toolByPath("/tools/gross-net"),
          toolByPath("/tools/income-tax"),
          toolByPath("/tools/unemployment-insurance"),
          toolByPath("/tools/social-insurance"),
        ],
      },
      {
        title: "Tài chính cá nhân",
        withIcons: true,
        items: [toolByPath("/tools/compound-interest"), toolByPath("/tools/savings-plan")],
      },
    ],
    footer: { label: "Xem tất cả công cụ", to: "/tools", icon: Calculator },
  },
  {
    key: "blog",
    label: "Cẩm nang nghề nghiệp",
    columns: [
      {
        title: "Chủ đề",
        withIcons: true,
        items: [
          { label: "Tất cả bài viết", to: "/blog", icon: BookOpen },
          ...ARTICLE_CATEGORIES.map((category) => ({ label: category.label, to: `/blog?category=${category.value}`, icon: category.value === "luong-thuong" ? Banknote : category.value === "xu-huong" ? CalendarClock : Briefcase })),
        ],
      },
    ],
  },
  { key: "pro", label: "IT.JOB Pro", to: "/pro", badge: "Pro" },
];
