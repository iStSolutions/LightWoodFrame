# Bắt đầu với Claude Code

1. Giải nén toàn bộ folder; giữ cả `.specify`, `.ai`, `.claude`, `.github`.
2. Dùng GitHub Desktop tạo repository mới từ folder và publish dạng private. Không chọn repository dự án khác nếu chưa được phép.
3. Mở repository bằng Claude Code, gửi nội dung `HANDOFF_TO_CLAUDE.md`. Claude phải đọc constitution và spec 001 trước.
4. Các lệnh Spec Kit chính thức cần cài đặt/khởi tạo riêng theo `docs/SPECKIT-SETUP.md`; không bắt buộc để Claude đọc các Markdown đã đóng gói.
5. Xem `docs/OWNER_DECISIONS.md` để xác nhận phạm vi/stack. Chưa có engine tính toán, bảng tiêu chuẩn có bản quyền hoặc benchmark đã kiểm chứng; không được dùng package để thiết kế thi công.

Mục tiêu: 16 feature nền tảng, 5 feature mở rộng. Triển khai từng feature, test độc lập, update traceability và trạng thái. Không giao cho AI làm đồng thời toàn bộ app.
