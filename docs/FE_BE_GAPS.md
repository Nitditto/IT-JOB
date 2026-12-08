# FE ↔ BE Gaps — những phần UI đã làm nhưng BE chưa hỗ trợ

Cập nhật: 2026-12-08. File này liệt kê mọi chỗ giao diện (Frontend/itjob) đang dùng **dữ liệu tĩnh, localStorage, hoặc API chưa đủ**, để biết chỗ nào cần BE bổ sung và chỗ nào FE cần đổi khi BE xong.

Mọi nhận định về BE bên dưới đã đối chiếu với code (`JobController`, `JobSpecification`, `JobServiceImpl`, `SalaryStatsServiceImpl`, `JobRepository`, `CVController`...), không suy đoán.

## Cách đọc

| Nhãn | Nghĩa |
|---|---|
| **BE có sẵn** | FE đã gọi API thật, không cần làm gì thêm |
| **FE-only** | FE tự giữ dữ liệu (file tĩnh / localStorage). Chạy được nhưng không scale, không sửa được nếu không deploy lại |
| **Cần BE** | Tính năng không thể đúng nếu thiếu BE |
| **Hạn chế** | Có BE nhưng chưa đủ, FE đang chịu giới hạn |

Ưu tiên: **P1** ảnh hưởng đúng/sai dữ liệu hoặc bảo mật · **P2** ảnh hưởng scale · **P3** tiện ích.

---

## 1. Bảng tổng quan

| # | Màn hình / route | Nguồn dữ liệu hiện tại | Trạng thái | Ưu tiên |
|---|---|---|---|---|
| 1 | Cẩm nang `/blog`, `/blog/:slug` | `src/data/articles.ts` | FE-only | P2 |
| 2 | Câu hỏi phỏng vấn `/tools/interview-questions` | `src/data/interviewQuestions.ts` | FE-only | P3 |
| 3 | Công cụ lương/thuế `/tools/gross-net`, `income-tax`, `unemployment-insurance`, `social-insurance` | `src/constants/payroll.ts` | FE-only, **số liệu pháp lý chưa kiểm chứng** | **P1** |
| 4 | Lãi kép, kế hoạch tiết kiệm | Tính thuần ở FE | Không cần BE | — |
| 5 | Tra cứu lương `/tools/salary-lookup` | `GET /jobs/stats/salary` | Hạn chế | P2 |
| 6 | IT.JOB Pro `/pro` | `GET /jobs?position=manager\|senior` | Hạn chế (chưa có khái niệm Pro) | P2 |
| 7 | Việc làm phù hợp `/recommended` | `GET /jobs/recommendations` | BE có sẵn, thiếu trạng thái rỗng | P3 |
| 8 | Mega menu "Việc làm theo vị trí / cấp bậc" | Danh sách cứng trong `src/data/navigation.ts` | Hạn chế | P2 |
| 9 | Trang tìm việc `/search` (sắp xếp, lọc nhanh) | `GET /jobs` | BE có sẵn, **phân trang ở FE** | **P2** |
| 10 | Mẫu CV `/cv/templates`, tạo CV `/cv/builder` | Mảng cứng + ảnh Unsplash + localStorage | FE-only | P2 |
| 11 | Menu "Quản lý CV" | Trỏ `/dashboard/cv` (đây là **CV đã nộp**, không phải kho CV) | Sai nhãn | P2 |
| 12 | Cover Letter `/cv/cover-letters` | Mẫu cứng trong file | FE-only, BE đã có trường `coverLetter` | P2 |
| 13 | Sidebar dashboard (admin) | Admin chỉ có 2 trang quản trị | Thiếu BE | P2 |
| 14 | Thông báo / chuông | Chưa có | Cần BE (Phase 1) | P2 |
| 15 | Footer | Liên kết `#` | Thiếu trang | P3 |
| 16 | Trang chưa dựng: MBTI, MI, TopCV Skills tương đương, Mobile App, Quản lý Cover Letter | — | Chưa làm | P3 |

---

## 2. Chi tiết từng mục

