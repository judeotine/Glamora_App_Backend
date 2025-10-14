import request from 'supertest';
import app from '../src/server';

describe('Design API', () => {
  let authToken: string;

  beforeAll(async () => {
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@glamora.com',
        password: 'password123',
      });
    authToken = loginResponse.body.data.token;
  });

  describe('POST /api/designs/generate', () => {
    it('should generate a new design', async () => {
      const response = await request(app)
        .post('/api/designs/generate')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          type: 'NECKLACE',
          style: 'Modern',
          description: 'Minimalist geometric pendant',
        });

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data.design).toHaveProperty('id');
      expect(response.body.data.design.type).toBe('NECKLACE');
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post('/api/designs/generate')
        .send({
          type: 'NECKLACE',
          style: 'Modern',
        });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/designs', () => {
    it('should list user designs', async () => {
      const response = await request(app)
        .get('/api/designs')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('designs');
      expect(response.body.data).toHaveProperty('pagination');
    });

    it('should support pagination', async () => {
      const response = await request(app)
        .get('/api/designs?page=1&limit=10')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.pagination.page).toBe(1);
      expect(response.body.data.pagination.limit).toBe(10);
    });
  });
});

