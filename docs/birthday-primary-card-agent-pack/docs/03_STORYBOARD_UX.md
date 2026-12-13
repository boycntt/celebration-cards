# 03 — Storyboard & UX Specification

## 1. Recipient Journey (Hành trình sinh nhật 24/12 của Phan Kim Ngân)

**Mở link → Chào đón Sinh nhật Kim Ngân (24/12) với Hero Avatar → Bấm "Mở cây thông sinh nhật" → Xoay & ngắm Cây thông Noel 3D phủ tuyết, nơ nhung đỏ → Chạm mở 6 tấm thiệp treo trên cây (6 lát cắt ký ức & lời chúc) → Mở khóa & Thắp sáng Ngôi Sao Đỉnh Cây (Khoảnh khắc *Under the 24/12 Wish Tree*) → Ước nguyện sinh nhật 24/12 → Xem lại / Chia sẻ.**

Không yêu cầu đăng nhập, không form, không xin quyền camera/micro.

---

## 2. Scene-by-Scene Storyboard

### State 0 — Loading & Gentle Entrance
- **Hiển thị:** Nền trời đêm `#161424`, biểu tượng ngôi sao vàng xoay nhẹ cùng dòng chữ: *"Đang thắp đèn cây thông sinh nhật 24/12 cho Kim Ngân..."*.
- **Fallback:** Đảm bảo không bị kẹt màn hình trắng; hiển thị nội dung chào mừng ngay khi cảnh 3D sẵn sàng.

### State 1 — Birthday Welcome Cover (Màn hình chào mừng — Priority #1: Sinh nhật 24/12)
- **Thị giác:** Cây thông Noel 3D phủ tuyết với nơ nhung đỏ xoay chậm phía sau lớp phủ mờ ấm áp.
- **Nội dung:**
  - **Hero Avatar Badge** (ảnh `846087071_18197988874389933_3042435843782001203_n.jpg` bo tròn viền vàng champagne).
  - Nhãn nhỏ: `24 / 12 • Happy Birthday`
  - Tiêu đề chính: **Chúc Mừng Sinh Nhật Kim Ngân**
  - Lời mở đầu dịu dàng: *"Giữa đêm đông 24/12, có một cây thông nhỏ lưu giữ 6 tấm thiệp và những khoảnh khắc thật đẹp dành riêng cho bạn."*
  - CTA chính: **Mở cây thông sinh nhật ✨**
- **Tương tác:** Bấm CTA để ẩn lớp phủ, thắp sáng toàn bộ đèn champagne trên cây, thả tuyết rơi nhẹ và bắt đầu bản nhạc hộp nhạc dịu êm.

### State 2 — Interactive 3D Tree Exploration (Khám phá cây thông & 6 tấm thiệp treo)
- **Không gian 3D:** Cây thông phủ tuyết, điểm nơ nhung đỏ và dây đèn vàng ấm. **6 tấm thiệp treo** được bố trí xoắn ốc đều quanh các tầng tán cây để Kim Ngân xoay góc nào cũng thấy thiệp phát sáng mời gọi.
- **HUD tối giản:**
  - Góc trên trái: Mini Avatar + `Kim Ngân • 24/12` + bộ đếm `Đã mở 0/6 thiệp`.
  - Góc trên phải: Nút bật/tắt âm thanh (`BGM/SFX`).
  - Gợi ý ngắn (tự ẩn sau lần chạm đầu tiên): *"Xoay cây thông và chạm vào 6 tấm thiệp phát sáng nhé ✨"*.
  - Góc dưới: Nút **Mở thiệp tiếp theo** giúp nhảy nhanh tới tấm thiệp chưa mở tiếp theo (hỗ trợ hoàn hảo cho mobile & bàn phím).

### State 3 — 6 Hanging Cards Story Arc (Khám phá từng tấm thiệp treo)

Mỗi lần chạm một tấm thiệp treo: phát tiếng chuông pha lê nhẹ → camera 3D lướt mượt tới góc cận cảnh → mở thiệp giấy thủ công kem ấm hiển thị ảnh của Kim Ngân cùng lời chúc:

