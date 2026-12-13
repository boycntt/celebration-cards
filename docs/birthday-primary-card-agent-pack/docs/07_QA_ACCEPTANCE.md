# 07 — QA Plan & Acceptance Criteria

## 1. Release gate

Chỉ coi là hoàn thành khi:
- Toàn bộ điều kiện **P0 (Critical/High)** đạt 100%.
- **Ưu tiên #1 là Sinh nhật Phan Kim Ngân (`@pkngn.25`, 24/12)**: Tiêu đề chúc mừng sinh nhật, Hero Avatar và mạch cảm xúc đặt sinh nhật Kim Ngân làm trung tâm; **Cây thông Noel 3D phủ tuyết (snow-flocked pine, nơ nhung đỏ crimson, đèn fairy lights vàng ấm) & Bộ 6 thiệp treo trên cây** đóng vai trò sân khấu kỷ niệm 24/12 ấm áp.
- Trải nghiệm hoạt động mượt mà trên cả mobile (touch) và desktop (mouse/trackpad).
- Toàn bộ **8 ảnh đã tuyển chọn** từ `pkn_files` (Hero Avatar + 6 Hanging Cards + Star Climax Memory) hiển thị đúng vị trí, sắc nét, không broken image.
- Không có lỗi console nghiêm trọng, không vỡ font tiếng Việt, không lộ dữ liệu riêng tư.
- Base checks (build, lint, typecheck, unit tests hiện có) không suy giảm so với baseline; mọi lỗi pre-existing (nếu có) được ghi nhận rõ.
- Mọi file tài liệu/mã nguồn liên quan tuân thủ chuẩn **UTF-8 with BOM (`EF BB BF`)**.

## 2. Product acceptance

