# landing

Trang giới thiệu sản phẩm cho khách chưa đăng nhập, phục vụ ở `/`. Nút đăng nhập / đăng ký dẫn sang web app ở `/app/`.

Không chứa: tính năng của app (board, list, card), gọi API, logic xác thực.

Công nghệ: Next.js 16 (App Router), xuất tĩnh (`output: 'export'`). Nginx phục vụ file đã build, không có server Node chạy riêng. Dùng chung bộ màu với `frontend/` (chép `design-tokens.css`).

Trạng thái: tạm, chờ thiết kế. Làm ở Phase 7, sau MVP. Lệnh chạy: chưa có.

Chi tiết: `docs/02-ky-thuat/ke-hoach-ky-thuat.md`, `docs/02-ky-thuat/ke-hoach-build.md`.
