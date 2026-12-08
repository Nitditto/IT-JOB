# CLAUDE.md

Hướng dẫn cho Claude Code và bất kỳ ai code tiếp trong repo này.

## Project Overview

IT_JOB — nền tảng tuyển dụng IT (job board): candidate nộp CV, company đăng job và duyệt CV. Backend Spring Boot cung cấp REST API cho Frontend React.

## Tech Stack

- Backend: Java 17, Spring Boot 3.5.5, PostgreSQL + Spring Data JPA, Spring Security + JWT (access + refresh), Bucket4j + Redis (rate limit, bật Redis bằng `RATE_LIMIT_STORE=redis`), Redis (read-through cache)
- Frontend: React + Vite, Tailwind CSS 4
- Build: Maven (backend), npm (frontend)

## Commands

```bash
# Backend — trong Backend/demo
./mvnw clean install
./mvnw spring-boot:run
./mvnw test
./mvnw test -Dtest=ClassName#methodName
./mvnw package -DskipTests

# Frontend — trong Frontend/itjob
npm install
npm run dev
```

Backend `localhost:8080`, Frontend `localhost:5173`. Backend cần PostgreSQL thật (đọc từ `.env`, không commit). Redis là optional — không có Redis app vẫn chạy đúng, chỉ mất cache. Integration test dùng Testcontainers (Postgres + Redis), cần Docker.

## Architecture

```
Backend/demo/src/main/java/com/example/demo/
├── controller/   # REST endpoints — chỉ xử lý HTTP
├── services/     # Business logic — interface + services/impl/*Impl
├── repository/   # Spring Data JPA (+ specification/)
├── model/        # JPA @Entity
├── dto/          # request/*Request, response/*Response
├── enums/        # Enum domain
├── constants/    # Hằng số & enum hạ tầng
├── exception/    # Custom exception + GlobalExceptionHandler
├── config/       # SecurityConfig, filter/ (JWT, rate limit)
└── redis/        # Redis caching framework (core/, entity/, repository/)
```

```
Request → Controller → Service (DTO ↔ Entity) → Repository → PostgreSQL
                          ↓ đọc (entity có cache, hiện chỉ Job)
                    RedisXxxRepository → Redis (miss → JPA repo → tự cache lại)
```

## Conventions

- **Layer**: Controller chỉ HTTP (`@Valid`, gọi service, trả response); Service chứa business logic và convert Entity ↔ DTO; Repository chỉ data access. Controller không bao giờ trả raw Entity.
- **DIP**: inject qua interface, không inject `*Impl`.
- **Lazy loading**: `spring.jpa.open-in-view=false` → đọc quan hệ lazy trong `@Transactional(readOnly = true)` hoặc nạp bằng `@EntityGraph`.
- **Entity relation**: FK tới lookup nhỏ (`Location`) → `@ManyToOne(LAZY)` + `@EntityGraph`; FK tới aggregate root (`Account`) → raw `Long` ID. Mọi relation phải `LAZY`. `Job.companyID` (raw) và `Job.location` (relation) là cố ý, không phải bug.
- **Transaction**: mọi service method có write phải `@Transactional`.
- **N+1**: không query trong loop/comparator; batch `findAllById` thành `Map` (xem `UserService.getUsersByIds`, `JobService.toCardList`).
- **Constants**: không string/số magic, đặt trong `constants/`.
- **Clean code**: method ≤ ~20 dòng, ≤ 3 tham số, không catch generic `Exception`, không return `null`, ít comment.
- **Redis**: `JobRedis` là `CACHE_ONLY` (PostgreSQL là nơi ghi duy nhất); sau mỗi JPA write phải `save`/`deleteById` bên Redis. **Không** dùng `getCachedJobResponse` ở nơi cần entity JPA-managed để mutate (vd `CVServiceImpl.addCV`) — object từ Redis là detached, mutate mất dữ liệu âm thầm. `redisObjectMapper` không `@Primary`, inject phải `@Qualifier("redisObjectMapper")`.

## API Response

Mọi controller trả `ResponseEntity<ApiResponse<T>>` = `{ success, data, message, timestamp }`. Có payload → `ApiResponse.success(data)`; chỉ xác nhận hành động → `ApiResponse.success(null, "message")` (`ApiResponse<Void>`). Frontend `utils/api.ts` tự unwrap `response.data.data`.

## Exception Hierarchy

| Exception | HTTP | Dùng khi |
|---|---|---|
| `ResourceNotFoundException` | 404 | Không thấy resource |
| `BadRequestException` | 400 | Input/format sai, không phải lỗi `@Valid` |
| `BusinessException` | 409 | Xung đột trạng thái (đã ứng tuyển job này) |
| `AccessDeniedException` (custom) | 403 | Ownership check fail trong service |
| `UnauthorizedException` | 401 | Xác thực fail ở business logic (refresh token hết hạn/revoked) |

Exception của Redis framework không map riêng — rơi vào handler 500 chung.

## Security

- Secret đọc từ env, không hard-code; `jwt.secret` bắt buộc có env.
- Endpoint mới mặc định yêu cầu đăng nhập; role → `@PreAuthorize`; ownership check trong service; chỉ endpoint public mới `permitAll()`.
- Mọi `@RequestBody` phải có `@Valid`. Không log token, mật khẩu, nội dung CV, email (PII) của user đã đăng nhập.

## Frontend

- Gọi API qua instance `api` ở `utils/api.ts`, không `fetch`/`axios` trần.
- TypeScript strict; code mới không `any`, `@ts-ignore`, `eslint-disable`. `npm run lint` đang đỏ sẵn — chỉ lint file mình sửa (`npx eslint <file>`).

## Git & Commit

- Conventional Commits: `<type>(<scope>): <subject>` — type: feat, fix, refactor, perf, test, docs, chore, build, ci; subject imperative, chữ thường, không dấu chấm cuối, ≤ 72 ký tự.
- Chỉ MỘT dòng commit message: không body/footer, không `Co-Authored-By` hay attribution nào. Mỗi commit một thay đổi logic.
- Không `git add .` / `-A`; không commit `.env`, file build, log, crash dump. Chỉ commit/push khi được yêu cầu.

## Known Debt

- **Pagination**: `GET /jobs` hỗ trợ `page`/`size` tuỳ chọn (header `X-Total-Count`/`X-Total-Pages`); frontend chưa dùng, các list API khác chưa có.
- **Test**: thiếu test tích hợp cho Redis framework và các service ít dùng.
- **`POST /auth/register/company` public** theo quyết định business, không có bước duyệt; nếu cần chống rác thì thêm trạng thái chờ duyệt, đừng đóng endpoint.

## Reference

- [ROADMAP.md](ROADMAP.md) — roadmap tính năng (local)
- [docs/features/](docs/features/README.md) — hướng dẫn triển khai từng phase
- [REFACTOR_PLAN.md](REFACTOR_PLAN.md) — plan dọn code, có ưu tiên và file:line (local)
