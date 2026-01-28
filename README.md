# TaskSync Backend MVP

Бэкенд приложения для управления задачами и продуктивностью с поддержкой техники Pomodoro, временных блоков и drag-and-drop функциональности.

## 🚀 Возможности

- **Управление задачами** - создание, редактирование, удаление и перемещение задач
- **Drag & Drop** - перемещение задач между датами с автоматическим обновлением названий
- **Pomodoro Timer** - встроенная поддержка техники Pomodoro с сессиями и раундами
- **Временные блоки** - планирование времени с цветовой кодировкой
- **JWT Аутентификация** - безопасная авторизация пользователей
- **Приоритеты задач** - система приоритетов (low, medium, high)

## 🛠 Технологический стек

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **Password Hashing**: Argon2
- **Testing**: Jest + Supertest

## 📋 Требования

- Node.js 18+
- PostgreSQL 12+
- Yarn или npm

## ⚡ Быстрый старт

### 1. Клонирование репозитория
```bash
git clone https://github.com/HollyGooffy/task-sync-backend-mvp.git
cd task-sync-backend-mvp
```

### 2. Установка зависимостей
```bash
yarn install
```

### 3. Настройка окружения
Создайте файл `.env` на основе `.env.local`:
```bash
cp .env.local .env
```

Настройте переменные окружения:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/tasksync"
JWT_SECRET="your-secret-key"
```

### 4. Настройка базы данных
```bash
# Применить миграции
npx prisma migrate deploy

# Генерация Prisma Client
npx prisma generate
```

### 5. Запуск приложения
```bash
# Режим разработки
yarn start:dev

# Продакшн
yarn start:prod
```

## 🐳 Docker

Запуск с помощью Docker Compose:
```bash
docker-compose up -d
```

## 📚 API Документация

### Аутентификация
- `POST /auth/register` - Регистрация пользователя
- `POST /auth/login` - Вход в систему
- `POST /auth/logout` - Выход из системы
- `GET /auth/profile` - Получение профиля пользователя

### Задачи
- `GET /user/tasks` - Получение всех задач пользователя
- `POST /user/tasks` - Создание новой задачи
- `PUT /user/tasks/:id` - Обновление задачи
- `DELETE /user/tasks/:id` - Удаление задачи
- `PUT /user/tasks/:id/move` - Перемещение задачи на другую дату

### Временные блоки
- `GET /user/time-blocks` - Получение временных блоков
- `POST /user/time-blocks` - Создание временного блока
- `PUT /user/time-blocks/:id` - Обновление временного блока
- `DELETE /user/time-blocks/:id` - Удаление временного блока

### Pomodoro
- `GET /user/timer` - Получение настроек таймера
- `PUT /user/timer` - Обновление настроек таймера

Подробная документация по Drag & Drop API доступна в [API_DRAG_DROP.md](./API_DRAG_DROP.md)

## 🧪 Тестирование

```bash
# Unit тесты
yarn test

# E2E тесты
yarn test:e2e

# Покрытие кода
yarn test:cov

# Тесты в watch режиме
yarn test:watch
```

## 📁 Структура проекта

```
src/
├── auth/           # Модуль аутентификации
├── config/         # Конфигурация приложения
├── task/           # Модуль управления задачами
├── time-block/     # Модуль временных блоков
├── timer/          # Модуль Pomodoro таймера
├── user/           # Модуль пользователей
├── app.module.ts   # Главный модуль приложения
├── main.ts         # Точка входа
└── prisma.service.ts # Сервис для работы с БД
```

## 🔧 Скрипты

```bash
# Разработка
yarn start:dev          # Запуск в режиме разработки
yarn start:dev:full     # Запуск с автостартом БД

# База данных
yarn db:start           # Запуск PostgreSQL
yarn db:stop            # Остановка PostgreSQL
yarn db:status          # Статус PostgreSQL

# Сборка и продакшн
yarn build              # Сборка проекта
yarn start:prod         # Запуск в продакшн режиме

# Качество кода
yarn lint               # Проверка ESLint
yarn format             # Форматирование Prettier
```

## 🔐 Безопасность

- Пароли хешируются с помощью Argon2
- JWT токены для аутентификации
- Валидация входных данных с class-validator
- CORS настроен для безопасности

## 🚀 Деплой

1. Настройте переменные окружения для продакшн
2. Соберите проект: `yarn build`
3. Запустите миграции: `npx prisma migrate deploy`
4. Запустите приложение: `yarn start:prod`

## 📝 Лицензия

Этот проект использует лицензию UNLICENSED.
