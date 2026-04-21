# Railway Deployment Guide

Повний гайд для розгортання Next.js та Strapi на Railway з GitHub.

## Prerequisite

1. GitHub account з вашим репозиторієм
2. Railway account (https://railway.app)
3. Git налаштований локально

## Step 1: Підготовка репозиторію

### 1.1 Переконатися що файли закомічені

```bash
cd /home/user/UNI/arcr/proj/practicum-2-3
git status
git add .
git commit -m "Full implementation of Headless CMS with Next.js and Strapi"
git push origin main
```

### 1.2 Перевірити структуру

```
practicum-2-3/
├── frontend/          # Next.js app
├── backend/           # Strapi app
├── docs/             # Documentation
└── README.md
```

## Step 2: Railway Backend (Strapi) Setup

### 2.1 Crear Railway Project

1. Йти на https://railway.app
2. Login/SignUp
3. Клікнути "Create Project"
4. Вибрати "Deploy from GitHub repo"
5. Авторизувати GitHub
6. Вибрати ваш репозиторій

### 2.2 Налаштувати Backend Service

1. Railway автоматично détectить `backend/package.json`
2. Клікнути на Backend service
3. Перейти до Settings

### 2.3 Змінити Root Directory

```
Root Directory: backend/
```

### 2.4 Налаштувати Environment Variables

Клікнути "Environment" і додати:

```
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
APP_KEYS=your-secret-key-here-min-32-chars
JWT_SECRET=your-jwt-secret-here
API_TOKEN_SALT=your-api-token-salt
DATABASE_CLIENT=postgres
```

### 2.5 Додати PostgreSQL Database

1. В Railway Project клікнути "Add Service"
2. Вибрати "PostgreSQL"
3. Railway автоматично додасть `DATABASE_URL`

### 2.6 Налаштувати Build & Start Commands

Settings → Deployment:

```
Build Command: npm install && npm run build
Start Command: npm start
```

### 2.7 Deploy

- Railway автоматично déployїє на git push
- Можете натиснути "Deploy" вручну
- Чекайте logs на успіх

### 2.8 Отримати API URL

- Перейти в Railway Dashboard
- Копіювати Domain для Backend
- Наприклад: `https://cms-backend-production.up.railway.app`

## Step 3: Railway Frontend (Next.js) Setup

### 3.1 Додати Frontend Service

1. В Railway Project клікнути "Add Service"
2. Вибрати "GitHub"
3. Вибрати ваш репозиторій

### 3.2 Налаштувати Frontend Service

1. Клікнути на Frontend service
2. Перейти до Settings
3. Встановити Root Directory: `frontend/`

### 3.3 Налаштувати Environment Variables

```
NEXT_PUBLIC_API_URL=https://cms-backend-production.up.railway.app/api
NODE_ENV=production
```

### 3.4 Налаштувати Build & Start Commands

```
Build Command: npm install && npm run build
Start Command: npm start
```

### 3.5 Deploy

- Railway розгортає автоматично
- Фронтенд буде доступний на Railway domain

## Step 4: Налаштування CORS на Strapi

### 4.1 Доступ до Strapi Admin

```
https://your-backend-domain/admin
```

### 4.2 Створити Адміна (перший раз)

1. Заповнити форму реєстрації
2. Подалі буде адміністратор
3. Зберегти пароль!

### 4.3 Налаштувати CORS

1. Перейти в Settings → Middlewares → CORS
2. Клікнути на CORS
3. Додати Allowed Origins:

```
https://your-frontend-domain.railway.app
http://localhost:3000
```

4. Зберегти

## Step 5: Налаштування Content Types в Strapi

### 5.1 Логін в Strapi Admin

```
https://your-backend-domain/admin
```

### 5.2 Створити Article Content Type

1. Settings → Content-Type Builder
2. Create new collection type "Article"
3. Додати поля:
   - `title` (String, required)
   - `description` (Text)
   - `content` (Rich Text, required)
   - `slug` (UID from title)
   - `category` (Enumeration: Technology, Business, Lifestyle, Other)
   - `publishedAt` (Date)

4. Зберегти і перезавантажити сервер

### 5.3 Налаштувати Permissions

1. Settings → Users & Permissions → Roles
2. Вибрати "Authenticated"
3. Для Articles дати дозволи:
   - find ✓
   - findOne ✓
   - create ✓
   - update ✓
   - delete ✓

4. Зберегти

### 5.4 Публічне Читання Content

1. Settings → Users & Permissions → Roles
2. Вибрати "Public"
3. Для Articles дати дозволи:
   - find ✓
   - findOne ✓

4. Зберегти

## Step 6: Тестування

### 6.1 Тест Реєстрації

```bash
curl -X POST https://your-backend-domain/api/auth/local/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

Має повернути JWT token.

### 6.2 Тест Логіну

```bash
curl -X POST https://your-backend-domain/api/auth/local \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "testuser",
    "password": "Test123!"
  }'
