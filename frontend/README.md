# frontend

Giao diện web: board, list, card, kéo thả (chuột + cảm ứng), 2 ngôn ngữ Việt / Anh, co giãn từ màn hình 360px.

Không chứa: logic phân quyền, truy cập cơ sở dữ liệu.

## Công nghệ

- Đã cài: React 19.3.1, Vite 8.4.0, TypeScript 6.0.3, ESLint 10.15.0.
- Cài dần theo từng chức năng: React Router, TanStack Query, Zustand, Tailwind CSS 4, Radix UI, dnd-kit, i18next, react-hook-form + zod, react-markdown, Vitest, Playwright.
- Version chính xác, không dùng `^` / `~` (`.npmrc` có `save-exact=true`).

## Lệnh chạy

Cần Node.js 26 LTS và npm 12.

```bash
npm ci            # cài đúng theo package-lock.json
npm run dev       # chạy dev tại http://localhost:5173/
npm run build     # kiểm tra kiểu (tsc -b) rồi build ra dist/
npm run preview   # xem bản build
npm run lint      # ESLint
```
