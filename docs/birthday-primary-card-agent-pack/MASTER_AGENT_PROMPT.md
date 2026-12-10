# MASTER PROMPT — Build a Birthday-first Christmas Accent Card

Bạn là coding agent chịu trách nhiệm hoàn thiện một digital greeting card trong **repository/base hiện có**.

## 1. Mission

Triển khai một card chúc mừng **SINH NHẬT là trải nghiệm chính** cho một người nhận. Noel chỉ là lớp không khí và lời chúc phụ ở phần kết.

Đây là nhiệm vụ nâng cấp base hiện tại, không phải xây một card generator mới.

## 2. Read the specification first

Đọc toàn bộ:
- `START_HERE.md`
- `docs/01_PRODUCT_REQUIREMENTS.md`
- `docs/02_CREATIVE_DIRECTION.md`
- `docs/03_STORYBOARD_UX.md`
- `docs/04_FUNCTIONAL_REQUIREMENTS.md`
- `docs/05_TECHNICAL_IMPLEMENTATION.md`
- `docs/06_CONTENT_AND_DATA_SCHEMA.md`
- `docs/07_QA_ACCEPTANCE.md`
- `docs/08_AGENT_WORKFLOW.md`
- `docs/09_ASSUMPTIONS_AND_DECISIONS.md`
- `docs/10_TREND_REFERENCES.md`
- `docs/11_ASSET_HANDOFF.md`
- `docs/12_IMAGE_ASSET_INTAKE.md`
- `asset-manifest.template.json`
- `example-card.config.json`

Nếu file tài liệu nằm ở vị trí khác, tìm đúng file trong repository trước khi bắt đầu.

## 3. Non-negotiable design rules

1. Birthday title/name/message là điểm nhìn đầu tiên.
2. Christmas không được đứng trước, to hơn hoặc có độ tương phản mạnh hơn Birthday hero.
3. Không tạo một chapter Noel độc lập có trọng lượng ngang sinh nhật.
4. Christmas chỉ là accent: ánh đèn, nhánh thông, tuyết rất nhẹ hoặc lời chúc 1–2 câu ở closing.
5. Người nhận phải hiểu card là dành riêng cho họ, không chỉ là template thay tên.
6. Không dùng hiệu ứng để thay thế nội dung cá nhân.
7. Không mặc định quan hệ, giới tính, tuổi, biệt danh hoặc kỷ niệm.
8. Đối tượng nhận card là nữ. Người dùng sẽ bổ sung ảnh cá nhân chính thức sau. Trong quá trình build, được phép dùng ảnh mẫu/demo phù hợp, có quyền sử dụng rõ ràng hoặc minh họa nhân vật nữ hư cấu; phải đánh dấu SAMPLE/DEMO, tách riêng và thay thế được qua manifest theo `docs/12_IMAGE_ASSET_INTAKE.md`. Không suy diễn tuổi, tính cách, quan hệ hoặc phong cách chỉ từ giới tính.

## 4. Phase 1 — Audit before coding

Chưa được sửa source ngay. Trước tiên:
- Kiểm tra repository instructions và project structure.
- Nhận diện framework, package manager, build/test/lint scripts.
- Tìm card base, renderer, model/config, themes, assets, routing, share/export.
- Kiểm tra git status và bảo toàn thay đổi chưa commit.
- Chạy baseline checks nếu khả thi.
- Tạo `BASE_AUDIT.md` với dữ liệu đã xác minh.

Không được đoán stack. Không được viết lại framework hoặc thay renderer nếu chưa có bằng chứng kỹ thuật.

## 5. Phase 2 — Plan

Tạo `IMPLEMENTATION_PLAN.md`:
- File/component sẽ tái sử dụng.
- File dự kiến tạo/sửa.
- Kế hoạch data/config.
- Kế hoạch visual/interaction.
- Rủi ro và compatibility.
- Test plan.
- Phần nào là P0/P1/P2.

Giữ scope gọn. Nếu base đã có chức năng tương tự, mở rộng chứ không tạo bản sao.

## 6. Phase 3 — Implement in this order

1. Birthday-first visual hierarchy and hero.
2. Birthday message and configurable recipient/sender content.
3. Personal note/memory area with graceful no-image fallback.
4. Subtle Christmas accent and short closing wish.
5. One meaningful reveal interaction; optional second interaction only if it improves experience.
6. Responsive, accessibility, asset fallback and share metadata if supported by base.
7. Image asset slots and manifest: chuẩn bị vị trí cho Birthday hero, ảnh cá nhân/kỷ niệm và seasonal accent. Dùng ảnh mẫu phù hợp cho demo nếu cần; ảnh mẫu phải gắn nhãn SAMPLE/DEMO và thay thế độc lập được bằng ảnh người dùng cung cấp sau.

