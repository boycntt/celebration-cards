# 12 — Image Asset Intake & Emotional Curation (Phan Kim Ngân • 24/12)

Tài liệu này khóa quy trình tiếp nhận, đặt tên, chuẩn hóa tỷ lệ và ánh xạ **8 bức ảnh chính thức của Phan Kim Ngân (`@pkngn.25`)** từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` lên **Cây thông Noel 3D phủ tuyết + 6 Thiệp treo + Ngôi sao Climax 24/12**.

---

## 1. Mục tiêu & Ngữ cảnh hiển thị

- **Priority #1 — Sinh nhật Kim Ngân (24/12)**: Toàn bộ ảnh được tuyển chọn để tôn vinh vẻ dịu dàng, khí chất "nàng thơ" và những khoảnh khắc đẹp nhất của **Phan Kim Ngân** trong ngày sinh nhật 24/12.
- **Hai ngữ cảnh hiển thị trong ứng dụng**:
  1. **Trên cây thông 3D (`texturePath`)**: Hiển thị trên mặt trước của 6 tấm thiệp treo xen kẽ nơ nhung đỏ và đèn dây vàng (texture nhẹ 512px, không gian màu sRGB).
  2. **Khi mở thiệp chi tiết (`deliveryPath`)**: Hiển thị sắc nét trong khung thiệp giấy/Polaroid kèm lời chúc sinh nhật, tem sáp `24/12` và sticker tinh tế.

---

## 2. Cấu trúc thư mục & Quy ước đặt tên trong Repo

Không dùng trực tiếp đường dẫn `C:\Users\...` trong app. Copy và chuẩn hóa 8 file vào `public/assets/kim-ngan-2412/photos/` (lowercase, không dấu, kebab-case):

- `kn-hero-avatar.webp` ← `846087071_18197988874389933_3042435843782001203_n.jpg`
- `kn-card-01-blush-golden-glow.webp` ← `674566054_18179985448389933_429598707316489471_n.jpg`
- `kn-card-02-warm-cafe-afternoon.webp` ← `858088663_18199329370389933_5798875791374018547_n.jpg`
- `kn-card-03-sunlit-2412-wreath.webp` ← `651724168_18003858983887784_8827701861742599097_n.jpg`
- `kn-card-04-grand-winter-eve.webp` ← `656227909_18095880305074441_9094351197113051020_n.jpg`
- `kn-card-05-pastel-blooms-heritage.webp` ← `663276148_18188415862371079_5496716240964746835_n.jpg`
- `kn-card-06-floral-dreamscape.webp` ← `651892772_18096182504512713_4868898724784786529_n.jpg`
- `kn-climax-star-wish-tree.webp` ← `655065231_18112300498707432_2309257905924735571_n.jpg`

*(Nếu cần giữ bản texture riêng cho mặt thiệp 3D, đặt hậu tố `-tex.webp`, ví dụ `kn-card-01-blush-golden-glow-tex.webp`).*

---

## 3. Bảng Ánh Xạ 8 Ảnh Chính Thức & Thông Số Kỹ Thuật

| ID | Asset Key | Vai trò & Chủ đề cảm xúc | File nguồn (`c:\Users\CNTT-TUANNT3\Downloads\pkn_files\`) | Tỷ lệ / Hướng | Delivery Spec | Trạng thái Intake |
|---|---|---|---|---|---|---|
| `IMG-01` | `kimNganHeroAvatar` | **Hero / Birthday Avatar Badge** — Chân dung cận dịu dàng, nụ cười nhẹ mở màn lời chúc 24/12 | `846087071_18197988874389933_3042435843782001203_n.jpg` | `1:1` (tròn/bo góc) | 512×512px WebP | `RECEIVED_SOURCE` |
| `IMG-02` | `card01Photo` | **Card 1 — "Blush & Golden Glow"** — Áo hồng đào organza, ánh đèn vàng ấm, mở đầu không khí sinh nhật rạng rỡ | `674566054_18179985448389933_429598707316489471_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-03` | `card02Photo` | **Card 2 — "Warm Café Afternoon"** — Váy kem bên khung cửa gỗ & đèn café cổ điển, ấm áp bình yên | `858088663_18199329370389933_5798875791374018547_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-04` | `card03Photo` | **Card 3 — "Sunlit 24/12 Wreath"** — Nắng vàng mùa đông bên vòng nguyệt quế & ruy-băng đỏ, nối sinh nhật với đêm 24/12 | `651724168_18003858983887784_8827701861742599097_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-05` | `card04Photo` | **Card 4 — "Grand Winter Eve"** — Đầm đen trễ vai thanh lịch cạnh cửa xoay vàng & cây thông tuyết nơ đỏ | `656227909_18095880305074441_9094351197113051020_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-06` | `card05Photo` | **Card 5 — "Pastel Blooms & Heritage"** — Áo dài hồng pastel bên xe hoa hướng dương & hồng phấn, rạng rỡ tuổi mới | `663276148_18188415862371079_5496716240964746835_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-07` | `card06Photo` | **Card 6 — "Floral Dreamscape"** — Đầm đen đính đá dịu dàng dưới trần hoa khô & hồng pastel lãng mạn | `651892772_18096182504512713_4868898724784786529_n.jpg` | `4:5` (dọc) | 1024px Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `IMG-08` | `climaxStarPhoto` | **Star Climax — "Under the 24/12 Wish Tree"** — Đứng trước cây thông phủ tuyết khổng lồ với nơ nhung đỏ & đèn vàng ấm | `655065231_18112300498707432_2309257905924735571_n.jpg` | `4:5` hoặc `3:4` | 1200–1400px WebP | `RECEIVED_SOURCE` |

*(Ngoài 8 ảnh chính trên, `IMG-09` là bộ `kawaiiStickers` SVG/PNG nền trong suốt và `IMG-10` là `sharePreview` 1200×630px tạo sau khi dựng xong cây thông 3D).*

---

## 4. Tuyển chọn cảm xúc & Quy tắc Crop (Emotional Curation & Focal Point)

Hành trình 6 tấm thiệp + Ngôi sao đỉnh cây được sắp theo nhịp cảm xúc tăng dần cho ngày **Sinh nhật 24/12**:

1. **Mở đầu rạng rỡ & ấm áp (Card 1 – Card 2)**: `Blush & Golden Glow` → `Warm Café Afternoon` — đưa Kim Ngân vào không gian sinh nhật dịu dàng, gần gũi với ánh đèn vàng và sắc kem/hồng đào.
2. **Giao thoa Sinh nhật & Đêm 24/12 (Card 3 – Card 4)**: `Sunlit 24/12 Wreath` → `Grand Winter Eve` — chuyển dần sang không khí tháng 12 sang trọng, cây thông tuyết và nơ đỏ.
3. **Hoa, Ước mơ & Thơ mộng (Card 5 – Card 6)**: `Pastel Blooms & Heritage` → `Floral Dreamscape` — gửi gắm lời chúc tuổi mới rực rỡ như hoa hướng dương và dịu dàng như hoa hồng pastel.
4. **Cao trào Ngôi sao 24/12 (Star Climax)**: `Under the 24/12 Wish Tree` — bức ảnh phản chiếu trực tiếp chính **Cây thông Noel phủ tuyết nơ nhung đỏ** của trải nghiệm 3D, khép lại bằng lời chúc sinh nhật sâu sắc nhất.

### Quy tắc khung hình & Focal Point
- Tất cả ảnh dọc (`4:5` / `3:4`) đặt `object-position` / `focalPoint` mặc định quanh `50% 30%`–`50% 35%` để không bị mất phần đầu khi kẹp ruy-băng ở cạnh trên của thiệp Polaroid.
- Không upscale ảnh gốc nếu kích thước gốc nhỏ hơn mức khuyến nghị; giữ viền giấy Polaroid rộng hơn một chút để ảnh vẫn sắc nét và giàu chất thủ công.

---

## 5. Pipeline tích hợp & Manifest Format

### Quy trình xử lý
1. Copy 8 file từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` sang `public/assets/kim-ngan-2412/photos/` theo đúng bảng đặt tên ở Mục 2.
2. Chuyển đổi/nén sang `.webp` chất lượng cao (~85%) cho Modal và tạo bản `512px` cho texture 3D.
3. Điền đầy đủ vào manifest/config (khớp `06_CONTENT_AND_DATA_SCHEMA.md`).
4. Kiểm tra thực tế từng thiệp trên cây 3D (orbit, tap, camera focus, modal, climax star) trên cả mobile và desktop.

