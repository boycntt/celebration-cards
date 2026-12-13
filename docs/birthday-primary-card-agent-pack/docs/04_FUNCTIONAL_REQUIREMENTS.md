# 04 — Functional Requirements (Cây thông Noel 3D & Bộ thiệp Kim Ngân 24/12)

## 1. Mục tiêu & Phạm vi sản phẩm

Tài liệu này định nghĩa các yêu cầu chức năng cho trải nghiệm web tương tác **Chúc mừng sinh nhật Phan Kim Ngân (`@pkngn.25` — 24/12)** trên sân khấu **Cây thông Noel 3D phủ tuyết (Snow-flocked 3D Christmas Tree)** kết hợp **Bộ thiệp treo trên cây**.

- **Ưu tiên số 1 (Birthday-First):** Trọng tâm cảm xúc và nội dung là **Sinh nhật 24/12 của Phan Kim Ngân**. Không khí Giáng sinh (cây thông phủ tuyết, nơ nhung đỏ crimson, ánh đèn fairy lights vàng champagne) đóng vai trò sân khấu ấm áp nâng tầm ngày sinh nhật đặc biệt này.
- **Chủ thể duy nhất:** Phan Kim Ngân (`@pkngn.25`, 24/12). Không hỗ trợ multi-recipient, không làm trình tạo thiệp đại trà hay form nhập nhiều nhân vật.
- **Cảm xúc & Thẩm mỹ cốt lõi:** Nhẹ nhàng, tinh tế, lãng mạn kiểu *"nàng thơ"* — bảng màu kem (cream), hồng phấn (blush pink), vàng champagne, đen cổ điển điểm xuyết đỏ nhung crimson và xanh thông phủ tuyết.
- **Định nghĩa mức độ ưu tiên:**
  - **P0:** Bắt buộc phải có để hoàn thành trải nghiệm cốt lõi.
  - **P1:** Nên có để tăng chiều sâu cảm xúc và độ mượt mà.
  - **P2:** Tùy chọn mở rộng nếu có sẵn asset (ví dụ: voice note).

---

## 2. Yêu cầu chức năng chi tiết

### FR-01 — Sân khấu Cây thông Noel 3D phủ tuyết & Hero Sinh nhật (P0)
- Render một **Cây thông Noel 3D phủ tuyết (snow-flocked pine tree)** ở trung tâm màn hình với tán lá phủ tuyết trắng mịn, **nơ nhung đỏ (crimson velvet bows)**, dây đèn fairy lights vàng champagne tỏa sáng ấm áp, hộp quà/đế cây và hiệu ứng tuyết rơi nhẹ nhàng.
- **Birthday-First Hero Header:** Hiển thị tiêu đề chào mừng sinh nhật dành riêng cho **Phan Kim Ngân — 24/12** (ví dụ: *"Happy Birthday Kim Ngân · 24/12"*) kèm **Hero Avatar Badge** (ảnh chân dung của Ngân) ở vị trí ưu tiên trên cùng trước khi người dùng mở thiệp Noel.
- **Fallback bắt buộc:** Nếu thiết bị không hỗ trợ WebGL hoặc mất WebGL context, tự động chuyển sang giao diện 2D/CSS3D tương tác để Kim Ngân vẫn đọc được toàn bộ bộ thiệp mà không bị lỗi trắng trang.

**Acceptance:** Mở trên mobile và desktop đều thấy cây thông 3D nổi bật, ánh sáng ấm áp, không vỡ layout và có fallback an toàn.

---

### FR-02 — Điều khiển Orbit, Zoom & Chuyển động tự nhiên (P0)
- Người dùng có thể **xoay 360° (orbit)** quanh cây thông bằng thao tác kéo chuột hoặc vuốt tay trên màn hình cảm ứng, với độ mượt (damping) tự nhiên.
- Hỗ trợ **phóng to/thu nhỏ (zoom)** trong giới hạn an toàn (không chui xuyên qua thân cây, không kéo quá xa làm mất cây, không xoay xuống dưới mặt sàn).
- Khi người dùng không thao tác trong vài giây ở trạng thái rảnh, cây thông tự xoay chậm rất nhẹ (idle auto-rotate) để khoe các mặt thiệp đang lấp lánh; chạm vào là dừng xoay tự động ngay.
- Có nút **Đặt lại góc nhìn (Reset View)** trên HUD để đưa camera về góc chính diện ban đầu.

