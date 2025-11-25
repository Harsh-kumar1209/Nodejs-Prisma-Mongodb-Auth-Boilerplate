# Node.js + Prisma Authentication Boilerplate

A production-ready authentication boilerplate built with Node.js, Express, Prisma, and MongoDB. This project provides a complete authentication system with JWT tokens, role-based access control, and best practices for building scalable APIs.

## 🚀 Features

- **Complete Authentication System**

  - User registration with validation
  - User login with JWT tokens
  - Access token (15 minutes expiration)
  - Refresh token mechanism (7 days expiration)
  - Secure password hashing with bcrypt
  - Token rotation and storage in database

- **Role-Based Access Control (RBAC)**

  - USER and ADMIN roles
  - Protected routes with authentication middleware
  - Role-based authorization middleware

- **Security Features**

  - Helmet.js for security headers
  - CORS configuration
  - Rate limiting (100 requests per 15 minutes)
  - Password strength validation
  - JWT token verification

- **Database & ORM**

  - Prisma ORM for type-safe database access
  - MongoDB database
  - Schema synchronization with db push
  - Optimized for NoSQL operations

- **Validation**

  - Request validation with Zod
  - Custom error messages
  - Type-safe validation schemas

- **Error Handling**

  - Global error handler
  - Custom API error class
  - Async error wrapper
  - Prisma error handling

- **Code Quality**
  - ES Modules
  - Clean architecture (Service → Controller → Route)
  - Modular folder structure
  - Comprehensive error handling

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ORM:** Prisma
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** Zod
- **Security:** Helmet, CORS, bcryptjs
- **Rate Limiting:** express-rate-limit

## 📁 Folder Structure

```
/
├── prisma/
│   └── schema.prisma          # Prisma schema with User model
├── src/
│   ├── config/
│   │   ├── database.js        # Prisma client configuration
│   │   └── env.js             # Environment variables configuration
│   ├── middlewares/
│   │   ├── authMiddleware.js  # JWT authentication & authorization
│   │   ├── errorHandler.js    # Global error handler
│   │   └── validateRequest.js # Request validation middleware
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.js  # Auth route handlers
│   │   │   ├── auth.routes.js      # Auth route definitions
│   │   │   ├── auth.service.js     # Auth business logic
│   │   │   └── auth.validators.js  # Auth validation schemas
│   │   └── user/
│   │       ├── user.controller.js  # User route handlers
│   │       ├── user.routes.js      # User route definitions
│   │       └── user.service.js     # User business logic
│   └── utils/
│       ├── ApiError.js        # Custom error class
│       ├── catchAsync.js      # Async error wrapper
│       └── generateTokens.js  # JWT token generation
├── .env.example               # Example environment variables
├── app.js                     # Express app configuration
├── package.json               # Project dependencies
├── server.js                  # Server entry point
└── README.md                  # Project documentation
```

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database (local or cloud)
- npm or yarn

### MongoDB Setup Options

**Option 1: Local MongoDB**

```bash
# Windows (if installed)
# MongoDB should be running on localhost:27017

# Or use Docker
docker run --name mongodb-auth -p 27017:27017 -d mongo:latest
```

**Option 2: MongoDB Atlas (Cloud - Free)**

1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Whitelist your IP address
5. Use the connection string in your `.env` file

### Steps

1. **Clone or download this project**

```bash
cd nodejs-prisma-auth-boilerplate
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env` file:

```env
DATABASE_URL="mongodb://localhost:27017/authdb"
JWT_ACCESS_SECRET="your-super-secret-access-key-change-this-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-this-in-production"
JWT_ACCESS_EXPIRES="15m"
JWT_REFRESH_EXPIRES="7d"
PORT=5000
NODE_ENV="development"
```

4. **Generate Prisma Client**

```bash
npm run prisma:generate
```

5. **Push database schema**

```bash
npm run prisma:push
```

This will synchronize your Prisma schema with MongoDB.

6. **Start the server**

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The server will start on `http://localhost:5000`

## 🔐 Environment Variables

| Variable              | Description                          | Default       |
| --------------------- | ------------------------------------ | ------------- |
| `DATABASE_URL`        | MongoDB connection string            | Required      |
| `JWT_ACCESS_SECRET`   | Secret key for access tokens         | Required      |
| `JWT_REFRESH_SECRET`  | Secret key for refresh tokens        | Required      |
| `JWT_ACCESS_EXPIRES`  | Access token expiration time         | `15m`         |
| `JWT_REFRESH_EXPIRES` | Refresh token expiration time        | `7d`          |
| `PORT`                | Server port                          | `5000`        |
| `NODE_ENV`            | Environment (development/production) | `development` |

## 🗄️ Database Schema

The User model includes:

- `id` (ObjectId, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (String: "USER" or "ADMIN")
- `refreshToken` (String, Nullable)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## 🌐 API Endpoints

### Authentication Routes

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "USER"  // Optional, defaults to USER
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Refresh Token

```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### Logout User

```http
POST /api/auth/logout
Authorization: Bearer <access-token>
```

### User Routes

#### Get Current User Profile

```http
GET /api/user/me
Authorization: Bearer <access-token>
```

#### Update Current User Profile

```http
PUT /api/user/me
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "name": "Updated Name"
}
```

#### Get All Users (Admin Only)

```http
GET /api/user/all
Authorization: Bearer <access-token>
```

### Health Check

```http
GET /health
```

## 📝 Example Requests

### 1. Register a new user

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "USER",
      "createdAt": "2025-11-25T00:00:00.000Z",
      "updatedAt": "2025-11-25T00:00:00.000Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
}
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

### 3. Get current user profile

```bash
curl -X GET http://localhost:5000/api/user/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Refresh access token

```bash
curl -X POST http://localhost:5000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

## 🔧 Prisma Commands

```bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to MongoDB (sync schema with database)
npm run prisma:push

# Open Prisma Studio (Database GUI)
npm run prisma:studio
```

**Note:** MongoDB with Prisma uses `db push` instead of migrations. This synchronizes your schema directly with the database.

## 🧪 Validation Rules

### Registration

- **Name:** 2-100 characters
- **Email:** Valid email format, converted to lowercase
- **Password:**
  - Minimum 8 characters
  - Maximum 100 characters
  - Must contain at least one uppercase letter
  - Must contain at least one lowercase letter
  - Must contain at least one number
- **Role:** Optional, either USER or ADMIN (defaults to USER)

### Login

- **Email:** Valid email format
- **Password:** Required

## 🛡️ Security Best Practices

- Passwords are hashed using bcrypt with a salt round of 12
- JWT tokens are signed with strong secret keys
- Access tokens expire after 15 minutes
- Refresh tokens expire after 7 days
- Refresh tokens are stored in the database
- Rate limiting prevents brute force attacks
- Helmet.js adds security headers
- Input validation prevents injection attacks
- CORS is configured properly

## 🚀 Deployment

1. Set `NODE_ENV=production` in your environment
2. Update `DATABASE_URL` to your production MongoDB connection string
3. Generate strong random strings for JWT secrets
4. Push schema to database: `npm run prisma:push`
5. Generate Prisma Client: `npm run prisma:generate`
6. Start the server: `npm start`

### MongoDB Cloud Options

- **MongoDB Atlas** (recommended): Free tier available at mongodb.com/cloud/atlas
- **MongoDB Cloud**: Digital Ocean, AWS, etc.

Get your connection string and use it in the `DATABASE_URL` environment variable.

## 📄 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Happy Coding!** 🎉
