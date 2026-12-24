# Nhật ký làm việc với AI

## Môi trường

- Node.js: v24.11.1
- npm: 11.6.2
- Máy chủ đang dùng: Node.js với module `node:http`, chạy tại `localhost:3000`.

## Dự đoán ở Bước 2

1. Em đoán khi gửi `GET /`, máy chủ sẽ trả mã `200` và JSON `{"message":"Hello Backend"}`.
2. Em đoán khi gửi `GET /khong-co`, máy chủ sẽ trả mã `404` và JSON `{"message":"Không tìm thấy đường dẫn"}`.

## Hai prompt đã gửi

**Prompt 1 – nâng cấp máy chủ:** Em nói rằng mình đã viết `server.js` bằng `node:http` để trả lời lời chào dạng văn bản. Em yêu cầu sửa để `GET /` trả `200` cùng JSON `{"message":"Hello Backend"}`, còn đường dẫn khác trả `404` cùng JSON `{"message":"Không tìm thấy đường dẫn"}`; chỉ sửa `server.js`, giữ `node:http` và `localhost:3000`, dùng `application/json; charset=utf-8`, rồi gửi lại toàn bộ mã và giải thích `req.method`, `req.url`.

**Prompt 2 – giải thích request:** Em yêu cầu giải thích cho người mới quá trình từ lúc trình duyệt gửi `GET` đến lúc Node.js phản hồi, dựa trên hai URL của bài và không đổi mã nguồn. Câu trả lời cần có sơ đồ chữ ngắn, tối đa bốn câu, nêu ai gửi request, máy chủ chọn phản hồi dựa vào đâu và client nhận gì.

## Một đề xuất AI em đã kiểm tra

AI đề xuất đặt thông báo `console.log` bên trong callback của `server.listen`, để thông báo chỉ xuất hiện sau khi máy chủ bắt đầu lắng nghe. Em kiểm tra khi chạy thử và thấy callback được gọi khi máy chủ đã khởi động.

## Kết quả HTTP và JSON thực tế

| URL | Mã HTTP | JSON nhận được |
|---|---:|---|
| `http://localhost:3000/` | 200 | `{"message":"Hello Backend"}` |
| `http://localhost:3000/student` | 200 | `{"message":"Hello Student Quốc Thịnh"}` |
| `http://localhost:3000/khong-co` | 404 | `{"message":"Không tìm thấy đường dẫn"}` |

Khi chạy bản tự viết hiện tại, `http://localhost:3000/` hiển thị lời chào “Hello Backend”, còn `http://localhost:3000/student` hiển thị “Hello Student Quốc Thịnh”.
Sau khi sửa, `/` trả `200` vì máy chủ nhận đúng `GET /`, còn `/khong-co` trả `404` vì đường dẫn này không khớp với route nào được khai báo.
