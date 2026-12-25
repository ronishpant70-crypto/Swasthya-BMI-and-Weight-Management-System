# Swasthya: BMI and Weight Management System

Backend server and PostgreSQL authentication database setup for **Swasthya** (ST5007CEM Web Development), following the classroom Express + PostgreSQL + JWT authentication architecture.

## Structure

- `backend/` — Express API server, PostgreSQL configuration, models, controllers, routes, middleware, validation, and database setup.
- `frontend/` — React pages grouped by feature, shared layout and UI components, API helpers, authentication context, route guards, and form validation.
- `postman/` — imported Postman collection, local environment template, and Sprint 5 run notes.

## User records and access control

The `/users` page supports searching and reading user records for signed-in users. Each record has a name and a plan. Admins can create, update, and delete records. The API checks the signed-in user's role before every write operation; hiding the controls in the frontend is not the only access check.

The user record API is mounted at `/api/user-records`. Existing records are preserved when the backend migrates the former student table to the new name and converts its course field to plan.

To enable an admin account, add `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` to `backend/.env`. The backend creates or refreshes that account as an admin at startup. Regular sign-ups receive the `user` role.

## Sprint 5: Health progress and profile media

- `/profile` lets signed-in users maintain profile details and upload a JPG, PNG, or WebP picture. User registration requires a picture; admins may keep theirs empty. Uploads are limited to 2 MB and checked against the image file signature.
- `/progress` gives each user private create, read, update, and delete controls for weigh-ins and weight goals. The API recalculates BMI when a weigh-in changes and scopes records to their owner.
- `/admin` provides create, read, update, and delete controls for BMI health tips and a link to the user record directory at `/users`.
- `frontend/public/images/wellness-path.svg` is the custom landing page illustration.

The API routes are grouped by feature in `backend/src/routes`, with matching controllers and models. Run the API checks using the collection and environment in `postman/`. The collection includes user and admin requests, file upload requests, and response assertions. Configure `adminEmail` and `adminPassword` from your local `backend/.env` values before running the admin folder.

## Run locally

1. Configure `backend/.env` with your PostgreSQL connection and JWT settings. Copy `backend/.env.example` as a starting point and set your own secrets.
2. Start the backend with `cd backend && npm run dev`.
3. Start the frontend in another terminal with `cd frontend && npm run dev`.
4. Sign in as the configured admin to manage health tips and user records. Other signed-in users can track their own progress and browse user records.
