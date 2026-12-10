# 08 — AI Agent Execution & Review Workflow

## 1. Agent roles

Nếu môi trường hỗ trợ multi-agent, chia vai trò. Nếu không, coding agent phải thực hiện từng vai trò độc lập và lưu kết quả review thành file.

### Agent A — Repository Auditor
- Đọc source và hướng dẫn trong repo.
- Vẽ luồng hiện tại.
- Xác định component có thể tái sử dụng.
- Ghi baseline checks.
- Không sửa code trong lượt audit đầu.

### Agent B — Product/UX Critic
- Đánh giá Birthday hierarchy.
- Phản biện storyboard, số bước và thao tác.
- Tìm điểm gây nhầm lẫn cho người nhận.
- Không đề nghị thêm tính năng ngoài scope nếu không giải quyết vấn đề rõ ràng.

### Agent C — Frontend Implementer
- Triển khai theo code style hiện có.
- Tách content/config khỏi presentation.
- Bảo toàn base.
- Cập nhật hoặc bổ sung test phù hợp.

### Agent D — Independent QA/Critic
- Đọc PRD và acceptance criteria.
- Kiểm thử chức năng, responsive, accessibility và privacy.
- Không chỉ chấp nhận báo cáo của implementer; cần tự kiểm tra source và chạy lệnh.
- Ghi bug theo mức Critical/High/Medium/Low.

### Agent E — Final Reviewer
- Đối chiếu thay đổi thực tế với scope.
- Xác nhận P0 pass.
- Kiểm tra không có Noel-first regression.
- Đưa ra Go/No-Go.

## 2. Execution phases

### Phase 0 — Read and inspect
- Đọc toàn bộ tài liệu trong pack.
- Đọc project instruction files như `AGENTS.md`, `README`, contribution guide.
- Kiểm tra git status và không ghi đè thay đổi có sẵn.

### Phase 1 — Audit
- Tạo `BASE_AUDIT.md`.
- Xác minh stack, luồng, assets, test commands.
- Xác định quy ước asset folder và cách import ảnh.
- Tạo `ASSET_INVENTORY.md` theo `docs/12_IMAGE_ASSET_INTAKE.md`; đánh dấu ảnh là `PENDING_USER_UPLOAD`.
- Được sử dụng ảnh mẫu/demo có quyền sử dụng hoặc minh họa nhân vật nữ hư cấu; phải đánh dấu SAMPLE/DEMO và cấu hình để thay thế dễ dàng.
- Chạy baseline.
- Xác định điểm tích hợp ít xâm lấn nhất.

### Phase 2 — Implementation plan
Tạo `IMPLEMENTATION_PLAN.md` gồm:
- Mục tiêu và scope.
- File dự kiến tạo/sửa.
- Thành phần tái sử dụng.
- Rủi ro và phụ thuộc.
- Test plan.
- Các mục không thực hiện và lý do.

Nếu phát hiện xung đột với base, ưu tiên tương thích base; ghi rõ quyết định. Không đổi framework chỉ vì sở thích cá nhân.

### Phase 3 — Build in small increments
- Implement Birthday hero trước.
- Implement birthday message và personal section.
- Add Christmas accents sau khi birthday experience hoàn chỉnh.
- Add motion/interactions cuối cùng.
- Chạy check sau từng nhóm thay đổi.

### Phase 4 — Review
- UX Critic review hierarchy/story.
- Frontend review architecture/performance/accessibility.
- QA chạy acceptance tests độc lập.
- Tạo `REVIEW_REPORT.md` và `QA_REPORT.md`.

### Phase 5 — Fix and release
- Sửa toàn bộ Critical/High.
- Sửa Medium nếu nằm trong scope và không tạo regression.
- Chạy lại checks.
- Tạo `IMPLEMENTATION_REPORT.md`.

## 3. Severity definitions

- **Critical:** card không mở/không hiển thị nội dung chính, lộ dữ liệu riêng tư, hỏng base hoặc crash.
- **High:** birthday không còn là trọng tâm, CTA chính không hoạt động, nội dung bị mất/không đọc được trên mobile.
- **Medium:** layout/animation/asset lỗi ở một số viewport nhưng có workaround.
- **Low:** polish, spacing hoặc chi tiết không ảnh hưởng luồng chính.

Không phát hành khi còn Critical hoặc High.

## 4. Rules for autonomous execution

- Không hỏi người dùng những gì có thể xác minh trong repo.
- Không tự suy đoán dữ liệu cá nhân; để cấu hình placeholder.
- Không dừng chỉ vì chưa có ảnh thật; build layout fallback và ghi danh sách asset cần thay.
- Người dùng sẽ bổ sung ảnh cá nhân sau. Có thể dùng ảnh mẫu có quyền sử dụng hoặc hình minh họa nữ hư cấu để hoàn thiện bản demo; không dùng hotlink/ảnh không rõ license và không giả làm ảnh người nhận.
- Phân biệt hoàn thành kỹ thuật với hoàn thành hình ảnh: khi chưa có ảnh, báo `TECHNICALLY_COMPLETE / ASSETS_PENDING`, không tuyên bố visual release hoàn tất.
- Không nói đã test nếu chưa chạy test.
- Không tuyên bố privacy/security nếu chưa kiểm tra implementation.
- Không tự tạo thêm backend, database hoặc tài khoản.
- Nếu thiếu quyền truy cập, secret hoặc hệ thống ngoài repo, ghi blocker chính xác và hoàn thiện phần có thể làm.

## 5. Required artifacts from Agent

- `BASE_AUDIT.md`
- `IMPLEMENTATION_PLAN.md`
- Code changes
- `REVIEW_REPORT.md`
- `QA_REPORT.md`
- `IMPLEMENTATION_REPORT.md`
- `ASSET_INVENTORY.md`

Các báo cáo có thể được đặt trong thư mục docs hiện có của repository; không tạo thêm nhiều thư mục trùng lặp nếu repo đã có convention.
