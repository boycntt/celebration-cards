# 09 — Assumptions, Decisions & Open Items

## 1. Confirmed product & architectural decisions (Locked)

1. **Single Character Only — Phan Kim Ngân (`@pkngn.25`, 24/12):**
   - Toàn bộ trải nghiệm, dữ liệu và giao diện được thiết kế **độc quyền cho một nhân vật duy nhất: Phan Kim Ngân** (`@pkngn.25`), nhân dịp **Sinh nhật 24/12**.
   - Loại bỏ hoàn toàn khái niệm đa người nhận, template dùng chung hoặc form nhập tên người khác.
2. **Birthday-First Priority on the 3D Christmas Tree Stage:**
   - **Ưu tiên #1 là Sinh nhật Kim Ngân (24/12)**: Tiêu đề mở màn, Hero Avatar và mạch lời chúc đặt ngày sinh nhật Kim Ngân ở vị trí trung tâm.
   - **Cây thông Noel 3D phủ tuyết (snow-flocked pine, nơ nhung đỏ crimson, đèn fairy lights vàng ấm) & Bộ 6 thiệp treo trên cây** đóng vai trò là sân khấu kỷ niệm đêm 24/12 lung linh, ấm áp.
3. **Persona Aesthetic & Palette ("Nàng thơ" Dễ thương chạm tới cảm xúc):**
   - Dựa trên phân tích IG `@pkngn.25`: phong cách dịu dàng, tinh tế, lãng mạn ("nàng thơ" hiện đại), yêu thích quán cà phê ấm áp, hoa tươi, nét đẹp di sản và không khí tháng 12.
   - Bảng màu chủ đạo: **cream/ivory, blush-pink, champagne-gold, classic-black**, điểm xuyết sắc lễ hội **crimson velvet (nơ nhung đỏ) & snow-flocked pine green**.
   - Khoảnh khắc cao trào cảm xúc diễn ra khi thắp sáng **Ngôi sao đỉnh cây** và mở **Star Climax Memory** ("Under the 24/12 Wish Tree").
