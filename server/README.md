# Contact Manager REST API — MVC

Production-oriented Node.js, Express, and MongoDB REST API implementing the Contact Manager System BRD with strict MVC separation.

## Run

1. Copy `.env.example` to `.env` and set a secure `JWT_SECRET`.
2. Start MongoDB.
3. Run `npm install` and `npm run dev`.
4. Check `GET http://localhost:5000/api/health`.

## MVC structure

```text
src/
  config/       environment and database initialization
  models/       User, Contact, and Category persistence schemas
  controllers/  HTTP orchestration for each domain
  routes/       REST endpoint declarations
  middleware/   JWT, validation, uploads, and errors
  services/     reusable business rules
  validators/   Zod request contracts
  utils/        errors, JWTs, search, and pagination
```

Models contain persistence rules, controllers translate HTTP requests into domain operations, routes declare URLs and middleware, and services hold reusable ownership/business logic.

## Endpoint reference

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

### Contacts, search, favorites, import, and export

- `GET /api/contacts?q=&categoryId=&favorite=&page=&limit=&sort=&order=`
- `POST /api/contacts`
- `GET /api/contacts/:id`
- `PUT /api/contacts/:id`
- `DELETE /api/contacts/:id`
- `GET /api/contacts/search?q=`
- `GET /api/contacts/favorites`
- `PATCH /api/contacts/:id/favorite`
- `POST /api/contacts/:id/image` (`multipart/form-data`, field `image`)
- `POST /api/contacts/import` (`multipart/form-data`, field `file`)
- `GET /api/contacts/export`

### Categories

- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

Deleting a category uncategorizes its contacts in a MongoDB transaction.

### Profile

- `GET /api/profile`
- `PUT /api/profile`
- `PATCH /api/profile/password`
- `POST /api/profile/avatar` (`multipart/form-data`, field `image`)

All protected endpoints require `Authorization: Bearer <jwt>`. Every contact/category query is scoped to the authenticated user. Contact email uniqueness is enforced per user through a partial compound index, and category names are case-insensitively unique per user.

## CSV format

```csv
firstName,lastName,email,phone,alternatePhone,company,jobTitle,notes,isFavorite
Priya,Nair,priya@example.com,+919876543210,,Northstar,Product Manager,Met at conference,true
```

The import response reports imported rows, skipped rows, and row-level error information. Export returns only the authenticated user's contacts.
