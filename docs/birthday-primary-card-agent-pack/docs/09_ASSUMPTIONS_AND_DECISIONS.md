# 09 — Assumptions, Decisions & Open Items

## Confirmed product decisions

1. Trải nghiệm trọng tâm là **Sinh nhật**.
2. Noel là nội dung/không khí phụ.
3. Đối tượng nhận là một người.
4. Đã có base tạo card; nhiệm vụ là mở rộng base, không xây mới từ đầu.
5. Cần bộ tài liệu đủ rõ để AI coding agent triển khai và tự review.
6. Đối tượng nhận card là nữ. Người dùng sẽ bổ sung ảnh cá nhân chính thức sau; trong giai đoạn phát triển được phép dùng ảnh mẫu/demo phù hợp.

## Assumptions used for the implementation brief

- Người nhận có thể mở card bằng điện thoại.
- Nội dung mặc định là tiếng Việt.
- Card có thể có tên người nhận, người gửi, lời chúc và ảnh cá nhân, nhưng các giá trị cụ thể chưa được cung cấp.
- Base có thể có một phần cơ chế render/card config; Agent phải kiểm chứng.
- Chưa xác định có backend, hosting hoặc export pipeline hay không.

## Must not assume

- Giới tính người nhận đã được xác định là nữ. Không tự suy diễn tuổi, tính cách, cách xưng hô hoặc mối quan hệ.
- Không tự viết lời chúc romantic nếu chưa có chỉ dẫn.
- Không tự tạo ảnh giống người nhận.
- Được dùng ảnh mẫu/demo có quyền sử dụng hoặc minh họa nữ hư cấu; phải gắn nhãn SAMPLE/DEMO và thay thế được. Ảnh cá nhân chính thức do người dùng bổ sung sau.
- Ảnh cá nhân chưa có ở giai đoạn build; được dùng ảnh mẫu/demo có license rõ ràng hoặc minh họa nữ hư cấu, phải đánh dấu và thay thế được.
- Không giả định card phải có nhạc, voice, 3D, video export hoặc đăng nhập.
- Không giả định stack, framework, database hoặc hosting.
- Không giả định URL hiện tại đã private hoặc có authentication.

## Image assets to be supplied later by the user

Danh sách chi tiết và yêu cầu file nằm ở `docs/12_IMAGE_ASSET_INTAKE.md`. Agent phải tạo inventory với trạng thái pending; không yêu cầu người dùng cung cấp ảnh trước khi bắt đầu code.

## Data to be supplied before final publish

- [ ] Tên hiển thị người nhận.
- [ ] Tên/chữ ký người gửi.
- [ ] Lời chúc sinh nhật đã được duyệt.
- [ ] Tone/quan hệ nếu cần ảnh hưởng tới đại từ hoặc văn phong.
- [ ] Ảnh/kỷ niệm (nếu muốn dùng).
- [ ] Lời chúc Noel ngắn.
- [ ] Quyết định có voice/audio hay không.
- [ ] Quyết định card public, unlisted hay private theo khả năng base.

Agent vẫn có thể triển khai phần kỹ thuật với placeholder có nhãn trước khi nhận dữ liệu này.

## Decision log template

| Date | Decision | Reason | Impact |
|---|---|---|---|
| YYYY-MM-DD | [Decision] | [Evidence/reason] | [Files/modules affected] |
