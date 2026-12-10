# Birthday-first Christmas Accent Card — Agent Pack

**Version:** 1.2  
**Language:** Vietnamese documentation; English identifiers for code/schema  
**Product priority:** Birthday is the primary experience. Christmas is a secondary seasonal accent.

## Mục tiêu của bộ tài liệu

Bộ tài liệu này là đặc tả để AI coding agent kiểm tra base hiện có, lập phương án tích hợp, triển khai card hoàn chỉnh và tự kiểm thử. Đây không phải yêu cầu xây một card generator mới từ đầu.

## Đọc theo thứ tự

1. `docs/01_PRODUCT_REQUIREMENTS.md` — mục tiêu sản phẩm, phạm vi, ưu tiên.
2. `docs/02_CREATIVE_DIRECTION.md` — concept, visual direction, trend được chọn và trend bị loại.
3. `docs/03_STORYBOARD_UX.md` — hành trình người nhận và từng trạng thái.
4. `docs/04_FUNCTIONAL_REQUIREMENTS.md` — hành vi và yêu cầu chức năng.
5. `docs/05_TECHNICAL_IMPLEMENTATION.md` — yêu cầu kỹ thuật và nguyên tắc tích hợp base.
6. `docs/06_CONTENT_AND_DATA_SCHEMA.md` — nội dung, dữ liệu mẫu, schema logic.
7. `docs/07_QA_ACCEPTANCE.md` — tiêu chí nghiệm thu có thể kiểm thử.
8. `docs/08_AGENT_WORKFLOW.md` — cách Agent audit, lập kế hoạch, code, review và bàn giao.
9. `MASTER_AGENT_PROMPT.md` — prompt chính để giao nhiệm vụ cho coding agent.
10. `docs/09_ASSUMPTIONS_AND_DECISIONS.md` — giả định và những điểm không được tự ý suy diễn.
11. `docs/10_TREND_REFERENCES.md` — nguồn xu hướng tham khảo.
12. `docs/11_ASSET_HANDOFF.md` — danh mục ảnh và quy trình bàn giao.
13. `docs/12_IMAGE_ASSET_INTAKE.md` — checklist ảnh người dùng sẽ bổ sung sau và yêu cầu kỹ thuật từng ảnh.

## Quy tắc cốt lõi

- Birthday phải là thông điệp chính, điểm nhìn đầu tiên và nội dung có trọng số thị giác lớn nhất.
- Christmas chỉ xuất hiện như không khí mùa lễ: một vài chi tiết trang trí, ánh sáng, tuyết nhẹ hoặc một lời chúc ngắn ở phần kết.
- Không biến card thành hai card độc lập ghép lại; không để Noel chiếm hero hoặc điều hướng chính.
- Tái sử dụng base hiện tại. Không tự ý đổi framework, thay renderer, thay routing hoặc thêm backend nếu chưa có lý do được chứng minh từ audit.
- Không bịa tên, tuổi, quan hệ, kỷ niệm, ảnh hoặc lời chúc cụ thể. Dùng dữ liệu cấu hình có thể chỉnh sửa.
- **Đối tượng nhận card là nữ.** Người dùng sẽ bổ sung ảnh cá nhân chính thức sau. Agent được phép dùng ảnh mẫu/demo phù hợp, có quyền sử dụng rõ ràng hoặc minh họa nhân vật nữ hư cấu để hoàn thiện giao diện trước; phải đánh dấu SAMPLE/DEMO và tách riêng để thay thế dễ dàng.
- Trong giai đoạn build, có thể dùng ảnh mẫu/demo trong bản preview; không được trình bày ảnh mẫu như ảnh thật của người nhận. Nếu thiếu ảnh mẫu, dùng CSS composition. Không tạo khung ảnh rỗng/broken image.
- Agent phải tạo `ASSET_INVENTORY.md` dựa trên `docs/12_IMAGE_ASSET_INTAKE.md`, ghi rõ file nào đang chờ người dùng cung cấp. Khi ảnh được bổ sung sau, tích hợp đúng slot, tối ưu và chạy lại QA hình ảnh.
- Không kết thúc ở mockup. Kết quả phải chạy được trong dự án hiện có, có kiểm thử và báo cáo bàn giao.

## Đầu vào chưa có

Chưa có source code/base và chưa có ảnh cá nhân chính thức trong bộ tài liệu này. Agent phải audit repo thực tế trước khi chốt giải pháp kỹ thuật. Có thể dùng ảnh mẫu/demo phù hợp với đối tượng nữ trong quá trình build; các ảnh này phải được đánh dấu và tách riêng. Người dùng sẽ bổ sung ảnh cá nhân sau để thay thế. Bản build có thể đạt `TECHNICALLY_COMPLETE` nhưng chỉ đạt `VISUAL_READY` sau khi ảnh chính thức được tích hợp và QA, hoặc người dùng xác nhận giữ ảnh mẫu.
