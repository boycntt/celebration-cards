# 08 — AI Agent Execution & Review Workflow

## 1. Agent roles

Nếu môi trường hỗ trợ multi-agent, phân công theo các vai trò dưới đây. Nếu chạy đơn tác nhân, agent phải thực hiện tuần tự từng vai trò một cách độc lập và lưu báo cáo kiểm chứng tương ứng.

### Agent A — Repository Auditor
- Đọc toàn bộ pack tài liệu (01–12) và hướng dẫn trong repo (`AGENTS.md`, `README`, config).
- Kiểm tra cấu trúc source hiện có, xác định stack (Three.js / React Three Fiber / WebGL / CSS3D) và các component tái sử dụng được.
- Xác minh đường dẫn asset trong repo và kiểm tra sự sẵn sàng của **8 ảnh `pkn_files`** tại `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\`.
- Ghi nhận baseline checks (build, lint, typecheck, test) trước khi sửa code; không sửa code trong lượt audit đầu.

### Agent B — Product/UX & 3D Experience Critic
- Đánh giá **ưu tiên #1: Sinh nhật Phan Kim Ngân (`@pkngn.25`, 24/12)** trên sân khấu **Cây thông Noel 3D phủ tuyết (nơ nhung đỏ crimson, đèn vàng ấm) & bộ 6 thiệp treo trên cây**.
- Kiểm tra tính nhất quán với gu thẩm mỹ "nàng thơ" của Kim Ngân (cream/ivory, blush-pink, champagne-gold, classic-black + crimson & pine green).
- Rà soát hành trình 8 điểm chạm: Hero Avatar -> 6 Hanging Cards -> Star Climax Memory ("Under the 24/12 Wish Tree"), đảm bảo thao tác mượt trên mobile.

### Agent C — Frontend & 3D Implementer
- Triển khai **Birthday-first Hero Header** (kèm Hero Avatar), **Cây thông Noel 3D phủ tuyết + nơ nhung đỏ**, **6 thiệp treo trên cây**, camera focus, hiệu ứng tuyết/ánh sao, micro-interactions và âm thanh theo đúng style repo.
- Thực hiện **staging & tối ưu 8 ảnh `pkn_files`** vào thư mục asset của repo (`kim-ngan-2412/`) và ánh xạ chính xác vào config/schema của Kim Ngân.
- Xây dựng fallback (Reduced Motion, WebGL fallback, safe image fallback).
- Viết/cập nhật test phù hợp và đảm bảo chuẩn **UTF-8 with BOM (`EF BB BF`)**.

### Agent D — Independent QA/Critic
- Đọc `07_QA_ACCEPTANCE.md` và tự chạy kiểm thử độc lập (không chỉ tin báo cáo của Implementer).
- Kiểm tra FPS/hiệu năng 3D, camera transition, responsive matrix, accessibility, privacy, ưu tiên Birthday-first và độ chính xác của **8 ảnh `pkn_files`**.
- Phân loại bug theo mức Critical / High / Medium / Low.

### Agent E — Final Reviewer
- Đối chiếu git diff thực tế với phạm vi yêu cầu.
- Xác nhận 100% tiêu chí P0 pass, không có lỗi font tiếng Việt, không còn sót template đa người nhận.
- Kiểm tra UTF-8 with BOM và kết quả build/test sau lần sửa cuối cùng, đưa ra quyết định Go / No-Go.

## 2. Execution phases

### Phase 0 — Read and inspect
- Đọc đầy đủ 12 file trong pack và tài liệu gốc của repo.
- Kiểm tra `git status` và nhánh làm việc; tuyệt đối không sửa trực tiếp trên `main`/`production` nếu repo có nhánh riêng.

### Phase 1 — Audit & Asset Staging Prep
- Tạo `BASE_AUDIT.md`: ghi rõ stack, dependencies, asset pipeline, lệnh build/test và kết quả baseline.
- Tạo `ASSET_INVENTORY.md` bám sát `docs/12_IMAGE_ASSET_INTAKE.md`, liệt kê **8 ảnh `pkn_files` đã tuyển chọn**:
  1. Hero Avatar: `846087071_18197988874389933_3042435843782001203_n.jpg`
  2. Card 1 ("Blush & Golden Glow"): `674566054_18179985448389933_429598707316489471_n.jpg`
  3. Card 2 ("Warm Café Afternoon"): `858088663_18199329370389933_5798875791374018547_n.jpg`
  4. Card 3 ("Sunlit 24/12 Wreath"): `651724168_18003858983887784_8827701861742599097_n.jpg`
  5. Card 4 ("Grand Winter Eve"): `656227909_18095880305074441_9094351197113051020_n.jpg`
  6. Card 5 ("Pastel Blooms & Heritage"): `663276148_18188415862371079_5496716240964746835_n.jpg`
  7. Card 6 ("Floral Dreamscape"): `651892772_18096182504512713_4868898724784786529_n.jpg`
  8. Star Climax Memory ("Under the 24/12 Wish Tree"): `655065231_18112300498707432_2309257905924735571_n.jpg`
- Copy và tối ưu (resize/nén nếu cần) 8 ảnh trên từ `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\` vào thư mục asset của dự án theo quy ước ở `11_ASSET_HANDOFF.md` & `12_IMAGE_ASSET_INTAKE.md` (không sửa file gốc trong `Downloads`).

### Phase 2 — Implementation plan
Tạo `IMPLEMENTATION_PLAN.md` gồm:
- Kiến trúc **Birthday-first Hero** + **Scene 3D Cây thông Noel phủ tuyết** (nơ nhung đỏ crimson, fairy lights vàng ấm, tuyết rơi, ngôi sao đỉnh cây).
- Cấu trúc dữ liệu & tọa độ gắn **6 thiệp treo trên cây** cho **Phan Kim Ngân (`@pkngn.25`, 24/12)**, liên kết đủ 8 ảnh đã staging.
- Cơ chế camera orbit/focus, mở/đóng thiệp tactile paper-craft, audio toggle và fallback.
- Danh sách file dự kiến tạo/sửa, rủi ro hiệu năng và test plan.

### Phase 3 — Build in small increments
Triển khai theo từng bước nhỏ và kiểm tra build/render sau mỗi bước:
1. **Bước 1 — Birthday-First Hero & Scene 3D Cây thông phủ tuyết:** Dựng header chúc mừng sinh nhật Kim Ngân 24/12 kèm Hero Avatar, cây thông 3D phủ tuyết, nơ nhung đỏ, đèn fairy lights vàng ấm, nền trời đêm, tuyết rơi và camera orbit an toàn.
2. **Bước 2 — Bộ 6 thiệp treo trên cây & Camera Focus:** Gắn 6 thiệp/ornament lên tán cây với hiệu ứng đung đưa + phát sáng champagne-gold/blush-pink; cài đặt raycasting/tap và camera focus mượt khi chọn từng thiệp.
3. **Bước 3 — Nội dung Kim Ngân 24/12, 8 ảnh & Cao trào Ngôi sao:** Nạp config 6 thiệp + 8 ảnh đã staging, hoàn thiện giao diện thiệp paper-craft dễ thương, micro-interactions, nút bật/tắt nhạc (BGM/SFX) và khoảnh khắc thắp sáng ngôi sao đỉnh cây mở **Star Climax Memory**.
4. **Bước 4 — Polish, Fallback & Tests:** Tối ưu FPS (desktop 60fps, mobile ≥ 30fps), thêm hỗ trợ bàn phím/`prefers-reduced-motion`/WebGL fallback, hoàn thiện responsive mobile & desktop, và chạy bộ test.

### Phase 4 — Review & Verify
- UX Critic rà soát ưu tiên Birthday-first, gu thẩm mỹ "nàng thơ" và mạch cảm xúc cho Kim Ngân 24/12.
- QA chạy kiểm thử độc lập theo `07_QA_ACCEPTANCE.md` (bao gồm kiểm tra 8 ảnh, responsive matrix, console và FPS).
- Tạo `REVIEW_REPORT.md` và `QA_REPORT.md`.

### Phase 5 — Fix and release
- Sửa triệt để toàn bộ lỗi Critical và High (và Medium nằm trong scope).
- Chạy lại toàn bộ build, lint, typecheck, test và kiểm tra UTF-8 with BOM (`EF BB BF`) trên các file đã tạo/sửa.
- Tạo `IMPLEMENTATION_REPORT.md` kèm bằng chứng thực thi thật và trạng thái `VISUAL_READY`.

## 3. Severity definitions

- **Critical:** Trải nghiệm không mở được, cây thông 3D/thiệp treo crash hoặc trắng trang, không đọc được lời chúc sinh nhật Kim Ngân, lộ dữ liệu riêng tư, hoặc làm hỏng chức năng base.
- **High:** Sinh nhật Kim Ngân không phải trọng tâm (bị Noel lấn át), camera focus lỗi/che khuất thiệp, không chạm mở được thiệp trên mobile, thiếu/vỡ ảnh trong 8 ảnh `pkn_files`, lỗi font tiếng Việt, hoặc tụt FPS nghiêm trọng.
- **Medium:** Hiệu ứng tuyết/ánh sáng/animation chưa mượt ở một số viewport nhưng vẫn đọc và tương tác được toàn bộ 6 thiệp + Star Climax.
- **Low:** Tinh chỉnh nhỏ về spacing, màu sắc, tốc độ đung đưa hoặc chi tiết trang trí phụ.

Không phát hành khi còn bất kỳ lỗi **Critical** hoặc **High** nào.

## 4. Rules for autonomous execution

- Chỉ phục vụ **duy nhất một nhân vật: Phan Kim Ngân (`@pkngn.25`, 24/12)** với **Sinh nhật là ưu tiên #1**; không thêm tính năng tạo thiệp đa người nhận, đăng nhập hay backend ngoài yêu cầu.
- Không tự bịa dữ liệu đời tư chi tiết (tuổi chính xác, mối quan hệ riêng tư chưa xác nhận); giữ lời chúc ấm áp, tinh tế đúng chất "nàng thơ" và cấu hình qua data file.
- Khi thao tác với `c:\Users\CNTT-TUANNT3\Downloads\pkn_files\`, chỉ đọc/copy sang thư mục asset của repo, tuyệt đối không xóa hoặc sửa file gốc của người dùng.
- Luôn kiểm tra biên dịch thành công (exit code `0`) và kiểm tra 3 byte đầu `EF BB BF` (UTF-8 with BOM) trước khi kết luận hoàn thành.
- Không báo cáo đã test nếu chưa trực tiếp chạy lệnh và quan sát kết quả.

## 5. Required artifacts from Agent

- `BASE_AUDIT.md`
- `IMPLEMENTATION_PLAN.md`
- Code changes & staged 8 photos (đã build & test pass)
- `ASSET_INVENTORY.md`
- `REVIEW_REPORT.md`
- `QA_REPORT.md`
- `IMPLEMENTATION_REPORT.md`
