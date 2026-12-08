import type { ArticleCategory } from "./navigation";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  readMinutes: number;
  date: string;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "lo-trinh-tro-thanh-backend-developer",
    title: "Lộ trình trở thành Backend Developer từ con số 0",
    excerpt: "Học gì trước, làm dự án nào và khi nào nên bắt đầu nộp CV để có công việc backend đầu tiên.",
    category: "dinh-huong",
    readMinutes: 6,
    date: "2026-11-18",
    sections: [
      {
        heading: "Chọn một ngôn ngữ và đi sâu",
        paragraphs: [
          "Nhà tuyển dụng junior không cần bạn biết năm ngôn ngữ. Họ cần thấy bạn nắm chắc một ngôn ngữ và biết dùng nó để dựng một ứng dụng chạy được. Java, C#, Node.js và Python đều có nhiều vị trí tuyển dụng; hãy chọn theo thị trường quanh bạn và sở thích cá nhân.",
        ],
      },
      {
        heading: "Những nền tảng cần có",
        paragraphs: ["Phần kiến thức chung giữa các stack backend gồm:"],
        bullets: [
          "HTTP, REST và cách thiết kế API rõ ràng, trả lỗi đúng mã trạng thái.",
          "SQL cơ bản đến trung bình: JOIN, index, giao dịch.",
          "Xác thực và phân quyền: session, JWT, ý thức về bảo mật.",
          "Git và quy trình làm việc nhóm: nhánh, pull request, review code.",
        ],
      },
      {
        heading: "Dự án đủ để nộp CV",
        paragraphs: [
          "Một dự án hoàn chỉnh có đăng nhập, CRUD, phân trang, kiểm tra dữ liệu đầu vào và vài bài test đáng giá hơn mười bài tập nhỏ. Triển khai lên một máy chủ công khai và viết README ngắn gọn để người xem chạy thử được trong năm phút.",
          "Bắt đầu nộp CV khi bạn đã có một dự án như vậy, đừng chờ đến lúc cảm thấy đã giỏi. Mỗi buổi phỏng vấn là một lần học miễn phí.",
        ],
      },
    ],
  },
  {
    slug: "luong-it-bao-nhieu-theo-cap-bac",
    title: "Lương IT theo cấp bậc: cách đọc mặt bằng lương cho đúng",
    excerpt: "Mức lương phụ thuộc cấp bậc, công nghệ, địa điểm và loại công ty. Cách xem số liệu mà không bị lệch.",
    category: "luong-thuong",
    readMinutes: 5,
    date: "2026-11-18",
    sections: [
      {
        heading: "Vì sao con số trung bình dễ gây hiểu lầm",
        paragraphs: [
          "Một con số trung bình gộp chung thực tập sinh và kỹ sư cấp cao sẽ không giúp bạn đàm phán. Hãy nhìn khoảng lương theo từng cấp bậc và từng công nghệ, rồi so với vị trí cụ thể bạn đang ứng tuyển.",
        ],
      },
      {
        heading: "Các yếu tố làm lương thay đổi",
        paragraphs: ["Cùng một cấp bậc, mức lương có thể chênh nhiều do:"],
        bullets: [
          "Công nghệ và độ khan hiếm nhân sự của công nghệ đó.",
          "Địa điểm làm việc và hình thức làm từ xa.",
          "Loại công ty: sản phẩm, gia công, ngân hàng, startup.",
          "Phần thưởng, cổ phần và phúc lợi ngoài lương cứng.",
        ],
      },
      {
        heading: "Cách dùng số liệu khi đàm phán",
        paragraphs: [
          "Dùng công cụ Tra cứu lương trên IT.JOB để lấy khoảng lương theo công nghệ, rồi đưa ra một khoảng thay vì một con số duy nhất. Nói rõ bạn so sánh trên tổng thu nhập (Gross) hay lương nhận về (Net); công cụ Gross - Net giúp quy đổi hai con số này.",
        ],
      },
    ],
  },
  {
    slug: "cach-viet-cv-it-gay-chu-y",
    title: "Cách viết CV IT khiến nhà tuyển dụng đọc đến dòng cuối",
    excerpt: "Một trang A4 ngắn gọn, nêu đúng thành tựu và công nghệ. Những lỗi phổ biến khiến CV bị loại sớm.",
    category: "bi-kip",
    readMinutes: 5,
    date: "2026-11-05",
    sections: [
      {
        heading: "Nhà tuyển dụng đọc CV trong bao lâu",
        paragraphs: [
          "Người sàng lọc thường lướt rất nhanh để tìm ba thứ: vị trí bạn nhắm tới, công nghệ bạn dùng và kết quả bạn tạo ra. Hãy đặt ba thứ này ở nửa trên của trang đầu.",
        ],
      },
      {
        heading: "Viết kinh nghiệm bằng kết quả",
        paragraphs: [
          "Thay vì “Tham gia phát triển hệ thống thanh toán”, hãy viết “Tối ưu truy vấn danh sách đơn hàng, giảm thời gian phản hồi từ 2,4 giây xuống 0,6 giây”. Con số của chính bạn, đo được và kiểm chứng được, luôn thuyết phục hơn tính từ.",
        ],
      },
      {
        heading: "Những lỗi nên tránh",
        paragraphs: [],
        bullets: [
          "CV dài trên hai trang khi bạn chưa có nhiều năm kinh nghiệm.",
          "Liệt kê mọi công nghệ từng đọc qua, kể cả khi chưa dùng thật.",
          "Không có đường dẫn GitHub hoặc sản phẩm chạy được.",
          "Lỗi chính tả và định dạng thiếu nhất quán.",
        ],
      },
    ],
  },
  {
    slug: "chuan-bi-phong-van-lap-trinh-vien",
    title: "Chuẩn bị phỏng vấn lập trình viên trong 7 ngày",
    excerpt: "Kế hoạch ôn tập thực tế: kiến thức nền, bài tập code, câu hỏi hành vi và cách đặt câu hỏi ngược lại.",
    category: "bi-kip",
    readMinutes: 6,
    date: "2026-11-03",
    sections: [
      {
        heading: "Ngày 1 đến 2: đọc kỹ tin tuyển dụng",
        paragraphs: [
          "Liệt kê công nghệ và trách nhiệm trong tin, đối chiếu với dự án bạn từng làm. Với mỗi dự án, chuẩn bị câu chuyện ngắn: vấn đề, quyết định của bạn, kết quả.",
        ],
      },
      {
        heading: "Ngày 3 đến 5: ôn kiến thức và luyện code",
        paragraphs: [
          "Ôn các chủ đề lặp lại nhiều trong bộ câu hỏi phỏng vấn trên IT.JOB: cấu trúc dữ liệu, SQL, REST, xử lý bất đồng bộ. Luyện giải bài bằng cách nói to suy nghĩ của mình, vì người phỏng vấn đánh giá cả cách bạn tiếp cận.",
        ],
      },
      {
        heading: "Ngày 6 đến 7: câu hỏi hành vi và câu hỏi ngược",
        paragraphs: [
          "Soạn sẵn câu trả lời theo khung STAR cho các tình huống: lỗi từng mắc, bất đồng trong nhóm, áp lực deadline. Chuẩn bị hai đến ba câu hỏi ngược về quy trình làm việc, cách review code và lộ trình phát triển của nhóm.",
        ],
      },
    ],
  },
  {
    slug: "cac-khoan-bao-hiem-khi-di-lam",
    title: "Các khoản bảo hiểm bắt buộc khi đi làm và cách đọc bảng lương",
    excerpt: "BHXH, BHYT, BHTN được tính thế nào và ảnh hưởng gì tới lương Net của bạn.",
    category: "luong-thuong",
    readMinutes: 4,
    date: "2026-09-09",
    sections: [
      {
        heading: "Ba khoản người lao động đóng",
        paragraphs: [
          "Với hợp đồng lao động chính thức, người lao động đóng 8% bảo hiểm xã hội, 1,5% bảo hiểm y tế và 1% bảo hiểm thất nghiệp trên mức lương đóng bảo hiểm, tổng cộng 10,5%. Công ty đóng thêm phần của mình, không trừ vào lương bạn.",
        ],
      },
      {
        heading: "Mức trần và ảnh hưởng tới lương Net",
        paragraphs: [
          "Mức lương đóng bảo hiểm có trần theo lương cơ sở và lương tối thiểu vùng, nên người lương rất cao không bị trừ theo toàn bộ lương. Sau bảo hiểm và giảm trừ gia cảnh, phần còn lại mới chịu thuế thu nhập cá nhân lũy tiến.",
          "Hãy dùng công cụ Tính lương Gross - Net để thấy từng khoản trừ trên mức lương của bạn.",
        ],
      },
    ],
  },
  {
    slug: "deal-luong-khong-ngai",
    title: "Đàm phán lương: nói con số nào và nói khi nào",
    excerpt: "Những nguyên tắc để đàm phán lương lịch sự, có căn cứ và không đánh mất cơ hội.",
    category: "luong-thuong",
    readMinutes: 5,
    date: "2026-09-07",
    sections: [
      {
        heading: "Chuẩn bị căn cứ trước khi nói con số",
        paragraphs: [
          "Xác định ba mức: mức tối thiểu bạn chấp nhận, mức mong muốn và mức lý tưởng. Căn cứ vào mặt bằng lương của công nghệ và cấp bậc, cộng với giá trị cụ thể bạn mang lại.",
        ],
      },
      {
        heading: "Thời điểm và cách nói",
        paragraphs: [
          "Nếu được hỏi sớm, hãy trả lời bằng một khoảng và nói rằng bạn quan tâm tới tổng quyền lợi. Đàm phán sâu hơn nên diễn ra sau khi bạn đã nhận được đề nghị chính thức, lúc công ty đã muốn giữ bạn.",
        ],
        bullets: [
          "Nêu khoảng lương, không nêu một con số cứng.",
          "Gắn con số với phạm vi công việc và kết quả bạn có thể tạo ra.",
          "Cân nhắc cả thưởng, nghỉ phép, làm từ xa, học tập.",
        ],
      },
    ],
  },
  {
    slug: "frontend-developer-lam-gi",
    title: "Frontend Developer làm gì mỗi ngày?",
    excerpt: "Từ dựng giao diện, gọi API đến tối ưu hiệu năng và hỗ trợ truy cập, công việc thực tế của một frontend.",
    category: "kien-thuc",
    readMinutes: 5,
    date: "2026-11-11",
    sections: [
      {
        heading: "Phạm vi công việc",
        paragraphs: [
          "Frontend Developer biến thiết kế thành giao diện chạy được trên trình duyệt, kết nối với API, quản lý trạng thái và đảm bảo trang tải nhanh, dùng được trên nhiều thiết bị.",
        ],
      },
      {
        heading: "Kỹ năng thường được yêu cầu",
        paragraphs: [],
        bullets: [
          "HTML, CSS và JavaScript hoặc TypeScript vững chắc.",
          "Một framework như React, Vue hoặc Angular.",
          "Làm việc với REST API, xử lý lỗi và trạng thái tải.",
          "Hiểu về hiệu năng, khả năng truy cập và kiểm thử giao diện.",
        ],
      },
      {
        heading: "Làm việc với nhóm",
        paragraphs: [
          "Bạn phối hợp sát với designer về hiện thực hóa thiết kế và với backend về hợp đồng API. Khả năng giao tiếp và đọc hiểu yêu cầu quan trọng không kém kỹ năng viết code.",
        ],
      },
    ],
  },
  {
    slug: "devops-la-gi",
    title: "DevOps là gì? Công việc và kỹ năng cần có",
    excerpt: "DevOps nối liền phát triển và vận hành. Tìm hiểu CI/CD, hạ tầng dưới dạng mã và văn hóa chia sẻ trách nhiệm.",
    category: "kien-thuc",
    readMinutes: 5,
    date: "2026-11-09",
    sections: [
      {
        heading: "DevOps giải quyết vấn đề gì",
        paragraphs: [
          "Khi lập trình viên chỉ viết code và đội vận hành chỉ giữ hệ thống chạy, việc phát hành thường chậm và dễ lỗi. DevOps rút ngắn khoảng cách này bằng tự động hóa và trách nhiệm chung.",
        ],
      },
      {
        heading: "Các mảng công việc chính",
        paragraphs: [],
        bullets: [
          "Xây dựng pipeline CI/CD để kiểm thử và triển khai tự động.",
          "Quản lý hạ tầng bằng mã (Terraform, Ansible) và container (Docker, Kubernetes).",
          "Giám sát, ghi log và cảnh báo để phát hiện sự cố sớm.",
          "Bảo mật trong quy trình phát hành.",
        ],
      },
      {
        heading: "Bắt đầu từ đâu",
        paragraphs: [
          "Nắm vững Linux, mạng cơ bản và một ngôn ngữ script. Sau đó tự dựng pipeline cho một dự án cá nhân: chạy test, build image và triển khai lên một máy chủ.",
        ],
      },
    ],
  },
  {
    slug: "viec-lam-remote-cho-lap-trinh-vien",
    title: "Việc làm remote cho lập trình viên: cơ hội và điều cần chuẩn bị",
    excerpt: "Làm từ xa cần kỷ luật, giao tiếp bằng văn bản tốt và môi trường làm việc ổn định.",
    category: "xu-huong",
    readMinutes: 4,
    date: "2026-08-21",
    sections: [
      {
        heading: "Vì sao remote phổ biến trong ngành IT",
        paragraphs: [
          "Công việc phần mềm phần lớn diễn ra trên máy tính nên nhiều nhóm cho phép làm từ xa hoặc kết hợp. Nhà tuyển dụng mở rộng nguồn ứng viên, còn bạn có thêm lựa chọn ngoài nơi mình sống.",
        ],
      },
      {
        heading: "Điều nhà tuyển dụng tìm ở ứng viên remote",
        paragraphs: [],
        bullets: [
          "Tự quản lý thời gian và chủ động báo cáo tiến độ.",
          "Giao tiếp bằng văn bản rõ ràng, ngắn gọn.",
          "Có kinh nghiệm độc lập xử lý vấn đề trước khi hỏi.",
          "Thiết bị và đường truyền ổn định.",
        ],
      },
      {
        heading: "Tìm việc remote trên IT.JOB",
        paragraphs: ["Dùng bộ lọc Làm từ xa ở trang tìm việc để xem các tin cho phép làm việc từ xa, kết hợp với công nghệ bạn quan tâm."],
      },
    ],
  },
  {
    slug: "ai-thay-doi-nghe-lap-trinh",
    title: "AI thay đổi nghề lập trình như thế nào",
    excerpt: "Các công cụ hỗ trợ viết code làm thay đổi cách làm việc. Kỹ năng nào ngày càng quan trọng.",
    category: "xu-huong",
    readMinutes: 5,
    date: "2026-10-14",
    sections: [
      {
        heading: "Công cụ thay đổi cách làm việc",
        paragraphs: [
          "Trợ lý AI giúp viết đoạn code lặp lại, giải thích lỗi và sinh test nhanh hơn. Người dùng thành thạo biết khi nào tin kết quả và khi nào cần kiểm tra lại.",
        ],
      },
      {
        heading: "Kỹ năng ngày càng quan trọng",
        paragraphs: [],
        bullets: [
          "Hiểu bài toán và chia nhỏ yêu cầu rõ ràng.",
          "Đọc và review code, kể cả code do công cụ sinh ra.",
          "Thiết kế hệ thống, đánh đổi giữa các giải pháp.",
          "Bảo mật và kiểm thử, vì lỗi vẫn thuộc trách nhiệm của người triển khai.",
        ],
      },
      {
        heading: "Với người mới vào nghề",
        paragraphs: [
          "Vẫn cần học nền tảng thật chắc. Công cụ giúp bạn nhanh hơn, nhưng chỉ khi bạn đủ hiểu biết để nhận ra câu trả lời sai.",
        ],
      },
    ],
  },
  {
    slug: "ngay-dau-di-lam-it",
    title: "Tuần đầu đi làm ở công ty IT: 8 việc nên làm",
    excerpt: "Từ cài môi trường, đọc tài liệu đến làm quen quy trình review code để hòa nhập nhanh.",
    category: "dinh-huong",
    readMinutes: 4,
    date: "2026-10-02",
    sections: [
      {
        heading: "Làm quen với môi trường",
        paragraphs: [
          "Hoàn tất cài đặt môi trường phát triển và chạy được dự án ở máy mình càng sớm càng tốt. Ghi lại những chỗ vướng, vì đó là phần tài liệu còn thiếu mà bạn có thể góp lại cho nhóm.",
        ],
      },
      {
        heading: "Tám việc nên làm",
        paragraphs: [],
        bullets: [
          "Đọc tài liệu kiến trúc và quy ước code của nhóm.",
          "Hẹn gặp từng thành viên chính, hỏi họ phụ trách gì.",
          "Nhận một việc nhỏ và hoàn thành trọn vẹn đến khi merge.",
          "Hỏi khi đã thử tự tìm trong 30 phút, kèm những gì bạn đã thử.",
          "Học cách nhóm review code và đặt tên nhánh, commit.",
          "Làm quen công cụ theo dõi công việc.",
          "Xin phản hồi sớm từ người hướng dẫn.",
          "Ghi chú lại những gì đã học mỗi ngày.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string | undefined): Article | undefined => ARTICLES.find((article) => article.slug === slug);

export const formatArticleDate = (iso: string): string => new Date(iso).toLocaleDateString("vi-VN");