| ID | Test | Expected result |
|---|---|---|
| AC-01 | Mở trải nghiệm lần đầu (mobile & desktop) | Thấy ngay **Birthday-first Hero Header** chúc mừng sinh nhật **Phan Kim Ngân — 24/12** kèm Hero Avatar (`846087071_...`) trên nền Cây thông Noel 3D phủ tuyết, nơ nhung đỏ và tuyết rơi dịu mắt. |
| AC-02 | Xoay & phóng to/thu nhỏ cây thông 3D | Orbit/pinch-to-zoom mượt mà quanh cây thông phủ tuyết với nơ nhung đỏ crimson & đèn vàng ấm; giới hạn góc quay hợp lý (không lật ngược dưới sàn, không zoom xuyên lõi cây). |
| AC-03 | Quan sát bộ 6 thiệp treo trên cây | 6 thiệp/ornament treo trên tán cây có độ đung đưa nhẹ, viền phát sáng champagne-gold/blush-pink gợi ý tương tác; phân biệt rõ thiệp chưa mở và thiệp đã đọc. |
| AC-04 | Chạm/click vào từng thiệp treo (Card 1–6) | Camera chuyển động (focus/tween) mượt mà tới vị trí thiệp, mở thiệp tactile paper-craft dễ thương, hiển thị đúng ảnh `pkn_files` tương ứng và lời chúc sinh nhật tiếng Việt phong cách "nàng thơ" cho **Kim Ngân**. |
| AC-05 | Đóng thiệp & quay lại toàn cảnh cây | Đóng thiệp mượt, camera trả về góc nhìn toàn cây tự nhiên, không bị giật hoặc mất trạng thái xoay. |
| AC-06 | Khoảnh khắc cao trào (Ngôi sao đỉnh cây) | Khi kích hoạt ngôi sao đỉnh cây (hoặc hoàn thành khám phá thiệp), hiệu ứng thắp sáng ngôi sao bùng nở ấm áp, mở **Star Climax Memory** (`655065231_...` — "Under the 24/12 Wish Tree") cùng lời chúc sinh nhật 24/12 đặc biệt cho Kim Ngân. |
| AC-07 | Micro-interactions & Aesthetic "nàng thơ" | Hover/tap vào thiệp, nơ nhung, ngôi sao có phản hồi dịu dàng (nhún nhẹ, lấp lánh champagne-gold, tim/sao nhỏ bay lên); bảng màu giữ đúng **cream/ivory, blush-pink, champagne-gold, classic-black** hòa cùng **crimson velvet & pine green**. |
| AC-08 | Tuyết rơi, ánh sao & ánh sáng ấm | Hiệu ứng tuyết rơi, fairy lights và glow/bloom dịu mắt, không che khuất chữ hoặc gương mặt Kim Ngân khi mở thiệp. |
| AC-09 | Âm thanh / Nhạc nền (BGM & SFX) | Chỉ phát sau thao tác chủ động của người dùng (tap/click nút bật nhạc hoặc bắt đầu); có nút Mute/Unmute rõ ràng, dễ bấm. |
| AC-10 | Touch ergonomics trên mobile | Cả 6 thiệp treo, ngôi sao đỉnh cây và nút điều khiển đều chạm được bằng một tay (hit target đủ lớn), không phụ thuộc hover. |
| AC-11 | Reduced motion / Thiết bị yếu | Khi bật `prefers-reduced-motion` hoặc chế độ giảm hiệu ứng, giảm chuyển động mạnh/particle nhưng vẫn xem và mở được trọn vẹn 6 thiệp + Star Climax của Kim Ngân. |
| AC-12 | WebGL fallback | Nếu trình duyệt/thiết bị không hỗ trợ WebGL hoặc mất context, hiển thị fallback 2D/CSS ấm áp để Kim Ngân vẫn đọc được trọn vẹn bộ thiệp và 8 ảnh kỷ niệm. |
| AC-13 | Độ chính xác nội dung Phan Kim Ngân 24/12 | 100% copy, tiêu đề, badge ngày `24/12`, lời chúc và metadata chỉ nhắc tới **Phan Kim Ngân (`@pkngn.25`)** với ưu tiên Sinh nhật #1; không còn dấu vết nhân vật khác hoặc template đa người nhận. |
| AC-14 | Kiểm tra đúng 8 ảnh `pkn_files` đã chọn | Hero (`846087071_...`), Card 1 (`674566054_...`), Card 2 (`858088663_...`), Card 3 (`651724168_...`), Card 4 (`656227909_...`), Card 5 (`663276148_...`), Card 6 (`651892772_...`), Star Climax (`655065231_...`) hiển thị đúng slot, đúng tỷ lệ, crop/focal point không cắt đầu/mặt. |
| AC-15 | Fallback khi ảnh chưa staging | Nếu môi trường test chưa copy 8 ảnh vào asset folder, không bị broken image (fallback an toàn hoặc báo `ASSETS_PENDING` rõ ràng). |
| AC-16 | Bổ sung/chỉnh sửa lời chúc qua config | Thay đổi nội dung 6 thiệp hoặc Star Climax của Kim Ngân qua data/manifest cấu hình mà không cần sửa lại component 3D. |
| AC-17 | Refresh & Replay | Tải lại trang không bị trắng trang hay kẹt loading; nút Replay đưa cây thông, trạng thái đọc 6 thiệp và ngôi sao về trạng thái ban đầu sạch sẽ. |
| AC-18 | Share / Copy link | URL chia sẻ chính xác; nếu trình duyệt không hỗ trợ Web Share API thì fallback copy clipboard hoạt động và có thông báo rõ ràng. |
| AC-19 | Asset inventory & Staging gate | Có `ASSET_INVENTORY.md` theo `docs/12_IMAGE_ASSET_INTAKE.md` ghi rõ trạng thái staging/tối ưu của 8 ảnh `pkn_files`. |

## 3. Technical & Performance acceptance

- **Build & Checks:** Project build thành công (`tsc --noEmit`, `npm run build` / lệnh chuẩn của repo) với exit code `0`, 0 lỗi; lint và test chạy đầy đủ và báo cáo kết quả thật.
- **3D Rendering & FPS:**
  - Desktop: mục tiêu ổn định **60 FPS** khi xoay cây thông phủ tuyết, tuyết rơi và chuyển camera mở 6 thiệp.
  - Mobile tầm trung: ổn định **≥ 30 FPS**, không tụt khung hình kéo dài hoặc nóng máy bất thường.
  - Kiểm soát số lượng draw calls, nén/resize 8 ảnh `pkn_files` hợp lý cho web/texture (tránh load ảnh gốc quá nặng gây lag GPU trên mobile), và dọn dẹp geometry/material/event listener khi unmount.
