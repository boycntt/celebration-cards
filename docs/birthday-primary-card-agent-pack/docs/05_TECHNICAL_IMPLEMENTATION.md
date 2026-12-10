# 05 — Technical Implementation Specification

## 1. Non-negotiable implementation rule

**Audit before architecture. Reuse before replacement.**

Tài liệu này không giả định React/Vue/Angular, Next/Vite, backend, database hoặc hosting. Agent phải nhận diện công nghệ từ repository và tuân thủ conventions đang có.

## 2. Required base audit

Trước khi sửa code, Agent phải:
1. Xác định framework, runtime, package manager, build tool và entry points.
2. Xác định luồng tạo card hiện tại: input/config → data/model → renderer → preview/share/export.
3. Xác định component, theme/token, asset pipeline, routing và persistence đang dùng.
4. Kiểm tra scripts, tests, lint, typecheck, build và cách chạy local.
5. Đọc README, agent instructions, coding conventions và cấu hình môi trường.
6. Kiểm tra `git status`; không ghi đè hoặc xóa thay đổi chưa commit của người dùng.
7. Chạy baseline checks nếu có thể và ghi lại lỗi có sẵn trước khi sửa.
8. Xác định nơi phù hợp nhất để tích hợp Birthday-first card.

**Deliverable:** `BASE_AUDIT.md` gồm stack đã xác minh, sơ đồ luồng hiện tại, file cần tái sử dụng, rủi ro, checks baseline và kế hoạch chỉnh sửa.

## 3. Logical architecture

Tách trách nhiệm ở mức phù hợp với base; không tạo abstraction dư thừa.

- **Card Configuration:** dữ liệu card và feature flags.
- **Content Model:** birthday message, personal note, Christmas closing.
- **Theme/Presentation:** màu, typography, spacing, decoration.
- **Story/State Controller:** thứ tự scene và replay state.
- **Asset Handling:** ảnh, audio và fallback.
- **Interaction/Motion:** reveal, flip, candle/confetti nếu được chọn.
- **Share/Metadata:** URL và preview metadata nếu base có hỗ trợ.

Nếu base hiện tại đã có các phần tương đương, mở rộng chúng thay vì tạo module trùng lặp.

## 4. Suggested component responsibilities

Tên dưới đây là gợi ý logic, không bắt buộc phải đặt đúng tên:

- `BirthdayCardPage` or existing card route: composition root.
- `BirthdayHero`: tiêu đề, tên người nhận, visual chính và CTA.
- `BirthdayMessage`: lời chúc sinh nhật.
- `PersonalMoment`: note/gallery/voice optional.
- `ChristmasAccent`: decoration và closing wish phụ.
- `CardControls`: replay, share, sound/motion control.
- `CardErrorFallback`: lỗi asset/loading.

Không tạo component chỉ để bọc một element nếu không có lợi ích tái sử dụng hoặc phân tách trách nhiệm.

## 5. State model

State tối thiểu có thể gồm:
- `currentScene` hoặc `isOpened`.
- `isRevealing` (nếu transition bất đồng bộ).
- `isVoicePlaying` (nếu voice được dùng).
- `motionEnabled`.

Tránh lưu state trùng lặp có thể suy ra từ cấu hình. Chống double-click và xử lý unmount khi animation/audio đang chạy.

## 6. Asset requirements and deferred image handoff

