# Swasthya: BMI and Weight Management System

Backend server and PostgreSQL authentication database setup for **Swasthya** (ST5007CEM Web Development), following the classroom Express + PostgreSQL + JWT authentication architecture.

## Structure

- `backend/` — Express API server, PostgreSQL configuration, models, controllers, routes, middleware, validation, and database setup.
- `frontend/` — React pages, reusable UI and student components, API helpers, authentication context, route guards, and form validation.

## Sprint 4: Student records and access control

The `/students` page supports searching and reading student records for signed-in users. Admins can create, update, and delete records. The API checks the signed-in user's role before every write operation; hiding the controls in the frontend is not the only access check.

The student API is mounted at `/api/students`. Its table is created automatically when the backend starts.

To enable an admin account, add `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` to `backend/.env`. The backend creates or refreshes that account as an admin at startup. Regular sign-ups receive the `user` role.

## Run locally

1. Configure `backend/.env` with your PostgreSQL connection and JWT settings. Copy `backend/.env.example` as a starting point and set your own secrets.
2. Start the backend with `cd backend && npm run dev`.
3. Start the frontend in another terminal with `cd frontend && npm run dev`.
4. Sign in as the configured admin to manage student records. Other signed-in users can browse them.