### 1. Cẩm nang nghề nghiệp — FE-only
- **Hiện tại:** 11 bài viết nằm trong [articles.ts](../Frontend/itjob/src/data/articles.ts); chuyên mục ở `ARTICLE_CATEGORIES` trong [navigation.ts](../Frontend/itjob/src/data/navigation.ts). Nội dung là bài mẫu, ngày đăng chỉ minh họa.
- **Hạn chế:** thêm/sửa bài phải sửa code và deploy; không SEO riêng từng bài; không có tác giả, ảnh bìa thật, lượt xem.
- **BE cần làm:**
  - Entity `Article`: `id, slug (unique), title, excerpt, content (markdown), category, coverUrl, status (draft|published), publishedAt, authorId, readMinutes`.
  - `GET /articles?category=&q=&page=&size=` (+ header `X-Total-Count`), `GET /articles/{slug}`, `GET /articles/categories`.
  - `POST/PUT/DELETE /admin/articles` (`@PreAuthorize("hasRole('ADMIN')")`).
  - Cache đọc bằng Redis giống `JobRedis` (`CACHE_ONLY`).
- **FE đổi gì khi BE xong:** thay `ARTICLES`/`getArticle` trong [blog/page.tsx](../Frontend/itjob/src/pages/blog/page.tsx) và [blog/detail/page.tsx](../Frontend/itjob/src/pages/blog/detail/page.tsx) bằng gọi `api`. Hiện `content` là mảng `sections` có cấu trúc; nếu BE trả markdown thì phải thêm bộ render **có sanitize** (tránh XSS) và dựng mục lục từ heading.
- **Lưu ý scale:** danh sách chuyên mục hiện cũng dùng cho mega menu; nếu chuyên mục đến từ BE thì menu phải fetch hoặc giữ cố định.

### 2. Bộ câu hỏi phỏng vấn — FE-only
- **Hiện tại:** 18 câu trong [interviewQuestions.ts](../Frontend/itjob/src/data/interviewQuestions.ts), lọc và tìm kiếm ở phía client.
- **BE cần làm (khi nội dung vượt vài chục câu hoặc cần admin sửa):** entity `InterviewQuestion(topic, question, answer, tags, status)`, `GET /interview-questions?topic=&q=&page=`, CRUD admin.
- **Mở rộng:** gắn câu hỏi với `tags` của job để hiện "câu hỏi hay gặp cho vị trí này" trong trang chi tiết job.

### 3. Công cụ lương / thuế / bảo hiểm — FE-only, số liệu cần kiểm chứng (P1)
- **Hiện tại:** logic ở [payroll.ts](../Frontend/itjob/src/utils/payroll.ts), hằng số ở [constants/payroll.ts](../Frontend/itjob/src/constants/payroll.ts). Đã kiểm tra bằng assert (ví dụ 30 triệu Gross, 1 người phụ thuộc → Net 26.592.500 ₫), nhưng **các con số pháp lý là từ trí nhớ, chưa đối chiếu văn bản**:
  - Giảm trừ bản thân 15,5 triệu, người phụ thuộc 6,2 triệu, biểu thuế 5 bậc từ 01/07/2026.
  - Lương cơ sở 2.340.000 ₫, lương tối thiểu vùng (vùng I 5.310.000 ₫...).
  - Công thức BHTN: 60% lương bình quân 6 tháng, tối đa 5 lần lương tối thiểu vùng, 3 tháng cho 12–36 tháng đóng, +1 tháng mỗi 12 tháng, tối đa 12 tháng. Luật Việc làm mới có thể đổi điều kiện.
  - BHXH một lần: làm tròn tháng lẻ đơn giản hóa, chưa tính hệ số trượt giá.
- **Việc cần làm:** người có chuyên môn pháp lý/nhân sự đối chiếu từng số trước khi công bố. Mỗi lần luật đổi phải sửa file hằng số và deploy.
- **BE (tùy chọn, nên làm nếu công cụ được dùng nhiều):** bảng `payroll_config(effectiveFrom, baseSalary, regionMinWage, personalDeduction, dependentDeduction, brackets...)` + `GET /config/payroll?date=`. FE đọc cấu hình thay cho file hằng số, admin cập nhật không cần deploy, giữ được lịch sử biểu thuế.
- **Không hỗ trợ:** người nước ngoài, thu nhập không phải tiền lương, thuế khoán, các khoản miễn thuế. Trang đã có ghi chú "ước tính".

