# SkillConnect – Community Skill-Building Workshop Registration & Tracker

SkillConnect is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for discovering community workshops, registering for skill-building programs, tracking attendance and learning milestones, generating verifiable PDF certificates, and managing platform analytics across **Admin**, **Instructor**, and **Participant** roles.

## Features

- **Role-Based Authentication & Security**: JWT authentication, `bcryptjs` password hashing, forgot/reset password flow, protected routes, Helmet security headers, and rate limiting.
- **Workshop Discovery & Management**: Search & multi-criteria filtering (category, date, location, skill level, instructor, availability, status, sorting), capacity tracking, deadline enforcement, and instructor material uploads (`multer`).
- **Registration Engine**: Atomic seat reservation preventing overbooking and duplicate registrations, unique registration IDs (`REG-YYYY-XXXXXX`), cancellation before deadline, and registration history.
- **Attendance & Progress Tracking**: Instructor attendance marking (`Present`, `Absent`, `Late`), automatic attendance percentage calculation, interactive learning tasks, milestones, assignment submission/review, and instructor feedback.
- **Certificate Module**: Eligibility verification (completed status + >=70% attendance + >=80% progress), unique certificate IDs (`CERT-SC-YYYY-XXXXXXXX`), real PDF downloads (`pdfkit`), and public verification page (`/verify-certificate`).
- **Feedback & Testimonials**: 1–5 star workshop and instructor ratings, moderation controls, and featured community testimonials.
- **In-App Notification Center**: Real-time unread count and notifications for registrations, cancellations, schedule updates, materials, announcements, progress updates, and certificates.
- **Analytics & Reports**: Recharts dashboards for Participant, Instructor, and Admin plus CSV/JSON report exports.
- **Modern UI/UX**: Tailwind CSS SaaS layout with responsive sidebars, dark/light mode toggle, loading states, empty states, and toast notifications.

## Project Structure

```
skillconnect/
├── backend/
│   ├── config/          # Environment & MongoDB connection (with embedded fallback)
│   ├── controllers/     # Route business logic
│   ├── middleware/      # JWT auth, RBAC, Multer uploads, validation, error handler
│   ├── models/          # 8 Mongoose schemas with ObjectId relations & indexes
│   ├── routes/          # Express REST API routes
│   ├── services/        # Certificate PDF & notification services
│   ├── utilities/       # ID generators, async handler, sample data seeder
│   └── tests/           # End-to-end API integration test suite
└── frontend/
    └── src/
        ├── assets/      # SkillConnect SVG brand logo
        ├── components/  # Reusable UI, charts, modals, workshop cards, notifications
        ├── context/     # Auth, Theme (Dark/Light), Notification providers
        ├── hooks/       # Custom React hooks
        ├── layouts/     # Public navbar layout & Role-aware Dashboard sidebar layout
        ├── pages/       # Public, Auth, Participant, Instructor, Admin, Shared pages
        ├── routes/      # ProtectedRoute & role-based redirect helpers
        └── services/    # Configured Axios client & API modules
```

## Quick Start (Local Development)

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Configure environment variables**:
   - Copy `backend/.env.example` to `backend/.env` and update `MONGODB_URI` / `JWT_SECRET`.
   - Note: By default in development, `USE_MEMORY_DB=true` (or `ENABLE_MEMORY_FALLBACK=true`) runs a persisted embedded MongoDB instance in `backend/.data/mongodb` if a standalone `mongod` server is not running on port `27017`. To connect to your own MongoDB or MongoDB Atlas, set `USE_MEMORY_DB=false` and provide `MONGODB_URI`.

3. **Seed sample data** (also runs automatically on first boot if database is empty):
   ```bash
   npm run seed
   ```

4. **Run Backend & Frontend together**:
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000/api`

5. **Run Automated Integration Tests**:
   ```bash
   npm test
   ```

## Demo Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@skillconnect.org` | `Password123!` |
| **Instructor** | `elena@skillconnect.org` | `Password123!` |
| **Participant** | `alex@skillconnect.org` | `Password123!` |
