# Contactly — Contact Manager System

Production-oriented MERN implementation of the supplied Contact Manager System BRD. It provides secure accounts, per-user contacts, categories, favorites, dashboard metrics, search/filter/pagination, profile and password management, CSV import/export, image uploads, responsive UI, validation, and Docker deployment.

## Run locally

1. Install MongoDB 8+ or start it with Docker.
2. Copy `server/.env.example` to `server/.env` and replace `JWT_SECRET`.
3. Copy `client/.env.example` to `client/.env`.
4. From the project root run `npm install`, `npm run install:all`, then `npm run dev`.
5. Open `http://localhost:5173`. API health is at `http://localhost:5000/api/health`.

For production, set `JWT_SECRET` and `CLIENT_URL`, then run `docker compose up --build -d`. Terminate TLS at a load balancer or reverse proxy and use managed MongoDB with backups for the BRD's availability goal.

## Architecture and database design

The browser SPA uses Axios with a JWT interceptor and talks to an Express REST API. Every contact/category query is scoped by the authenticated user's MongoDB ObjectId. `User` owns `Category` and `Contact`; `Contact.category` is an optional reference. Compound indexes enforce unique users, unique category names per user, and unique non-empty contact email per user.

```text
client (React/Vite/Tailwind) → REST API (Express/JWT/Zod) → MongoDB
                                    ↓
                              local uploads volume
```

## API summary

- `POST /api/auth/register`, `/login`, `/forgot-password`, `/reset-password`; `GET /auth/me`
- `GET/POST /api/contacts`; `GET/PUT/DELETE /api/contacts/:id`; `PATCH /:id/favorite`; `POST /:id/image`
- `POST /api/contacts/import/csv`; `GET /api/contacts/export/csv`
- `GET/POST /api/categories`; `PUT/DELETE /api/categories/:id`
- `GET /api/dashboard`; `PUT /api/profile`; `POST /api/profile/password`, `/avatar`

## File-by-file implementation guide

### Root

- `package.json` coordinates client/server installation, development, build, and tests.
- `pnpm-lock.yaml` records the exact root development-tool dependency graph.
- `.gitignore` excludes secrets, dependencies, build output, runtime uploads, coverage, and logs.
- `docker-compose.yml` deploys MongoDB, the API, persistent uploads, and Nginx-hosted SPA.

### Server

- `server/package.json` pins the API runtime, security, validation, CSV, upload, and database packages.
- `server/pnpm-lock.yaml` makes server dependency resolution reproducible for pnpm users.
- `server/.env.example` documents every server configuration value without committing secrets.
- `server/Dockerfile` creates a minimal production Node 22 API image.
- `server/uploads/.gitkeep` retains the runtime upload directory while ignoring its contents.
- `src/config.js` loads and normalizes environment configuration and blocks insecure production secrets.
- `src/db.js` establishes the strict Mongoose connection.
- `src/models/User.js` defines accounts, password hashing, reset tokens, and email uniqueness.
- `src/models/Category.js` defines user-owned, color-coded categories with per-user name uniqueness.
- `src/models/Contact.js` defines all contact fields and privacy/duplicate-prevention indexes.
- `src/middleware.js` provides JWT authorization, Zod validation, safe upload policies, 404s, and centralized errors.
- `src/validation.js` contains reusable registration, login, contact, and category schemas.
- `src/routes/auth.js` implements registration, login, current-user retrieval, and password recovery/reset.
- `src/routes/contacts.js` implements scoped CRUD, search/filter/sort/pagination, favorites, images, and CSV transfer.
- `src/routes/categories.js` implements category CRUD and safely uncategorizes contacts after deletion.
- `src/routes/dashboard.js` aggregates counts, recency lists, favorites, and category summaries.
- `src/routes/profile.js` updates identity, verifies old passwords before changes, and uploads avatars.
- `src/app.js` assembles security headers, CORS, compression, rate limiting, routes, static uploads, and health checks.
- `src/server.js` connects MongoDB before accepting traffic and exits cleanly on startup failure.
- `test/validation.test.js` verifies critical password and contact validation behavior with Node's test runner.

### Client

- `client/package.json` configures React 19, Vite, Tailwind, routing, Axios, icons, and toast notifications.
- `client/pnpm-lock.yaml` makes frontend dependency resolution reproducible for pnpm users.
- `client/.env.example` documents the API endpoint used outside the Docker reverse proxy.
- `client/Dockerfile` builds the SPA and serves only optimized static assets with Nginx.
- `client/nginx.conf` supports client routing and proxies API/uploads to Express.
- `client/vite.config.js` connects React and Tailwind, development proxies, and production build policy.
- `index.html` supplies accessible viewport, description, theme metadata, and the SPA mount.
- `src/index.css` initializes Tailwind and the consistent field, button, card, and typography design tokens.
- `src/api.js` centralizes Axios, attaches JWTs, handles expired sessions, and resolves uploaded image URLs.
- `src/store/index.js` configures the centralized Redux Toolkit store.
- `src/store/slices/authSlice.js` manages persistent JWT sessions and authentication thunks.
- `src/store/slices/contactsSlice.js` manages contact lists and CRUD/favorite operations.
- `src/store/slices/categoriesSlice.js` manages category fetching and mutations.
- `src/store/slices/dashboardSlice.js` manages dashboard aggregation state.
- `src/store/slices/profileSlice.js` manages profile, avatar, and password operations.
- `src/main.jsx` mounts routing, authentication, global styles, and user notifications.
- `src/App.jsx` declares public routes, protected routes, loading state, and fallback navigation.
- `src/components/Layout.jsx` provides the responsive sidebar, mobile overlay, active navigation, and logout control.
- `src/components/ContactForm.jsx` is the reusable, validated create/edit modal for complete contact data.
- `src/pages/AuthPage.jsx` provides polished responsive registration and login experiences.
- `src/pages/Recovery.jsx` completes forgot-password and token-based password-reset flows.
- `src/pages/Dashboard.jsx` displays the BRD metrics, recent contacts, and category summary.
- `src/pages/Contacts.jsx` provides searchable/filterable/paginated CRUD, favorites, and CSV import/export.
- `src/pages/Categories.jsx` manages names/colors and warns about uncategorization on deletion.
- `src/pages/Profile.jsx` updates profile identity, avatar, and password with clear user feedback.

## Production notes

Use object storage (S3/Cloudinary) rather than the local volume when horizontally scaling. Connect password recovery to an email provider; in development only, the reset token is returned for testability. Configure HTTPS, secrets management, MongoDB backups, monitoring, log aggregation, health probes, autoscaling, and multi-zone infrastructure to operationalize the 99.9% availability target. RBAC is deliberately left extensible because the BRD marks it as future scope.
