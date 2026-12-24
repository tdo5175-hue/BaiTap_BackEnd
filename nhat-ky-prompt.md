# Nhật ký thực hiện Chương 3

## Các phần đã chuẩn bị

- Tạo `sql/01-quan-ly-sinh-vien.sql` để tạo database và bảng đúng bốn cột; script không xóa dữ liệu.
- Tạo `sql/02-seed.sql` để thêm SV001 và SV002 nếu chưa có.
- Thêm cấu hình Sequelize 6/Tedious, `.env.example` và lệnh `pnpm check:db`.
- Chuyển Service sang SQL Server, thêm Model, xử lý bất đồng bộ ở Controller và xác thực DB trước khi mở API.

## Kiểm chứng trên máy

- Chưa chạy SQL scripts hoặc kết nối tới SQL Server.
- Sau khi thiết lập SQL Server và điền thông tin `.env`, ghi tại đây kết quả `pnpm check:db`, `pnpm build`, Postman và kiểm tra sau restart.
