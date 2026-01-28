# Drag & Drop API Documentation

## Эндпоинт для перемещения задач

### `PUT /user/tasks/:id/move`

Перемещает задачу на указанную дату, обновляя название задачи с префиксом даты.

#### Параметры запроса
- `id` (path parameter) - ID задачи для перемещения

#### Тело запроса
```json
{
  "targetDate": "2024-12-25"
}
```

#### Заголовки
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

#### Ответы

**200 OK** - Задача успешно перемещена
```json
{
  "id": "clx1234567890",
  "name": "[2024-12-25] Название задачи",
  "priority": "medium",
  "isCompleted": false,
  "userId": "user123",
  "createdAt": "2024-01-28T10:00:00.000Z",
  "updatedAt": "2024-01-28T10:30:00.000Z"
}
```

**400 Bad Request** - Неверный формат даты
```json
{
  "message": ["targetDate must be a valid ISO 8601 date string"],
  "error": "Bad Request",
  "statusCode": 400
}
```

**401 Unauthorized** - Отсутствует или неверный токен
```json
{
  "message": "Unauthorized",
  "statusCode": 401
}
```

**404 Not Found** - Задача не найдена
```json
{
  "message": "Task not found",
  "error": "Not Found",
  "statusCode": 404
}
```

#### Логика работы

1. **Проверка существования задачи** - задача должна принадлежать текущему пользователю
2. **Извлечение чистого названия** - удаляется существующий префикс даты `[YYYY-MM-DD]`
3. **Формирование нового названия**:
   - Если `targetDate` = сегодня → название без префикса
   - Если `targetDate` ≠ сегодня → `[targetDate] название`
4. **Обновление в базе данных**

#### Примеры использования

**Перемещение на завтра:**
```bash
curl -X PUT http://localhost:3000/user/tasks/clx123/move \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
  -H "Content-Type: application/json" \
  -d '{"targetDate": "2024-01-29"}'
```

**Перемещение на сегодня:**
```bash
curl -X PUT http://localhost:3000/user/tasks/clx123/move \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..." \
  -H "Content-Type: application/json" \
  -d '{"targetDate": "2024-01-28"}'
```

#### Интеграция с фронтендом

Фронтенд использует хук `useMoveTask()`:
```typescript
const moveTask = useMoveTask();

// При drop события
await moveTask.mutateAsync({
  id: taskId,
  targetDate: "2024-12-25"
});
```

#### Тестирование

Запустите e2e тесты:
```bash
npm run test:e2e -- --testNamePattern="Task Move"
```

Тесты покрывают:
- ✅ Перемещение на конкретную дату
- ✅ Перемещение на сегодня (без префикса)
- ✅ Обновление существующего префикса
- ✅ Валидация формата даты
- ✅ Проверка авторизации
- ✅ Обработка несуществующих задач