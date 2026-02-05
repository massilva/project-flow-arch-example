import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AuthController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const uniqueEmail = `test-${Date.now()}@example.com`;
  const password = 'password123';

  it('/auth/register (POST)', () => {
    return request(app.getHttpServer())
      .post('/auth/register')
      .send({
        email: uniqueEmail,
        password: password,
        name: 'Test E2E User',
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.email).toBe(uniqueEmail);
        expect(res.body).not.toHaveProperty('password');
      });
  });

  it('/auth/login (POST)', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: uniqueEmail,
        password: password,
      })
      .expect(200);

    expect(response.body).toHaveProperty('access_token');
    expect(response.body.user.email).toBe(uniqueEmail);
    return response.body.access_token;
  });

  it('/auth/login (POST) - invalid credentials', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: uniqueEmail,
        password: 'wrong_password',
      })
      .expect(401);
  });

  it('Protected route should return 401 without token (/roles POST)', () => {
    return request(app.getHttpServer())
      .post('/roles')
      .send({ name: 'Admin' })
      .expect(401);
  });

  it('Public route should return 200 without token (/roles GET)', () => {
    return request(app.getHttpServer()).get('/roles').expect(200);
  });

  it('Protected route should return 201 with valid token (/roles POST)', async () => {
    // 1. Login to get token
    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: uniqueEmail,
        password: password,
      });

    const token = loginRes.body.access_token;

    // 2. Use token for protected route
    return request(app.getHttpServer())
      .post('/roles')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `Role-${Date.now()}` })
      .expect(201);
  });
});
