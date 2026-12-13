# 11 — Asset Handoff Specification (Phan Kim Ngân • 24/12)

Tài liệu này quy định danh sách bàn giao toàn bộ tài nguyên (3D, texture, thiệp, sticker, 8 ảnh chính thức từ `@pkngn.25` và âm thanh) cho trải nghiệm **Sinh nhật 24/12 của Phan Kim Ngân** trên sân khấu **Cây thông Noel 3D phủ tuyết + Bộ thiệp treo trên cây**.

Xem thêm `docs/12_IMAGE_ASSET_INTAKE.md` để biết mapping chi tiết từng file ảnh từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\`, thông số tối ưu và nhịp cảm xúc.

---

## 1. Nguyên tắc bàn giao & Phạm vi nhân vật

- **Nhân vật duy nhất**: **Phan Kim Ngân (`@pkngn.25`, Sinh nhật 24/12)**.
- **Birthday-First**: Mọi asset đều phục vụ thông điệp chúc mừng sinh nhật Kim Ngân 24/12; cây thông phủ tuyết (snow-flocked pine), nơ nhung đỏ crimson và đèn dây vàng champagne là sân khấu lễ hội ấm áp.
- **Trạng thái ảnh thực tế**: 8 ảnh chân dung & kỷ niệm của Kim Ngân đã được tuyển chọn từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` (`RECEIVED` ở nguồn tải, chờ tối ưu & đưa vào thư mục dự án `public/assets/kim-ngan-2412/photos/`). Trong lúc chờ copy/convert vào repo, manifest có thể dùng fallback/sample tách biệt, tuyệt đối không hard-code đường dẫn tuyệt đối `C:\Users\...` vào code web.

---

## 2. Checklist bàn giao Asset (Asset Handoff Checklist)

### Nhóm A — 3D Snow-Flocked Tree, Velvet Bows & Ribbons
| Asset Key | Mô tả & Vai trò cho Kim Ngân 24/12 | Định dạng / Spec khuyến nghị | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| `tree3D` | Cây thông Noel 3D phủ tuyết trắng mịn trên đầu cành (`snow-flocked pine`) | `.glb` (Draco, <= 1.5MB) hoặc procedural Three.js/R3F mesh | Bắt buộc | `PROCEDURAL_OR_GLB` |
| `treeStarTopper` | Ngôi sao vàng champagne 3D trên đỉnh cây (emissive glow cho climax 24/12) | `.glb` hoặc procedural 3D star | Bắt buộc | `PROCEDURAL_OR_GLB` |
| `crimsonVelvetBows3D` | Bộ nơ nhung đỏ crimson đặc trưng gắn trên tán cây phủ tuyết | `.glb` hoặc procedural ribbon mesh (<= 300KB) | Cao | `PROCEDURAL_OR_GLB` |
| `ornaments3D` | Quả châu vàng champagne/ngọc trai, bánh sinh nhật 24/12 mini, hộp quà kem-hồng đào | `.glb` tối ưu (<= 400KB) hoặc procedural meshes | Cao | `PROCEDURAL` |
| `cardHangerRibbon` | Dây ruy-băng mảnh / kẹp gỗ nhỏ móc 6 tấm thiệp lên cành cây | Procedural mesh + texture | Cao | `PROCEDURAL` |

### Nhóm B — Snow, Starlight & Environment Textures
| Asset Key | Mô tả & Vai trò | Định dạng / Spec khuyến nghị | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| `snowParticleSprite` | Sprite bông tuyết mềm rơi chậm quanh cây | PNG/WebP alpha (64×64 hoặc 128×128px) | Cao | `PROCEDURAL_OR_SPRITE` |
| `starlightGlowSprite` | Sprite ánh sao / bokeh đèn dây vàng champagne (additive glow) | PNG/WebP radial glow (128×128px) | Cao | `PROCEDURAL_OR_SPRITE` |
| `groundSnowTex` | Nền tuyết mịn dưới gốc cây & hộp quà sinh nhật | WebP (512×512px) hoặc gradient shader | Tùy chọn | `SHADER_FALLBACK` |

### Nhóm C — Hanging Card Templates & Tactile Paper-Craft
| Asset Key | Mô tả & Vai trò | Định dạng / Spec khuyến nghị | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| `cardPaperTexture` | Texture vân giấy mỹ thuật màu kem ấm (`#FAF5EC`) cho mặt thiệp | WebP/PNG nhẹ (512×512px) hoặc CSS noise fallback | Nên có | `CSS_FALLBACK` |
| `cardFrameTemplates` | Khung thiệp Polaroid / thư tay bo mềm có dấu `24/12 • Phan Kim Ngân` | SVG/CSS component | Bắt buộc | `COMPONENT_READY` |
| `waxSealStamp` | Con dấu sáp màu đỏ berry / vàng champagne đóng góc thiệp (`24/12` hoặc `KN`) | SVG/PNG nền trong suốt (256×256px) | Tùy chọn | `SVG_FALLBACK` |