---

### FR-03 — Bộ 6 tấm thiệp & Đồ trang trí treo trên cây (P0)
- Cây thông mang **6 tấm thiệp/ornament treo** phân bố hài hòa theo hình xoắn ốc quanh các tầng tán lá (không chồng chéo nhau), phản ánh hành trình kỷ niệm và lời chúc sinh nhật 24/12 cho Phan Kim Ngân.
- Mỗi tấm thiệp treo gồm: dây ruy-băng nhung đỏ/vàng champagne, móc treo, thân thiệp/ornament (phong bì kem-hồng phấn, polaroid kỷ niệm, thẻ ngôi sao, quả châu thiệp) và chuyển động đung đưa rất nhẹ như treo thật trên cành thông.
- **Trạng thái thị giác rõ ràng:**
  - Thiệp **chưa mở**: có ánh sáng viền/nhịp thở (glow pulse) dịu dàng để mời gọi chạm vào.
  - Thiệp **đã mở**: chuyển sang trạng thái đã đọc (hiện dấu tick/tim nhỏ hoặc ánh vàng ổn định) để Kim Ngân dễ theo dõi tiến độ khám phá.

---

### FR-04 — Chọn thiệp, Chuyển cảnh Camera & Mở thiệp cảm xúc (P0)
- Khi hover (desktop) hoặc chạm (mobile) vào một tấm thiệp treo:
  - Thiệp phản hồi nhẹ (scale nhích lên + lấp lánh nhẹ).
  - Camera tự động **lướt mượt (focus transition)** hướng về phía tấm thiệp đó.
- Sau khi camera focus (hoặc ngay lập tức nếu bật chế độ giảm chuyển động), **Modal/Panel đọc thiệp** mở ra với hiệu ứng giấy thủ công dễ thương (mở phong bì / lật thiệp / bung ruy-băng):
  - Hiển thị tiêu đề thiệp, nội dung lời chúc dành cho **Kim Ngân**, ảnh kỷ niệm/minh họa (nếu có) kèm caption và chữ ký người gửi.
  - Kèm micro-interaction cảm xúc nhẹ (bắn tim, lấp lánh hoặc tuyết bay nhẹ trong khung thiệp).
  - Có nút **Thiệp tiếp theo / Thiệp trước** hoặc **Đóng để quay lại cây** (camera lướt mượt về lại góc nhìn tổng quan).

---

### FR-05 — Cá nhân hóa tuyệt đối cho Phan Kim Ngân (`@pkngn.25`, 24/12) (P0)
- Toàn bộ copy, badge ngày `24/12`, tên hiển thị **Phan Kim Ngân** và lời chúc đều hướng đến trải nghiệm Birthday-first của Ngân với phong cách dịu dàng, thơ mộng (*"nàng thơ"*).
- Không có bất kỳ UI chọn người nhận, form nhập tên người khác hoặc dữ liệu mẫu của nhân vật khác.
- Hiển thị đúng 100% tiếng Việt có dấu tự nhiên, ấm áp, không tự bịa thêm tuổi tác hay thông tin cá nhân chưa được cung cấp.

---

### FR-06 — Cao trào cảm xúc: Ngôi sao đỉnh cây & Điều bất ngờ cuối (P0)
- Trên đỉnh cây thông có **Ngôi sao 24/12** tỏa sáng đặc biệt.
- Hỗ trợ tiến trình khám phá nhẹ nhàng: hiển thị bộ đếm tinh tế trên HUD (ví dụ: `Đã mở 3/6 thiệp`) và gợi ý chạm vào Ngôi sao đỉnh cây khi đã mở đủ số thiệp quy định (hoặc cho phép chạm trực tiếp nếu cấu hình mở khóa tự do).
- Khi kích hoạt **Cao trào Ngôi sao (Star Climax)**:
  - Camera ngước nhẹ lên đỉnh cây, ngôi sao bùng sáng ánh vàng ấm áp kèm hiệu ứng pháo hoa sao/tuyết xoáy nhẹ.
  - Mở ra **Bức thư & Điều ước Sinh nhật cuối 24/12 dành riêng cho Phan Kim Ngân** kèm **ảnh kỷ niệm Star Climax** (khoảnh khắc bên cây thông lớn phủ tuyết & nơ nhung đỏ) — tôn vinh trọn vẹn ngày sinh nhật của Ngân trong đêm Giáng sinh an lành.
  - Cho phép **Xem lại (Replay Climax)** hoặc quay lại ngắm cây thông rực rỡ.

