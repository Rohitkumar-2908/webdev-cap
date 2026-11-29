# Deploy PlaceMate to Vercel

The repository is configured as a Vite static frontend plus one Express serverless API function. `vercel.json` builds `frontend/dist`, rewrites `/api/*` to `api/index.js`, and sends client-side routes to the SPA entry point.

## Deployment

1. Push this repository to GitHub or import the project into Vercel.
2. Keep the Vercel project root at the repository root. Do not set the root directory to `frontend`.
3. Leave the Build Command as `npm run build` and the Output Directory as `frontend/dist` if Vercel asks for confirmation.
4. Add the environment variables below in Vercel Project Settings for Preview and Production as needed.
5. Deploy.

## Required Vercel environment variables

```text
MONGO_URI=mongodb+srv://...
JWT_ACCESS_SECRET=<long-random-secret>
JWT_REFRESH_SECRET=<different-long-random-secret>
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d
NODE_ENV=production
USE_MEMORY_DB=false
```

`MONGO_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are required for production. The application intentionally refuses to start in production when those values are missing, which prevents a deployment from silently using temporary memory data or predictable development secrets.

The MongoDB provider must allow connections from Vercel. For MongoDB Atlas, configure Network Access according to the provider’s current guidance and create a database user with permission to the PlaceMate database.

## Verification after deploy

Open `/health` and confirm the response has `success: true` and `database: "mongodb"`. Then open the frontend and sign in with a real account or seed the MongoDB database locally using `npm run seed` before deploying. Import `postman/placemate-api.json` and change `baseUrl` to the Vercel deployment URL for API verification.

## Common deployment mistakes

Deploying from the `frontend` subdirectory hides the serverless API. Setting `MONGO_URI` only in a local `.env` file does not configure Vercel. Vercel does not run `app.listen` for a serverless function; `api/index.js` is the function entry point. Do not use `USE_MEMORY_DB=true` in Production because memory data is not durable between function instances.