- **Camera & Raycasting:** Transition camera khi focus vào từng thiệp trong 6 thiệp treo không bị xuyên qua thân/tán cây; vùng chạm (hitbox/collider) của thiệp và ngôi sao đỉnh cây đủ rộng trên màn hình cảm ứng.
- **Console & Assets:** Không có runtime error, không có WebGL shader error, không có 404 font/texture/audio trong luồng chính.
- **Code & Security:** Không chứa secret/API key; không xóa hoặc skip test để ép pipeline pass; không làm hỏng các phần base sẵn có.
- **Responsive & Layout:** Không có horizontal overflow trên bất kỳ viewport kiểm thử nào; card overlay/modal đọc lời chúc vừa vặn, ảnh không tràn khung.

## 4. Responsive test matrix

Kiểm tra tối thiểu trên các viewport sau:
- Mobile nhỏ: `320×568`
- Mobile phổ thông: `360×800`, `390×844`, `414×896`
- Tablet portrait: `768×1024`
- Desktop: `1366×768`, `1440×900`

## 5. Content, Emotional & Visual review

Reviewer phải trả lời được tất cả các câu hỏi sau:
1. Mở lên trong 3 giây đầu có nhận ra ngay đây là **tiệc Sinh nhật 24/12 của Phan Kim Ngân** trên sân khấu **Cây thông Noel 3D phủ tuyết & nơ nhung đỏ** không?
2. Phong cách **"nàng thơ" dịu dàng, tinh tế, dễ thương chạm tới cảm xúc** (cream, blush-pink, champagne-gold, crimson bow) có nhất quán xuyên suốt không?
3. Cả 8 bức ảnh `pkn_files` có được đặt đúng mạch cảm xúc (Hero -> 6 thiệp -> Star Climax "Under the 24/12 Wish Tree") và không bị che khuất hay cắt lệch gương mặt không?
4. Typography tiếng Việt có dấu (nhất là **Phan Kim Ngân** và các lời chúc) có sắc nét, dễ đọc, tương phản tốt trên nền thiệp và nền trời đêm không?
5. Hiệu ứng tuyết, ánh sao và đèn cây thông có vừa đủ tinh tế (không che chữ, không gây rối mắt)?

## 6. Accessibility review

- Thao tác điều hướng bàn phím (`Tab`, `Enter`, `Escape`) mở được danh sách/từng thiệp trong 6 thiệp treo + Star Climax, đọc nội dung và đóng modal mượt mà.
- Contrast giữa chữ lời chúc và nền thiệp đạt chuẩn đọc dễ dàng.
- Focus ring hiển thị rõ ràng trên các nút điều khiển (bật nhạc, replay, mở/đóng thiệp, skip/chọn thiệp).
- Có `alt` text tiếng Việt mô tả đúng từng ảnh trong 8 ảnh của Kim Ngân và `aria-label` rõ ràng cho các nút icon.
- Kiểm tra hành vi `prefers-reduced-motion`.

## 7. Privacy & Asset readiness gate

- **Privacy:** Không nhúng thông tin nhạy cảm vào query string URL; kiểm tra metadata/EXIF ảnh nếu cần khi đóng gói web; kiểm tra behavior public/unlisted thực tế.
- **Asset readiness status:** Báo cáo tách bạch:
  - `TECHNICALLY_COMPLETE`: Code 3D tree phủ tuyết + nơ đỏ, 6 thiệp treo, camera, audio toggle, fallback và test đã hoàn tất.
  - `ASSETS_PENDING`: 8 ảnh `pkn_files` chưa được copy/tối ưu vào asset folder của repo.
  - `VISUAL_READY`: Toàn bộ 8 ảnh `pkn_files` của Phan Kim Ngân đã được staging, tối ưu, tích hợp đúng slot và pass QA.

## 8. QA report format

| Field | Value |
|---|---|
| Build command | Lệnh đã chạy |
| Build result | Pass/Fail + output liên quan |
| Test / Lint / Typecheck | Lệnh đã chạy & kết quả thực tế |
| 3D Performance (FPS) | Kết quả đo trên desktop & mobile viewport/device |
| Viewports tested | Danh sách viewport đã kiểm tra |
| Kim Ngân 24/12 & Birthday-first check | Pass/Fail (đã rà soát single-character, Birthday #1 & 8 ảnh `pkn_files`) |
| UTF-8 BOM check | Pass/Fail (đã kiểm tra `EF BB BF`) |
| Defects | ID, mức độ (Critical/High/Medium/Low), cách tái hiện |
| Asset status | `TECHNICALLY_COMPLETE` / `ASSETS_PENDING` / `VISUAL_READY` |
| Release recommendation | Go / No-Go và lý do |
