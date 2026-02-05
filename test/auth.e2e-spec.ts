import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

interface RegisterResponse {
  id: string;
  email: string;
}

interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  let server: App;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
    server = app.getHttpServer() as App;
  });

  afterAll(async () => {
    await app.close();
  });

  const uniqueEmail = `test-${Date.now()}@example.com`;
  const password = 'password123';

  it('/auth/register (POST)', () => {
    return request(server)
      .post('/auth/register')
      .send({
        email: uniqueEmail,
        password: password,
        name: 'Test E2E User',
      })
      .expect(201)
      .expect((res: { body: RegisterResponse }) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body.email).toBe(uniqueEmail);
        expect(res.body).not.toHaveProperty('password');
      });
  });

  it('/auth/login (POST)', async () => {
    const response = await request(server)
      .post('/auth/login')
      .send({
        email: uniqueEmail,
        password: password,
      })
      .expect(200);

    const body = response.body as LoginResponse;
    expect(body).toHaveProperty('access_token');
    expect(body.user.email).toBe(uniqueEmail);
  });

  it('/auth/login (POST) - invalid credentials', () => {
    return request(server)
      .post('/auth/login')
      .send({
        email: uniqueEmail,
        password: 'wrong_password',
      })
      .expect(401);
  });

  it('Protected route should return 401 without token (/roles POST)', () => {
    return request(server).post('/roles').send({ name: 'Admin' }).expect(401);
  });

  it('Public route should return 200 without token (/roles GET)', () => {
    return request(server).get('/roles').expect(200);
  });

  it('Protected route should return 201 with valid token (/roles POST)', async () => {
    // 1. Login to get token
    const loginRes = await request(server).post('/auth/login').send({
      email: uniqueEmail,
      password: password,
    });

    const body = loginRes.body as LoginResponse;
    const token = body.access_token;

    // 2. Use token for protected route
    return request(server)
      .post('/roles')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: `Role-${Date.now()}` })
      .expect(201);
  });
});
