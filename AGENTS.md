<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MOS Edu: Quy tắc dự án

Website đào tạo và đăng ký thi MOS cho The Young Vietnam. Quy tắc dưới đây áp dụng cho **mọi** việc thêm, sửa, xóa trong repo. Không sửa nội dung nằm giữa các cặp marker `BEGIN:` / `END:` trong file này, `next dev` tự quản lý chúng.

## 1. Tài liệu bắt buộc

| File | Vai trò |
|---|---|
| [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) | Yêu cầu của khách, có mã (`HOME-03`, `PAY-02`...). Nguồn sự thật duy nhất về nội dung và nghiệp vụ |
| [docs/OPEN-QUESTIONS.md](docs/OPEN-QUESTIONS.md) | Điểm mâu thuẫn hoặc chưa chốt (`Q01`...) và cách làm tạm cho demo |

**Thứ tự ưu tiên khi mâu thuẫn:** chỉ đạo mới nhất của người dùng hoặc câu trả lời của khách → REQUIREMENTS.md → ảnh tham khảo → suy đoán của bạn. REQUIREMENTS mục 15 (tab ẩn) **không có hiệu lực**.

## 2. Quy trình cho mỗi việc

**Trước khi code**
1. Đọc mục liên quan **và** mục 3 (Quy tắc dùng chung) trong REQUIREMENTS.md. Xác định các mã yêu cầu sẽ làm.
2. Tra các `Qxx` gắn với mã đó. Demo giao diện: theo cột "Làm tạm cho demo". Chức năng thật mà vướng 🔴: dừng phần đó và hỏi, làm tiếp phần không vướng.
3. Xem ảnh tham khảo của khối nếu mở được. Không mở được thì nói rõ, không đoán rồi coi như đã xem.
4. Tìm component, hàm, hằng số đã có để dùng lại trước khi tạo mới.

**Trong khi làm**
- Chỉ làm đúng phạm vi được giao. Không tự thêm trang, trường, nút, bước hay chính sách ngoài tài liệu; thấy cần thì đề xuất.
- Yêu cầu mới trái với tài liệu: nêu rõ điểm trái, chốt với người dùng, rồi sửa REQUIREMENTS.md (kèm lịch sử thay đổi) **cùng lúc** với code.
- Gặp mâu thuẫn mới: thêm `Qxx` tiếp theo vào OPEN-QUESTIONS.md, không âm thầm tự chọn.

**Trước khi báo xong:** đi hết mục 8.

## 3. Nội dung và dữ liệu

- Toàn bộ giao diện bằng tiếng Việt có dấu, xưng hô "bạn". Câu trong ngoặc kép ở REQUIREMENTS phải giữ **nguyên văn**.
- **Không bịa** số liệu thành tích, bảng điểm, feedback, đối tác, chính sách, số tài khoản, địa chỉ. Chưa có thì dùng placeholder nhìn là biết (VD `[Con số 1]`), để demo không bị hiểu là thông tin thật.
- QR và tài khoản ngân hàng demo phải ghi "DEMO" và không trỏ tới tài khoản thật.
- Ảnh PREP, Agoda, Vinamilk... chỉ để tham khảo bố cục và hiệu ứng. Không lấy logo, ảnh, câu chữ của họ.
- Tiền: lưu số nguyên VND, hiển thị `960.000đ`. Ngày: `dd/mm/yyyy`; giờ: `HH:mm`. Mọi phép tính ngày theo múi giờ `Asia/Ho_Chi_Minh`.
- Thống nhất từ ngữ: "Phí cọc", "Lệ phí thi", "Ca thi", "Lớp học", "Câu hỏi thường gặp", "Trung tâm".

## 4. Nghiệp vụ

- Mọi giá, hạn, giới hạn (`BIZ-xx`) khai báo **một nơi duy nhất**, không viết số trực tiếp trong component.
- Tính tiền, khuyến mãi, phí chuyển phát, điều kiện chuyển/hủy, trạng thái lớp: viết thành hàm thuần, dùng chung cho form, cột tóm tắt, trang thanh toán và server. Kết quả phải khớp bảng ví dụ ở REQUIREMENTS 3.2.
- Phần làm tạm vì `Qxx` phải có comment `// TẠM Qxx: ...` để tìm lại được khi khách trả lời.
- Server luôn tính lại số tiền và kiểm tra lại điều kiện. Không tin giá, khuyến mãi, trạng thái do client gửi.
- Đếm ngược 30:00 dựa trên thời điểm hết hạn lưu cùng đơn; tải lại trang không được đếm lại từ đầu.

## 5. Kỹ thuật

Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Ant Design 6, Tailwind CSS 4, npm. Chưa chọn database, thư viện đăng nhập, email, thanh toán: **hỏi trước khi thêm dependency**.

**Next.js** (đọc guide tương ứng trong `node_modules/next/dist/docs/01-app/` trước)
- `cacheComponents` và `partialPrefetching` đang bật, không tắt để né lỗi. Không dùng `export const dynamic`, `revalidate`, `fetchCache`, `dynamicParams`.
- Phần đọc `cookies()`, `headers()`, `searchParams`, session, thời gian hiện tại hoặc dữ liệu không cache: tách thành component nhỏ, bọc `<Suspense>` riêng với fallback có hình dạng tương ứng. Không dựa vào `<Suspense fallback={null}>` ở root layout.
- `params`, `searchParams`, `cookies()`, `headers()` là bất đồng bộ, phải `await`. Dùng `proxy.ts`, không dùng `middleware.ts`.
- Mặc định là Server Component. `"use client"` đặt ở component nhỏ nhất cần tương tác, không đặt ở `page.tsx`.
- Next giữ state của trang khi điều hướng: popup và menu xổ phải tự đóng khi rời trang; form gửi xong phải reset.
- Tệp bằng chứng tới 10 × 10 MB, Server Action mặc định giới hạn 1 MB: thiết kế luồng upload riêng, tải từng tệp.
- Dùng `next/link`, `next/image`, `next/font`; mỗi trang có `metadata` tiếng Việt.

