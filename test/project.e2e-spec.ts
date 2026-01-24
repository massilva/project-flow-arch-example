/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('ProjectController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ transform: true, whitelist: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  const projectDto = { name: 'E2E Project', type: 'Test', status: 'Active' };
  let projectId: string;

  it('/projects (POST)', () => {
    return request(app.getHttpServer())
      .post('/projects')
      .send(projectDto)
      .expect(201)
      .then((res) => {
        expect(res.body.id).toBeDefined();
        projectId = res.body.id;
        expect(res.body.name).toEqual(projectDto.name);
      });
  });

  it('/projects (POST) - Fail Validation', () => {
    return request(app.getHttpServer())
      .post('/projects')
      .send({ name: '' })
      .expect(400);
  });

  it('/projects (GET)', () => {
    return request(app.getHttpServer())
      .get('/projects')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        const project = res.body.find((p: any) => p.id === projectId);
        expect(project).toBeDefined();
      });
  });

  it('/projects/:id (GET)', () => {
    return request(app.getHttpServer())
      .get(`/projects/${projectId}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toEqual(projectId);
      });
  });

  it('/projects/:id (PATCH)', () => {
    const updateDto = { name: 'Updated E2E Project' };
    return request(app.getHttpServer())
      .patch(`/projects/${projectId}`)
      .send(updateDto)
      .expect(200)
      .expect((res) => {
        expect(res.body.name).toEqual(updateDto.name);
      });
  });

  it('/projects/:id (DELETE)', () => {
    return request(app.getHttpServer())
      .delete(`/projects/${projectId}`)
      .expect(200);
  });
});