```

### 6.3 Тест Фронтенду

1. Відкрити https://your-frontend-domain
2. Перейти на `/signin` або `/signup`
3. Спробувати реєстрацію/логін

## Step 7: Моніторинг та Логи

### 7.1 Перегляд Логів

- Railway Dashboard → Service → Logs
- Real-time логи розгортання та помилок

### 7.2 Перевірка Status

- Railway Dashboard → Deployments
- Див. статус останнього deployment
- Перегляд Build & Start логів

## Step 8: CI/CD з GitHub

### 8.1 Auto Deploy на Push

Railway автоматично déployїє коли ви робите `git push main`:

```bash
git add .
git commit -m "Update features"
git push origin main
```

Railway автоматично:
1. Скачує новий код
2. Будує проект
3. Запускає сервер
4. Перевіряє health

### 8.2 Откат на Попередню Версію

- Railway Dashboard → Deployments
- Клікнути на попередній deployment
- Нажати "Rollback"

## Troubleshooting

### Problem: "Cannot find module"
**Solution**: Переконатися що `npm install` у build command

### Problem: "Connection refused to database"
**Solution**: Перевірити `DATABASE_URL` у environment variables

### Problem: "CORS error"
**Solution**: Додати frontend domain до CORS Allowed Origins у Strapi

### Problem: "Build fails"
**Solution**: 
1. Перевірити build logs у Railway
2. Переконатися що `package.json` у root directory
3. Переконатися що всі dependencies встановлені

### Problem: "Frontend can't connect to backend"
**Solution**:
1. Перевірити `NEXT_PUBLIC_API_URL` environment variable
2. Переконатися що backend running і доступний
3. Перевірити CORS налаштування

## Useful Railway Commands

### Дивитися всі Deployments

```bash
# Railway CLI (якщо встановлено)
railway logs
railway status
```

### Перезапустити Service

- Railway Dashboard → Service → More → Restart

### Видалити Environment Variable

- Railway Dashboard → Environment → Delete

## Наступні Кроки

1. ✅ Déployїти Backend (Strapi)
2. ✅ Déployїти Frontend (Next.js)
3. ✅ Налаштувати CORS
4. ✅ Створити Content Types
5. Додати SSL сертифікат (Railway робить це автоматично)
6. Налаштувати Custom Domain (опціонально)
7. Добавити Monitoring (Sentry, Datadog)
8. Налаштувати Backups (Railway робить автоматично)

## Контрольний Список

- [ ] GitHub репозиторій готовий
- [ ] Railway account створений
- [ ] Backend déployїв успішно
- [ ] PostgreSQL database з'єднаний
- [ ] Frontend déployїв успішно
- [ ] Environment variables встановлені
- [ ] CORS налаштований
- [ ] Content Types створені
- [ ] Permissions налаштовані
- [ ] Тести пройшли успішно
- [ ] Реєстрація/логін працюють
- [ ] Фронтенд можна відкрити

## Дебаг Информація

Якщо щось не працює, зберіть інформацію:

1. Backend logs:
   ```
   Railway Dashboard → Backend → Logs
   ```

2. Frontend logs:
   ```
   Railway Dashboard → Frontend → Logs
   ```

3. Browser console:
   ```
   F12 → Console tab
   ```

4. Network requests:
   ```
   F12 → Network tab → тестіруйте запити
   ```

5. Environment variables:
   ```
   Railway Dashboard → Service → Variables
   ```

## Підтримка

- Railway Docs: https://docs.railway.app
- Strapi Docs: https://docs.strapi.io
- Next.js Docs: https://nextjs.org/docs
