import request from 'supertest';
import app from '../src/server';

describe('Cart API', () => {
  let authToken: string;
  let productId: string;

  beforeAll(async () => {
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@glamora.com',
        password: 'password123',
      });
    authToken = loginResponse.body.data.token;

    const productsResponse = await request(app).get('/api/products');
    productId = productsResponse.body.data.products[0]?.id;
  });

  describe('POST /api/cart/add', () => {
    it('should add item to cart', async () => {
      const response = await request(app)
        .post('/api/cart/add')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          productId,
          quantity: 2,
        });

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('success');
      expect(response.body.data.item.quantity).toBe(2);
    });

    it('should require authentication', async () => {
      const response = await request(app)
        .post('/api/cart/add')
        .send({
          productId,
          quantity: 1,
        });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/cart', () => {
    it('should get cart items', async () => {
      const response = await request(app)
        .get('/api/cart')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('success');
      expect(response.body.data).toHaveProperty('items');
      expect(response.body.data).toHaveProperty('total');
    });
  });

  describe('PUT /api/cart/:itemId', () => {
    it('should update cart item quantity', async () => {
      const cartResponse = await request(app)
        .get('/api/cart')
        .set('Authorization', `Bearer ${authToken}`);

      const itemId = cartResponse.body.data.items[0]?.id;

      if (itemId) {
        const response = await request(app)
          .put(`/api/cart/${itemId}`)
          .set('Authorization', `Bearer ${authToken}`)
          .send({ quantity: 3 });

        expect(response.status).toBe(200);
      }
    });
  });
});

