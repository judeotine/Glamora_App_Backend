# Glamora API Documentation

Base URL: `https://api.glamora.app` (production) or `http://localhost:3000` (development)

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (201)**:
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "clx123...",
      "email": "john@example.com",
      "name": "John Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "user": { ... },
    "token": "...",
    "refreshToken": "..."
  }
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### AI Design Generation

#### Generate Design
```http
POST /api/designs/generate
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "NECKLACE",
  "style": "Modern",
  "description": "Minimalist geometric pendant with diamonds"
}
```

**Response (201)**:
```json
{
  "status": "success",
  "data": {
    "design": {
      "id": "clx456...",
      "type": "NECKLACE",
      "style": "Modern",
      "imageUrl": "https://...",
      "createdAt": "2024-01-15T..."
    }
  }
}
```

#### List Designs
```http
GET /api/designs?page=1&limit=20
Authorization: Bearer <token>
```

#### Remix Design
```http
POST /api/designs/:id/remix
Authorization: Bearer <token>
Content-Type: application/json

{
  "modifications": {
    "style": "Classic",
    "description": "Add more ornate details"
  }
}
```

### Products

#### List Products
```http
GET /api/products?page=1&limit=20&category=Necklaces&minPrice=500&maxPrice=2000
```

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "products": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

#### Get Product Details
```http
GET /api/products/:id
```

### Shopping Cart

#### Get Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

**Response**:
```json
{
  "status": "success",
  "data": {
    "items": [
      {
        "id": "...",
        "product": { ... },
        "quantity": 2
      }
    ],
    "total": 4998
  }
}
```

#### Add to Cart
```http
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "clx789...",
  "quantity": 1
}
```

#### Update Cart Item
```http
PUT /api/cart/:itemId
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove from Cart
```http
DELETE /api/cart/:itemId
Authorization: Bearer <token>
```

### Orders

#### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "...",
      "quantity": 1,
      "price": 2499
    }
  ],
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "USA"
  }
}
```

#### List Orders
```http
GET /api/orders?page=1&limit=20
Authorization: Bearer <token>
```

#### Get Order Details
```http
GET /api/orders/:id
Authorization: Bearer <token>
```

### Wishlist

#### Get Wishlist
```http
GET /api/wishlist
Authorization: Bearer <token>
```

#### Add to Wishlist
```http
POST /api/wishlist/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "clx789..."
}
```

#### Remove from Wishlist
```http
DELETE /api/wishlist/:id
Authorization: Bearer <token>
```

### Notifications

#### List Notifications
```http
GET /api/notifications?page=1&limit=50
Authorization: Bearer <token>
```

#### Mark as Read
```http
PUT /api/notifications/:id/read
Authorization: Bearer <token>
```

#### Mark All as Read
```http
PUT /api/notifications/read-all
Authorization: Bearer <token>
```

### Social Feed

#### Get Feed
```http
GET /api/social/feed?page=1&limit=20
Authorization: Bearer <token>
```

#### Create Post
```http
POST /api/social/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Check out my new design!",
  "imageUrls": ["https://..."]
}
```

#### Like Post
```http
POST /api/social/posts/:postId/like
Authorization: Bearer <token>
```

#### Comment on Post
```http
POST /api/social/posts/:postId/comment
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Beautiful design!"
}
```

## Error Responses

```json
{
  "status": "error",
  "message": "Error description",
  "errors": [ ... ]
}
```

**Common Status Codes**:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `401`: Unauthorized (invalid/missing token)
- `404`: Not Found
- `429`: Too Many Requests (rate limit)
- `500`: Internal Server Error

## Rate Limits

- Authentication endpoints: 5 requests per 15 minutes
- Design generation: 10 requests per hour
- General API: 100 requests per 15 minutes

## Pagination

All list endpoints support pagination:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

## Filtering & Sorting

Products support:
- `category`: Filter by category
- `minPrice` / `maxPrice`: Price range
- `sort`: `price_asc`, `price_desc`, `created_desc`

## Webhooks

### Stripe Webhooks
```http
POST /api/webhooks/stripe
```

Handles payment events for order processing.

## Testing

Use the test account for API testing:
- Email: `test@glamora.com`
- Password: `password123`

## Support

For API issues: api-support@glamora.com

