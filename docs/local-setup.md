# Hướng dẫn cài đặt và chạy môi trường local

## 1. Yêu cầu môi trường
- Node.js `>= 20`
- PostgreSQL (local hoặc cloud như Neon)

## 2. Cấu hình biến môi trường
Tạo file `.env` ở thư mục gốc và `apps/api/.env` dựa trên `.env.example`:

```env
DATABASE_URL=postgresql://user:password@host:5432/thu_vien?schema=public
PORT=3000
WEB_ORIGIN=http://localhost:5173
SESSION_SECRET=thay-bang-secret-it-nhat-16-ky-tu
VITE_API_URL=/api
```

## 3. Cài đặt và đồng bộ cơ sở dữ liệu

```bash
npm install
npm run build --workspace packages/shared
cd apps/api
npx prisma generate
npx prisma migrate deploy
```

## 4. Khởi chạy phát triển
Mở 2 terminal từ thư mục gốc:

```bash
# Terminal 1: Backend API (http://localhost:3000)
npm run dev:api

# Terminal 2: Frontend Web (http://localhost:5173)
npm run dev:web
```

## 5. Tài khoản mẫu mặc định (từ `apps/api/prisma/seed.ts`)
Mật khẩu chung: `Demo@12345`

- Quản trị hệ thống: `admin@thu-vien.local`
- Quản lý thư viện: `manager@thu-vien.local`
- Cán bộ biên mục: `catalog@thu-vien.local`
- Cán bộ kho: `inventory@thu-vien.local`
- Cán bộ mượn trả: `circulation@thu-vien.local`
- Bạn đọc: `reader@thu-vien.local`
