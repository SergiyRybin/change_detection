# Change detection — тестовий сервіс (NestJS + React)

- `backend/` — NestJS: клієнт Cropwise Operations API v3 і логіка висновку (`/api/health`, `/api/analysis`)
- `frontend/` — React + Vite: сторінка висновку (плитки статусів, таблиця полів)

Без токена працює на демо-даних.

## Запуск
```
npm run install:all
copy .env.example .env      # macOS/Linux: cp
npm run dev
```
Фронтенд: http://localhost:5173 (запити /api проксуються на бекенд :3000).
Тести логіки: `npm test`.