4. **Curated 8-Photo Mapping (`pkn_files`):**
   - Khóa cứng bộ **8 ảnh đã tuyển chọn** từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` cho 8 slot trải nghiệm:
     - **Hero Avatar Badge:** `846087071_18197988874389933_3042435843782001203_n.jpg`
     - **Card 1 ("Blush & Golden Glow"):** `674566054_18179985448389933_429598707316489471_n.jpg`
     - **Card 2 ("Warm Café Afternoon"):** `858088663_18199329370389933_5798875791374018547_n.jpg`
     - **Card 3 ("Sunlit 24/12 Wreath"):** `651724168_18003858983887784_8827701861742599097_n.jpg`
     - **Card 4 ("Grand Winter Eve"):** `656227909_18095880305074441_9094351197113051020_n.jpg`
     - **Card 5 ("Pastel Blooms & Heritage"):** `663276148_18188415862371079_5496716240964746835_n.jpg`
     - **Card 6 ("Floral Dreamscape"):** `651892772_18096182504512713_4868898724784786529_n.jpg`
     - **Star Climax Memory ("Under the 24/12 Wish Tree"):** `655065231_18112300498707432_2309257905924735571_n.jpg`
5. **Card-on-Tree UX Flow:**
   - Mở Hero Sinh nhật Kim Ngân -> xoay/phóng to cây thông 3D phủ tuyết -> chạm/click vào 1 trong 6 thiệp treo phát sáng -> camera focus mượt tới thiệp -> mở thiệp tactile paper-craft đọc lời chúc & xem ảnh -> thắp sáng Ngôi sao đỉnh cây cho lời chúc kết.
6. **Base Preservation & File Encoding Standard:**
   - Mở rộng sạch sẽ trên repository hiện có; không tự ý thêm backend, database hay hệ thống tài khoản.
   - Mọi file mã nguồn, cấu hình và tài liệu `.md` được tạo mới hoặc chỉnh sửa phải lưu ở chuẩn **UTF-8 with BOM (`EF BB BF`)**.

## 2. Assumptions used for the implementation brief

- **Thiết bị mục tiêu:** Kim Ngân có thể mở thiệp trực tiếp trên điện thoại (mobile touch ưu tiên cao) hoặc trên máy tính/laptop (desktop).
- **Ngôn ngữ:** Toàn bộ giao diện, lời chúc và chỉ dẫn tương tác mặc định bằng **tiếng Việt có dấu** chuẩn xác.
- **Audio opt-in:** Nhạc nền dịu nhẹ và âm thanh tương tác (tiếng chuông, lật thiệp) chỉ phát sau thao tác chủ động của người dùng để tuân thủ chính sách autoplay của trình duyệt.
- **Triển khai tĩnh / Client-side:** Trải nghiệm chạy thuần phía client (SPA/Static web), mọi nội dung thiệp và đường dẫn 8 ảnh của Kim Ngân được nạp từ cấu hình/JSON nội bộ sạch sẽ.

## 3. Must not assume (Guardrails)

- **Không suy diễn đời tư chưa xác nhận:** Dù đã có thông tin công khai trên IG `@pkngn.25` (highlight `22🎀`, gu thẩm mỹ, 8 ảnh), không tự bịa tuổi hiện tại, biệt danh riêng tư, mối quan hệ cụ thể giữa người gửi và Kim Ngân nếu chưa được người gửi chốt.
- **Không tự viết lời chúc quá mức riêng tư/romantic** nếu chưa có chỉ dẫn; ưu tiên văn phong ấm áp, chân thành, tinh tế đúng chất "nàng thơ".
- **Bảo toàn file gốc:** Khi staging 8 ảnh từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\`, chỉ copy & tối ưu sang thư mục dự án, không sửa/xóa ảnh gốc trong `Downloads`.
- **Không bỏ qua fallback:** Dù trọng tâm là 3D WebGL, luôn có chế độ giảm chuyển động (`prefers-reduced-motion`) và fallback 2D/CSS an toàn nếu thiết bị không chạy được WebGL.

## 4. Remaining items to confirm before final publish

8 ảnh chính của Kim Ngân đã được tuyển chọn xong; các mục cần chốt thêm trước khi gửi link chính thức:
- [ ] Duyệt/tinh chỉnh lời chúc tiếng Việt trên 6 thiệp treo và lời chúc cao trào tại Ngôi sao đỉnh cây.
- [ ] Tên/chữ ký người gửi hiển thị ở thiệp kết.
- [ ] File nhạc nền (BGM) / hiệu ứng âm thanh (SFX) bản quyền sạch hoặc chốt nhạc mặc định.
- [ ] Xác nhận mức độ chia sẻ URL (public / unlisted) trước khi gửi cho Kim Ngân.

## 5. Decision log

| Date | Decision | Reason | Impact |
|---|---|---|---|
| 2026-12-13 | Khóa phạm vi một nhân vật duy nhất: **Phan Kim Ngân (`@pkngn.25`, 24/12)** | Trải nghiệm cá nhân hóa sâu sắc, loại bỏ độ phức tạp đa người nhận | Toàn bộ copy, data schema (06), QA (07), assets (11, 12) |
| 2026-12-13 | Đặt **Sinh nhật 24/12 là ưu tiên #1** trên sân khấu **Cây thông Noel 3D phủ tuyết + nơ nhung đỏ & 6 thiệp treo** | Đúng trọng tâm mừng sinh nhật Kim Ngân trong không khí đêm 24/12 | Hero UI, storyboard (03), 3D scene (05), QA gate (07) |
| 2026-12-13 | Áp dụng gu thẩm mỹ **"nàng thơ"** và khóa **8 ảnh `pkn_files`** (Hero + 6 Cards + Star Climax) | Bám sát cá tính & hình ảnh thật từ IG `@pkngn.25` (#15) | Palette (02), schema (06), staging workflow (08), intake (12) |
| 2026-12-13 | Bắt buộc lưu mọi file `.md`/code ở chuẩn **UTF-8 with BOM (`EF BB BF`)** | Chống lỗi vỡ font tiếng Việt có dấu trên Windows/Visual Studio/tools | Quy trình build & nghiệm thu toàn bộ pack (07, 08) |
