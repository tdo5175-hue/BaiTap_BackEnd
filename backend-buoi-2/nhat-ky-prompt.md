# Nhật ký Prompt CTCO — Chương 2

## Prompt 1 — Tạo DTO và Service

- **Context:** Dự án Express + TypeScript dùng NodeNext, dữ liệu sinh viên lưu tạm trong RAM.
- **Task:** Khai báo DTO và viết Service cung cấp danh sách, tra cứu và thêm sinh viên.
- **Constraint:** DTO có đúng bốn trường `maSV`, `hoTen`, `email`, `maLop`; Service không phụ thuộc Express, không nhận `req`/`res`, không dùng `any`; import nội bộ có đuôi `.js`.
- **Output:** Các tệp `src/dtos/sinhVien.dto.ts` và `src/services/sinhVien.service.ts`.

## Prompt 2 — Giải thích đường đi của Request

**Postman → `src/server.ts` → `src/routes/sinhVien.routes.ts` → `src/controllers/sinhVien.controller.ts` → `src/services/sinhVien.service.ts` → Controller trả JSON về Postman.**

Route chọn Controller phù hợp với URL và HTTP method. Service chỉ xử lý dữ liệu, nên không phụ thuộc đối tượng HTTP `res`; Controller chịu trách nhiệm chuyển kết quả thành HTTP response.

## Prompt 3 — Tra cứu, thêm sinh viên và xử lý lỗi

- **Context:** Dự án đã có DTO và API lấy danh sách sinh viên.
- **Task:** Bổ sung `GET /:maSV`, `POST /`, `AppError` và middleware xử lý lỗi.
- **Constraint:** Giữ nguyên API cũ; kiểm tra dữ liệu lúc chạy; mã sinh viên trùng trả 409; dữ liệu thiếu hoặc sai kiểu trả 400; giữ kiến trúc Routes → Controllers → Services và import `.js`.
- **Output:** Sinh viên mới hợp lệ trả 201, không tìm thấy trả 404; lỗi được trả dưới dạng JSON.

## Ví dụ kiểm thử POST

Thêm mới thành công (201):

```json
{
  "maSV": "SV003",
  "hoTen": "Nguyễn An",
  "email": "an@example.com",
  "maLop": "25CT114"
}
```

Thiếu trường `email` (400):

```json
{
  "maSV": "SV004",
  "hoTen": "Nguyễn An",
  "maLop": "25CT114"
}
```

Trùng mã `SV001` (409):

```json
{
  "maSV": "SV001",
  "hoTen": "Nguyễn An",
  "email": "an@example.com",
  "maLop": "25CT114"
}
```

## Câu hỏi tự kiểm

1. Với REST API, View truyền thống được thay bằng response JSON.
2. NodeNext mô phỏng quy tắc ESM của Node.js; import tệp TypeScript nội bộ cần ghi đuôi `.js` để mã JavaScript sau build tìm đúng module.
3. Service không nhận `req`/`res` để tách nghiệp vụ khỏi HTTP, giúp tái sử dụng và kiểm thử dễ hơn.
4. Không. Interface chỉ được kiểm tra lúc biên dịch; dữ liệu Postman cần được kiểm tra lại lúc chạy, như trong Service của bài.