### Schema Manifest chuẩn
| Field | Ý nghĩa |
|---|---|
| `assetId` | `IMG-01`..`IMG-10` |
| `assetKey` | Key trong config (`kimNganHeroAvatar`, `card01Photo`, ..., `climaxStarPhoto`) |
| `cardId` | ID thiệp tương ứng trên cây (`card-01`..`card-06`, `star-climax`) |
| `sourceFileName` | Tên file gốc trong `pkn_files/` |
| `deliveryPath` | Đường dẫn public dùng cho Modal (`assets/kim-ngan-2412/photos/...`) |
| `texturePath` | Đường dẫn ảnh nhẹ dùng cho mặt thiệp 3D trên cây |
| `status` | `RECEIVED_SOURCE` → `REVIEWED` → `INTEGRATED` → `OPTIMIZED` → `QA_PASSED` |
| `aspectRatio` | Tỷ lệ mục tiêu (`1:1`, `4:5`, `3:4`) |
| `focalPoint` | Tọa độ giữ nét khi crop (mặc định `50% 32%`) |
| `altText` | Mô tả truy cập tiếng Việt tự nhiên cho Kim Ngân |

---

## 6. Trạng thái bàn giao (Delivery Status Gates)

- `RECEIVED_SOURCE`: 8 ảnh của `@pkngn.25` đã được chọn và xác định trong `pkn_files/`, chưa copy/tối ưu vào repo.
- `TECHNICALLY_COMPLETE`: Cây thông 3D phủ tuyết, nơ nhung đỏ, camera focus, 6 thiệp treo và hiệu ứng sao/tuyết đã chạy mượt.
- `VISUAL_READY`: Toàn bộ 8 ảnh đã được copy vào `public/assets/kim-ngan-2412/photos/`, tối ưu 2 lớp (Modal + 3D Texture) và vượt qua QA trên mobile & desktop.