### 5. Tra cứu lương — Hạn chế
- **Hiện tại:** gọi `GET /jobs/stats/salary` ([salary-lookup/page.tsx](../Frontend/itjob/src/pages/tools/salary-lookup/page.tsx)).
- **Giới hạn của BE (đã xác minh):**
  - Mặc định `limit=8`, tối đa `50` (`SalaryStatsServiceImpl.MAX_LIMIT`). FE đã truyền `limit=50`; nếu hệ thống có hơn 50 tag thì các tag ít tin sẽ không hiện.
  - Chỉ nhóm theo **tag + đơn vị tiền** (`JobRepository.findSalaryStatsByTag`), nên cùng một tag có thể xuất hiện 2 dòng (USD và VND).
  - Chỉ tính tin đang `published` có đủ min/max. `avgSalary` = trung bình của (min+max)/2, không phải lương thực nhận; không có trung vị, phân vị.
  - Không lọc theo cấp bậc, địa điểm, hay công ty.
- **BE nên bổ sung:** query `tag`, `position`, `location`, `currency`, `minSample` (ẩn nhóm quá ít tin để số liệu không sai lệch), thêm `p25/p50/p75`.
- **FE sẽ làm thêm khi có:** ô chọn cấp bậc/địa điểm; hiện số mẫu cạnh mỗi dòng.

### 6. IT.JOB Pro `/pro` — Hạn chế (chưa có khái niệm Pro)
- **Hiện tại:** trang chỉ lọc `position=manager` (tab "Việc quản lý") hoặc `position=senior` (tab "Việc chuyên gia") + từ khóa `query`. **Không có tính năng trả phí hay xác thực nào.** Đây là trang "việc làm cấp cao", gắn nhãn Pro để theo bố cục menu tham khảo.
- **Nếu muốn Pro thật:** cần quyết định nghiệp vụ trước (gói trả phí cho công ty? cho ứng viên?). Gợi ý tối thiểu: `Company.plan` hoặc `Job.tier`, tham số lọc `pro=true` trong `JobFilterRequest`/`JobSpecification`, và thẻ `CardJobItem` hiển thị nhãn Pro.
- **Phân trang:** trang này tải toàn bộ danh sách rồi cắt 12 tin/trang ở FE (`PAGE_SIZE` trong [pro/page.tsx](../Frontend/itjob/src/pages/pro/page.tsx)). Xem mục 9.

### 7. Việc làm phù hợp `/recommended`
- **BE có sẵn:** `GET /jobs/recommendations` (chỉ `ROLE_USER`, cache Redis, trả `{job, matchPercentage}`).
- **Thiếu:** không có phân trang và không có lý do khớp. `RecommendedJobs` đã có thông báo khi rỗng ("hãy cập nhật hồ sơ") nhưng chưa có nút dẫn tới `/dashboard/settings/user-profile`; nên thêm.
- Chưa thử với backend thật (chỉ thử với dữ liệu giả).

### 8. Mega menu "theo vị trí / cấp bậc" — Hạn chế
- **Hiện tại:** danh sách cứng trong [navigation.ts](../Frontend/itjob/src/data/navigation.ts); "Backend", "Frontend", "Data"... là liên kết `/search?query=<từ khóa>`.
- **Giới hạn của BE (đã xác minh):** `query` chỉ khớp chuỗi con trong `name`, `industry`, `category` của job, **không khớp `tags`** (`JobSpecification`). Ví dụ `Data` khớp cả "Database Administrator"; `Tester` không khớp tin ghi "QA".
- **Nên làm:** thêm taxonomy cho job (ví dụ `jobFamily`) và endpoint facet `GET /jobs/facets` (đếm theo category/position/location/workstyle) để menu và bộ lọc hiển thị số lượng thật và không phải sửa code khi thêm nhóm.
- Header cũ từng lấy "tag phổ biến" và "công ty nổi bật" từ `/jobs/tags`, `/companies?limit=3`; đã bỏ trong bản mega menu (menu giờ không gọi API nào).

