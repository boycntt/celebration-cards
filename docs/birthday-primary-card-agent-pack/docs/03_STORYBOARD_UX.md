# 03 — Storyboard & UX Specification

## 1. Recipient journey

**Open link → nhận ra đây là thiệp sinh nhật dành cho mình → khám phá lời chúc → xem chi tiết cá nhân → nhận lời chúc Noel ngắn ở phần kết → replay/share/close.**

Không bắt buộc người nhận phải đăng nhập, điền form hoặc cấp quyền microphone/camera.

## 2. Story structure

Dùng tối đa bốn đoạn nội dung. Có thể triển khai thành một trang cuộn hoặc các state của card tùy cấu trúc base; không ép phải tạo routing mới.

### State 0 — Loading / fallback
- Hiển thị nền và nội dung fallback ngắn.
- Tránh màn hình trắng lâu.
- Nếu asset lỗi, tiếp tục hiện phần văn bản và CTA chính.

### State 1 — Birthday Cover / Hero (primary)
**Mục tiêu:** Người nhận hiểu ngay đây là sinh nhật của họ.

Nội dung:
- `Happy Birthday` hoặc `Chúc mừng sinh nhật`.
- Tên người nhận.
- Một câu mở đầu ngắn.
- Birthday visual: cake/candle/balloon/flower/confetti tùy art direction.
- Christmas accent rất nhỏ ở nền hoặc viền; không đặt thành heading.
- CTA: `Mở thiệp` / `Open your card`.

Tương tác:
- Click/tap CTA để reveal nội dung chính.
- Có thể dùng envelope/card flip nếu base hỗ trợ; không được làm người nhận bối rối.

### State 2 — Main Birthday Message (primary)
**Mục tiêu:** Truyền tải lời chúc chính.

Nội dung:
- Tiêu đề sinh nhật.
- Lời chúc chính 2–5 câu (độ dài thực tế do người gửi quyết định).
- Có thể thêm bánh/nến hoặc hiệu ứng confetti ngắn.
- Không tự chèn tuổi hoặc thành tựu không được cung cấp.

Tương tác:
- Tối đa một tương tác nổi bật, ví dụ nhấn để thắp/sáng nến hoặc mở lời chúc.
- Nếu tương tác không khả thi trên thiết bị, nội dung vẫn tự hiển thị.

### State 3 — Personal Moment (primary support)
**Mục tiêu:** Tạo dấu ấn riêng ngoài lời chúc chung.

Nội dung chọn lọc:
- Một lời nhắn riêng.
- Một ảnh chính hoặc 1–3 ảnh kỷ niệm nếu được người dùng cung cấp ở bước sau.
- Chú thích ảnh hoặc một câu gợi nhớ.
- Trong giai đoạn chưa có ảnh cá nhân, được dùng ảnh mẫu phù hợp với đối tượng nữ để hoàn thiện bố cục. Phải gắn nhãn SAMPLE/DEMO trong inventory và không mô tả ảnh đó như người nhận. Người dùng sẽ thay bằng ảnh chính thức sau.
- Voice note tùy chọn, chỉ phát khi người nhận bấm.

Tương tác tùy chọn:
- Lật Polaroid để xem ghi chú.
- Mở hộp quà để hiện một secret message.

Không bắt buộc phải có cả gallery, voice, gift reveal. Chọn tối đa hai để không làm card nặng.

### State 4 — Christmas Accent & Closing (secondary)
**Mục tiêu:** Đưa Noel vào như lời chúc phụ, đóng lại trải nghiệm.

Nội dung:
- Một câu chuyển ngắn, ví dụ: `Và giữa mùa Giáng sinh này...`.
- Lời chúc Noel ngắn 1–2 câu.
- Chi tiết trang trí nhỏ: đèn ấm, nhánh thông, tuyết nhẹ hoặc ngôi sao.
- Chữ ký người gửi.
- CTA: `Xem lại` / `Replay` và `Chia sẻ` nếu hỗ trợ.

Quy tắc: phần này ngắn hơn rõ rệt so với phần sinh nhật. Không mở thêm một storyline Giáng sinh riêng.

## 3. Navigation

- Ưu tiên scroll tự nhiên hoặc next/back rõ ràng.
- Nếu dùng slide/scene, có chỉ báo tiến trình nhẹ và điều khiển next/back.
- Không tự chuyển scene quá nhanh.
- Không khóa người nhận trong animation.
- Hỗ trợ replay từ đầu.
- Không đặt CTA share trước khi người nhận xem được lời chúc chính.

## 4. Responsive behavior

### Mobile
- Birthday title và recipient name phải nằm trong vùng nhìn đầu tiên.
- CTA đủ lớn để chạm.
- Không phụ thuộc hover.
- Tránh ảnh ngang quá rộng làm phần chữ bị thu nhỏ.
- Ưu tiên một cột; gallery có thể xếp dọc hoặc carousel có điều khiển.

### Desktop
- Có thể dùng composition rộng hơn, nhưng không được đổi thứ tự đọc.
- Tránh stretch card thành dashboard/webpage thông thường.
- Giữ vùng nội dung chính có giới hạn chiều rộng hợp lý.

## 5. Interaction map

| Trigger | Result | Fallback |
|---|---|---|
| Tap `Mở thiệp` | Reveal birthday content | Nội dung luôn có thể đọc nếu JS animation lỗi |
| Tap candle/action | Một hiệu ứng sinh nhật ngắn | Không yêu cầu microphone |
| Tap memory card | Hiện ảnh/chú thích hoặc lật card | Chú thích hiển thị ngay trên mobile nếu flip khó dùng |
| Tap voice play | Phát voice message | Nếu thiếu audio thì ẩn control |
| Tap replay | Reset state về cover | Không tải lại toàn bộ app nếu không cần |
| Tap share | Dùng native share hoặc copy URL | Fallback copy URL |

## 6. Content placement rules

- Birthday hero: đầu tiên.
- Birthday message: trước memory hoặc seasonal wish.
- Personal moment: sau lời chúc chính.
- Christmas: cuối cùng hoặc làm background accent xuyên suốt ở cường độ thấp.
- Sender signature: cuối card.

## 7. Edge cases

- Tên rất dài: wrap đúng, không cắt mất dấu.
- Chưa có ảnh cá nhân: dùng ảnh mẫu có quyền sử dụng hoặc minh họa nhân vật nữ hư cấu, kèm nhãn SAMPLE/DEMO; ghi rõ asset cần thay trong `ASSET_INVENTORY.md`.
- Có ảnh sau này: map đúng asset slot, kiểm tra crop, caption, alt text và responsive.
- Ảnh lỗi: fallback độc lập; không làm mất Birthday message hoặc CTA.
- Không có voice: không render audio player.
- Không có lời nhắn riêng: bỏ section hoặc dùng cấu hình cho phép; không bịa nội dung.
- Font lỗi: fallback vẫn giữ hierarchy.
- Animation lỗi hoặc reduced motion: hiển thị nội dung tĩnh.
- Người nhận refresh giữa chừng: card không bị kẹt ở trạng thái loading.
