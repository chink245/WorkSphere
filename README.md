# WorkSphere

**Multi-Organization Project and Task Management Platform**

WorkSphere is a role-based project management platform designed to help organizations manage users, projects, tasks, and collaboration through a centralized application.

## 1. Technology Stack

### Frontend
- Next.js App Router
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- bcryptjs

### Testing
- Vitest
- Supertest

## 2. Project Structure

```text
WorkSphere/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   ├── prisma/
│   ├── tests/
│   │   └── auth.test.ts
│   └── package.json
│
└── frontend/
    ├── app/
    ├── components/
    ├── hooks/
    ├── lib/
    ├── providers/
    ├── public/
    ├── services/
    ├── src/
    ├── tests/
    ├── types/
    └── README.md
```

## 3. Implemented Features

- User registration with organization creation.
- User login using email and password.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization.
- Separate dashboard routes for Admin, Owner, Manager, and Member.
- Protected user routes.
- Logout and authentication redirect handling.
- PostgreSQL database integration through Prisma.

## 4. User Roles

| Role | Description |
|---|---|
| Admin | Platform administration |
| Owner | Organization management |
| Manager | Project management |
| Member | Team member access |

## 5. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register organization and owner |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/users/me` | Get authenticated user |
| GET | `/api/users/admin` | Admin-only endpoint |
| GET | `/api/health` | Check API and database connection |

### Registration Request

```json
{
  "name": "Test User",
  "organizationName": "Test Organization",
  "email": "test@example.com",
  "password": "Test@12345"
}
```

### Login Request

```json
{
  "email": "test@example.com",
  "password": "Test@12345"
}
```

Protected endpoints require a JWT:

```text
Authorization: Bearer <token>
```

## 6. Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_secret
```

Configure PostgreSQL and apply database migrations:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:3000`.

Never commit environment files containing real credentials.

## 7. Database

WorkSphere uses PostgreSQL with Prisma ORM.

Database schema and migrations are maintained in the backend Prisma directory.

## 8. Automated Testing

Backend automated tests use Vitest and Supertest.

Run tests from the backend directory:

```bash
cd backend
npm test
```

### Current Test Coverage

- Successful registration.
- Missing registration fields.
- Duplicate email.
- Successful login.
- Invalid login credentials.
- Missing authentication token.
- Invalid JWT.
- Authenticated user access.
- Unauthorized role access.
- Authorized admin access.

**Latest test result: 10 tests passed.**

Authentication service operations are mocked in these tests to avoid changing actual database records.

## 9. Security and Design Decisions

- Frontend and backend are maintained as separate application layers.
- Express routes use controllers and services.
- JWT middleware verifies authenticated requests.
- Role middleware enforces role-based access.
- Passwords are hashed before database storage.
- Input validation is performed before registration and login.
- Automated tests cover authentication and authorization behavior.

## 10. Assessment Evidence

Evidence to maintain for Assessment 01:

- Signup and login screenshots.
- Role-specific dashboard screenshots.
- Protected route testing evidence.
- Backend automated test execution screenshot.
- API request and response evidence.
- Git commit history.

## 11. Project Status

Assessment 01 is in progress. Remaining requirements must be verified against the original assessment brief before submission.

**Project:** WorkSphere  
**Purpose:** Multi-Organization Project and Task Management Platform
