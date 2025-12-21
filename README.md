# 📘 ApniSec Application Documentation

Welcome to the documentation for **ApniSec** — a full-stack cybersecurity issue management platform built with modern Next.js, TypeScript, and robust backend architecture.

---

## 🚀 Overview

**ApniSec** is an intern assignment project that demonstrates:

- Secure custom authentication (JWT via cookies)
- OOP-based backend design with handlers, services, and repositories
- Rate limiting middleware
- Integration with email service (Resend)
- Frontend dashboard with issue creation, filtering, and management
- SEO optimization and responsive UI

---

## 📂 Table of Contents

- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Authentication](#authentication)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Frontend Pages](#frontend-pages)
- [Setup & Execution](#setup--execution)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [Contact](#contact)

---

## 🧰 Tech Stack

### Frontend

- Next.js 15+ (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Axios for HTTP requests

### Backend

- Next.js API Routes
- Object-Oriented Programming (OOP) Backend
- Custom JWT Auth
- Rate Limiting
- Resend Email Service

### Database

- PostgreSQL (Supabase)
- Prisma ORM

---

## 🏗️ Architecture

The project follows a **clear separation of concerns**:

```

backend/
├── handlers/        # route handlers (controllers)
├── services/        # business logic
├── repositories/    # database access
├── middlewares/     # auth & rate limiting
├── validators/      # input validation
├── errors/          # custom error classes
└── utils/           # helpers

```

---

## 🔐 Authentication

### Flow

1. User registers via `/api/auth/register`
2. Backend hashes password and stores user
3. User logs in via `/api/auth/login`
4. JWT tokens are set in **HTTP-Only cookies**
5. `proxy.ts` protects routes like `/dashboard`

No third-party providers (e.g., Auth0) are used — **fully custom JWT auth**.

---

## 🧰 API Endpoints

### 🧑‍💻 Authentication

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | User registration |
| POST   | `/api/auth/login`    | User login        |
| POST   | `/api/auth/logout`   | User logout       |
| GET    | `/api/auth/me`       | Get current user  |

### 🐞 Issue Management

| Method | Endpoint          | Description                 |
| ------ | ----------------- | --------------------------- |
| GET    | `/api/issues`     | List issues                 |
| POST   | `/api/issues`     | Create issue                |
| GET    | `/api/issues/:id` | Get single issue            |
| PUT    | `/api/issues/:id` | Update issue (status, data) |
| DELETE | `/api/issues/:id` | Delete an issue             |

---

## 🗄️ Database Schema

Here’s the **Prisma schema** for the core models:

```prisma
model User {
  id           String   @id @default(uuid())
  email        String   @unique
  password     String
  name         String?
  avatar       String
  refreshToken String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Issue {
  id          String   @id @default(uuid())
  userId      String
  type        String
  title       String
  description String
  priority    String?
  status      String   @default("Open")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
}
```

_(Modify fields as needed for your implementation)_

---

## 📄 Frontend Pages

| Route        | Description                     |
| ------------ | ------------------------------- |
| `/`          | Landing page with navigation    |
| `/login`     | User login                      |
| `/register`  | User registration               |
| `/dashboard` | Protected dashboard with issues |
| `/profile`   | User profile                    |

---

## ⚙️ Setup & Execution

### Clone the repository

```bash
git clone <YOUR_REPO_URL>
cd apnisec-assignment
```

### Install dependencies

```bash
npm i -g pnpm
pnpm install
```

### Prisma setup

```bash
pnpx prisma generate
pnpx prisma migrate dev
```

### Start development server

```bash
pnpm run dev
```

---

## 🔑 Environment Variables

Create a `.env.local` file:

```
DATABASE_URL=

JWTSECRET=
JWTREFRESHSECRET=
REFRESH_JWT_EXPIRES_IN=
JWT_EXPIRES_IN=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 📬 Contact

**Ravindra Yadav**

- `yadavra2005@gmail.com"`

Feel free to reach out for questions, clarifications, or feedback.
