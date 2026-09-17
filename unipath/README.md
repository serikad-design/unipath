# UniPath

React + Vite frontend with a Vercel serverless function (`/api/chat`) that proxies the AI chat
so the API key never reaches the browser.

## Деплой на Vercel

1. Залей эту папку в новый GitHub-репозиторий (или перетащи zip в Vercel).
2. На vercel.com → **Add New → Project** → выбери репозиторий.
   Framework Preset определится автоматически как **Vite**. Build command `npm run build`,
   output directory `dist` — менять ничего не нужно.
3. **Settings → Environment Variables** добавь:

   | Name | Value |
   |------|-------|
   | `OPENAI_API_KEY` | твой ключ (`sk-...` от OpenAI или `sk-or-v1-...` от OpenRouter) |

   Отметь все окружения (Production / Preview / Development).
4. Нажми **Deploy**. Готово.

Если добавляешь переменную уже после первого деплоя — нужно нажать **Redeploy**,
иначе функция её не увидит.

## Локальный запуск

```bash
npm install
npm run dev        # только фронтенд, /api/chat работать не будет
```

Чтобы работал и чат локально:

```bash
npm i -g vercel
cp .env.example .env.local   # впиши свой ключ
vercel dev
```

## Структура

```
index.html          точка входа Vite
vite.config.js      конфиг сборки (был пропущен — без него билд падает)
src/index.jsx       монтирование React
src/App.jsx         всё приложение
src/styles.css      глобальные стили
api/chat.js         serverless-функция чата
public/favicon.svg  иконка
```