### 9. Trang tìm việc `/search` — phân trang ở FE (P2)
- **BE có sẵn:** `GET /jobs` hỗ trợ `page`/`size` (mặc định 20, tối đa 100) và trả `X-Total-Count`, `X-Total-Pages`; `sortBy` ∈ `salary|deadline|applied|featured|newest`; cờ `urgent`, `featured`; mặc định chỉ tin `published`.
- **Hạn chế:** không truyền `page` thì BE trả **toàn bộ** tin, FE cắt trang bằng `slice` (`SEARCH_PAGE_SIZE` trong [search/page.tsx](../Frontend/itjob/src/pages/search/page.tsx), tương tự `/pro`). Số tin càng nhiều, tải càng chậm và tốn băng thông. Đây là nợ đã ghi trong `CLAUDE.md` ("Known Debt — Pagination").
- **Cách xử lý:** gửi `page`/`size`, đọc `X-Total-Count` để vẽ phân trang; đổi `Pagination` ([Pagination.tsx](../Frontend/itjob/src/components/pagination/Pagination.tsx)) nhận `totalPages`.
- **Điểm yếu nhỏ của "Sắp hết hạn":** FE sắp xếp `deadline` tăng dần nhưng không truyền `deadlineFrom=<hiện tại>`, nên có thể hiện tin đã quá hạn. Đã kiểm tra: `JobStatus.expired` chỉ là giá trị enum, **không có scheduler hay code nào chuyển job sang `expired`**. BE cần job định kỳ đóng tin quá hạn, hoặc FE tạm truyền `deadlineFrom`.
- Chưa có: đếm kết quả theo bộ lọc ở cột bộ lọc, "lưu tìm kiếm" (job-alert có CRUD nhưng chưa nối vào trang này).

### 10. Mẫu CV / Tạo CV — FE-only
- **Hiện tại:** 5 mẫu là mảng cứng trong [cv/templates/page.tsx](../Frontend/itjob/src/pages/cv/templates/page.tsx), ảnh bìa lấy từ **Unsplash** (phụ thuộc dịch vụ ngoài, ảnh không phải mẫu CV thật). Bản nháp CV lưu ở `localStorage` khóa `cv_data_<templateId>` (mất khi đổi trình duyệt/xóa dữ liệu, không đồng bộ giữa thiết bị).
- **Bộ lọc `?tag=`** mới thêm lọc theo `tags` của mảng mẫu cứng; chưa có "lọc theo style/vị trí ứng tuyển" như tham khảo.
- **BE cần làm:**
  - `GET /cv-templates` (id, name, tags, thumbnailUrl, layout) và lưu ảnh mẫu trong thư mục của mình hoặc object storage.
  - Kho CV của người dùng: `GET/POST/PUT/DELETE /me/cv-documents` (nội dung CV dạng JSON, tên, mẫu, thời điểm sửa). Nếu cần xuất PDF thì thêm endpoint render hoặc để FE in từ trình duyệt.
  - Quy tắc: đừng log nội dung CV (PII — xem `CLAUDE.md`).

### 11. Menu "Quản lý CV" — sai nhãn
- Mục "Quản lý CV" và "Việc làm đã ứng tuyển" trong [navigation.ts](../Frontend/itjob/src/data/navigation.ts) đều trỏ `/dashboard/cv`, trang này hiển thị **CV đã nộp** (`GET /cvs`, nghĩa là đơn ứng tuyển), không phải kho CV tạo sẵn.
- Khi có kho CV (mục 10), đổi "Quản lý CV" sang route mới; trước mắt nên đổi nhãn thành "CV đã nộp" nếu thấy gây hiểu nhầm.

### 12. Cover Letter — FE-only, nhưng BE đã sẵn sàng một nửa
- **Hiện tại:** 5 mẫu thư ở [cover-letters/page.tsx](../Frontend/itjob/src/pages/cv/cover-letters/page.tsx), điền tên/vị trí/công ty ngay trên trang, có nút sao chép. Không lưu được.
- **BE đã có:** `CVCreationRequest.coverLetter` và `CV.coverLetter`, nghĩa là một đơn ứng tuyển có thể kèm thư.
- **FE làm được ngay, không cần BE:** thêm ô "Thư xin việc" vào [jobApply/page.tsx](../Frontend/itjob/src/pages/job/jobApply/page.tsx) (hiện FE chưa có ô này) và nút "Dùng mẫu" lấy từ danh sách mẫu. Nên tách `TEMPLATES` ra `src/data/` để dùng chung.
- **Cần BE nếu muốn "Quản lý Cover Letter":** `GET/POST/PUT/DELETE /me/cover-letters`.

