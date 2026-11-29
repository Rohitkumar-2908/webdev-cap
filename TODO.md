# PlaceMate delivery TODO

- [x] **Backend MVC and configuration** — Use `models`, `controllers`, `routes`, `middleware`, and `config`; load configuration from `.env`; keep `.env` ignored and provide `.env.example`.
- [x] **Authentication and authorization** — Support registration and login with bcrypt-hashed passwords, JWT access tokens, JWT refresh tokens, protected routes, and RBAC for student, placement officer, and admin roles.
- [x] **Data model integrity** — Implement User, StudentProfile, Drive, and Application collections with Mongoose validation, references/relationships, timestamps, indexes, and a compound uniqueness rule preventing duplicate applications.
- [x] **Drive and eligibility workflow** — Allow placement officers to create, read, update, and delete drives with minimum CGPA, allowed branches, backlog rule, deadline, company, role, and package; automatically compare profiles with drive rules and prevent ineligible applications.
- [x] **Application workflow** — Let students apply to eligible drives and view history; let officers update round-wise status through applied, test, interview, and selected.
- [x] **Reports and aggregation** — Provide an eligible-but-not-applied reminder list and branch-wise placement statistics using an aggregation pipeline, with a memory-mode equivalent for preview.
- [x] **API quality** — Centralize errors with suitable HTTP status codes and include a Postman collection for the REST API.
- [x] **React frontend** — Use React routing, controlled forms, Context API, Fetch API, protected pages, responsive navigation, and role-specific actions.
- [x] **Validation evidence** — Run syntax checks, install dependencies, build the React frontend, start the server, and verify health, auth, protected routes, drives, reminders, analytics, RBAC rejection, and duplicate application protection.

## Optional follow-up

For a production deployment, provide strong values for the required JWT secrets and a durable MongoDB connection string in the deployment environment.
