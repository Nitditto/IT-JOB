export type InterviewTopic = "java" | "frontend" | "database" | "behavioral" | "system";

export interface InterviewQuestion {
  id: string;
  topic: InterviewTopic;
  question: string;
  answer: string;
}

export const INTERVIEW_TOPICS: { value: InterviewTopic; label: string }[] = [
  { value: "java", label: "Java & Spring" },
  { value: "frontend", label: "JavaScript & React" },
  { value: "database", label: "Cơ sở dữ liệu" },
  { value: "system", label: "Thiết kế hệ thống" },
  { value: "behavioral", label: "Hành vi & HR" },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "java-1",
    topic: "java",
    question: "Khác biệt giữa HashMap và ConcurrentHashMap?",
    answer:
      "HashMap không an toàn khi nhiều luồng cùng ghi, có thể mất dữ liệu hoặc lỗi cấu trúc. ConcurrentHashMap cho phép đọc ghi đồng thời bằng cách khóa theo từng bucket (hoặc CAS), không cho phép key hoặc value null. Dùng HashMap trong một luồng, ConcurrentHashMap khi dữ liệu dùng chung giữa nhiều luồng.",
  },
  {
    id: "java-2",
    topic: "java",
    question: "Dependency Injection trong Spring giải quyết vấn đề gì?",
    answer:
      "Lớp không tự tạo các phụ thuộc mà nhận chúng từ bên ngoài (qua constructor). Nhờ vậy code lỏng lẻo hơn, dễ thay thế bằng bản giả khi viết test, và container quản lý vòng đời bean. Nên ưu tiên constructor injection vì phụ thuộc bất biến và rõ ràng.",
  },
  {
    id: "java-3",
    topic: "java",
    question: "Vấn đề N+1 query là gì và cách xử lý?",
    answer:
      "Một truy vấn lấy N bản ghi cha, sau đó mỗi bản ghi lại bắn thêm một truy vấn để lấy dữ liệu liên quan, thành N+1 truy vấn. Xử lý bằng JOIN FETCH, @EntityGraph, hoặc gom id rồi findAllById một lần và ghép trong bộ nhớ.",
  },
  {
    id: "java-4",
    topic: "java",
    question: "@Transactional hoạt động thế nào và khi nào nó không có tác dụng?",
    answer:
      "Spring bọc bean bằng proxy, mở giao dịch trước method và commit hoặc rollback sau đó. Nó không có tác dụng khi gọi method nội bộ trong cùng class (self-invocation), với method private, hoặc khi exception bị nuốt mà không ném ra ngoài. Mặc định chỉ rollback với RuntimeException.",
  },
  {
    id: "front-1",
    topic: "frontend",
    question: "Giải thích closure trong JavaScript và cho một ví dụ dùng thực tế.",
    answer:
      "Closure là hàm ghi nhớ các biến ở phạm vi nơi nó được tạo, kể cả khi phạm vi đó đã kết thúc. Ví dụ: hàm tạo bộ đếm trả về một hàm tăng biến count riêng tư, hoặc debounce giữ timer giữa các lần gọi.",
  },
  {
    id: "front-2",
    topic: "frontend",
    question: "Khi nào useEffect chạy lại và làm sao tránh vòng lặp vô hạn?",
    answer:
      "useEffect chạy sau mỗi lần render mà mảng dependency thay đổi. Vòng lặp xảy ra khi effect set state rồi chính state hoặc đối tượng tạo mới mỗi lần render nằm trong dependency. Giữ dependency ổn định (useCallback, useMemo, hoặc đưa hàm ra ngoài component) và chỉ cập nhật state khi giá trị thật sự đổi.",
  },
  {
    id: "front-3",
    topic: "frontend",
    question: "Vì sao cần thuộc tính key khi render danh sách trong React?",
    answer:
      "Key giúp React nhận ra phần tử nào thêm, xóa hay đổi chỗ để tái sử dụng đúng DOM và giữ đúng state. Dùng index làm key khi danh sách có thể sắp xếp hoặc xóa sẽ gây sai state. Nên dùng id ổn định từ dữ liệu.",
  },
  {
    id: "front-4",
    topic: "frontend",
    question: "Khác biệt giữa let, const và var?",
    answer:
      "var có phạm vi hàm và bị hoisting, let và const có phạm vi khối. const không cho gán lại tham chiếu nhưng đối tượng bên trong vẫn có thể thay đổi. Mặc định dùng const, dùng let khi cần gán lại, tránh var.",
  },
  {
    id: "db-1",
    topic: "database",
    question: "Index giúp truy vấn nhanh hơn như thế nào, và cái giá phải trả là gì?",
    answer:
      "Index (thường là B-tree) cho phép tìm bản ghi mà không quét toàn bảng. Đổi lại, nó tốn dung lượng và làm thao tác ghi chậm hơn vì phải cập nhật index. Nên đánh index cho cột hay nằm trong WHERE, JOIN, ORDER BY và kiểm tra bằng EXPLAIN.",
  },
  {
    id: "db-2",
    topic: "database",
    question: "Phân biệt INNER JOIN, LEFT JOIN và khi nào dùng từng loại.",
    answer:
      "INNER JOIN chỉ giữ các dòng khớp ở cả hai bảng. LEFT JOIN giữ toàn bộ dòng bảng bên trái, cột bên phải là NULL nếu không khớp. Dùng LEFT JOIN khi cần liệt kê cả các bản ghi chưa có dữ liệu liên quan, ví dụ công ty chưa có tin tuyển dụng.",
  },
  {
    id: "db-3",
    topic: "database",
    question: "ACID nghĩa là gì?",
    answer:
      "Atomicity: giao dịch xảy ra trọn vẹn hoặc không gì cả. Consistency: dữ liệu luôn thỏa các ràng buộc. Isolation: các giao dịch đồng thời không làm hỏng nhau. Durability: đã commit thì không mất dù hệ thống sập.",
  },
  {
    id: "sys-1",
    topic: "system",
    question: "Bạn sẽ thêm cache vào hệ thống như thế nào và rủi ro là gì?",
    answer:
      "Cache dữ liệu đọc nhiều, ít đổi (read-through), đặt TTL hợp lý. Rủi ro chính là dữ liệu cũ: phải xóa hoặc cập nhật cache sau mỗi lần ghi, và hệ thống vẫn phải chạy đúng khi cache không khả dụng. Cần đo tỷ lệ hit trước khi tối ưu thêm.",
  },
  {
    id: "sys-2",
    topic: "system",
    question: "Làm sao thiết kế API phân trang cho danh sách lớn?",
    answer:
      "Dùng page và size với giới hạn tối đa, trả về tổng số bản ghi trong header hoặc body. Với dữ liệu thay đổi liên tục hoặc rất lớn, dùng cursor (keyset) để tránh trùng và chậm khi offset lớn. Luôn có thứ tự sắp xếp ổn định.",
  },
  {
    id: "sys-3",
    topic: "system",
    question: "Access token và refresh token khác nhau thế nào?",
    answer:
      "Access token sống ngắn, gửi kèm mỗi request để xác thực. Refresh token sống lâu hơn, chỉ dùng để xin access token mới và có thể bị thu hồi phía máy chủ. Cách này giảm thiệt hại khi access token bị lộ.",
  },
  {
    id: "beh-1",
    topic: "behavioral",
    question: "Hãy giới thiệu về bản thân trong một phút.",
    answer:
      "Cấu trúc gợi ý: bạn là ai và hiện làm gì, 1 đến 2 thành tựu hoặc dự án liên quan nhất tới vị trí, rồi lý do bạn quan tâm công ty này. Giữ dưới một phút, tránh đọc lại toàn bộ CV.",
  },
  {
    id: "beh-2",
    topic: "behavioral",
    question: "Kể về một lần bạn mắc lỗi trong dự án và bạn xử lý thế nào?",
    answer:
      "Dùng khung STAR: bối cảnh, nhiệm vụ, hành động của bạn, kết quả. Nhận phần trách nhiệm của mình, nêu cách khắc phục nhanh và điều bạn thay đổi trong quy trình để không lặp lại.",
  },
  {
    id: "beh-3",
    topic: "behavioral",
    question: "Bạn xử lý bất đồng với đồng nghiệp về giải pháp kỹ thuật ra sao?",
    answer:
      "Làm rõ mục tiêu chung, đưa ra dữ liệu hoặc một bản thử nhỏ để so sánh thay vì tranh luận quan điểm, lắng nghe lý do của đối phương, và nhờ người có thẩm quyền quyết định khi không thống nhất. Sau khi chốt, cam kết thực hiện.",
  },
  {
    id: "beh-4",
    topic: "behavioral",
    question: "Mức lương bạn mong muốn là bao nhiêu?",
    answer:
      "Tìm hiểu mặt bằng lương của vị trí trước (xem công cụ Tra cứu lương). Đưa ra một khoảng thay vì một con số, dựa trên kỹ năng và phạm vi trách nhiệm, và thể hiện bạn linh hoạt với tổng quyền lợi.",
  },
  {
    id: "beh-5",
    topic: "behavioral",
    question: "Vì sao bạn muốn rời công ty hiện tại?",
    answer:
      "Tập trung vào điều bạn tìm kiếm (thử thách mới, công nghệ, cơ hội phát triển) thay vì chê công ty cũ. Gắn lý do với những gì vị trí mới có thể mang lại.",
  },
];
