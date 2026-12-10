# 02 — Creative Brief & Visual Direction

## 1. Creative concept

**Working title:** `A Birthday Wrapped in Christmas Light`  
**Mood:** warm, personal, celebratory, intimate, tasteful.  
**Visual direction:** Birthday editorial card + subtle seasonal details.

Thiệp phải tạo cảm giác sinh nhật là dịp được tổ chức riêng cho người nhận. Noel chỉ là bối cảnh mùa đông/ánh đèn ở xung quanh, không được biến sản phẩm thành thiệp Noel có thêm dòng Happy Birthday.

## 2. Recommended art direction

Chọn một hướng **Editorial Birthday × Tactile Scrapbook**:
- Birthday typography lớn, dễ đọc, có thứ bậc rõ.
- Nền ấm, có thể dùng paper grain rất nhẹ.
- Hình bánh sinh nhật/nến/hoa/bóng bay hoặc biểu tượng phù hợp với phong cách người nhận.
- Dùng một vài chi tiết scrapbook có kiểm soát: ảnh Polaroid, sticker, handwritten note, tape, doodle.
- Christmas accents: một nhánh thông nhỏ, ánh đèn vàng, một vài bông tuyết hoặc ribbon; chỉ xuất hiện ở nền/viền/đoạn kết.
- Chuyển động mềm, ngắn và có lý do.

Không bắt buộc phải chọn palette đỏ-xanh truyền thống. Ưu tiên palette birthday; màu Noel chỉ là accent.

## 3. Visual hierarchy

1. `Happy Birthday` / `Chúc mừng sinh nhật` — cấp 1.
2. Tên người nhận — cấp 1,5; nổi bật nhưng không lấn tiêu đề.
3. Lời chúc sinh nhật — cấp 2.
4. Ảnh/kỷ niệm/thông điệp cá nhân — cấp 2.
5. Christmas accent và lời chúc Noel — cấp 3.
6. Điều khiển và metadata — cấp 4.

Kiểm tra bằng thumbnail hoặc squint test: khi thu nhỏ card, phải đọc được chủ đề sinh nhật trước. Nếu cây thông, `Merry Christmas` hoặc tuyết là yếu tố nổi bật nhất thì thiết kế chưa đạt.

## 4. Trend 2026 nên ứng dụng

Các xu hướng được chọn vì hỗ trợ cá nhân hóa, không phải vì cần chạy theo mọi trend:

| Trend | Cách áp dụng | Giới hạn |
|---|---|---|
| Imperfect by Design / Notes App Chic | Chữ viết tay, note nhỏ, doodle, chi tiết thủ công | Không làm layout bừa bộn |
| Structured scrapbook / collage | Ảnh thật, Polaroid, tape, giấy xếp lớp | Dùng có trật tự, không che nội dung |
| Tactile textures | Paper grain, letterpress/foil giả lập nhẹ | Không làm giảm độ tương phản |
| Expressive typography | Tiêu đề sinh nhật lớn, chữ có cá tính | Nội dung dài phải dễ đọc |
| Warm personal visual style | Ánh sáng ấm, màu thân thiện, ảnh đời thường | Không mặc định romantic |
| Storytelling layout | Nội dung mở ra theo trình tự có ý nghĩa | Không kéo dài thành nhiều trang |
| Micro-interaction | Mở thiệp, thắp nến, lật ảnh hoặc mở quà | Tối đa 1–2 tương tác chính trong MVP |

## 5. Recommended palette direction

Agent phải chọn palette phù hợp với base và hình ảnh thực tế. Có thể dùng một trong các hướng dưới đây:

### Option A — Warm Birthday Editorial (default)
- Cream / warm ivory: background.
- Coral, rose, apricot hoặc burgundy: birthday accent.
- Deep ink / charcoal: text.
- Champagne gold: small highlight.
- Pine green: Christmas accent only.

### Option B — Playful Celebration
- Soft butter yellow hoặc peach: background.
- Bright coral / raspberry: birthday focus.
- Deep navy: typography/contrast.
- Evergreen: tiny seasonal accent.

### Option C — Elegant Evening Birthday
- Deep plum / midnight blue: background.
- Warm gold: birthday highlight.
- Ivory: typography.
- Pine / star / snow detail: Noel accent.

Không triển khai đồng thời cả ba palette. Chọn một palette và hoàn thiện.

## 6. Default design tokens (starting point)

Đây là default để Agent có thể triển khai khi base chưa có design system phù hợp. Nếu base đã có token tốt, ưu tiên tái sử dụng và chỉ map các vai trò tương đương.

### Color roles — Warm Birthday Editorial

