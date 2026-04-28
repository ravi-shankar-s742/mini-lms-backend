#  Mini LMS Backend (CRM Integrated)

A scalable backend system for a Learning Management System (LMS) built using **Node.js, TypeScript, Prisma, and PostgreSQL**.

---

## 📌 Objective

This project demonstrates:

* Clean backend architecture
* Scalable data modeling
* API-first design for multiple clients (CRM, Student Portal)
* Authentication & role-based access

---

## 🏗️ Tech Stack

* **Backend:** Node.js + TypeScript (Express)
* **Database:** PostgreSQL
* **ORM:** Prisma
* **Authentication:** JWT
* **Validation:** Zod
* **API Docs:** Swagger UI

---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone https://github.com/ravi-shankar-s742/mini-lms-backend.git
cd mini-lms-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/lms_db
JWT_SECRET=your_secret_key
PORT=5000
```

> All required variables are listed in `.env.example`

### 4. Run migrations

```bash
npx prisma migrate dev
```
### 5. Seed Database

Populate database with sample data:

```bash
npx prisma db seed
```

### 6. Start server

```bash
npm run dev
```

---

## 🔐 Authentication & Authorization

* JWT-based authentication
* Separate login endpoints for Admin and Student
* Role-based access control (RBAC) via middleware
* Tokens expire in 1 day

---

## 📦 API Documentation

Swagger UI available at:

```
http://localhost:5000/api-docs
```

---

## 🧩 Core Modules

### 👨‍💼 Admin APIs

* Student Management (CRUD)
* Course & Lesson Management
* Course Enrollment Management
* Reports & Analytics

### 🎓 Student APIs

* View assigned courses
* Access lesson details
* Track and resume video progress
* View course completion progress

---

## 📊 Features Implemented

* CRUD for students, courses, lessons
* Course enrollment system
* Video progress tracking with resume support
* Auto-completion at 90% watch threshold
* Pagination on all list endpoints
* Consistent JSON response structure
* Central error handling middleware
* Request validation with Zod

---

## 🏗️ Architecture Decisions

### 1. Layered Architecture — Controller → Service → Repository

The project follows a strict 3-layer architecture:

- **Controllers** — Handle HTTP request/response only. No business logic.
- **Services** — Contain all business logic. Throw `AppError` for known failures.
- **Repositories** — Handle all database queries via Prisma. No business logic.

This separation means each layer can be tested, replaced, or modified independently without breaking the others.

### 2. Single `users` Table for Admins and Students

Both roles live in one table differentiated by a `role` enum (`ADMIN` | `STUDENT`). This avoids join complexity, keeps the JWT payload simple, and makes auth middleware straightforward — one token structure works for both portals.

### 3. Centralized Error Handling

A global error handling middleware is used to manage all application errors in one place. Controllers forward errors using `next(err)`, and the middleware ensures consistent response structure and status codes. Internal error details are logged, while clients receive safe, generic messages for unexpected failures.

### 5. `VideoProgress` Upsert Strategy

Progress tracking uses Prisma's `upsert` on the composite unique key `(studentId, lessonId)`. A single query handles both first-time tracking and resume updates — no N+1 problem, no separate insert/update logic.

### 6. Auto-Completion at 90% Threshold

When `watchPercentage >= 90`, the service automatically sets `isCompleted: true` and records `completedAt`. This logic lives in the service layer, not the controller or repository, keeping it testable and easy to change.

### 7. Zod Validation as Middleware

All request validation uses Zod schemas applied as middleware (`validate(schema)`) before the controller runs. Invalid requests are rejected before they touch any business logic. Validation schemas live in a dedicated `validators/` folder, separate from TypeScript types.


### 9. Security Practices

- Passwords hashed with `bcrypt`
- Environment variables are managed using `dotenv` to securely store credentials such as database connection strings and JWT secrets.
- JWT secret loaded from environment, never hardcoded
- Auth error messages are deliberately generic (`"Invalid email or password"`) to prevent user enumeration attacks
- `helmet` adds security headers on every response
- Request body size limited to `10kb` to prevent payload attacks
- Internal error details (stack traces, Prisma messages) never sent to client in production

### 10. Pagination on All List Endpoints

Every endpoint returning a list uses `page` and `limit` query parameters with a consistent `meta` envelope in the response — `{ total, page, limit, totalPages }`. This is handled by a shared `pagination.ts` utility to keep it consistent across all endpoints.

---

## 🗄️ Database Schema

| Table | Description |
|---|---|
| `users` | Stores both admins and students, differentiated by `role` |
| `courses` | Course records with reference to creating admin |
| `lessons` | Video lessons belonging to a course, ordered by `position` |
| `enrollments` | Many-to-many between students and courses, tracks who assigned |
| `video_progress` | Per-student per-lesson progress with resume position |

### Key Design Choices
- `enrollments` tracks `assignedBy` (which admin enrolled the student)
- `video_progress` has a composite unique constraint on `(studentId, lessonId)`
- All foreign keys use `onDelete: Cascade` to prevent orphaned records
- Indexes on all frequently queried foreign key fields

---
## 🧠 ER Diagram

Visual representation of database schema and relationships:

👉 [View ER Diagram](https://dbdiagram.io/d/Mini-LMS-ER-Diagram-69ef99ecca36f9c1b976949)


## 👤 Author

**Ravi Shankar Singh**