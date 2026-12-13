# Habbit quest (Work in progress)
### Трекер привычек
Треккер привычек с элементами мотивации
### Будущее проекта

В будущем планируется создание системы достижений
Система добавления друзей
Создания общих привычек
##### **Пари: Соревновательный режим**
`В этом режиме игрок может добавить друзей для создания совместных привычек. В случае провала победивший игрок заберет все очки этого испытания от аппонента`
    

### Как запустить?

**Требования**
- Docker (с Docker Compose)
- Node.js `^22.18.0` или `>=24.12.0` (см. `engines` в `frontend/package.json`)
- npm

**Установка**
1. Склонируйте репозиторий и перейдите в его корень (там, где лежит `package.json` с скриптами).
2. Установите зависимости сразу для корня, `backend` и `frontend`:
   ```bash
   npm run install:all
   ```
3. Создайте файл `.env` в корне проекта по образцу `.env.example` — из него `docker compose` берёт параметры Postgres:
   ```env
   POSTGRES_DB=habbit-quest
   POSTGRES_USER=root
   POSTGRES_PASSWORD=<пароль>
   POSTGRES_PORT=5433
   POSTGRES_HOST=localhost

   DATABASE_URL="postgresql://root:<пароль>@localhost:5433/habbit-quest?schema=public"
   ```
4. Создайте `backend/.env` (его читают Nest и Prisma):
   ```env
   NODE_ENV='development'
   COOKIE_DOMAIN='localhost'
   JWT_SECRET='<секрет>'
   JWT_ACCESS_TOKEN='2h'
   JWT_REFRESH_TOKEN='7d'

   DATABASE_URL="postgresql://root:<пароль>@localhost:5433/habbit-quest?schema=public"
   ```
5. Поднимите базу данных в Docker (скрипт дожидается `healthy`-статуса контейнера):
   ```bash
   npm run db:up
   ```
6. Подготовьте Prisma — команды выполняются из папки `backend`:
   ```bash
   cd backend
   npx prisma generate
   npx prisma migrate deploy   # применить готовые миграции
   # или, если схема меняется локально:
   # npx prisma migrate dev
   ```
   Миграции лежат в `backend/prisma/migrations`. `npx prisma db push` можно использовать вместо `migrate deploy`, если нужна быстрая синхронизация схемы без истории миграций.
7. Запустите проект (из корня) — backend и frontend стартуют параллельно:
   ```bash
   npm run dev
   ```

**Доступные адреса**
- Frontend (Vite): http://localhost:5173
- Backend (Nest): http://localhost:3000
- Swagger / документация API: http://localhost:3000/docs

**Полезные скрипты (из корня проекта)**
| Команда | Что делает |
| --- | --- |
| `npm run install:all` | Устанавливает зависимости в корне, `backend` и `frontend` |
| `npm run dev` | Запускает backend (watch) и frontend одновременно |
| `npm run dev:backend` | Запускает только backend |
| `npm run dev:frontend` | Запускает только frontend |
| `npm run db:up` | Поднимает контейнер Postgres и ждёт готовности |
| `npm run db:down` | Останавливает контейнер (данные в volume сохраняются) |
| `npm run db:reset` | Удаляет volume и поднимает базу заново (все данные теряются) |
| `npm run db:logs` | Показывает логи контейнера `postgres_db` |
