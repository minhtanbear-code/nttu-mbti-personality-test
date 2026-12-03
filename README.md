# NTTU Personality Test (MBTI) – Trường Đại học Nguyễn Tất Thành

Website Trắc nghiệm Tính cách & Định hướng Nghề nghiệp MBTI dành cho sinh viên **Trường Đại học Nguyễn Tất Thành (NTTU)**, hỗ trợ vận hành **Dual-Mode**:
- **Local Mode:** SQLite tích hợp sẵn (`node:sqlite`) + tự động đồng bộ file Microsoft Excel `.xlsx`.
- **Cloud Production Mode (Miễn phí 100%):** **GitHub** (Mã nguồn) + **Supabase** (PostgreSQL 5 bảng & Supabase Storage Media) + **Vercel** (Hosting & Serverless API `.vercel.app`).

## 1. Chạy trên máy cá nhân (Local)

```bash
npm.cmd install
npm.cmd start
```

- Website Trắc nghiệm: `http://localhost:3000`
- Mở khóa công cụ Quản trị viên / Xuất Excel / Bảng dữ liệu: Nhấn `Ctrl + Shift + K` (mã mặc định: `nttu2026`).

## 2. Triển khai Online Miễn Phí (GitHub + Supabase + Vercel)

1. **Supabase (Database & Media Storage):**
   - Tạo dự án miễn phí tại `https://supabase.com`.
   - Mở **SQL Editor** $\rightarrow$ dán toàn bộ nội dung `database/supabase_schema.sql` $\rightarrow$ nhấn **Run** (tự động tạo 5 bảng, bật RLS, tạo bucket `nttu-media` và nạp 60 câu hỏi).
   - *(Tùy chọn)* Điền `SUPABASE_URL` và `SUPABASE_SERVICE_ROLE_KEY` vào `.env` rồi chạy `npm.cmd run upload-media` để đẩy logo, hình ảnh, âm thanh, video lên Supabase Storage CDN.
2. **Vercel App (Tên miền miễn phí `.vercel.app`):**
   - Truy cập `https://vercel.com` $\rightarrow$ **Add New Project** $\rightarrow$ chọn kho GitHub này.
   - Tại mục **Environment Variables**, thêm:
     - `SUPABASE_URL`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `SUPABASE_STORAGE_BUCKET` = `nttu-media`
     - `ADMIN_ACCESS_CODE` = `nttu2026` (hoặc mật mã riêng của bạn)
   - Nhấn **Deploy** để nhận tên miền miễn phí `.vercel.app`.
