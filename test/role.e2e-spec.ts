/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('RoleController (e2e)', () => {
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

  const roleDto = { name: 'E2E Role', description: 'E2E Desc' };
  let roleId: string;

  it('/roles (POST)', () => {
    return request(app.getHttpServer())
      .post('/roles')
      .send(roleDto)
      .expect(201)
      .then((res) => {
        expect(res.body.id).toBeDefined();
        roleId = res.body.id;
        expect(res.body.name).toEqual(roleDto.name);
      });
  });

  it('/roles (POST) - Fail on validation', () => {
    return request(app.getHttpServer())
      .post('/roles')
      .send({ name: '' })
      .expect(400)
      .expect((res) => {
        expect(res.body.message).toEqual(
          expect.arrayContaining(['O nome não pode ser vazio']),
        );
      });
  });

  it('/roles (GET)', () => {
    return request(app.getHttpServer())
      .get('/roles')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        const role = res.body.find((r: any) => r.id === roleId);
        expect(role).toBeDefined();
      });
  });

  it('/roles/:id (GET)', () => {
    return request(app.getHttpServer())
      .get(`/roles/${roleId}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toEqual(roleId);
        expect(res.body.name).toEqual(roleDto.name);
      });
  });

  it('/roles/:id (PATCH)', () => {
    const updateDto = { description: 'Updated E2E Desc' };
    return request(app.getHttpServer())
      .patch(`/roles/${roleId}`)
      .send(updateDto)
      .expect(200)
      .expect((res) => {
        expect(res.body.description).toEqual(updateDto.description);
      });
  });

  it('/roles/:id (DELETE)', () => {
    return request(app.getHttpServer()).delete(`/roles/${roleId}`).expect(200);
  });
});
