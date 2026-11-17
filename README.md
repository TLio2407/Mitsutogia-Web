# Mitsutogia Careers Website

Website tuyển dụng công ty xây dựng thang máy Mitsutogia, được xây dựng bằng HTML/CSS/JavaScript tĩnh. Trang web hiển thị danh sách vị trí tuyển dụng, hỗ trợ tìm kiếm, và cho phép xem chi tiết từng công việc cùng thông tin ứng tuyển.

## Tính năng

- Hiển thị danh sách các vị trí tuyển dụng
- Tìm kiếm vị trí theo từ khóa
- Trang chi tiết công việc riêng biệt cho từng job
- Thông tin liên hệ ứng tuyển qua hộp thoại (dialog)
- Giao diện responsive, phù hợp với màn hình desktop và mobile
- Dữ liệu công việc lưu trong file JSON, dễ chỉnh sửa và mở rộng

## Cấu trúc dự án

```text
Mitsutogia-Web/
├── index.html          # Trang danh sách công việc
├── job.html            # Trang chi tiết công việc
├── script.js           # Logic trang chủ
├── job-detail.js       # Logic trang chi tiết
├── jobs.json           # Dữ liệu các vị trí tuyển dụng
├── styles.css          # Giao diện và định dạng toàn site
└── README.md           # Tài liệu dự án
```

## Yêu cầu

- Trình duyệt hiện đại (Chrome, Edge, Firefox)
- Không cần framework hay build tooling

## Cách chạy dự án

Vì đây là website tĩnh, bạn có thể mở trực tiếp file `index.html` trong trình duyệt, hoặc chạy một local server để truy cập dễ hơn.

### Cách 1: Mở trực tiếp

- Mở file `index.html` trong trình duyệt

### Cách 2: Dùng local server

Từ thư mục dự án, chạy lệnh:

```bash
python -m http.server 8000
```

Sau đó mở trong trình duyệt:

```text
http://localhost:8000
```

## Cấu trúc dữ liệu `jobs.json`

Mỗi vị trí tuyển dụng có cấu trúc tương tự:

```json
{
  "job_id": "nhan-vien-ky-thuat-thang-may",
  "job_title": "Nhân viên Kỹ thuật Thang máy",
  "job_description": "Mô tả ngắn về vị trí",
  "job_salary": "6–20 triệu đồng/tháng",
  "job_schedule": "Giờ hành chính",
  "job_responsibilities": ["..."],
  "job_requirements": ["..."],
  "job_qualities": ["..."],
  "job_benefits": ["..."]
}
```

## Chỉnh sửa nội dung

- Thêm hoặc sửa vị trí tuyển dụng: chỉnh sửa file `jobs.json`
- Sửa giao diện: chỉnh sửa file `styles.css`
- Sửa logic trang chủ: chỉnh sửa `script.js`
- Sửa logic chi tiết công việc: chỉnh sửa `job-detail.js`

## Deploy

Project này có thể triển khai trên các nền tảng hosting tĩnh như:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

Chỉ cần publish toàn bộ thư mục dự án là được.

## Ghi chú

Dự án này là phiên bản thân thiện với người dùng và dễ triển khai, phù hợp cho các doanh nghiệp nhỏ hoặc website tuyển dụng đơn giản.
