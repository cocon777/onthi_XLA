# Ôn thi Xử lý ảnh số PTIT

Mở `index.html` trên máy tính hoặc truy cập trang GitHub Pages. Tất cả tài liệu, phông chữ và hình minh họa nằm trong thư mục `assets`. Trang chạy trực tiếp bằng HTML, CSS và JavaScript. Không cần cài gói phụ thuộc hay chạy lệnh build.

## Đưa lên GitHub Pages

1. Giải nén `XLA-PTIT-Pages.zip` nếu dùng bản đóng gói. Đưa nội dung bên trong vào thư mục gốc của kho GitHub. Giữ nguyên cấu trúc thư mục và tên tệp, kể cả `.nojekyll`. Nên dùng Git hoặc GitHub Desktop vì có hơn 600 ảnh xem trước.
2. Trong **Settings → Pages**, chọn **Deploy from a branch**, chọn nhánh chứa mã (thường là `main`) và thư mục **/ (root)**, rồi bấm **Save**.
3. Mở liên kết Pages của kho sau khi triển khai. Thử chọn chương 3, câu 3.3 và mở cả đề, giải, slide.

Bản triển khai chứa toàn văn các PDF. Chỉ công khai khi bạn có quyền chia sẻ tài liệu. Không đưa thư mục làm việc tạm hoặc bản ZIP vào nguồn trang.

## Cách ôn

- Chọn chương để xem tóm tắt và các câu dùng chung kiến thức. Số chương theo tiêu đề trên từng bộ slide. Chương 1 dẫn lại các câu liên quan của các chương sau. Câu 1.11 xuất hiện ở cả phần nhiễu và phần biên. Mục Nhận dạng ảnh theo chương 6 của bài giảng Đỗ Năng Toàn.
- Bấm **Đề** hoặc **Giải** để mở đúng trang và thấy dòng được tô sáng. Chọn **Kiến thức** để xem tóm tắt, liên kết slide và phép tính đối chiếu nếu có. Dùng phím trái, phải hoặc nhập số trang trong trình đọc. Nút **PDF** mở cùng trang bằng trình đọc của trình duyệt nếu trình duyệt hỗ trợ.
- Nhấn `/` để tìm theo mã hoặc từ khóa không dấu. Bấm dấu trang để lưu, dấu kiểm để ghi nhận đã ôn. Trạng thái được lưu riêng trong trình duyệt trên từng thiết bị.
- Luyện đề dùng quy tắc tổ hợp ở trang 12 của đề tự luận. Đề mới được tạo từ 50 mã gốc.
- Trang tài liệu liệt kê tên tệp nguồn. Bản PowerPoint được xuất thành 80 trang PDF. Bản các dạng bài tập đã che dòng có email người tải.

## Quy ước đối chiếu

Số trang tính từ trang đầu PDF, kể cả bìa. Đề chính dùng bản tự luận 2021 có bìa. Tab NHĐT mở bản không bìa. Đáp án là lời giải tham khảo trong hai tệp ôn tập. Mã 1.12–1.14 dùng bản Ôn cuối kỳ do bản giải PTIT đánh số khác và không đủ các ý này. Những chỗ khác số liệu hoặc thiếu ý có ghi chú để đối chiếu, đặc biệt ở câu 4.8.

- `bank.js` lưu mã, tên câu, loại, trang và vị trí tô sáng theo phần trăm chiều cao trang.
- `study.js` chứa nhóm kiến thức, tóm tắt, trang tham chiếu, lưu ý và các phép tính đối chiếu.
- `assets/docs.js` liệt kê số trang và tên nguồn. Mỗi tài liệu có một PDF và thư mục ảnh WebP tương ứng. Trang chỉ tải ảnh đang mở.
- Giao diện dùng Be Vietnam Pro và biểu tượng Lucide. Giấy phép kèm trong `assets/font/LICENSE` và `assets/lucide-license.txt`.
