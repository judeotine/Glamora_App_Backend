# Glamora Backend API

AI-powered jewelry design platform backend built with Node.js, Express, TypeScript, and Prisma.

## Features

- JWT Authentication with refresh tokens
- AI Design Generation API
- E-commerce (Products, Cart, Orders)
- Wishlist Management
- Social Feed
- Push Notifications
- PostgreSQL with Prisma ORM
- Input Validation with Zod
- Request Logging with Winston
- Security with Helmet & Rate Limiting

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your configuration.

3. Setup database:
```bash
npx prisma generate
npx prisma migrate dev
```

4. Start development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Designs
- `POST /api/designs/generate` - Generate AI design
- `GET /api/designs` - List user designs
- `GET /api/designs/:id` - Get design details
- `PUT /api/designs/:id` - Update design
- `DELETE /api/designs/:id` - Delete design

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - List orders
- `GET /api/orders/:id` - Get order details

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run prisma:studio` - Open Prisma Studio

## License

MIT