1. **Card 1 — "Blush & Golden Glow" (Thiệp Sinh Nhật Mở Đầu)**
   - *Ảnh:* `674566054_18179985448389933_429598707316489471_n.jpg` *(Áo organza hồng phấn dưới ánh đèn vàng ấm)*.
   - *Nội dung & Cảm xúc:* Lời chúc mừng sinh nhật 24/12 chính thức — chúc Kim Ngân luôn rạng rỡ, dịu dàng và tỏa sáng ấm áp như chính khoảnh khắc này.
2. **Card 2 — "Warm Café Afternoon" (Góc Bình Yên)**
   - *Ảnh:* `858088663_18199329370389933_5798875791374018547_n.jpg` *(Váy kem bên khung cửa sổ gỗ & ánh đèn café ấm)*.
   - *Tương tác:* Lật nhẹ góc ảnh Polaroid để xem dòng ghi chú viết tay về những buổi chiều bình yên, không vội vã.
3. **Card 3 — "Sunlit 24/12 Wreath" (Nắng Ấm Ngày Sinh Nhật)**
   - *Ảnh:* `651724168_18003858983887784_8827701861742599097_n.jpg` *(Nụ cười hiền dưới nắng vàng bên vòng nguyệt quế Giáng sinh)*.
   - *Nội dung & Cảm xúc:* Nhắc về sự giao thoa kỳ diệu của ngày 24/12 — khi nắng ấm và nụ cười của Kim Ngân làm mùa đông trở nên thật dịu dàng.
4. **Card 4 — "Grand Winter Eve" (Dạ Tiệc Đêm Đông)**
   - *Ảnh:* `656227909_18095880305074441_9094351197113051020_n.jpg` *(Đầm đen trễ vai thanh lịch giữa hai cây thông phủ tuyết & nơ đỏ)*.
   - *Nội dung & Cảm xúc:* Tôn vinh nét kiêu sa, điềm đạm của nhân vật chính trong đêm sinh nhật 24/12.
5. **Card 5 — "Pastel Blooms & Heritage" (Những Điều Dễ Thương & Hy Vọng)**
   - *Ảnh:* `663276148_18188415862371079_5496716240964746835_n.jpg` *(Áo dài hồng pastel bên xe hoa hướng dương & hồng phấn)*.
   - *Tương tác:* Chạm nút nhỏ trên thiệp để thả hiệu ứng **cánh hoa & ánh sao pastel**, gửi gắm lời chúc một tuổi mới ngập tràn hoa thơm và niềm vui thuần khiết.
6. **Card 6 — "Floral Dreamscape" (Lời Nhắn Dịu Dàng Trước Giờ Thắp Sao)**
   - *Ảnh:* `651892772_18096182504512713_4868898724784786529_n.jpg` *(Đầm đen đính đá dưới vòm hoa khô & hoa hồng pastel)*.
   - *Tương tác:* Mở niêm phong sáp/nơ nhỏ để đọc lời nhắn chân thành nhất trước khi bước vào khoảnh khắc đỉnh cây.

### State 4 — Emotional Climax: Thắp Sáng Ngôi Sao 24/12 ("Under the 24/12 Wish Tree")
- **Điều kiện:** Khi cả 6 tấm thiệp đã được mở (hoặc khi Ngôi Sao Đỉnh Cây phát sáng rực rỡ mời gọi Kim Ngân chạm vào).
- **Khoảnh khắc cao trào:**
  1. Camera nâng mượt lên đỉnh cây thông 3D.
  2. **Ngôi Sao Đỉnh Cây** bừng sáng vàng champagne, lan tỏa ánh sáng xuống toàn bộ tán thông phủ tuyết và nơ nhung đỏ kèm mưa sao nhẹ.
  3. Mở ra **Tấm Thiệp Sinh Nhật Đặc Biệt Cuối Cùng** với bức ảnh biểu tượng:
     - *Ảnh:* `655065231_18112300498707432_2309257905924735571_n.jpg` *(Kim Ngân đứng trước cây thông phủ tuyết khổng lồ với nơ nhung đỏ và đèn vàng ấm)*.
     - *Nội dung:* Lời chúc sinh nhật 24/12 sâu lắng nhất + chữ ký người gửi.
     - *Tương tác:* Nút **"Nhắm mắt & Ước một điều ước 24/12 🎂✨"** — chạm vào để thả chùm ánh sao bay lên bầu trời đêm.
     - *Hành động kết:* **Ngắm lại cây thông**, **Xem lại từ đầu (Replay)** và **Chia sẻ**.

