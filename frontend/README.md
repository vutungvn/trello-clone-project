# frontend

Giao diện web: board, list, card, kéo thả (chuột + cảm ứng), 2 ngôn ngữ Việt / Anh, co giãn từ màn hình 360px.

Không chứa: logic phân quyền, truy cập cơ sở dữ liệu.

## Công nghệ

- Đã cài: React 19.3.1, Vite 8.4.0, TypeScript 6.0.3, ESLint 10.15.0, Tailwind CSS 4.3.5, React Router 8.5.3, font Inter + JetBrains Mono (Fontsource), Material Symbols, i18next 27.2.11 + react-i18next 18.0.3 + detector 8.3.1, date-fns 4.4.0, Radix UI 1.8.4, Vitest 5.1.2.
- Cài dần theo từng chức năng: TanStack Query, Zustand, dnd-kit, react-hook-form + zod, react-markdown, Testing Library, Playwright.
- Version chính xác, không dùng `^` / `~` (`.npmrc` có `save-exact=true`).

## Lệnh chạy

Cần Node.js 26 LTS và npm 12.

```bash
npm ci            # cài đúng theo package-lock.json
npm run dev       # chạy dev tại http://localhost:5173/app/ (trang token: /app/_tokens; thử ngôn ngữ: ?lng=en)
npm run build     # kiểm tra kiểu (tsc -b) rồi build ra dist/
npm run preview   # xem bản build tại http://localhost:4173/app/
npm run lint      # ESLint
npm test          # Vitest chạy 1 lần (npm run test:watch: chạy lại khi sửa file)
```