- Người dùng sẽ bổ sung ảnh cá nhân chính thức sau. Trong lúc phát triển, Agent có thể dùng ảnh mẫu/demo có license rõ ràng hoặc minh họa nữ hư cấu; tham chiếu `docs/11_ASSET_HANDOFF.md` và `docs/12_IMAGE_ASSET_INTAKE.md`.
- Trước khi nhận ảnh cá nhân, Agent có thể tích hợp ảnh mẫu có quyền sử dụng hoặc minh họa nhân vật nữ hư cấu. Tách sample assets khỏi user assets, khai báo `sourceType: sample`, `replaceable: true` trong manifest; không hotlink và không dùng ảnh không rõ quyền. Giữ CSS/typography fallback.
- Tạo `ASSET_INVENTORY.md` liệt kê asset key, vị trí component, filename dự kiến, trạng thái `PENDING_USER_UPLOAD`, yêu cầu tỷ lệ/kích thước, alt text dự kiến và bước QA.
- Ưu tiên asset local theo pipeline hiện có. Không quyết định folder mới trước khi audit conventions; nếu repo không có convention, đề xuất một folder card-specific và ghi trong implementation plan.
- Dùng đúng định dạng/kích thước theo pipeline hiện có. Giữ bản gốc; không ghi đè file nguồn bằng bản optimize.
- Hero image không lazy-load nếu làm chậm nội dung chính; ảnh phụ có thể lazy-load.
- Có fallback cho 404, unsupported format và decode error.
- Không nhúng file audio/video lớn nếu không cần.
- Không để asset trang trí chặn thao tác hoặc che chữ.
- Không phát hành placeholder có nhãn hoặc broken image trong bản published. Nếu asset tùy chọn chưa có, ẩn vùng đó hoặc dùng fallback CSS; nếu asset cần cho creative direction cuối còn thiếu, đánh dấu `ASSETS_PENDING`.

## 7. Performance and reliability

- Không thêm thư viện animation/3D lớn nếu CSS/Web Animations hiện có đáp ứng được.
- Không tạo particle vô hạn hoặc loop tốn CPU trên mobile.
- Tối ưu kích thước ảnh và font.
- Hạn chế layout shift khi tải font/ảnh.
- Chạy đo/kiểm tra bằng công cụ sẵn có trong project; ghi lại kết quả thực tế, không bịa score.
- Xử lý lỗi tải asset độc lập: một ảnh lỗi không làm toàn card lỗi.

## 8. Accessibility

- CTA phải là button/link semantic phù hợp, không dùng div click giả button.
- Hỗ trợ keyboard focus và thao tác cơ bản bằng bàn phím.
- Có focus style rõ.
- Màu chữ/nền đủ tương phản.
- Có alt text cho ảnh nội dung.
- Tôn trọng reduced motion.
- Audio do người dùng chủ động phát.
- Không truyền đạt thông tin chỉ bằng màu hoặc chuyển động.

## 9. Responsive test matrix

Ít nhất kiểm tra:
- 320 × 568.
- 360 × 800.
- 390 × 844.
- 414 × 896.
- Tablet portrait nếu base hỗ trợ.
- Desktop khoảng 1366 × 768 và 1440 × 900.

Đây là viewport test, không phải cam kết danh sách thiết bị người nhận.

## 10. Share and privacy implementation

- Xác minh cơ chế route/hosting hiện tại trước khi thêm share URL.
- Nếu dùng Open Graph, ảnh preview phải truy cập được từ crawler theo điều kiện hosting; test thực tế.
- Nếu card có nội dung riêng tư, dùng access control/token thực sự theo khả năng backend hiện tại.
- Không coi slug khó đoán hoặc `noindex` là biện pháp bảo mật đầy đủ.
- Không đưa email, số điện thoại hoặc dữ liệu nhạy cảm vào URL.

## 11. Engineering constraints

- Không thay framework hoặc package manager.
- Không xóa test hoặc hạ rule lint để làm build xanh.
- Không commit secret/API key.
- Không thêm dependency mới nếu không có lý do kỹ thuật cụ thể.
- Không thay đổi file ngoài scope nếu không có lý do được ghi lại.
- Giữ nguyên encoding và nội dung Unicode/Vietnamese hiện có.
- Tuân thủ quy trình format/lint của repo.

## 12. Implementation report

Sau khi hoàn thành, ghi:
- File được tạo/sửa.
- Mục đích từng thay đổi.
- Cách chạy.
- Test/build đã chạy và kết quả thực tế.
- Known issues.
- Nội dung cần người gửi thay: tên, ảnh, lời nhắn, chữ ký.
- Danh sách asset ảnh còn pending, đường dẫn/slot dự kiến và trạng thái `ASSETS_PENDING` nếu người dùng chưa bổ sung file.
- Những việc chưa làm và lý do.