### 13. Sidebar dashboard của admin — thiếu BE
- Mới thay đổi: "Tin tuyển dụng" chỉ còn cho `ROLE_COMPANY`. Trước đó admin cũng thấy mục này nhưng trang gọi `GET /jobs?companyID=<id admin>` nên luôn rỗng.
- **Admin hiện chỉ có:** danh sách công ty và cấp tài khoản công ty (`/dashboard/admin/*`). Chưa có duyệt/ẩn tin, danh sách người dùng, báo cáo. Roadmap tương ứng: [07-admin-dashboard.md](features/07-admin-dashboard.md).
- Thẻ người dùng ở đầu sidebar lấy tên/vai trò từ `GET /auth/me`; vai trò hiển thị qua bảng `ROLE_LABELS` trong [Sidebar.tsx](../Frontend/itjob/src/components/side_bar/Sidebar.tsx).
- **Route guard:** `dashboard/page.tsx` giờ chuyển người chưa đăng nhập tới `/login` (trước đó về `/`). Chưa có tham số `next` để quay lại trang đang xem sau khi đăng nhập; thêm khi cần.

### 14. Thông báo
- Header không có chuông và dashboard không có trung tâm thông báo; "Thông báo việc làm" trong sidebar thực chất là **job alert** (`/job-alerts`).
- Cần BE theo [phase-1-notifications.md](features/phase-1-notifications.md) (in-app qua STOMP). Khi xong, thêm chuông ở [Header.tsx](../Frontend/itjob/src/components/header/Header.tsx) và đổi tên sidebar để khỏi trùng nghĩa.

### 15. Footer
- Liên kết xã hội là `#`; "Điều khoản sử dụng", "Chính sách bảo mật", "Về chúng tôi" trỏ `#`, và mục "Tìm kiếm ứng viên" trỏ `/search` (là tìm việc, không phải tìm ứng viên). Cần trang tĩnh hoặc CMS; không phụ thuộc BE.

### 16. Chưa dựng
- Trắc nghiệm MBTI/MI, TopCV Skills tương đương, Mobile App, Quản lý Cover Letter. Hai mục đầu cần ngân hàng câu hỏi và cách chấm điểm; mục cuối cần BE (mục 12).

---

## 3. Việc ngoài BE nhưng nên theo dõi

- **Ảnh ngoài:** Unsplash trong trang mẫu CV (mục 10) và `via.placeholder.com` làm ảnh dự phòng ở trang công ty ([company/page.tsx](../Frontend/itjob/src/pages/company/page.tsx)). Thay bằng ảnh tự lưu.
- **`npm run lint` vẫn đỏ** ở các file cũ (chỉ lint file mình sửa theo `CLAUDE.md`).
- **Dark mode:** token `.dark` có nhưng chưa có nút chuyển.
- **Kiểm thử:** mới có assert tạm cho logic payroll (chạy ngoài repo, chưa thành test chính thức). Frontend chưa có framework test; nếu thêm Vitest thì đưa `utils/payroll.ts` vào đầu tiên.
- **Dữ liệu thử:** các trang trong tài liệu này mới được thử với backend giả, chưa chạy với backend thật.

## 4. Thứ tự gợi ý

1. **P1:** kiểm chứng số liệu pháp lý trong `constants/payroll.ts` (mục 3).
2. **P2 (ảnh hưởng hiệu năng):** phân trang thật ở `/search` và `/pro` (mục 9, 6).
3. **P2 (tăng giá trị):** kho CV và mẫu CV từ BE (10, 11), dùng `coverLetter` ở form ứng tuyển (12), facet cho menu và bộ lọc (8), mở rộng thống kê lương (5).
4. **P2 (nội dung):** `Article` CMS (1).
5. **P3:** thông báo (14), trang footer (15), câu hỏi phỏng vấn từ BE (2), trắc nghiệm (16).