**Cấu trúc** (alias `@/*` trỏ về gốc repo; thư mục tạo khi cần)

| Thư mục | Chứa |
|---|---|
| `app/` | Route, layout, metadata. Đường dẫn theo REQUIREMENTS mục 2. Page chỉ ghép các khối |
| `components/ui/`, `components/layout/` | Thành phần dùng chung; menu và chân trang |
| `components/<tính-năng>/` | Khối theo tính năng: `home`, `mos`, `exam`, `payment`, `account`, `certificate`, `news` |
| `lib/` | Hằng số, hàm nghiệp vụ, định dạng, kiểu dữ liệu |
| `data/` | Dữ liệu mẫu và nội dung chữ, tách khỏi component |

- Tên file `kebab-case.tsx`, component `PascalCase`, tên trong code bằng tiếng Anh, đường dẫn URL bằng tiếng Việt không dấu.
- Component lấy dữ liệu qua hàm trong `lib/`, không import thẳng `data/`, để sau này thay bằng API mà không sửa giao diện.
- Không dùng `any`, không tắt lỗi TypeScript/ESLint để cho qua.

**Phải dùng chung, không viết bản thứ hai:** popup lớp học (3.4), popup ca thi (3.5), khối xuất hóa đơn (3.3), khung trang thanh toán (mục 7), banner, dải bảng điểm, khối nhận xét, trạng thái trống.

## 6. Giao diện

- Ant Design cho thành phần tương tác (form, select, date picker, modal, table, tabs); Tailwind cho bố cục và khoảng cách. Đổi màu, bo góc của antd qua theme token, hạn chế đè class `.ant-*`.
- Màu khai báo một lần thành biến trong `app/globals.css` và dùng chung cho Tailwind lẫn antd; không viết mã màu rải rác. Tông: xanh dương đậm, xanh dương sáng, nền trắng/xanh rất nhạt (chốt khi có logo).
- Font phải có subset `vietnamese`.
- Responsive từ 360px. Bố cục 2 cột (form và tóm tắt) xếp dọc trên điện thoại; nút Thanh toán vẫn dễ thấy.
- Chuyển động nhẹ và chậm, đúng **hướng** ghi trong yêu cầu. Dải tự chạy phải dừng khi hover/focus; tôn trọng `prefers-reduced-motion`. Dùng lại `data-reveal` có sẵn trong `globals.css` (phần JS gắn `is-revealed` chưa có).
- Mỗi màn hình có đủ trạng thái: đang tải, trống (đúng câu chữ), lỗi, thành công. Lỗi form hiện **ngay dưới trường**.
- Nút khóa mà vẫn phải báo lý do khi bấm (`TRF-02`): dùng `aria-disabled`, không dùng `disabled`.
- Dùng được bằng bàn phím, có label cho mọi trường, tương phản đạt WCAG AA, popup giữ focus và đóng được bằng Esc.

## 7. Bảo mật và dữ liệu cá nhân

Hệ thống giữ CCCD, giấy tờ y tế, số tài khoản của học viên.

- Không ghi dữ liệu cá nhân vào log, URL, analytics, `localStorage`. Không đưa thông tin học viên thật vào repo.
- Mọi Server Action và Route Handler tự kiểm tra đăng nhập **và** quyền sở hữu bản ghi; validate lại đầu vào ở server; chỉ trả về trường cần hiển thị.
- Hồ sơ là chỉ đọc với học viên (`ACC-04`): không tạo API cho học viên sửa hồ sơ.
- Tệp tải lên: kiểm tra số lượng, dung lượng, loại tệp ở server; lưu riêng tư, không đặt trong `public/`.
- Khóa bí mật chỉ nằm trong `.env*` (đã gitignore), không dùng tiền tố `NEXT_PUBLIC_`.

## 8. Điều kiện hoàn thành

1. Đối chiếu từng mã yêu cầu đã nhận: đủ nội dung, đúng thứ tự khối, đúng quy tắc.
2. Chạy và sửa hết lỗi: `npx next typegen`, rồi `npx tsc --noEmit`, `npm run lint`, `npm run build`. (Thiếu `typegen` thì `tsc` báo không tìm thấy `LayoutProps`.)
3. Đổi giao diện: mở thử ở khoảng 375px và 1280px, bấm hết luồng, console không có lỗi.
4. Đổi logic tính toán: kiểm tra theo bảng ví dụ 3.2 và các mốc biên (còn đúng 7 ngày, 3 ngày; đúng 2 chứng chỉ; đúng 10 tệp).
5. Tài liệu đã cập nhật nếu yêu cầu thay đổi.
6. Báo cáo: mã đã xong, mã chưa xong, phần làm tạm theo `Qxx`, bước kiểm tra nào chưa chạy được. Không nói "xong" cho phần chưa kiểm tra.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
