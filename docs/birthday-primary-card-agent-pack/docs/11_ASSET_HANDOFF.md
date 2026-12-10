# 11 — Asset Handoff Specification

## 1. Handoff decision

**Đối tượng nhận card là nữ. Người dùng sẽ bổ sung ảnh cá nhân chính thức sau.** Trong giai đoạn build, Agent được phép dùng ảnh mẫu/demo phù hợp (có quyền sử dụng rõ ràng) hoặc minh họa nhân vật nữ hư cấu để hoàn thiện thiết kế. Mọi ảnh mẫu phải được đánh dấu SAMPLE/DEMO, tách khỏi ảnh cá nhân và có thể thay thế qua manifest mà không sửa component.

Đọc thêm `docs/12_IMAGE_ASSET_INTAKE.md` để biết từng slot, định dạng và yêu cầu file.

## 2. Image slots

| Asset key | Vai trò | Mức độ | Người cung cấp | Trạng thái ban đầu |
|---|---|---|---|---|
| `birthdayHero` | Hình/illustration chủ đạo cho Birthday hero | Rất nên có; dùng sample trước, thay bằng ảnh chính thức sau | Agent dùng sample; người dùng cung cấp bản cuối | `SAMPLE_IN_USE` / `PENDING_USER_UPLOAD` |
| `birthdayDecorations` | Cake/candle/balloon/flower/ribbon/confetti | Tùy chọn; có thể dựng bằng CSS/SVG theo base | Người dùng nếu muốn ảnh riêng | `OPTIONAL_PENDING` |
| `personalPhotos` | 1–3 ảnh cá nhân/kỷ niệm | Tùy chọn; có thể sample demo, ảnh chính thức chỉ dùng khi người dùng gửi và duyệt | Agent sample; người dùng ảnh chính thức | `SAMPLE_IN_USE` / `OPTIONAL_PENDING` |
| `christmasAccent` | Nhánh thông/đèn/ngôi sao nhỏ | Tùy chọn, giữ Noel là phụ | Người dùng nếu muốn asset riêng | `OPTIONAL_PENDING` |
| `senderSignature` | Chữ ký dạng ảnh trong suốt | Tùy chọn | Người dùng | `OPTIONAL_PENDING` |
| `paperTexture` | Texture nền giấy nhẹ | Không bắt buộc; ưu tiên CSS nếu không có file | Có thể CSS hoặc file người dùng | `CSS_FALLBACK` |
| `sharePreview` | Ảnh preview chia sẻ | Tạo từ composition cuối nếu base hỗ trợ | Agent tạo từ card đã duyệt, không bịa ảnh cá nhân | `GENERATE_AFTER_ASSETS` |

## 3. Rules before user upload

- Không dùng ảnh hotlink hoặc ảnh có quyền sử dụng không rõ ràng. Có thể tìm ảnh mẫu từ nguồn có license phù hợp nếu project cho phép, hoặc dùng illustration hư cấu.
- Không dùng stock/AI image không rõ license; không dùng ảnh người thật làm ảnh cá nhân/kỷ niệm của người nhận. Ảnh mẫu hợp lệ chỉ dùng để demo và phải được đánh dấu rõ.
- Không lấy ảnh bất kỳ từ repo cũ làm ảnh của người nhận nếu chưa xác minh nguồn và mục đích.
- Không đánh dấu ảnh mẫu là ảnh cá nhân đã nhận/đã duyệt; không tạo dữ liệu giả về danh tính hoặc kỷ niệm.
- Dùng CSS shape, vector tự viết phù hợp license của project, typography hoặc nền màu để giữ layout đẹp khi chưa có ảnh.
- Placeholder có nhãn chỉ được hiển thị ở môi trường dev/preview; trong published mode phải ẩn, dùng fallback không giả làm ảnh thật hoặc chặn publish nếu asset được xác định là bắt buộc.

## 4. Asset lifecycle

`PENDING_USER_UPLOAD` → `RECEIVED` → `REVIEWED` → `INTEGRATED` → `OPTIMIZED` → `QA_PASSED`

Agent phải cập nhật inventory theo lifecycle. Không chuyển trạng thái nếu chưa kiểm tra file thực tế.

## 5. File handling

- Trước tiên kiểm tra asset conventions/folder có sẵn trong repo; không tự áp đặt folder mới.
- Nếu không có convention, đề xuất folder riêng cho card trong implementation plan, ví dụ `public/assets/cards/<card-id>/` hoặc cấu trúc tương đương phù hợp stack. Đây chỉ là ví dụ, không phải đường dẫn bắt buộc.
- Giữ bản gốc tách biệt với bản tối ưu.
- Không đổi tên hoặc xóa file gốc người dùng cung cấp nếu không có lý do và mapping rõ ràng.
- Tối ưu kích thước/định dạng theo pipeline có sẵn; không thay đổi nội dung ảnh.
- Mọi ảnh thông tin phải có alt text; ảnh trang trí phải có alt rỗng/ẩn với screen reader theo framework.
- Kiểm tra crop/focal point, đặc biệt ở mobile.
- Không expose dữ liệu ảnh riêng tư qua URL công khai nếu card được thiết kế private.

## 6. Final handoff

Khi người dùng bổ sung ảnh, Agent phải:
1. Xác định file nào map với asset key nào; không tự suy diễn nếu tên file không rõ.
2. Kiểm tra định dạng, độ phân giải, tỷ lệ, nội dung và lỗi file.
3. Xác nhận ảnh được dùng đúng mục đích; không suy diễn danh tính hoặc quan hệ.
4. Tạo phiên bản delivery tối ưu nếu cần và giữ source gốc.
5. Cập nhật config/manifest và alt text.
6. Kiểm tra lại mọi viewport, lazy loading, CORS/export nếu có.
7. Cập nhật trạng thái từ `ASSETS_PENDING` sang `VISUAL_READY` chỉ khi tất cả asset cần thiết đã qua QA.

## 7. Do not ship

- Broken image URLs.
- Placeholder text như `[UPLOAD IMAGE]` trong bản public.
- Khung ảnh trống.
- Ảnh mẫu bị trình bày như ảnh kỷ niệm thật.
- File nguồn không rõ license hoặc người dùng chưa duyệt.
