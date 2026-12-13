# 01 — Product Requirements Document (PRD)

## 1. Product Summary & Vision

Xây dựng một trải nghiệm thiệp sinh nhật tương tác 3D độc bản mang tên **Chúc Mừng Sinh Nhật Phan Kim Ngân (24/12) — Cây Thông Ký Ức & Bộ Thiệp Treo**.

- **Priority #1 — Birthday-First Positioning:** Đây trước hết là **món quà chúc mừng sinh nhật ngày 24/12 dành riêng cho Phan Kim Ngân**. **Cây thông Noel 3D phủ tuyết (*snow-flocked pine*) điểm nơ nhung đỏ (*crimson velvet bows*) và đèn vàng ấm** cùng **bộ thiệp treo trên cây** đóng vai trò là sân khấu kỷ niệm ấm áp, lung linh cho ngày sinh nhật trùng đêm Giáng sinh của cô.
- **Core Concept:** Kim Ngân xoay và phóng to/thu nhỏ cây thông Noel 3D, chạm vào **6 tấm thiệp treo phát sáng** để mở ra những lời chúc sinh nhật dịu dàng, 6 khoảnh khắc ảnh thật của chính cô và các tương tác nhỏ dễ thương, trước khi thắp sáng **Ngôi Sao Đỉnh Cây** cho điều ước sinh nhật 24/12.
- **Target Persona:** Duy nhất một nhân vật — **Phan Kim Ngân (`@pkngn.25`)**, sinh nhật **24/12**.
- **Emotional Goal:** *"Dễ thương chạm tới cảm xúc"* — phản ánh đúng khí chất *nàng thơ* nhẹ nhàng, thanh lịch, ấm áp và lãng mạn tinh tế của Kim Ngân.

---

## 2. Target Persona (Single-Character Scope: Phan Kim Ngân — 24/12)

Toàn bộ sản phẩm được thiết kế riêng cho **Phan Kim Ngân (`@pkngn.25`)**, không hỗ trợ đa người nhận, không tạo thiệp SaaS hay đổi theme đại trà:

- **Tên hiển thị:** **Phan Kim Ngân** (`@pkngn.25`)
- **Dịp đặc biệt:** **24/12** — Sinh nhật Kim Ngân trong không khí đêm Giáng sinh.
- **Cá tính & Thẩm mỹ ("Nàng thơ" hiện đại):**
  - Dịu dàng, điềm đạm, thanh lịch và lãng mạn tinh tế; nụ cười hiền và ánh nhìn sâu lắng.
  - Yêu thích những quán café ấm cúng, hoa tươi (hướng dương, hoa hồng pastel, hoa khô), di sản Việt Nam (áo dài hồng pastel) và không khí mùa đông tháng 12 bên cây thông phủ tuyết & nơ nhung đỏ.
  - Bảng màu gắn liền với phong cách của cô: **kem/ngà ấm, hồng phấn (*blush pink*), vàng champagne, đen cổ điển**, kết hợp **xanh thông phủ tuyết & đỏ nhung (*crimson velvet*)** của sân khấu 24/12.

---

## 3. Product Objectives

1. **Sinh nhật Kim Ngân là tâm điểm đầu tiên:** Ngay từ màn hình chào mừng, badge chân dung và tiêu đề phải khẳng định rõ *"Chúc Mừng Sinh Nhật Kim Ngân • 24/12"*.
2. **Sân khấu Cây thông Noel 3D đồng điệu với ảnh thật:** Cây thông 3D được tạo hình phủ tuyết nhẹ (*snow-flocked*), thắt nơ nhung đỏ (*crimson velvet bows*) và đèn vàng ấm — gợi nhắc trực tiếp khoảnh khắc thật của Kim Ngân bên cây thông mùa đông.
3. **Hành trình 6 tấm thiệp treo + 1 khoảnh khắc Ngôi Sao Đỉnh Cây:** Mỗi tấm thiệp gắn với một bức ảnh thật của Kim Ngân (tổng cộng 8 ảnh chọn lọc: 1 Hero Avatar + 6 Hanging Cards + 1 Star Climax Memory), tạo mạch cảm xúc từ rạng rỡ, ấm áp đến cao trào ước nguyện sinh nhật.
4. **Khám phá tự nhiên trên mobile & desktop:** Xoay cây 360°, chạm thiệp mượt mà, nút hỗ trợ mở thiệp tiếp theo cho người dùng di động/bàn phím.
5. **Sẵn sàng vận hành với tài nguyên thật & fallback an toàn:** Tách dữ liệu nội dung của Kim Ngân khỏi component UI; nếu ảnh thật đang trong quá trình nạp vào thư mục tối ưu, hiển thị fallback thanh lịch không bao giờ vỡ layout.

---

## 4. Product Hierarchy

