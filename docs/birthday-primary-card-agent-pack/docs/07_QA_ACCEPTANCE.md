# 07 — QA Plan & Acceptance Criteria

## 1. Release gate

Chỉ coi là hoàn thành khi:
- Các điều kiện P0 đạt.
- Luồng sinh nhật chính dùng được trên mobile và desktop.
- Christmas là phần phụ đúng thứ bậc.
- Không có lỗi nghiêm trọng hoặc dữ liệu cá nhân bị lộ.
- Base checks không suy giảm so với baseline; lỗi pre-existing phải được ghi nhận.

## 2. Product acceptance

| ID | Test | Expected result |
|---|---|---|
| AC-01 | Mở card lần đầu trên mobile | Thấy Birthday title và recipient name trước yếu tố Noel |
| AC-02 | Quan sát hero ở thumbnail | Birthday là điểm nhìn chính |
| AC-03 | Đọc lời chúc sinh nhật | Nội dung đầy đủ, đúng dấu, không bị che |
| AC-04 | Không có ảnh cá nhân | Layout vẫn đẹp, không có khung ảnh rỗng |
| AC-05 | Có 1–3 ảnh | Ảnh/caption đúng, không tràn layout |
| AC-06 | Christmas enabled | Chỉ xuất hiện như accent/closing phụ |
| AC-07 | Christmas message empty/disabled | Không render phần rỗng |
| AC-08 | Người nhận dùng touch | Mọi interaction chính dùng được không cần hover |
| AC-09 | Người nhận tắt/reduce motion | Nội dung và CTA vẫn hoạt động |
| AC-10 | Âm thanh có cấu hình | Chỉ phát sau thao tác chủ động |
| AC-11 | Tên rất dài | Wrap/scale hợp lý, không cắt dấu hoặc tràn |
| AC-12 | Refresh card | Không bị trắng trang hoặc stuck loading |
| AC-13 | Asset trả lỗi | Fallback hoạt động, nội dung chính vẫn đọc được |
| AC-14 | Replay | Trở về trạng thái đầu có thể dự đoán |
| AC-15 | Share/copy | URL đúng; fallback hoạt động nếu native share không có |
| AC-16 | Chế độ draft | Placeholder không bị public như bản hoàn thiện |
| AC-17 | Chưa được cấp ảnh cá nhân | Card vẫn chạy bằng ảnh mẫu có quyền sử dụng hoặc CSS fallback; ảnh mẫu được đánh dấu SAMPLE/DEMO, có thể thay thế; không có broken image |
| AC-18 | Asset inventory | Có `ASSET_INVENTORY.md` liệt kê từng ảnh, vị trí, yêu cầu và trạng thái pending |
| AC-19 | Bổ sung ảnh sau | Thay asset qua config/manifest, không phải viết lại layout/component |
| AC-20 | Asset pending ở production | Placeholder có nhãn không xuất hiện; asset required còn thiếu được báo trạng thái `ASSETS_PENDING` |

## 3. Technical acceptance

- Project build thành công bằng lệnh hiện có trong repository.
- Lint/typecheck/test hiện có được chạy; báo cáo kết quả thật.
- Không có lỗi runtime nghiêm trọng trong console khi đi qua luồng chính.
- Không có broken asset/font trong luồng chính.
- Ảnh mẫu có quyền sử dụng rõ ràng, được gắn nhãn SAMPLE/DEMO trong inventory, tách riêng và thay thế được; không bị trình bày như ảnh thật/kỷ niệm của người nhận.
- Có thể chạy kiểm thử không có ảnh nguồn; trạng thái pending được báo cáo trung thực.
- Khi người dùng cung cấp ảnh, kiểm tra đúng file, crop, focal point, alt text, dung lượng và layout trên các viewport.
- Không thêm secret/API key vào repo.
- Không xóa hoặc bỏ qua test để làm cho pipeline pass.
- Không làm hỏng chức năng base hiện có.
- Không có horizontal overflow ở viewport test.
- Keyboard focus có thể nhìn thấy và tương tác chính truy cập được.
- Reduced-motion behavior được kiểm tra.

## 4. Responsive test matrix

Kiểm tra ít nhất: 320×568, 360×800, 390×844, 414×896, 1366×768 và 1440×900. Nếu base hỗ trợ tablet, kiểm tra thêm một viewport tablet portrait.

## 5. Content and visual review

Reviewer phải trả lời:
1. Nhìn 3 giây đầu có nhận ra đây là thiệp sinh nhật không?
2. Tên người nhận và lời chúc có phải điểm nhìn chính không?
3. Noel có đang lấn át sinh nhật không?
4. Card có dấu ấn cá nhân ngoài tên không?
5. Typography tiếng Việt có dễ đọc không?
6. Có chi tiết nào chỉ để trang trí nhưng làm rối không?
7. Nội dung có câu nào giả định quan hệ/kỷ niệm/tuổi không?

## 6. Accessibility review

- Kiểm tra bằng bàn phím.
- Kiểm tra contrast văn bản và nền.
- Kiểm tra focus state.
- Kiểm tra alt text/ảnh trang trí.
- Kiểm tra reduced motion.
- Kiểm tra nội dung không phụ thuộc duy nhất vào animation hoặc màu.

## 7. Privacy review

- Kiểm tra URL card.
- Kiểm tra public/private behavior thực tế.
- Kiểm tra asset URL và metadata.
- Đảm bảo không nhúng dữ liệu nhạy cảm vào query string.
- Ghi rõ những bảo vệ nào được triển khai và những gì chưa được hỗ trợ.

## 8. Asset readiness gate

Báo cáo trạng thái riêng biệt:
- `TECHNICALLY_COMPLETE`: code/config/fallback/test đã hoàn tất.
- `ASSETS_PENDING`: người dùng chưa cung cấp một hoặc nhiều ảnh được đánh dấu cần cho visual direction cuối.
- `VISUAL_READY`: các ảnh đã được cung cấp, duyệt, tích hợp và QA.

Không đánh dấu `VISUAL_READY` nếu asset bắt buộc còn pending. Có thể nghiệm thu phần kỹ thuật trong lúc chờ ảnh.

## 9. QA report format

| Field | Value |
|---|---|
| Build command | Lệnh đã chạy |
| Build result | Pass/Fail + output liên quan |
| Test command | Lệnh đã chạy |
| Test result | Pass/Fail/Not available |
| Lint/typecheck | Kết quả thực tế |
| Viewports | Danh sách đã kiểm tra |
| Defects | ID, mức độ, cách tái hiện |
| Known limitations | Giới hạn còn lại |
| Release recommendation | Go / No-Go và lý do |
