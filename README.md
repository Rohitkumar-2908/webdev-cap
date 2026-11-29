# PlaceMate – Campus Placement Tracker

PlaceMate is a complete MERN-style campus placement tracker for students, placement officers, and admins. Placement officers publish drives with eligibility rules; students maintain profiles, see eligible drives, apply once, and follow round-wise status from **applied** through **test**, **interview**, and **selected**.

## What is included

The backend follows MVC with `models`, `controllers`, `routes`, `middleware`, and `config`. It uses Express, Mongoose, dotenv, bcrypt, and jsonwebtoken. Authentication issues short-lived access tokens plus rotating refresh tokens. Student, officer, and admin roles are enforced by RBAC middleware. Mongoose schemas include validation, references, compound duplicate protection, and indexes. Branch analytics uses a MongoDB aggregation pipeline.

The frontend is a routed React/Vite application using controlled forms, Fetch API, Context API, protected pages, and a responsive Paper to Placement interface. The API is served from `/api`, while Vite provides the development frontend through the same port.

## Quick start

```bash
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:3000`. When `MONGO_URI` is not available, the app automatically uses an in-memory demo store so the preview and demo accounts still work. To use MongoDB, set `MONGO_URI` in `.env` and keep `USE_MEMORY_DB=false`.

For a production-style frontend build:

```bash
npm run build
NODE_ENV=production npm start
```

Production mode requires real `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `MONGO_URI` values. It intentionally refuses to start with the demo JWT fallbacks or the in-memory store so tokens and placement records cannot be lost or compromised by an incomplete deployment.

## Demo accounts

Use `student@demo.com` with password `demo123` for the student workflow, or `officer@demo.com` with the same password for the placement officer workflow. `admin@demo.com` is also available in the preview store.

## API highlights

`POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`, and `POST /api/auth/logout` cover the token lifecycle. `GET /api/drives` returns drive cards with student-specific eligibility annotations. Students use `GET /api/profile`, `PUT /api/profile`, `POST /api/applications`, `GET /api/applications/mine`, and `GET /api/reminders`. Officers and admins use drive CRUD, applicant review, status updates, and `GET /api/analytics/branches`. All protected routes accept `Authorization: Bearer <accessToken>`.

Import `postman/placemate-api.json` into Postman. The login request stores the access and refresh tokens as collection variables.

## Vercel deployment

The repository includes `vercel.json` and `api/index.js` for Vercel. Import the repository from its root, keep the build command as `npm run build`, and set the required production variables in Vercel: `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `NODE_ENV=production`, and `USE_MEMORY_DB=false`. The detailed deployment checklist is in `VERCEL.md`.

## Academic requirements mapping

The codebase includes environment variables in `.env`, a centralized JSON error envelope, bcrypt password hashing, JWT access and refresh tokens, protected and RBAC routes, four related Mongoose collections, validation and indexes, an aggregation pipeline, a React Context authentication provider, controlled forms, protected routes, and the eligible-but-not-applied reminder feature.