### Nhóm D — 8 Ảnh Chính Thức của Phan Kim Ngân (`@pkngn.25`) & Cute Stickers
| Asset Key | Vai trò trên Cây thông 24/12 | File nguồn đã chọn (`pkn_files/`) | Định dạng Delivery | Trạng thái |
|---|---|---|---|---|
| `kimNganHeroAvatar` | **Hero / Birthday Avatar Badge** (lời chào Sinh nhật 24/12) | `846087071_18197988874389933_3042435843782001203_n.jpg` | WebP (512×512px) | `RECEIVED_SOURCE` |
| `card01Photo` | **Card 1 — Blush & Golden Glow** (thiệp mở màn Birthday-first) | `674566054_18179985448389933_429598707316489471_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `card02Photo` | **Card 2 — Warm Café Afternoon** (góc café ấm áp) | `858088663_18199329370389933_5798875791374018547_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `card03Photo` | **Card 3 — Sunlit 24/12 Wreath** (nắng mùa đông & vòng nguyệt quế) | `651724168_18003858983887784_8827701861742599097_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `card04Photo` | **Card 4 — Grand Winter Eve** (đầm đen thanh lịch bên cây thông tuyết) | `656227909_18095880305074441_9094351197113051020_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `card05Photo` | **Card 5 — Pastel Blooms & Heritage** (áo dài hồng pastel & xe hoa) | `663276148_18188415862371079_5496716240964746835_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `card06Photo` | **Card 6 — Floral Dreamscape** (vườn hoa khô & hồng pastel lãng mạn) | `651892772_18096182504512713_4868898724784786529_n.jpg` | WebP Modal + 512px 3D Tex | `RECEIVED_SOURCE` |
| `climaxStarPhoto` | **Star Climax — Under the 24/12 Wish Tree** (cao trào ngôi sao đỉnh cây) | `655065231_18112300498707432_2309257905924735571_n.jpg` | WebP (1200–1400px) | `RECEIVED_SOURCE` |
| `kawaiiStickers` | Sticker tinh tế: bánh sinh nhật 24/12, nơ đỏ, hướng dương, hồng pastel, tách café | SVG/PNG nền trong suốt (512×512px) | SVG/PNG | `SVG_OR_SAMPLE` |
| `senderSignature` | Chữ ký tay người gửi tặng Kim Ngân (tùy chọn) | PNG/SVG nền trong suốt | PNG/SVG | `OPTIONAL_PENDING` |

### Nhóm E — Warm Music & SFX (Âm thanh cảm xúc)
| Asset Key | Mô tả & Vai trò | Định dạng / Spec khuyến nghị | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| `bgmCozy2412` | Nhạc nền dịu dàng (music box / acoustic piano ấm áp), loop mượt | MP3/OGG/WebM (<= 1.5MB, 128kbps) | Cao | `PENDING_AUDIO` |
| `sfxCardTap` | Tiếng chuông pha lê / lấp lánh nhẹ khi chạm thiệp trên cây | MP3/OGG (<= 80KB) | Nên có | `OPTIONAL_AUDIO` |
| `sfxCardOpen` | Tiếng mở giấy / lật thiệp êm ái | MP3/OGG (<= 80KB) | Nên có | `OPTIONAL_AUDIO` |
| `sfxStarClimax` | Tiếng chùm sao vang nhẹ khi thắp sáng ngôi sao 24/12 | MP3/OGG (<= 150KB) | Cao | `OPTIONAL_AUDIO` |

*Lưu ý*: Tôn trọng autoplay policy — chỉ phát nhạc sau tương tác đầu tiên của Kim Ngân và luôn có nút bật/tắt loa dễ thấy.

### Nhóm F — Share Preview
| Asset Key | Mô tả & Vai trò | Định dạng / Spec khuyến nghị | Ưu tiên | Trạng thái |
|---|---|---|---|---|
| `sharePreview` | Ảnh thumbnail OG khi gửi link chúc mừng sinh nhật Kim Ngân | PNG/JPEG/WebP (1200×630px) | Nên có | `GENERATE_AFTER_ASSETS` |

---

## 3. Vòng đời Asset & Quy trình đưa ảnh vào Repo

Vòng đời: `RECEIVED_SOURCE` → `REVIEWED` → `INTEGRATED` → `OPTIMIZED` → `QA_PASSED`

1. **Sao chép & Đổi tên chuẩn**: Copy 8 file từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` vào `public/assets/kim-ngan-2412/photos/` theo tên chuẩn ở `12_IMAGE_ASSET_INTAKE.md` (giữ nguyên file gốc ở nguồn).
2. **Tạo bản tối ưu 2 lớp**: Xuất bản WebP sắc nét cho Modal (`deliveryPath`) và bản 512px nhẹ cho bề mặt thiệp 3D (`texturePath`).
3. **Accessibility**: Gắn `alt` text tiếng Việt ấm áp, mô tả đúng từng khoảnh khắc của Kim Ngân; chi tiết trang trí đặt `alt=""`.
4. **Nghiệm thu**: Chỉ chuyển trạng thái tổng sang `VISUAL_READY` khi cả 8 ảnh hiển thị đúng khung, đúng focal point trên mobile/desktop và không tụt FPS.

---

## 4. Danh sách chặn phát hành (Do Not Ship)

- Hard-code đường dẫn máy cá nhân (`C:\Users\CNTT-TUANNT3\Downloads\...`) trong code hoặc JSON public.
- Broken image URL, khung ảnh trống hoặc chữ placeholder thô trên bản public.
- Crop mất mặt hoặc đỉnh đầu Kim Ngân do dây ruy-băng/kẹp gỗ che phía trên thiệp.
- Asset 3D/texture quá nặng khiến FPS trên điện thoại bị giật.
