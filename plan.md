# PlaceMate implementation plan

## Product approach

PlaceMate is a MERN-style campus placement tracker for students, placement officers, and admins. The app uses an Express MVC API with Mongoose schemas and a React/Vite single-page frontend. The server owns `/api/*`, serves the production frontend, and uses Vite middleware during development. MongoDB is the source of truth when `MONGO_URI` is available; a clearly labelled in-memory demo store keeps the preview usable for evaluation without a local database.

## Project structure

- `backend/config`: environment loading and MongoDB connection.
- `backend/models`: User, StudentProfile, Drive, and Application Mongoose schemas, validation, relationships, and indexes.
- `backend/controllers`: authentication, profile, drive, application, dashboard, and analytics logic.
- `backend/routes`: REST route declarations grouped by feature.
- `backend/middleware`: JWT authentication, RBAC, async errors, validation, and centralized error handling.
- `backend/utils`: token helpers, store abstraction, eligibility rules, and demo seed data.
- `frontend/src/context`: shared authentication state and API session handling.
- `frontend/src/components`: layout, navigation, status chips, and reusable UI.
- `frontend/src/pages`: routed dashboard, drive list/detail, profile, analytics, and auth pages.
- `postman`: importable REST API collection with environment variables.

## Required behavior

Registration and login hash passwords with bcrypt and issue access/refresh JWTs. Protected routes require a valid access token. Officer/admin routes use RBAC. Student profiles drive automatic eligibility checks based on CGPA, branch, backlogs, and deadline. Applications are unique per student/drive and move through applied, test, interview, and selected statuses. Analytics uses a MongoDB aggregation pipeline and has an in-memory equivalent for demo mode. Errors use a single JSON error envelope and correct HTTP status codes.

## Design direction: Paper to Placement

Three directions considered: **Campus Signal** (0.07), **Paper to Placement** (0.06), and **Orbit Career Lab** (0.05). Chosen direction: **Paper to Placement**.

- **Design movement:** warm editorial operations desk, inspired by annotated placement registers and modern institutional reports.
- **Core principles:** calm clarity, visible progress, human-readable data, and action-oriented hierarchy.
- **Color philosophy:** cream paper surfaces create trust and focus; ink-black typography provides authority; vermilion is reserved for action and deadlines; sage and blue-gray support positive and neutral states.
- **Layout paradigm:** a left rail and offset editorial panels, with content arranged as a reading sequence rather than a generic centered grid.
- **Signature elements:** ruled-paper dividers, compact uppercase section labels, and milestone dots connected by fine lines.
- **Interaction philosophy:** every form exposes its rule or next step; eligibility and status are explained instead of hidden behind icons.
- **Animation:** subtle 160–220ms fades and slide-ins, no distracting motion; status changes use a short color transition.
- **Typography system:** IBM Plex Sans for UI and data, Georgia for editorial display headings.
- **Brand essence:** a dependable placement desk that turns eligibility into the next clear action. Personality: grounded, precise, encouraging.
- **Brand voice:** headlines are direct and useful; CTAs sound like a coordinator. Example lines: “Your next application is already in reach.” and “Check the rule before you commit.”
- **Wordmark & logo:** a paper tab with a vermilion check mark, paired with the PlaceMate wordmark.
- **Signature brand color:** vermilion `#D95D39`.
