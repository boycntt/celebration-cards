# 04 — Functional Requirements

## Priority definition

- **P0:** Bắt buộc để hoàn thành MVP.
- **P1:** Nên có nếu base hiện tại hỗ trợ với chi phí hợp lý.
- **P2:** Không làm trong MVP nếu phát sinh kiến trúc/backend phức tạp.

## FR-01 — Birthday-first rendering (P0)

- Card phải render tiêu đề sinh nhật và tên người nhận ở hero đầu tiên.
- Christmas không được đứng trước hoặc có cấp độ thị giác cao hơn Birthday.
- Birthday content phải hiện được dù asset Noel hoặc animation bị lỗi.
- Nội dung Birthday phải là nguồn nội dung chính của trải nghiệm.

**Acceptance:** kiểm tra ở viewport mobile phổ biến; người xem có thể nhận diện card sinh nhật trước khi scroll.

## FR-02 — Configurable recipient and sender data (P0)

- Tên người nhận, tên người gửi, display name và chữ ký lấy từ cấu hình.
- Không hard-code dữ liệu riêng của một người rải rác trong component.
- Nếu trường optional rỗng, ẩn phần tương ứng hoặc dùng fallback được định nghĩa.

## FR-03 — Editable birthday message (P0)

- Có title, intro, main message và optional caption.
- Nội dung hiển thị đúng dấu tiếng Việt.
- Không tự thêm tuổi hoặc thông tin cá nhân.
- Component không chứa logic sinh nội dung giả định.

## FR-04 — Christmas secondary message (P0)

- Có một lời chúc Noel riêng, ngắn.
- Hiển thị ở closing hoặc chi tiết phụ.
- Có thể tắt/ẩn nếu cấu hình không có nội dung.
- Không chiếm hero hay navigation chính.

## FR-05 — Personal note (P0)

- Hỗ trợ một đoạn tin nhắn cá nhân.
- Có thể chứa ảnh hoặc chú thích nếu asset tồn tại.
- Nếu không có dữ liệu, không hiện khung trống.

## FR-06 — Interactive reveal (P1)

- Có một hành động mở/reveal dễ hiểu.
- State có thể reset/replay.
- Có fallback không animation.
- Không yêu cầu quyền thiết bị không cần thiết.

## FR-07 — Memory gallery (P1)

- Hỗ trợ 1–3 ảnh trong MVP nếu base có asset pipeline.
- Mỗi ảnh có optional caption/alt.
- Ảnh lỗi có placeholder/fallback.
- Không giả định ảnh là kỷ niệm thật nếu ảnh chỉ là illustration.

## FR-08 — Voice message (P2/P1 if supplied)

- Chỉ render nếu có file audio hợp lệ.
- Chỉ phát khi người nhận chủ động bấm.
- Có trạng thái loading/error/playing/paused.
- Không yêu cầu quyền microphone ở phía người nhận.

## FR-09 — Sound and motion controls (P1)

- Không autoplay audio.
- Có thể tắt motion/hiệu ứng.
- Hỗ trợ OS/browser reduced-motion preference.
- Khi tắt motion, các nội dung/CTA vẫn hoạt động.

## FR-10 — Share (P1, subject to base capabilities)

- Có share URL hoặc copy link.
- Native share chỉ dùng khi API khả dụng; phải có fallback.
- Nếu card có trang riêng, metadata tiêu đề/mô tả/thumbnail phải phù hợp.
- Không cam kết preview đồng nhất trên mọi nền tảng; kiểm thử các kênh được chọn.

## FR-11 — Privacy (P0 where personal assets/URL are used)

- Không log nội dung cá nhân hoặc URL token vào log công khai.
- Không expose private asset qua endpoint public có thể đoán được.
- `noindex` chỉ giảm khả năng index, không thay thế authentication/access control.
- Nếu base chưa có access control, Agent phải ghi rõ mức bảo vệ thực tế; không tuyên bố card là private tuyệt đối.

## FR-12 — Analytics (Out of scope by default)

- Không thêm analytics/tracking mới trừ khi base đã có và người sở hữu yêu cầu.
- Không thu thập dữ liệu thiết bị/người nhận không cần thiết.

## FR-13 — Existing base compatibility (P0)

- Bảo toàn luồng tạo card hiện tại.
- Không xóa component/API/config hiện hữu nếu không có lý do và migration plan.
- Thay đổi phải theo conventions hiện tại của repo.
- Chạy lại các test/build checks liên quan sau triển khai.


## FR-14 — Deferred user-supplied image assets (P0)

- Chuẩn bị asset slots cho Birthday hero, ảnh cá nhân/kỷ niệm và Christmas accent theo `docs/12_IMAGE_ASSET_INTAKE.md`.
- Người dùng sẽ cung cấp file ảnh sau; không yêu cầu Agent phải có ảnh thật để bắt đầu xây dựng.
- Được dùng ảnh mẫu có quyền sử dụng hoặc hình minh họa nhân vật nữ hư cấu để dựng demo. Phải tách riêng, đánh dấu SAMPLE/DEMO và thay thế được qua manifest. Không dùng ảnh mẫu để ám chỉ danh tính người nhận.
- Tạo `ASSET_INVENTORY.md` và liên kết từng slot với key trong config, component sử dụng, trạng thái và yêu cầu ảnh.
- Trước khi ảnh được cung cấp, dùng CSS fallback/typography/shape cho runtime; chỉ hiển thị placeholder có nhãn trong dev/preview.
- Không hiển thị broken image hoặc empty image frame. Không publish placeholder.
- Khi ảnh được bổ sung, có thể thay file qua asset mapping/config mà không phải sửa lại cấu trúc card.
- Báo cáo phải phân biệt `TECHNICALLY_COMPLETE` và `VISUAL_ASSETS_PENDING`; chỉ đóng trạng thái hình ảnh khi asset đã được tích hợp và QA.

**Acceptance:** card chạy với ảnh mẫu hoặc CSS fallback; mọi ảnh mẫu được nhận diện rõ trong inventory; inventory liệt kê ảnh chính thức cần người dùng bổ sung; thay ảnh mẫu bằng ảnh thật không yêu cầu viết lại layout.
