A full-stack B2C e-commerce store built with Next.js, Prisma, and PostgreSQL. Built as part of COMP3036 Full Stack Development.

## Live Demo

- **Customer Store:** https://comp3036-b2c-store-web.vercel.app/store
- **Admin Dashboard:** https://comp3036-b2c-store-admin.vercel.app/store/login

## Project Structure

This is a Turborepo monorepo containing:
- `apps/web` — customer-facing store (port 3001)
- `apps/admin` — admin dashboard (port 3002)
- `packages/db` — Prisma database package
- `tests/playwright` — E2E tests

## Tech Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes (REST API)
- **Database:** PostgreSQL (Neon) with Prisma ORM
- **Auth:** JWT with httpOnly cookies + bcrypt
- **Testing:** Playwright E2E (44 tests)
- **CI/CD:** GitHub Actions + Vercel

## Local Setup

### Prerequisites
- Node.js v20+
- pnpm v10.2.0

Install pnpm if needed:
```bash
npm install -g pnpm@10.2.0
```

### 1. Clone the repository
```bash
git clone https://github.com/AlexanderManalo19385596/comp3036-b2c-store.git
cd comp3036-b2c-store
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Set up environment files

Create `apps/web/.env`:
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="your-secret-key-here"

Create `apps/admin/.env`:
DATABASE_URL="your-postgresql-connection-string"
JWT_SECRET="your-secret-key-here"
PASSWORD="your-admin-password"

Create `packages/db/.env`:
DATABASE_URL="your-postgresql-connection-string"

> You can use [Neon](https://neon.tech) for a free PostgreSQL database.

### 4. Set up the database
```bash
cd packages/db
npx prisma migrate dev --name init
npx tsx src/run-seed.ts
cd ../..
```

### 5. Run the apps
```bash
pnpm dev
```

- Customer store: http://localhost:3001/store
- Admin dashboard: http://localhost:3002/store/login

## Demo Credentials

**Customer:**
- Email: `user@techstore.com`
- Password: `password123`

**Admin:**
- Email: `admin@techstore.com`
- Password: *(set in your `.env` PASSWORD variable)*

## Running Tests

Make sure both apps are running first (`pnpm dev`), then:

```bash
cd tests/playwright

# Run Iteration 1 tests
pnpm test-s1

# Run Iteration 2 tests
pnpm test-s2

# Run all tests
pnpm test-all
```

## Features

**Customer:**
- Browse products with search and category filter
- Shopping cart with session persistence
- Secure checkout (login required)
- Mock payment system
- Purchase history

**Admin:**
- Product management (add, edit, delete)
- Order management and overview
- Real-time stats dashboard

## Security

- Passwords hashed with bcrypt
- Authentication via httpOnly cookies (XSS protection)
- JWT tokens expire after 24 hours
- Separate cookie names for customer and admin sessions
- Sensitive credentials stored in environment variables

## API Documentation

See [API.md](./API.md) for full API documentation.

## CI/CD

GitHub Actions pipeline runs on every push:
- Installs dependencies
- Sets up and seeds database
- Builds both applications
- Runs all E2E tests (44 total)

## Deployment

Both applications deployed on Vercel with PostgreSQL hosted on Neon.

- **Customer Store:** https://comp3036-b2c-store-web.vercel.app/store
- **Admin Dashboard:** https://comp3036-b2c-store-admin.vercel.app/store/login