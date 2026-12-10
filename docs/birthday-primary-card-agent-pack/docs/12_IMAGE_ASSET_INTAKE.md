# 12 — Image Asset Intake & Upload Guide

## 1. Mục tiêu

Đối tượng nhận card là nữ. Người dùng sẽ bổ sung ảnh cá nhân chính thức ở giai đoạn sau. Trong lúc phát triển, Agent **được phép sử dụng ảnh mẫu/demo** phù hợp để hoàn thiện thiết kế và trải nghiệm. Ảnh mẫu phải có quyền sử dụng rõ ràng, được đánh dấu SAMPLE/DEMO và thay thế độc lập được. **Không cần chờ ảnh cá nhân mới bắt đầu audit hoặc code.**

Birthday là nội dung chính. Ảnh Birthday chiếm ưu tiên; asset Noel chỉ là trang trí nhỏ.

## 2. Quy tắc ảnh mẫu trong giai đoạn phát triển

- Có thể dùng ảnh mẫu thể hiện phụ nữ hoặc hình minh họa nhân vật nữ hư cấu; không mặc định phong cách phải dễ thương, nữ tính, lãng mạn hoặc màu hồng.
- Chọn hình ảnh phù hợp với concept đã duyệt; ưu tiên ảnh có license rõ ràng hoặc illustration được tạo riêng.
- Đặt ảnh mẫu trong thư mục riêng, ví dụ `assets/samples/`; không trộn với ảnh người dùng cung cấp.
- Đặt tên dễ nhận biết như `sample-birthday-hero.webp`, `sample-memory-01.webp`.
- Trong manifest ghi `sourceType: sample`, `status: SAMPLE_IN_USE`, `replaceable: true`, `replacementSlot` tương ứng.
- Không dùng ảnh mẫu để khẳng định đó là người nhận hoặc kỷ niệm thật. Trước khi phát hành bản cuối, thay bằng ảnh người dùng cung cấp hoặc xác nhận rõ việc giữ ảnh mẫu.

## 3. Danh sách ảnh đề nghị người dùng bổ sung

| ID | Asset slot | Nội dung cần có | Ưu tiên | Gợi ý tỷ lệ | Độ phân giải nguồn khuyến nghị | Định dạng phù hợp |
|---|---|---|---|---|---|---|
| IMG-01 | Birthday hero visual | Một hình/illustration chủ đề sinh nhật làm điểm nhấn: bánh/nến/hoa/bóng bay hoặc artwork theo concept | Cao, nhưng có CSS fallback | 4:5 hoặc 3:2; linh hoạt theo bố cục | Cạnh dài khoảng 1600 px trở lên | PNG/WebP/JPEG; SVG nếu là vector |
| IMG-02 | Personal photo 01 | Ảnh thật/kỷ niệm muốn dành cho người nhận | Tùy chọn | 4:5 hoặc 1:1 | Cạnh dài khoảng 1200 px trở lên | JPEG/PNG/WebP |
| IMG-03 | Personal photo 02 | Ảnh kỷ niệm bổ sung | Tùy chọn | 4:5 hoặc 1:1 | Cạnh dài khoảng 1200 px trở lên | JPEG/PNG/WebP |
| IMG-04 | Personal photo 03 | Ảnh kỷ niệm bổ sung | Tùy chọn | 4:5 hoặc 1:1 | Cạnh dài khoảng 1200 px trở lên | JPEG/PNG/WebP |
| IMG-05 | Birthday decoration | Asset riêng cho bánh/nến/hoa/bóng bay/ribbon nếu không muốn dùng CSS | Tùy chọn | PNG/SVG nền trong suốt | Cạnh dài khoảng 512–1024 px trở lên | SVG/PNG/WebP |
| IMG-06 | Christmas accent | Một chi tiết nhỏ: nhánh thông, ngôi sao, dây đèn hoặc bông tuyết | Tùy chọn, mức ưu tiên thấp | 1:1 hoặc PNG/SVG nền trong suốt | Cạnh dài khoảng 512 px trở lên | SVG/PNG/WebP |
| IMG-07 | Sender signature | Chữ ký viết tay nếu muốn hiển thị như ảnh | Tùy chọn | Dạng ngang, nền trong suốt | Rộng khoảng 800 px trở lên | PNG/SVG |
| IMG-08 | Share preview | Ảnh thumbnail chia sẻ card | Tạo sau khi chốt ảnh và bố cục; không cần gửi ngay | 1200:630 | 1200 × 630 px tối thiểu nếu tạo file raster | PNG/JPEG/WebP tùy nền tảng |

Các kích thước trên là khuyến nghị để tránh ảnh bị mờ, không phải giới hạn cứng. Ảnh gốc lớn hơn có thể giữ nguyên và tạo bản delivery phù hợp. Không upscale ảnh nhỏ để giả định chất lượng nguồn cao hơn.

## 4. Gói ảnh tối thiểu nên gửi

Để tạo được card có dấu ấn riêng, ưu tiên gửi:

