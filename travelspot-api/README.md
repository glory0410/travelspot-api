# TravelSpot API

Backend prototype for **TravelSpot**, a Tourist Destination Information System.
ITEC 116 – IT Elective 4 (Systems Integration and Architecture 2), Final Project.

**Student:** Gilang Ann B. Alelis, BSIT 4C

The project builds the database design from Laboratory Activity 4, the REST API design from Laboratory Activity 5 and the security design from Laboratory Activity 6.

## Technology Stack

| Component | Technology |
|---|---|
| Backend Framework | NestJS 10 |
| ORM | TypeORM |
| Database | MySQL |
| Authentication | JWT (passport-jwt) with bcrypt password hashing |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Modules

| Module | Purpose |
|---|---|
| Auth (`/sessions`) | Login. Returns a JWT access token |
| Users | Register, view, update and delete accounts |
| Categories | Destination categories that admins manage |
| Destinations | Tourist destinations with map coordinates. Supports search, filter, sort and pagination |
| Reviews | Tourist ratings (1–5) and comments |
| Favorites | Destinations a tourist has saved |

## Database Design (from Lab 4)

| Table | Primary Key | Foreign Keys | Relationships |
|---|---|---|---|
| users | user_id | none | One user has many destinations, reviews and favorites |
| categories | category_id | none | One category has many destinations |
| destinations | destination_id | category_id → categories, user_id → users | Many-to-one with category and user; one-to-many with reviews and favorites |
| reviews | review_id | user_id → users, destination_id → destinations | Many-to-one with user and destination |
| favorites | favorite_id | user_id → users, destination_id → destinations | Many-to-one with user and destination. Unique (user_id, destination_id) |

Delete rules:
- A category that still has destinations cannot be deleted (RESTRICT, returns 409).
- Deleting a destination also deletes its reviews and favorites (CASCADE).
- Deleting a user also deletes that user's reviews and favorites (CASCADE). Destinations the user added are kept, and their user_id becomes NULL.

The full SQL schema is in `database/travelspot_db.sql`.

## Setup

### 1. Requirements
- Node.js 18 or newer
- MySQL 8 (MySQL Server, XAMPP or WAMP all work)
- Postman

### 2. Install
```bash
git clone https://github.com/<your-username>/travelspot-api.git
cd travelspot-api
npm install
```

### 3. Create the database
In MySQL Workbench, phpMyAdmin or the MySQL command line:
```sql
CREATE DATABASE travelspot_db;
```
TypeORM creates the tables automatically on first run (`DB_SYNC=true`). Instead, you can import `database/travelspot_db.sql` and set `DB_SYNC=false`.

### 4. Configure the environment
Copy `.env.example` to `.env` and fill in your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=travelspot_db
DB_SYNC=true
JWT_SECRET=change-this-to-a-long-random-secret
JWT_EXPIRES_IN=1h
ADMIN_FULLNAME=Juan Dela Cruz
ADMIN_EMAIL=juan@travelspot.com
ADMIN_PASSWORD=Admin12345
```

### 5. Seed the database
```bash
npm run seed
```
This creates the tables (when `DB_SYNC=true`) and loads sample data:

| Data | Records |
|---|---|
| Admin | Juan Dela Cruz – `juan@travelspot.com` / `Admin12345` |
| Tourists | Maria Santos – `maria.santos@email.com` / `MySecret123`<br>Pedro Reyes – `pedro.reyes@email.com` / `Pedro12345`<br>Ana Cruz – `ana.cruz@email.com` / `AnaCruz123` |
| Categories | Beaches, Nature and Parks, Historical Sites |
| Destinations | 9 Philippine destinations, such as Chocolate Hills, Taal Volcano, Hundred Islands, Boracay and Intramuros |
| Reviews | 5 sample reviews |
| Favorites | 4 sample favorites |

Running `npm run seed` again is safe because it skips records that already exist.
To wipe every table and start over with only the sample data, run:
```bash
npm run seed:fresh
```

### 6. Run
```bash
npm run start:dev
```
The API runs at `http://localhost:3000/api/v1`.

The app also creates the Admin account on startup if it is missing, so you can log in as Admin even before you seed.
Public registration always creates **Tourist** accounts.

## API Endpoints (23)

Base path: `/api/v1`

