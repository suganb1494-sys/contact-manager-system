# Contactly Frontend (Context API)

Frontend-only implementation of the Contact Manager System BRD using React, Vite, Tailwind CSS, React Router, Axios, and Context API.

## Start

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env` and point `VITE_API_URL` to the compatible REST API. The expected endpoints are documented by the calls in `src/api.js` and the page components.

## Files, one by one

- `package.json` — Vite scripts and React, Router, Axios, icon, toast, and Tailwind dependencies.
- `pnpm-lock.yaml` — exact dependency-resolution lockfile.
- `.env.example` — example API base URL.
- `index.html` — accessible SPA entry document.
- `vite.config.js` — React/Tailwind plugins and local API proxy.
- `Dockerfile` — production multi-stage frontend container.
- `nginx.conf` — SPA fallback and API/upload reverse proxy.
- `src/main.jsx` — mounts Router, Auth Context, Preferences Context, and notifications.
- `src/index.css` — Tailwind import and reusable professional UI primitives.
- `src/api.js` — centralized Axios instance, JWT interceptor, and asset URL helper.
- `src/auth.jsx` — Context API provider for login, registration, session restore, and logout.
- `src/context/PreferencesContext.jsx` — Context API provider for persistent UI/settings preferences.
- `src/App.jsx` — public, protected, and fallback route definitions.
- `src/components/Navbar.jsx` — responsive top navigation and current-user affordance.
- `src/components/Layout.jsx` — protected shell, responsive Sidebar, navigation, and logout.
- `src/components/ContactForm.jsx` — reusable Add Contact and Edit Contact form modal.
- `src/components/ContactDetails.jsx` — complete View Contact modal.
- `src/pages/AuthPage.jsx` — professional Login and Register screen.
- `src/pages/Recovery.jsx` — forgot/reset-password interface supporting authentication flows.
- `src/pages/Dashboard.jsx` — totals, favorites, recent contacts, and category summary.
- `src/pages/Contacts.jsx` — Contact List, Search, filters, Favorites, View/Edit/Delete, pagination, import, and export.
- `src/pages/Categories.jsx` — category create, edit, and delete management.
- `src/pages/Profile.jsx` — profile details, avatar upload, and password update.
- `src/pages/Settings.jsx` — Context-backed display, notification, deletion, and privacy settings.

The frontend expects JWT-protected endpoints for authentication, dashboard, contacts, categories, profile, image upload, and CSV import/export. All server errors are surfaced through user-friendly notifications.