---

### FR-07 — Bộ 8 ảnh kỷ niệm của Phan Kim Ngân (`pkn_files`) (P0)
- Tích hợp 8 ảnh đã tuyển chọn của **Phan Kim Ngân (`@pkngn.25`)** gồm: 1 Hero Avatar Badge, 6 ảnh trên 6 tấm thiệp treo (`Card 1`..`Card 6`), và 1 ảnh Star Climax Memory theo quy chuẩn của `12_IMAGE_ASSET_INTAKE.md`.
- Nếu ảnh đang ở trạng thái chờ tối ưu/chép vào `public/assets/` hoặc tải lỗi 404, dùng fallback khung giấy thủ công + typography tinh tế; **tuyệt đối không hiển thị khung ảnh lỗi (broken image)**.
- Thay thế hoặc cập nhật ảnh chỉ cần sửa đường dẫn trong data schema, không phải sửa logic UI.

---

### FR-08 — Âm thanh nền (BGM) & Hiệu ứng âm thanh (SFX) (P1)
- Nhạc nền hộp nhạc/piano Giáng sinh ấm áp (BGM) và âm thanh phản hồi nhẹ (SFX: chuông gió khi chạm thiệp, tiếng lật giấy khi mở thiệp, tiếng sao lấp lánh khi mở đỉnh cây).
- **Tuyệt đối không autoplay** trước khi người dùng tương tác. Chỉ phát sau khi Kim Ngân bấm nút mở trải nghiệm hoặc bật nút Loa trên HUD.
- Có nút **Bật/Tắt âm thanh** luôn dễ chạm trên màn hình; tự động tạm dừng nhạc khi chuyển tab trình duyệt.

---

### FR-09 — Kiểm soát chuyển động & Khả năng truy cập (Accessibility) (P0)
- Tôn trọng tùy chọn `prefers-reduced-motion` của hệ điều hành/trình duyệt và cung cấp nút **Giảm hiệu ứng (Motion Toggle)** trên HUD.
- Khi tắt motion: dừng tuyết rơi, dừng xoay tự động, chuyển camera/mở thiệp sang fade nhanh tức thì nhưng vẫn giữ nguyên 100% nội dung.
- Hỗ trợ **Danh sách thiệp dạng Drawer/Menu** (mở bằng nút trên HUD hoặc bàn phím `Tab`/`Enter`/`Esc`) để người dùng dùng bàn phím, trình đọc màn hình, hoặc không muốn xoay cây 3D vẫn đọc được trọn vẹn mọi tấm thiệp và mở Ngôi sao đỉnh cây.

---

### FR-10 — Công thái học trên Mobile (Touch Ergonomics) (P0)
- Vùng chạm (hit target) của mỗi tấm thiệp trên cây thông phải đủ rộng (tương đương tối thiểu `44×44px` trên màn hình thông qua hit-sphere vô hình quanh ornament).
- Phân biệt rõ ràng thao tác **kéo để xoay cây** và **chạm để mở thiệp** (ngưỡng dịch chuyển con trỏ `< 8px` mới tính là tap).
- UI HUD (tiêu đề, nút loa, bộ đếm thiệp, nút reset góc nhìn) nằm gọn trong vùng `safe-area-inset` của thiết bị tai thỏ/Dynamic Island, không che khuất phần thân cây và các tấm thiệp chính.

---

### FR-11 — Chia sẻ & Quyền riêng tư (P1)
- Có nút **Sao chép liên kết / Chia sẻ** (dùng Web Share API nếu trình duyệt hỗ trợ, fallback sang Copy URL kèm toast thông báo dễ thương).
- Gắn thẻ meta `noindex, nofollow` mặc định để hạn chế công cụ tìm kiếm lập chỉ mục trang thiệp riêng tư của Kim Ngân.
- Không đưa thông tin nhạy cảm hay nội dung lời chúc lên URL query string hoặc console log công khai.

---

### FR-12 — Tương thích với Repository hiện tại (P0)
- Tích hợp sạch sẽ vào nền tảng React + TypeScript + Vite hiện có của dự án `celebration_cards`.
- Không làm gãy lệnh `npm run build` (`tsc --noEmit && vite build`) hoặc các route/API hiện hữu nếu không có kế hoạch migration rõ ràng.