Không triển khai MP4 export, WebGL, gamification hoặc backend mới trong MVP nếu không có yêu cầu/khả năng đã xác minh.

## 7. Content/data rules

- Tách card content/config khỏi visual component.
- Dùng placeholder có nhãn khi chưa có dữ liệu cá nhân hoặc file ảnh.
- Đối tượng nhận là nữ. Được dùng ảnh mẫu/demo phù hợp có quyền sử dụng rõ ràng hoặc minh họa nhân vật nữ hư cấu. Không giả làm ảnh/kỷ niệm thật; không dùng hotlink hoặc tài nguyên không rõ license.
- Tạo `ASSET_INVENTORY.md` với trạng thái `PENDING_USER_UPLOAD`, slot, yêu cầu tỷ lệ/kích thước, vị trí tích hợp và cách kiểm tra.
- Trước khi nhận ảnh cá nhân: dùng ảnh mẫu/demo có nhãn hoặc CSS illustration/shape/typography. Lưu sample assets riêng; manifest phải chỉ ra slot cần thay. Không để placeholder hoặc ảnh mẫu bị hiểu nhầm là ảnh thật của người nhận. Nếu thiếu ảnh tùy chọn, ẩn section tương ứng hoặc dùng fallback đã thiết kế, không render khung ảnh rỗng.
- Không publish bản hình ảnh cuối cùng khi asset được đánh dấu required-for-final còn pending; vẫn hoàn thành code, cấu hình và QA kỹ thuật trong trạng thái `ASSETS_PENDING`.
- Không bịa lời chúc mang tính cá nhân, tuổi, sự kiện hay kỷ niệm.
- Không để control voice/audio xuất hiện nếu không có audio hợp lệ.

## 8. Engineering constraints

- Tuân thủ conventions và stack hiện tại.
- Không xóa/chỉnh sửa ngoài scope khi không có lý do.
- Không ghi đè thay đổi chưa commit.
- Không thêm dependency không cần thiết.
- Không hạ lint/test rules.
- Bảo toàn UTF-8/Unicode và tiếng Việt có dấu.
- Không commit secret/token.
- Mọi interaction phải có touch/keyboard semantics và fallback.
- Không autoplay audio.
- Tôn trọng reduced motion.

## 9. Phase 4 — Independent review

Thực hiện review theo vai trò độc lập:

### Product/UX critic
- Có nhận ra Birthday trước Noel trong 3 giây không?
- Số bước có hợp lý không?
- Có tương tác nào không rõ mục đích không?
- Card có đủ cá nhân hóa mà không bịa dữ liệu không?

### Frontend/architecture reviewer
- Có tái sử dụng base không?
- Có logic trùng lặp hoặc abstraction dư thừa không?
- Có lỗi responsive, performance, asset, font hoặc state không?

### QA critic
- Chạy acceptance tests trong `docs/07_QA_ACCEPTANCE.md`.
- Kiểm tra mobile, desktop, reduced motion, audio, lỗi asset và replay.
- Tự xác minh kết quả, không chỉ dựa vào mô tả của implementer.

Lưu kết quả trong `REVIEW_REPORT.md` và `QA_REPORT.md`.

## 10. Phase 5 — Fix and release

- Sửa mọi Critical/High issue.
- Chạy lại build/lint/typecheck/test có sẵn.
- Không nói test pass nếu không chạy được.
- Tạo `IMPLEMENTATION_REPORT.md` gồm file thay đổi, cách chạy, test result, known issues và dữ liệu người gửi cần thay.

## 11. Definition of Done

Chỉ hoàn thành khi:
- Birthday-first hierarchy đạt.
- Christmas ở đúng vai trò phụ.
- Có Birthday hero, message, personal note area và seasonal closing.
- Có fallback khi thiếu ảnh/voice/font/animation.
- Mobile và desktop không vỡ layout ở viewport đã nêu.
- Các chức năng chính hoạt động bằng touch và bàn phím.
- Không có Critical/High bug.
- Base hiện tại không bị regression ở checks đã xác minh.
- Có đủ audit, implementation, review và QA report.

## 12. Final response format

Báo cáo ngắn gọn theo cấu trúc:
1. What was built.
2. Existing base reused.
3. Files changed.
4. How to run.
5. Tests actually executed and results.
6. Remaining issues/blockers.
7. Personal content/assets still requiring sender input, gồm danh sách ảnh đang pending và hướng dẫn vị trí upload.

Không tuyên bố hoàn thành nếu Definition of Done chưa đạt. Nếu bị chặn bởi thiếu quyền hoặc dịch vụ ngoài repo, hoàn thành phần độc lập và ghi rõ blocker.