| Token role | Default | Usage |
|---|---|---|
| `color.canvas` | `#FFF8F1` | Nền chính ấm |
| `color.surface` | `#FFFEFC` | Card/paper surface |
| `color.ink` | `#2D2630` | Nội dung chính |
| `color.muted` | `#756B70` | Nội dung phụ |
| `color.birthday` | `#D95770` | Birthday focal accent |
| `color.birthday-soft` | `#F8DDE2` | Birthday supporting surface |
| `color.gold` | `#D7A94B` | Highlight nhỏ/foil giả lập |
| `color.christmas` | `#315B49` | Chỉ dùng làm accent Noel |
| `color.christmas-soft` | `#E6EFE8` | Seasonal accent background |
| `color.border` | `#E9DED6` | Viền nhẹ |

Lưu ý: `color.christmas` không được dùng làm màu hero/primary CTA. Kiểm tra contrast trước khi phát hành; điều chỉnh token nếu không đạt.

### Layout and type roles

- Nội dung chính có max-width vừa phải, tránh dòng chữ kéo quá dài trên desktop.
- Hero title: responsive scale bằng CSS clamp hoặc cơ chế tương đương; không hard-code một cỡ chữ duy nhất cho mọi viewport.
- Body copy: ưu tiên readability, line-height thoáng; tránh handwritten font cho đoạn dài.
- Radius: dùng một hệ thống nhất quán (ví dụ soft rounded 16–24px) theo ngôn ngữ base.
- Shadow: nhẹ, dùng để tạo chiều sâu giấy; tránh glow mạnh.
- Decoration: giữ khoảng trống quanh title, CTA và nội dung lời chúc.

## 7. Typography

- Tối đa 2–3 font families có vai trò rõ ràng.
- Display font: tiêu đề sinh nhật.
- Body font: nội dung dài, ưu tiên khả năng đọc tiếng Việt đầy đủ dấu.
- Optional handwritten font: tên/chữ ký/note ngắn.
- Phải có fallback nếu font web không tải được.
- Kiểm tra ký tự tiếng Việt, dấu, độ rộng tên dài và chữ in hoa.
- Không dùng handwritten font cho paragraph dài.

## 8. Illustration and image rules

- **Ảnh nguồn sẽ do người dùng bổ sung ở bước sau.** Trong giai đoạn triển khai hiện tại, chưa có quyền tự chọn hoặc thay thế ảnh.
- Đối tượng nhận card là nữ. Có thể sử dụng ảnh mẫu để hoàn thiện thiết kế; ưu tiên hình ảnh nữ giới phù hợp concept, tinh tế và không rập khuôn giới tính. Ảnh mẫu phải là tài nguyên có quyền sử dụng rõ ràng hoặc hình minh họa/nhân vật hư cấu được tạo riêng; không mô phỏng danh tính người nhận.
- Agent phải tạo trước các asset slots, config mapping và `ASSET_INVENTORY.md` theo `docs/12_IMAGE_ASSET_INTAKE.md`.
- Trước khi có ảnh cá nhân do người dùng cung cấp, dùng ảnh mẫu đã được đánh dấu `SAMPLE`/`DEMO` hoặc CSS composition để hoàn thiện giao diện. Asset mẫu phải nằm trong thư mục riêng và được khai báo qua manifest để thay thế không cần sửa component. Không được gọi ảnh mẫu là ảnh/kỷ niệm thật của người nhận. Không để broken image hoặc khung ảnh rỗng.
- Không đưa placeholder vào bản published. Nếu asset tùy chọn chưa có, ẩn phần tùy chọn hoặc dùng fallback đã thiết kế. Nếu asset được xác định là cần thiết cho art direction cuối, giữ trạng thái `ASSETS_PENDING` cho đến khi người dùng bổ sung.
- Khi người dùng cung cấp ảnh, giữ file gốc, tạo bản tối ưu theo pipeline của repo, kiểm tra crop/focal point và xác nhận quyền sử dụng.
- Không dùng nhân vật, logo hoặc artwork có bản quyền nếu không có quyền sử dụng.
- Tách ảnh nội dung và asset trang trí.
- Mọi ảnh có vai trò thông tin phải có alt text phù hợp; ảnh trang trí dùng alt rỗng nếu phù hợp với framework.

## 9. Motion principles

- Motion phục vụ reveal, chuyển cảnh hoặc nhấn điểm quan trọng.
- Không chạy đồng thời nhiều hiệu ứng nặng.
- Không tự phát audio.
- Hỗ trợ `prefers-reduced-motion` hoặc setting tương đương.
- Khi motion bị tắt, thứ tự nội dung và chức năng vẫn hoàn chỉnh.
- Không dùng animation vô hạn gây mất tập trung; snowfall nếu có phải nhẹ và có thể tắt.

## 10. Visual anti-patterns

- Noel chiếm hero hoặc xuất hiện trước sinh nhật.
- Cây thông lớn hơn bánh sinh nhật hoặc biểu tượng sinh nhật.
- Quá nhiều font, sticker, particle, gradient và glow cùng lúc.
- Hiệu ứng làm chữ khó đọc.
- Mọi màn hình đều có animation.
- Layout trông như template đại trà chỉ đổi tên.
- Ảnh mẫu không có quyền sử dụng rõ ràng hoặc bị trình bày như ảnh thật/kỷ niệm thật của người nhận.