| # | Method | Endpoint | Description | Success | Errors | Access |
|---|---|---|---|---|---|---|
| 1 | POST | /users | Register a tourist account | 201 | 400, 409 | Public |
| 2 | POST | /sessions | Log in and get an access token | 201 | 400, 401, 429 | Public |
| 3 | GET | /users | List users (filter `userRole`, `page`, `limit`) | 200 | 401, 403 | Admin |
| 4 | GET | /users/{id} | Get one user | 200 | 401, 403, 404 | Own account or Admin |
| 5 | PATCH | /users/{id} | Update own account | 200 | 400, 403, 404, 409 | Own account |
| 6 | DELETE | /users/{id} | Delete a user | 204 | 403, 404 | Admin |
| 7 | GET | /categories | List categories | 200 | none | Public |
| 8 | GET | /categories/{id} | Get one category | 200 | 404 | Public |
| 9 | POST | /categories | Create a category | 201 | 400, 403, 409 | Admin |
| 10 | PUT | /categories/{id} | Replace a category | 200 | 400, 404, 409 | Admin |
| 11 | DELETE | /categories/{id} | Delete a category | 204 | 404, 409 | Admin |
| 12 | GET | /destinations | Search/filter/sort/paginate (`search`, `categoryId`, `sort`, `page`, `limit`) | 200 | 400 | Public |
| 13 | GET | /destinations/{id} | Get one destination with coordinates | 200 | 404 | Public |
| 14 | POST | /destinations | Add a destination | 201 | 400, 403, 404 | Admin |
| 15 | PATCH | /destinations/{id} | Update fields of a destination | 200 | 400, 404 | Admin |
| 16 | DELETE | /destinations/{id} | Delete a destination | 204 | 403, 404 | Admin |
| 17 | GET | /reviews | List reviews (`destinationId`, `userId`, `page`, `limit`) | 200 | 400 | Public |
| 18 | POST | /reviews | Submit a review | 201 | 400, 404 | Tourist |
| 19 | PATCH | /reviews/{id} | Edit own review | 200 | 400, 403, 404 | Tourist (owner) |
| 20 | DELETE | /reviews/{id} | Delete a review | 204 | 403, 404 | Owner or Admin |
| 21 | GET | /favorites | List my favorites (`page`, `limit`) | 200 | 401, 403 | Tourist |
| 22 | POST | /favorites | Save a favorite | 201 | 400, 404, 409 | Tourist |
| 23 | DELETE | /favorites/{id} | Remove a favorite | 204 | 403, 404 | Tourist (owner) |

Protected endpoints need the header `Authorization: Bearer <token>`.

### Standard error response
Every error returns the same format:
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Destination not found.",
  "errors": ["No destination exists with ID 999."],
  "timestamp": "2026-11-24T09:30:00.000Z"
}
```

### Paginated response
```json
{
  "page": 1,
  "limit": 10,
  "totalItems": 2,
  "data": [ ... ]
}
```

## Security Measures (from Lab 6)

| Security Measure | Implementation |
|---|---|
| Password hashing | Passwords are hashed with bcrypt (10 salt rounds). They are never returned by the API (`select: false`). |
| JWT authentication | `POST /sessions` returns a signed token that expires after 1 hour. `JwtAuthGuard` rejects missing, invalid or expired tokens with 401. |
| Role-based access control | `@Roles()` and `RolesGuard` restrict endpoints to Admin or Tourist and return 403 for other roles. |
| Ownership checks | Users can only view or update their own account. Tourists can only edit or delete their own reviews and favorites. |
| Input validation | DTOs use class-validator. Unknown fields are rejected (`forbidNonWhitelisted`), so a user cannot send `userRole: "Admin"` at registration. |
| Rate limiting | Login allows 5 attempts per minute per client. Further attempts get 429 Too Many Requests. |
| SQL injection prevention | All queries go through TypeORM parameter binding. |
| Generic login error | A wrong email and a wrong password return the same message, so attackers cannot tell which accounts exist. |

## API Testing (Postman)

1. Start the API.
2. In Postman, choose **Import** and select `postman/TravelSpot-API.postman_collection.json`.
3. Open the collection and click **Run** (Collection Runner). Requests run in order:
   - Folders 1–5 cover the main flow. The login requests save `adminToken` and `touristToken` automatically, and create requests save the new IDs.
   - Folder 6 covers error and security cases (400, 401, 403, 404, 409).
   - Folder 7 tests the DELETE endpoints and cleans up the test data.
4. Each request has a test that checks the expected status code. All 36 requests should pass.

Note: if you run the whole collection several times within one minute, the login rate limiter returns 429. Wait one minute and run it again.

## Project Structure

```
src/
  main.ts
  app.module.ts
  auth/            login, JWT strategy, guards, decorators
  users/           entity, DTOs, controller, service
  categories/
  destinations/
  reviews/
  favorites/
  common/          error filter, validation pipe, pagination, enums
  database/        seeder and sample seed data
  seed.ts          entry point for npm run seed
database/
  travelspot_db.sql
postman/
  TravelSpot-API.postman_collection.json
```

## Pushing to GitHub

```bash
git init
git add .
git commit -m "TravelSpot API final project"
git branch -M main
git remote add origin https://github.com/<your-username>/travelspot-api.git
git push -u origin main
```
`.env` and `node_modules` are listed in `.gitignore`, so your database password and installed packages are not uploaded.
