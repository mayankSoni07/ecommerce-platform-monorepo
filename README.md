# Ecommerce Platform Monorepo

A production-ready, full-featured ecommerce platform built with modern technologies. This monorepo contains both frontend (Next.js) and backend (Node.js/Express) applications with comprehensive features including authentication, product management, shopping cart, order processing, and more.

## 🚀 Features

### Frontend (Next.js)
- **Server-Side Rendering (SSR)** for optimal SEO and performance
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** for modern, responsive UI design
- **Zustand** for efficient state management
- **Axios** with interceptors for API communication
- **Authentication** with JWT tokens and refresh token rotation
- **Shopping Cart** with persistent state
- **Product Catalog** with search, filtering, and pagination
- **SEO Optimization** with meta tags, JSON-LD structured data, and sitemap
- **Responsive Design** optimized for all devices

### Backend (Node.js/Express)
- **RESTful API** with comprehensive endpoints
- **MongoDB** with Mongoose ODM
- **JWT Authentication** with refresh token rotation
- **Password Hashing** with bcryptjs
- **Input Validation** using Joi schemas
- **Rate Limiting** for API protection
- **Security Headers** with Helmet
- **Logging** with Winston
- **Error Handling** with centralized error management
- **Database Seeding** with sample data

### DevOps & Testing
- **Docker** containerization for both frontend and backend
- **Docker Compose** for local development
- **Jest** testing framework for both frontend and backend
- **ESLint & Prettier** for code quality
- **TypeScript** throughout the entire stack

## 📁 Project Structure

```
ecommerce-platform-monorepo/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/          # Next.js pages with SSR
│   │   ├── store/          # Zustand state management
│   │   ├── services/       # API service functions
│   │   ├── lib/            # Utility libraries (API client)
│   │   ├── utils/          # Helper functions
│   │   ├── types/          # TypeScript type definitions
│   │   ├── constants/      # App constants and routes
│   │   ├── styles/         # Global CSS and Tailwind
│   │   └── tests/          # Frontend test files
│   ├── public/             # Static assets
│   ├── Dockerfile          # Frontend Docker configuration
│   └── package.json        # Frontend dependencies
├── backend/                 # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middlewares/    # Custom middleware
│   │   ├── utils/          # Utility functions
│   │   ├── config/         # Configuration files
│   │   ├── jobs/           # Background jobs (seeding)
│   │   └── tests/          # Backend test files
│   ├── Dockerfile          # Backend Docker configuration
│   └── package.json        # Backend dependencies
├── docker-compose.yml      # Multi-container Docker setup
├── .env.example           # Environment variables template
└── package.json           # Root workspace configuration
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **Axios** - HTTP client with interceptors
- **React Hook Form** - Form handling
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library
- **Jest & React Testing Library** - Testing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **Winston** - Logging
- **Helmet** - Security headers
- **express-rate-limit** - Rate limiting
- **Jest & Supertest** - Testing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Docker and Docker Compose (optional)

### Option 1: Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-platform-monorepo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   
   # Backend
   PORT=5000
   NODE_ENV=development
   
   # Frontend
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
   
   # JWT Secrets (generate secure random strings)
   JWT_ACCESS_SECRET=your-super-secret-access-key
   JWT_REFRESH_SECRET=your-super-secret-refresh-key
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   
   # Security
   BCRYPT_ROUNDS=12
   SESSION_SECRET=your-session-secret
   
   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   
   # CORS
   CORS_ORIGIN=http://localhost:3000
   
   # Logging
   LOG_LEVEL=info
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

6. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

### Option 2: Docker Development

1. **Clone and setup environment**
   ```bash
   git clone <repository-url>
   cd ecommerce-platform-monorepo
   cp .env.example .env
   ```

2. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Seed the database** (optional)
   ```bash
   docker-compose exec backend npm run seed
   ```

## 📊 Database Seeding

The project includes a comprehensive seed script that creates:
- **Admin user**: `admin@ecommerce.com` / `Admin123!`
- **Regular user**: `user@example.com` / `User123!`
- **20 sample products** across different categories

Run the seed script:
```bash
# Local development
npm run seed

# Docker
docker-compose exec backend npm run seed
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage
```

### Frontend Tests
```bash
cd frontend
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage
```

## 📡 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new user account.

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "user"
    },
    "tokens": {
      "accessToken": "...",
      "refreshToken": "..."
    }
  }
}
```

#### POST /api/auth/login
Authenticate user and get tokens.

**Request:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

#### GET /api/auth/me
Get current user profile (requires authentication).

**Request:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Product Endpoints

#### GET /api/products
Get paginated list of products with optional filtering.

**Request:**
```bash
curl "http://localhost:5000/api/products?page=1&limit=10&category=electronics&minPrice=50&maxPrice=500&sort=price"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "_id": "...",
        "name": "iPhone 15 Pro Max",
        "description": "...",
        "price": 1199.99,
        "originalPrice": 1299.99,
        "category": "electronics",
        "images": ["..."],
        "stockQuantity": 50,
        "rating": 4.8,
        "reviewCount": 1247,
        "slug": "iphone-15-pro-max"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 20,
      "pages": 2
    }
  }
}
```

#### GET /api/products/:slug
Get single product by slug.

**Request:**
```bash
curl http://localhost:5000/api/products/iphone-15-pro-max
```

#### POST /api/products (Admin only)
Create a new product.

**Request:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "electronics",
    "stockQuantity": 100,
    "images": ["https://example.com/image.jpg"]
  }'
```

### Cart Endpoints

#### GET /api/cart
Get user's cart (requires authentication).

**Request:**
```bash
curl -X GET http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### POST /api/cart/add
Add item to cart.

**Request:**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID",
    "quantity": 2
  }'
```

#### PUT /api/cart/update
Update item quantity in cart.

**Request:**
```bash
curl -X PUT http://localhost:5000/api/cart/update \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PRODUCT_ID",
    "quantity": 3
  }'
```

#### DELETE /api/cart/remove/:productId
Remove item from cart.

**Request:**
```bash
curl -X DELETE http://localhost:5000/api/cart/remove/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 🔒 Security Features

- **JWT Authentication** with access and refresh tokens
- **Password Hashing** using bcryptjs with configurable rounds
- **Rate Limiting** to prevent abuse
- **Input Validation** using Joi schemas
- **Security Headers** via Helmet middleware
- **CORS Protection** with configurable origins
- **SQL Injection Protection** via Mongoose
- **XSS Protection** through input sanitization

## 🌐 SEO Features

- **Server-Side Rendering** for better search engine indexing
- **Dynamic Meta Tags** for each page
- **Open Graph** and Twitter Card support
- **JSON-LD Structured Data** for rich snippets
- **Dynamic Sitemap** generation at `/api/sitemap.xml`
- **Robots.txt** for search engine guidance
- **Canonical URLs** to prevent duplicate content

## 🚀 Deployment

### Production Build

1. **Build the applications**
   ```bash
   npm run build
   ```

2. **Start production servers**
   ```bash
   npm start
   ```

### Docker Production

1. **Build production images**
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml build
   ```

2. **Deploy with production configuration**
   ```bash
   docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

### Environment Variables for Production

Ensure you set secure values for:
- `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (use strong random strings)
- `SESSION_SECRET` (use a strong random string)
- `MONGODB_URI` (your production MongoDB connection string)
- `NODE_ENV=production`
- `CORS_ORIGIN` (your production frontend URL)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include error logs and steps to reproduce

## 🎯 Roadmap

- [ ] Payment integration (Stripe/PayPal)
- [ ] Order tracking and notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin dashboard
- [ ] Email templates
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features