| Thành phần | Vai trò trong trải nghiệm | Mức ưu tiên |
|---|---|---:|
| **Birthday Hero & Avatar Kim Ngân 24/12** | Định danh ngay từ đầu: Sinh nhật Phan Kim Ngân 24/12 | P0 |
| **Cây thông Noel 3D phủ tuyết & nơ nhung đỏ** | Sân khấu 3D ấm áp: xoay/zoom mượt, đèn fairy lights, tuyết rơi nhẹ | P0 |
| **6 tấm thiệp treo trên cây (Hanging Cards)** | Điểm chạm chính: phát sáng dịu, camera focus, mở thiệp giấy kèm 6 ảnh Kim Ngân | P0 |
| **Cao trào Ngôi Sao Đỉnh Cây (Star Climax)** | Mở khóa điều ước sinh nhật 24/12 + ảnh kỷ niệm *Under the 24/12 Wish Tree* | P0 |
| **Micro-interactions & Âm thanh dịu nhẹ** | Lật Polaroid, bung hoa/sao nhỏ, thổi nến ước nguyện, hộp nhạc tắt/mở được | P1 |
| **Replay & Chia sẻ / Lưu khoảnh khắc** | Xem lại hành trình từ đầu hoặc chia sẻ đường dẫn | P2 |

---

## 5. Scope

### MVP — Bắt buộc
- Màn hình chào mừng **Birthday-first** với avatar badge của Phan Kim Ngân và lời mời bước vào cây thông 24/12.
- Cảnh **Cây thông Noel 3D phủ tuyết** với nơ nhung đỏ, đèn vàng ấm, tuyết rơi nhẹ và khả năng xoay 360° / zoom mượt.
- **6 tấm thiệp treo trên cây** phân bố hài hòa quanh cây, có trạng thái chưa mở (phát sáng mời gọi) và đã mở (ánh sáng ấm ổn định).
- **Camera glide & focus** mượt mà khi chạm từng thiệp, mở thiệp giấy thủ công hiển thị lời chúc sinh nhật tiếng Việt giàu chất thơ và ảnh thật của Kim Ngân.
- **Cao trào Ngôi Sao Đỉnh Cây:** Mở khóa khi hoàn tất khám phá, hiện **Tấm Thiệp Sinh Nhật Cuối Cùng** với ảnh *Under the 24/12 Wish Tree*, tương tác ước nguyện 24/12 và chữ ký người gửi.
- Nút bật/tắt nhạc nền (không autoplay ép buộc), hỗ trợ `prefers-reduced-motion`, nút **Thiệp tiếp theo** hỗ trợ tiếp cận.
- Cấu hình dữ liệu Kim Ngân 24/12 tách biệt khỏi component 3D/UI.

### Should-Have
- Lật mặt sau Polaroid trên thiệp kỷ niệm để đọc dòng ghi chú viết tay ngắn.
- Mở niêm phong/hộp quà nhỏ kèm hiệu ứng cánh hoa/sao rơi dịu nhẹ.
- Nút **Xem lại (Replay)** để Kim Ngân ngắm lại hành trình thắp sao bất cứ lúc nào.

### Out of Scope — Không tự ý thêm
- Hệ thống tạo thiệp cho nhiều người dùng, đăng nhập, thanh toán, CMS.
- Bộ chọn đổi nhân vật hoặc đổi theme khác ngoài **Phan Kim Ngân (`@pkngn.25`) 24/12**.
- Mini-game tính điểm, bảng xếp hạng.
- Tự ý bịa đặt tuổi tác hoặc sự kiện riêng tư không có trong dữ liệu được cung cấp.

---

## 6. Experience Principles

1. **Birthday-First, Christmas-Staged:** Sinh nhật 24/12 của Kim Ngân luôn là thông điệp chính; cây thông Noel 3D là không gian tổ chức bữa tiệc ánh sáng ấm áp cho ngày sinh nhật đó.
2. **Nàng Thơ & Tinh Tế:** Ngôn từ, màu sắc và chuyển động phải nhẹ nhàng, có gu, tránh phô trương hay sến gắt.
3. **Trực quan & Dễ chạm:** Xoay cây, chạm thiệp, thắp sao — mượt mà ngay trên màn hình điện thoại bằng một ngón tay.
4. **Progressive Enhancement:** Tôn trọng `prefers-reduced-motion` và thiết bị cấu hình vừa phải; nội dung chúc mừng luôn đọc được rõ ràng.
5. **Asset Integrity:** Dùng đúng 8 ảnh tuyển chọn của Phan Kim Ngân theo manifest; có fallback thanh lịch trong lúc chờ đồng bộ asset, không để broken image.

---

## 7. Success Criteria

- Kim Ngân cảm nhận ngay sự trân trọng dành riêng cho **Sinh nhật 24/12** của mình từ màn hình đầu tiên.
- Toàn bộ **1 Hero Avatar + 6 Hanging Cards + 1 Star Climax Memory** hiển thị sắc nét, đúng thứ tự cảm xúc, không lỗi font tiếng Việt.
- Trải nghiệm xoay cây 3D, mở thiệp và thắp sáng Ngôi Sao Đỉnh Cây hoạt động trơn tru trên cả mobile (touch) và desktop (chuột/bàn phím).
- Không có lỗi console nghiêm trọng hoặc tài nguyên bị thiếu.
