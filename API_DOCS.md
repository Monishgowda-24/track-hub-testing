# SkillConnect REST API Documentation

Base URL: `http://localhost:5000/api`

Authenticated endpoints require header:
`Authorization: Bearer <JWT_TOKEN>`

## 1. Authentication (`/auth`)
- `POST /auth/register` — Register a new participant or instructor (`name`, `email`, `password`, `role`, `location`).
- `POST /auth/login` — Authenticate user and receive JWT token + user profile.
- `POST /auth/logout` — Log out session.
- `GET /auth/me` — Get current authenticated user profile.
- `PUT /auth/profile` — Update current user profile (`name`, `bio`, `phone`, `location`, `expertise`, `interests`).
- `PUT /auth/change-password` — Change password (`currentPassword`, `newPassword`).
- `POST /auth/forgot-password` — Request password reset token.
- `POST /auth/reset-password/:token` — Reset password using token.

## 2. Users & Instructors (`/users`)
- `GET /users/instructors` — Public list of active instructors.
- `GET /users` *(Admin)* — List/filter all users (`role`, `status`, `search`).
- `GET /users/instructors/stats` *(Admin)* — Instructors with workshop & rating statistics.
- `POST /users` *(Admin)* — Create a user with any role.
- `PUT /users/:id` *(Admin)* — Update user role or active status.
- `DELETE /users/:id` *(Admin)* — Delete user.

## 3. Workshops (`/workshops`)
- `GET /workshops` — Search, filter (`q`, `category`, `date`, `location`, `skillLevel`, `instructor`, `availability`, `status`, `featured`), sort (`newest`, `oldest`, `popular`, `date_asc`), paginate.
- `GET /workshops/categories` — Aggregated categories with counts.
- `GET /workshops/my-workshops` *(Instructor/Admin)* — Workshops taught by logged-in instructor.
- `GET /workshops/:id` — Full workshop details, reviews, and user's registration status.
- `POST /workshops` *(Instructor/Admin)* — Create a workshop.
- `PUT /workshops/:id` *(Owning Instructor/Admin)* — Update workshop (notifies registered learners on schedule change or cancellation).
- `DELETE /workshops/:id` *(Owning Instructor/Admin)* — Delete workshop.
- `POST /workshops/:id/materials` *(Owning Instructor/Admin)* — Upload file (`multipart/form-data`) or attach resource URL.
- `DELETE /workshops/:id/materials/:materialId` *(Owning Instructor/Admin)* — Remove material.
- `POST /workshops/:id/announce` *(Owning Instructor/Admin)* — Send announcement notification to registered participants.

## 4. Registrations (`/registrations`)
- `POST /registrations` *(Auth)* — Register for workshop (`workshopId`). Enforces seat capacity, deadline, and duplicate prevention.
- `GET /registrations/my` *(Auth)* — Current user's registration history.
- `PUT /registrations/:id/cancel` *(Owner/Admin)* — Cancel registration before deadline and release seat.
- `GET /registrations/workshop/:workshopId` *(Owning Instructor/Admin)* — Workshop participants list.
- `GET /registrations` *(Admin)* — All registrations across platform.
- `PUT /registrations/:id/status` *(Owning Instructor/Admin)* — Update registration status.

## 5. Attendance (`/attendance`)
- `POST /attendance` *(Owning Instructor/Admin)* — Mark `Present`, `Absent`, or `Late` (supports batch `records`).
- `GET /attendance/my` *(Auth)* — Participant attendance history and automatic attendance percentage.
- `GET /attendance/workshop/:workshopId` *(Owning Instructor/Admin)* — Workshop attendance logs and enrolled roster.
- `GET /attendance` *(Admin)* — Platform-wide attendance records.

## 6. Learning Progress (`/progress`)
- `GET /progress/my` *(Auth)* — Participant progress records across workshops.
- `PUT /progress/:id/participant-update` *(Owner)* — Mark tasks complete/pending or submit assignment.
- `GET /progress/workshop/:workshopId` *(Owning Instructor/Admin)* — Enrolled participants' progress records.
- `PUT /progress/:id` *(Owning Instructor/Admin)* — Update completion percentage, assignment status, milestones, and instructor feedback.

## 7. Certificates (`/certificates`)
- `GET /certificates/my` *(Auth)* — Earned certificates and workshop eligibility breakdown.
- `POST /certificates/generate` *(Auth/Instructor/Admin)* — Issue certificate when completion & attendance criteria are satisfied.
- `GET /certificates/:id/download` *(Owner/Instructor/Admin)* — Download generated PDF certificate.
- `GET /certificates/verify/:certificateId` — Public certificate verification endpoint.
- `GET /certificates` *(Admin)* — List all issued certificates.

## 8. Feedback (`/feedback`)
- `GET /feedback/testimonials` — Public featured positive reviews.
- `GET /feedback/workshop/:workshopId` — Public approved workshop reviews.
- `GET /feedback/my` *(Auth)* — Participant's submitted reviews.
- `GET /feedback/instructor` *(Instructor/Admin)* — Reviews for instructor's workshops.
- `GET /feedback` *(Admin)* — All platform feedback.
- `POST /feedback` *(Auth)* — Submit workshop & instructor ratings (`1-5`) and comments.
- `PUT /feedback/:id/moderate` *(Admin)* — Approve/hide or feature feedback.
- `DELETE /feedback/:id` *(Owner/Admin)* — Delete feedback.

## 9. Notifications (`/notifications`)
- `GET /notifications` *(Auth)* — List notifications + `unreadCount`.
- `PUT /notifications/:id/read` *(Auth)* — Mark notification read.
- `PUT /notifications/read-all` *(Auth)* — Mark all notifications read.
- `DELETE /notifications/:id` *(Auth)* — Delete notification.

## 10. Analytics & Reports (`/analytics`)
- `GET /analytics/public` — Public homepage platform statistics.
- `GET /analytics/participant` *(Auth)* — Participant dashboard KPIs & charts.
- `GET /analytics/instructor` *(Instructor/Admin)* — Instructor dashboard KPIs & charts.
- `GET /analytics/admin` *(Admin)* — Admin KPIs, growth/popularity/attendance charts, and recent registrations.
- `GET /analytics/reports/export?type=registrations|attendance|workshops|users&format=csv|json` *(Admin)* — Export CSV or JSON report.
