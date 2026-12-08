# IT.JOB — Hướng dẫn sử dụng logo

Ý tưởng: monogram **IT.** khoét âm bản trong ô vuông bo góc; dấu chấm của tên là nét thứ ba (vàng). Lockup ngang ghép thêm **JOB** để đọc liền thành **IT.JOB**, không lặp chữ.

## Màu

| Vai trò | Tên | HEX | RGB | CMYK (xấp xỉ) |
|---|---|---|---|---|
| Chính | Xanh LinkedIn | `#0A66C2` | 10 102 194 | 95 47 0 24 |
| Nhấn (chấm) | Vàng | `#E7A33E` | 231 163 62 | 0 29 73 9 |
| Chữ / nền tối | Than | `#1B1F23` | 27 31 35 | 23 11 0 86 |
| Ô trên nền tối | Xanh sáng | `#70B5F9` | 112 181 249 | 55 27 0 2 |

- Xanh chính trùng `--primary` của frontend (`index.css`), nên logo và giao diện cùng một màu.
- Chữ trắng trên xanh chính đạt tương phản khoảng 5.9:1. Vàng trên nền trắng chỉ khoảng 2:1, nên **chỉ dùng cho chấm trang trí, không dùng cho chữ**.
- CMYK là quy đổi tự động; trước khi in hãy đối chiếu mẫu màu thực (cần đối chiếu bảng màu in để chọn Pantone gần nhất).

## Bộ file

| Dùng cho | File |
|---|---|
| Header web, tài liệu (nền sáng) | `source/itjob-horizontal-color.svg` |
| Header / banner nền tối | `source/itjob-horizontal-on-dark.svg` |
| Chỗ vuông / cao (poster, bìa) | `source/itjob-stacked-color.svg`, `-on-dark.svg` |
| Avatar, icon, sidebar thu gọn | `source/itjob-symbol-color.svg`, `-on-dark.svg` |
| Cỡ ≤ 32 px | `source/itjob-symbol-small.svg` (nét dày hơn, chấm to hơn) |
| Chỉ có chữ, không chỗ cho ô | `source/itjob-wordmark-color.svg`, `-on-dark.svg` |
| Một màu (đen / trắng / xanh chính) | `variants/itjob-{symbol,horizontal,wordmark}-{black,white,mono-0a66c2}.svg` + PNG |
| Favicon | `web/favicon.ico`, `favicon.svg`, `favicon-16/32/48.png` |
| App icon, PWA | `web/apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest` |
| Thẻ HTML cho `<head>` | xem mục Tích hợp bên dưới |

`source/*-mono-master.svg` là bản gốc có lỗ khoét thật, dùng để sinh bản một màu. Đừng dùng trực tiếp.

## Vùng trống và cỡ tối thiểu

- **Vùng trống:** chừa quanh logo tối thiểu bằng **một nửa chiều cao ô vuông** ở mọi phía.
- **Cỡ tối thiểu:** ký hiệu 16 px (dưới 32 px dùng bản `small`); lockup ngang rộng 80 px / 20 mm; lockup dọc rộng 48 px.

## Nền được phép

- Trắng và nền sáng: bản màu.
- Than/đen (`#1B1F23` và tối hơn): bản `on-dark`.
- Nền xanh chính hoặc ảnh: bản trắng (`variants/*-white.svg`), lỗ khoét sẽ lộ nền phía sau.
- Nền ảnh phức tạp: dùng bản đen hoặc trắng một màu, đặt lên vùng ảnh đơn giản.

## Không làm

- Không kéo giãn, xoay, đổ bóng, thêm viền hay gradient.
- Không đổi màu ngoài bảng trên; không đổi màu chấm thành màu chữ.
- Không dùng chữ thường như "it.job" thay cho wordmark vẽ sẵn.
- Không tách chữ "IT." ra khỏi ô vuông trong lockup.
- Không đặt bản `color` lên nền xanh chính (ô chìm vào nền).

## Tích hợp vào frontend (chưa làm, chờ bạn duyệt)

Hiện logo cũ nằm ở `Frontend/itjob/public/assets/images/` (`logo.svg`, `logo_sidebar.svg`) và được dùng trong Header, Footer, Sidebar, `login`. Khi duyệt:

1. Chép `web/*` vào `Frontend/itjob/public/` và thay `<link rel="icon" href="/vite.svg">` trong `root.tsx` bằng nội dung `<head>` bên dưới.
2. Thay `logo_sidebar.svg` bằng `itjob-horizontal-color.svg`; Footer dùng `itjob-horizontal-on-dark.svg` (hiện đang ép đảo màu bằng `brightness-0 invert`, có thể bỏ).
3. Sidebar thu gọn dùng `itjob-symbol-color.svg`.

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0A66C2">
```

## Ghi chú và giới hạn

- Chữ **JOB** và **IT.JOB** là nét vẽ hình học tự dựng, không dựa trên font nên không dính giấy phép font. Các chữ này vẫn là nét (stroke), chưa chuyển thành đường viền; nếu in ấn hoặc cắt decal cần mở rộng nét trong Illustrator/Inkscape trước (`Object → Path → Outline Stroke`).
- Bản nền tối chưa mỏng hoá nét thủ công (chữ trắng trông đậm hơn một chút).
- Chưa tra cứu nhãn hiệu. Trước khi dùng chính thức hãy tra cứu cơ sở dữ liệu nhãn hiệu (Cục Sở hữu trí tuệ, WIPO) và tìm ảnh ngược.
- Bảng trình bày: `presentation/board.html` và `presentation/slides/*.png`.
