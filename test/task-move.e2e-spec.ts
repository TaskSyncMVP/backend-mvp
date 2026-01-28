import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma.service';

describe('Task Move (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let authToken: string;
  let userId: string;
  let taskId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    await app.init();

    // Создаем тестового пользователя и получаем токен
    const testUser = {
      email: 'test-move@example.com',
      password: 'password123',
      name: 'Test User'
    };

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(testUser);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: testUser.email,
        password: testUser.password
      });

    authToken = loginResponse.body.accessToken;
    userId = loginResponse.body.user.id;
  });

  beforeEach(async () => {
    // Создаем тестовую задачу
    const taskResponse = await request(app.getHttpServer())
      .post('/user/tasks')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        name: 'Test Task for Moving',
        priority: 'medium'
      });

    taskId = taskResponse.body.id;
  });

  afterEach(async () => {
    // Очищаем задачи после каждого теста
    await prisma.task.deleteMany({
      where: { userId }
    });
  });

  afterAll(async () => {
    // Очищаем пользователя
    await prisma.user.delete({
      where: { id: userId }
    });
    await app.close();
  });

  describe('/user/tasks/:id/move (PUT)', () => {
    it('should move task to specific date', async () => {
      const targetDate = '2024-12-25';
      
      const response = await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate })
        .expect(200);

      expect(response.body.name).toBe(`[${targetDate}] Test Task for Moving`);
      expect(response.body.id).toBe(taskId);
    });

    it('should move task to today (no date prefix)', async () => {
      const today = new Date().toISOString().split('T')[0];
      
      const response = await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate: today })
        .expect(200);

      expect(response.body.name).toBe('Test Task for Moving');
      expect(response.body.id).toBe(taskId);
    });

    it('should update existing date prefix when moving task', async () => {
      // Сначала перемещаем задачу на одну дату
      await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate: '2024-12-20' });

      // Затем перемещаем на другую дату
      const newTargetDate = '2024-12-25';
      const response = await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate: newTargetDate })
        .expect(200);

      expect(response.body.name).toBe(`[${newTargetDate}] Test Task for Moving`);
    });

    it('should return 400 for invalid date format', async () => {
      await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate: 'invalid-date' })
        .expect(400);
    });

    it('should return 401 without auth token', async () => {
      await request(app.getHttpServer())
        .put(`/user/tasks/${taskId}/move`)
        .send({ targetDate: '2024-12-25' })
        .expect(401);
    });

    it('should return 404 for non-existent task', async () => {
      const fakeTaskId = 'non-existent-id';
      
      await request(app.getHttpServer())
        .put(`/user/tasks/${fakeTaskId}/move`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ targetDate: '2024-12-25' })
        .expect(404);
    });
  });
});