---

## 3. Navigation & 3D Ergonomics

- **OrbitControls:** Xoay ngang 360° mượt mà; giới hạn góc nghiêng dọc (`polarAngle`) và khoảng cách zoom (`minDistance`/`maxDistance`) để cây thông luôn cân đối trong khung hình.
- **Hỗ trợ tiếp cận:** Nút **Mở thiệp tiếp theo** và điều hướng bàn phím (`Tab` / `Enter` / `Esc`) giúp mở đủ 6 thiệp và Ngôi Sao mà không bắt buộc phải kéo xoay 3D.

---

## 4. Responsive Behavior

- **Mobile (Portrait — ưu tiên hàng đầu):** Cây thông đặt tâm hơi cao để chừa chỗ cho HUD dưới; vùng chạm (*hit proxy*) của 6 thiệp 3D đủ rộng cho ngón tay; thiệp giấy 2D chiếm ~90% chiều rộng, tối đa `84dvh`, ảnh giữ tỷ lệ đứng hài hòa và cuộn mượt nếu cần.
- **Desktop:** Khung cảnh đêm tuyết rộng mở quanh cây thông; thiệp 2D căn giữa với `max-width: 480px–520px`, đổ bóng giấy mềm mại.

---

## 5. Interaction Map

| Hành động | Phản hồi 3D & UI | Fallback / Lưu ý |
|---|---|---|
| Bấm **Mở cây thông sinh nhật** | Ẩn cover, thắp đèn cây thông, bật tuyết & nhạc hộp nhạc | Giữ tắt tiếng nếu trình duyệt chặn, cho phép bật qua nút loa |
| Kéo / Chụm trên cây 3D | Xoay 360° & zoom mượt quanh cây thông phủ tuyết | Có nút **Mở thiệp tiếp theo** thay thế thao tác xoay |
| Chạm 1 trong 6 thiệp treo | Camera glide tới thiệp, phát chime, mở thiệp giấy + ảnh Kim Ngân | Nếu `reduced-motion` bật, chuyển cảnh bằng fade nhẹ |
| Lật Polaroid / Mở niêm phong / Thả hoa | Hiện ghi chú viết tay hoặc bung hiệu ứng nhẹ | Luôn có nút bấm rõ ràng trên mobile, không phụ thuộc hover |
| Chạm **Ngôi Sao Đỉnh Cây** | Camera lên đỉnh cây, bừng sáng ngôi sao, mở thiệp *Under the 24/12 Wish Tree* | Có thể đóng thiệp để tiếp tục ngắm cây thông 3D |
| Bấm **Ước một điều ước 24/12** | Phóng chùm ánh sao lên trời đêm + thông điệp chúc mừng | Hoạt động trọn vẹn ngay cả khi giảm hiệu ứng |

---

## 6. Edge Cases & Fallbacks

- **Thiết bị yếu / WebGL hạn chế:** Giảm mật độ tuyết & tắt bloom nặng, giữ nguyên khả năng xoay cây và mở đủ 6 thiệp + Ngôi Sao.
- **Đang chờ đồng bộ ảnh từ `pkn_files`:** Hiển thị khung chờ thanh lịch mang màu kem/hồng phấn của Kim Ngân, tuyệt đối không để broken image.
- **Chữ tiếng Việt dài / màn hình nhỏ:** Thiệp 2D hỗ trợ cuộn mượt bên trong, không cắt mất dấu thanh điệu tiếng Việt.
- **Refresh giữa chừng:** Khởi động lại sạch sẽ tại State 1, không kẹt ở màn hình loading.