1. Một ảnh/illustration chủ đạo cho Birthday (`IMG-01`).
2. Một ảnh cá nhân/kỷ niệm (`IMG-02`) nếu muốn đưa yếu tố riêng tư vào card.
3. Một asset Noel nhỏ (`IMG-06`) chỉ khi muốn có artwork riêng; nếu không, Agent có thể dùng CSS decoration rất nhẹ.

Không bắt buộc phải cung cấp đủ 8 loại ảnh. Các slot tùy chọn không có file thì phải được ẩn hoặc dùng fallback đã thiết kế.

## 5. Hướng dẫn gửi file

- Nên gửi file gốc, không chụp màn hình lại ảnh nếu còn file gốc.
- Không cần tự resize hoặc nén trước; Agent sẽ kiểm tra theo pipeline dự án.
- Có thể gửi JPG, PNG, WebP hoặc SVG phù hợp với từng slot.
- Đặt tên file dễ hiểu, ví dụ `birthday-hero.jpg`, `memory-01.jpg`, `memory-02.jpg`, `christmas-accent.svg`, `signature.png`.
- Nếu không rõ ảnh nào dùng ở đâu, ghi một dòng mô tả đi kèm tên file.
- Với ảnh cá nhân, chỉ gửi ảnh được phép sử dụng trong card; cần cân nhắc phạm vi người có thể xem card.
- Nếu ảnh có nhiều người, ghi rõ có muốn dùng ảnh đó không và crop vùng nào; Agent không được tự đoán ai là người nhận.

## 6. Những gì Agent phải chuẩn bị trước khi có ảnh

- Asset slots trong config/data model; không hard-code image URL trong component.
- `ASSET_INVENTORY.md` liệt kê asset key, file dự kiến, component sử dụng, trạng thái, alt text, crop/focal point và trạng thái duyệt.
- CSS/typography fallback cho Birthday hero để card vẫn hoạt động.
- Optional image/gallery section tự ẩn khi không có ảnh; không hiển thị khung rỗng.
- Error fallback khi ảnh lỗi tải hoặc decode.
- Dev/preview placeholder có nhãn rõ ràng, nhưng không thể xuất hiện trong published mode.
- `ASSETS_PENDING` trong implementation report đến khi file cần thiết được nhận và QA.

## 7. Asset inventory format

Dùng bảng hoặc JSON theo convention repo. Tối thiểu có các cột:

| Field | Ý nghĩa |
|---|---|
| `assetId` | IMG-01, IMG-02... |
| `assetKey` | Key trong config, ví dụ `birthdayHero` |
| `expectedFileName` | Tên file dự kiến |
| `status` | `SAMPLE_IN_USE`, `PENDING_USER_UPLOAD`, `RECEIVED`, `REVIEWED`, `INTEGRATED`, `OPTIMIZED`, `QA_PASSED` |
| `component` | Vị trí sử dụng |
| `required` | Có bắt buộc cho visual release hay không |
| `aspectRatio` | Tỷ lệ hiển thị mục tiêu |
| `altText` | Mô tả truy cập |
| `cropNotes` | Vùng cần giữ khi crop |
| `sourceType` | `sample` hoặc `user` |
| `replaceable` | Sample có thể thay bằng ảnh người dùng hay không |
| `replacementSlot` | Asset key chính thức mà sample đang đại diện |
| `sourcePath` | Đường dẫn file gốc sau khi nhận |
| `deliveryPath` | Đường dẫn asset đã tối ưu |

Không đánh dấu `RECEIVED` khi chỉ mới có placeholder hoặc ảnh mẫu. Ảnh mẫu không được tính là ảnh cá nhân do người dùng cung cấp.

## 8. Quy trình sau khi nhận ảnh

1. Liệt kê chính xác file nhận được.
2. Map từng file vào asset slot; ghi lại nếu còn file chưa rõ mục đích.
3. Kiểm tra file mở được, định dạng, tỷ lệ, dung lượng và độ phân giải.
4. Kiểm tra nội dung hiển thị và quyền sử dụng; không suy đoán danh tính, tuổi, quan hệ hoặc câu chuyện.
5. Xác định crop/focal point cho mobile và desktop.
6. Tạo bản tối ưu, giữ nguyên file gốc.
7. Cập nhật config và inventory.
8. Chạy lại QA với ảnh thật, kể cả share preview và export nếu có.

## 9. Trạng thái bàn giao

- `TECHNICALLY_COMPLETE`: cấu trúc, chức năng, fallback và kiểm thử kỹ thuật hoàn tất.
- `ASSETS_PENDING`: chưa nhận đủ ảnh cá nhân chính thức được người dùng chọn; ảnh sample không được tính là ảnh đã nhận.
- `SAMPLE_IN_USE`: đang dùng ảnh mẫu/demo có thể thay thế.
- `VISUAL_READY`: ảnh đã nhận, duyệt, tích hợp, tối ưu và QA; mới được dùng để xác nhận hoàn thiện hình ảnh.

Agent phải nêu rõ trạng thái này trong câu trả lời cuối và không tự tuyên bố `VISUAL_READY`.
