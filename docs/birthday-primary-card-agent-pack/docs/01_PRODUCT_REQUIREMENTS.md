# 01 — Product Requirements Document (PRD)

## 1. Product summary

Xây dựng một **personalized interactive digital greeting card** dành cho một người nhận, nhân dịp sinh nhật trùng mùa Giáng sinh hoặc được người gửi muốn kết hợp hai chủ đề.

Định vị sản phẩm: **Birthday-first digital card with a subtle Christmas accent**.

Đây là một trải nghiệm chúc mừng sinh nhật có cá nhân hóa. Noel chỉ bổ sung bầu không khí và một lời chúc phụ; không phải chủ đề ngang hàng.

## 2. Product objective

Người nhận mở card và hiểu ngay rằng đây là món quà chúc mừng sinh nhật được làm riêng cho họ. Sau phần sinh nhật, họ có thể khám phá một thông điệp/kỷ niệm cá nhân và nhận thêm lời chúc Giáng sinh ngắn ở phần kết.

Thành công khi:
- Sinh nhật là điểm nhìn và thông điệp đầu tiên.
- Người nhận hiểu cách mở/khám phá card mà không cần hướng dẫn dài.
- Card có tối thiểu một dấu ấn cá nhân ngoài tên người nhận.
- Noel hiện diện hài hòa, không lấn át sinh nhật.
- Card dùng tốt trên điện thoại, có thể chia sẻ bằng đường dẫn nếu base hỗ trợ.
- Nội dung cá nhân không bị bịa hoặc tự động suy diễn.
- Các vị trí hình ảnh được chuẩn bị ngay trong code/config; người dùng sẽ bổ sung file ảnh thật ở bước sau.
- Trước khi có ảnh, card vẫn chạy và kiểm thử được bằng fallback trung tính; trạng thái hoàn thiện hình ảnh phải được đánh dấu `ASSETS_PENDING`.

## 3. Target users and roles

### Creator / Sender
Người tạo, chỉnh sửa và gửi card. Họ cung cấp tên, lời chúc, ảnh/kỷ niệm nếu có, chữ ký và lựa chọn phong cách.

### Recipient
Một người nhận duy nhất. Họ chủ yếu mở card từ điện thoại thông qua đường dẫn được gửi qua ứng dụng nhắn tin hoặc trình duyệt.

## 4. Product hierarchy — bắt buộc

| Thành phần | Vai trò | Mức ưu tiên |
|---|---|---:|
| Birthday title/name | Hero chính | P0 |
| Birthday message / cake / candle motif | Nội dung chính | P0 |
| Personal note / memory | Tạo dấu ấn riêng | P0 |
| Christmas accents | Không khí phụ | P1 |
| Christmas closing wish | Lời chúc phụ ở phần kết | P1 |
| Music / advanced 3D / MP4 export | Tính năng tăng cường | P2 |

Quy tắc trình bày: trong lần nhìn đầu tiên, người nhận phải thấy `Happy Birthday`/`Chúc mừng sinh nhật` và tên người nhận trước khi nhận ra yếu tố Noel. Không đặt `Merry Christmas` làm hero chính. Không yêu cầu người nhận đi qua một chương Noel riêng biệt dài ngang phần sinh nhật.

## 5. Scope

### MVP — bắt buộc
- Một card hoàn chỉnh dựa trên base hiện có.
- Một concept visual nhất quán, ưu tiên sinh nhật.
- Cover/hero sinh nhật.
- Nội dung sinh nhật có thể chỉnh sửa.
- Một phần thông điệp cá nhân; hỗ trợ ảnh nếu base có cơ chế asset.
- Christmas accents tinh tế và một lời chúc phụ ở phần kết.
- Một hoặc hai tương tác có ý nghĩa, không phức tạp.
- Responsive mobile và desktop.
- Trạng thái loading, lỗi asset và fallback.
- Cấu hình tách khỏi component giao diện.
- QA và báo cáo bàn giao.

### Should-have
- Gallery 1–3 ảnh/kỷ niệm.
- Mở phong bì hoặc mở quà.
- Voice message do người gửi chủ động cung cấp.
- Open Graph preview cho đường dẫn chia sẻ, nếu kiến trúc hiện tại hỗ trợ.
- Nút replay và share.

### Out of scope — không tự ý thêm
- Xây dựng một card generator/SaaS mới.
- Hệ thống tài khoản, thanh toán, dashboard quản trị hoặc CMS mới.
- Mini-game, điểm thưởng, level, leaderboard.
- 3D/WebGL trên toàn bộ trang.
- Tự động tạo chân dung người nhận bằng AI.
- AI tự suy đoán mối quan hệ, tuổi, lịch sử hoặc cảm xúc.
- Xuất MP4 nếu base không có pipeline phù hợp và không cần thiết cho mục tiêu MVP.

## 6. Experience principles

1. **Birthday-first:** Sinh nhật xuất hiện trước, lớn hơn và rõ hơn.
2. **Personal over decorative:** Một lời nhắn thật quan trọng hơn hiệu ứng phức tạp.
3. **Short and discoverable:** Card có nhịp điệu rõ, không bắt người nhận click quá nhiều.
4. **Mobile-first:** Ưu tiên người nhận mở qua điện thoại.
5. **Progressive enhancement:** Không có audio/animation vẫn phải đọc và trải nghiệm được nội dung.
6. **Respect privacy:** Không công khai ảnh hoặc nội dung cá nhân ngoài phạm vi cần thiết.
7. **Sample-first assets:** Đối tượng nhận card là nữ. Agent được phép dùng ảnh mẫu/ảnh demo phù hợp để hoàn thiện layout và trải nghiệm trước; phải đánh dấu rõ là SAMPLE/DEMO, có thể thay thế độc lập. Người dùng sẽ bổ sung ảnh chính thức sau. Không được trình bày ảnh mẫu như ảnh thật hoặc kỷ niệm thật của người nhận.
8. **Two-stage completion:** Phân biệt hoàn thành kỹ thuật với hoàn thành hình ảnh. Chỉ xác nhận visual release sau khi ảnh cần thiết đã được bổ sung và QA.

## 7. Success criteria

- Birthday hero được nhận diện ngay trong màn hình đầu tiên.
- Không có màn hình/khối Noel nào lấn át nội dung sinh nhật.
- Nội dung cá nhân có thể thay đổi mà không sửa layout/component.
- Toàn bộ luồng chính hoàn thành được bằng touch và bàn phím.
- Không có lỗi nghiêm trọng, lỗi console hoặc tài nguyên bắt buộc bị thiếu.
- Các chức năng base hiện tại không bị hỏng.

## 8. Product decisions

- Ngôn ngữ nội dung mặc định: tiếng Việt; cho phép nội dung tiếng Anh nếu cấu hình yêu cầu.
- Không tự thêm tuổi nếu người gửi không cung cấp.
- Không mặc định quan hệ là người yêu; tone phải cấu hình được.
- Christmas là accent phụ, không phải một journey độc lập.
- Dùng một concept chính; không xây bộ chọn nhiều theme trong MVP trừ khi base đã có sẵn.
