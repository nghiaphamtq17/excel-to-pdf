## Giới thiệu

Tool chuyển đổi hàng loạt file Excel (.xlsx, .xls) sang PDF bằng LibreOffice. Ứng dụng duyệt thư mục `input` và xuất kết quả vào thư mục `output` với cùng tên file, đuôi `.pdf`.

## Yêu cầu hệ thống

- **Node.js**: khuyến nghị Node 18+
- **LibreOffice**: bắt buộc (cung cấp chương trình `soffice` để chuyển đổi)
  - Windows: `C:\Program Files\LibreOffice\program\soffice.exe` hoặc `C:\Program Files (x86)\LibreOffice\program\soffice.exe`
  - macOS: `/Applications/LibreOffice.app/Contents/MacOS/soffice`

Nếu không tìm thấy `soffice`, chương trình sẽ dừng và báo lỗi. Hãy cài LibreOffice trước khi chạy.

## Cấu trúc thư mục

- `input/`: đặt các file Excel nguồn (.xlsx, .xls)
- `output/`: nơi xuất file PDF sau khi chuyển đổi
- `index.js`: mã nguồn chính thực hiện chuyển đổi hàng loạt
- `excel-to-pdf.exe`: bản build sẵn cho Windows (nếu có)

## Cài đặt

1) Cài Node.js và LibreOffice theo hệ điều hành của bạn.
2) Cài dependency:

```bash
npm install
```

## Cách chạy

Đặt các file Excel vào thư mục `input`, sau đó chạy một trong hai cách dưới đây:

### Chạy bằng Node

```bash
node index.js
```

### Chạy qua lệnh (đã khai báo trong `bin`)

```bash
npx excel-to-pdf
```

Chương trình sẽ:
- Kiểm tra `soffice` của LibreOffice có sẵn hay không
- Duyệt tất cả file `.xlsx`/`.xls` trong `input`
- Chuyển sang `.pdf` và lưu vào `output`
- In thời gian xử lý từng file và thời gian trung bình

## Build bản chạy Windows (.exe)

Sử dụng `pkg` để đóng gói:

```bash
npm run build-win
```

Kết quả sẽ tạo `excel-to-pdf.exe` ở thư mục gốc dự án.

Lưu ý: Dù là file `.exe`, máy đích vẫn cần có LibreOffice cài đặt và `soffice` ở đường dẫn mặc định như trên.

## Ghi chú vận hành

- Công cụ sử dụng thư viện `libreoffice-convert`, nội bộ gọi `soffice` để chuyển đổi. Không cần cấu hình thêm khi LibreOffice ở đường dẫn mặc định.
- Nếu LibreOffice được cài ở vị trí khác, hãy cập nhật biến `SOFFICE_PATH` trong `index.js` cho phù hợp.
- Tên file nguồn có thể chứa ký tự Unicode; kết quả PDF giữ nguyên tên (đổi đuôi sang `.pdf`).
- File không hợp lệ hoặc bị lỗi sẽ được bỏ qua và có log chi tiết trên console.

## Khắc phục sự cố

- "Không tìm thấy soffice": Cài đặt LibreOffice hoặc kiểm tra đường dẫn `SOFFICE_PATH` trong `index.js`.
- "Permission denied" trên macOS: đảm bảo ứng dụng có quyền chạy, hoặc thử mở thủ công LibreOffice lần đầu.
- PDF rỗng/sai định dạng: mở file Excel trên LibreOffice để kiểm tra tương thích/font, sau đó thử lại.

## Giấy phép

ISC © Pham Dai Nghia


