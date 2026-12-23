# HomeLink Kenya

A marketplace that connects Nairobi households with independent home cleaners. Customers find and book a cleaner; cleaners offer their services and manage their availability.

## Status

Early development.

- **Built:** the public homepage (header and navigation, hero, trust indicators, how it works, cleaner recruitment banner, footer), an Express API with a health check, and the first database tables (`users`, `cleaner_profiles`).
- **Not built yet:** sign-up and log-in, cleaner profiles and browsing, booking, payments and reviews. Links to these pages (`/login`, `/signup`, `/signup/cleaner`, `/cleaners`, `/contact`, `/privacy`, `/terms`) are placeholders and show a "not found" page for now.

## Tech stack

| Part     | Stack                                                                   |
| -------- | ----------------------------------------------------------------------- |
| Client   | React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide icons |
| Server   | Node.js, Express 5, TypeScript                                          |
| Database | MySQL 8.4 through Prisma 7 (MariaDB driver adapter)                     |
| Tooling  | Oxlint, Prettier, tsx                                                   |

## Repository layout

```
client/                  React app (Vite)
  public/                favicon and other static files
  src/
    components/home/     homepage sections
    components/layout/   header, footer, logo, navigation
    layouts/             page shells (PublicLayout)
    hooks/               shared React hooks
    router.ts            route definitions
    index.css            Tailwind setup and design tokens
server/                  Express API
  prisma/                schema and migrations
  src/
    config/              environment, database, business rules
    routes/              API routes (mounted at /api)
    middleware/          logging, 404 and error handling
    utils/               shared helpers (e.g. Kenyan phone numbers)
```

## Getting started

### Prerequisites

- Node.js 22 or later
- MySQL 8.4

### 1. Create the databases

As a MySQL admin user, create the app database, a shadow database (used only by `prisma migrate dev`) and an app user with rights on both:

```sql
CREATE DATABASE homelink_kenya CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE homelink_kenya_shadow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'homelink'@'localhost' IDENTIFIED BY 'choose-a-strong-password';
GRANT ALL PRIVILEGES ON homelink_kenya.* TO 'homelink'@'localhost';
GRANT ALL PRIVILEGES ON homelink_kenya_shadow.* TO 'homelink'@'localhost';
```

### 2. Set up the server

```bash
cd server
cp .env.example .env    # then set the password in both database URLs
npm install             # also generates the Prisma client
npm run db:migrate      # applies the migrations
npm run db:check        # confirms the database connection
npm run dev             # http://localhost:5001
```

Check it is running: `curl http://localhost:5001/api/health`.

Never commit `server/.env`; it is gitignored.

### 3. Set up the client

In a second terminal:

```bash
cd client
npm install
npm run dev             # http://localhost:5173
```

## Environment variables

All live in `server/.env` (see `server/.env.example`). The client needs none yet.

| Variable              | Purpose                                                         |
| --------------------- | --------------------------------------------------------------- |
| `PORT`                | API port (default `5001`)                                       |
| `NODE_ENV`            | `development`, `production` or `test`                           |
| `CLIENT_URL`          | Client origin allowed by CORS (`http://localhost:5173` locally) |
| `DATABASE_URL`        | `mysql://USER:PASSWORD@HOST:PORT/homelink_kenya`                |
| `SHADOW_DATABASE_URL` | Shadow database for `prisma migrate dev`                        |
| `DATABASE_SSL_CA`     | Optional CA certificate path for a database with a private CA   |

Connections to a database on another machine, and all production connections, use TLS with certificate verification.

## Scripts

**Client** (`client/`)

| Command                           | What it does                            |
| --------------------------------- | --------------------------------------- |
| `npm run dev`                     | Start the dev server                    |
| `npm run build`                   | Type-check and build for production     |
| `npm run preview`                 | Serve the production build              |
| `npm run typecheck`               | Type-check only                         |
| `npm run lint`                    | Run Oxlint                              |
| `npm run format` / `format:check` | Format with Prettier / check formatting |

**Server** (`server/`)

| Command                       | What it does                                          |
| ----------------------------- | ----------------------------------------------------- |
| `npm run dev`                 | Start the API with reload on change                   |
| `npm run build` / `npm start` | Build to `dist/` / run the build                      |
| `npm run typecheck`           | Type-check only                                       |
| `npm run lint`                | Run Oxlint                                            |
| `npm run db:migrate`          | Apply migrations, or create one after a schema change |
| `npm run db:validate`         | Validate the Prisma schema                            |
| `npm run db:generate`         | Regenerate the Prisma client                          |
| `npm run db:check`            | Test the database connection                          |

## Conventions

- **Business rules** (booking deadlines, travel buffer, commission, data retention) live in `server/src/config/businessRules.ts`, not in environment variables, so every change is reviewed. They are validated at startup; invalid values stop the server.
- **Phone numbers** are stored in E.164 format (`+2547XXXXXXXX`). `server/src/utils/phone.ts` normalises the ways Kenyans commonly write mobile numbers.
- **Database naming:** tables and columns are `snake_case`; Prisma models use `camelCase` and map to them.
- **Design tokens** (brand greens, text colours) are defined in `client/src/index.css` and used as Tailwind classes such as `bg-brand-700` and `text-ink`.
- **Formatting:** the Prettier config is in `client/.prettierrc.json`. The server has no Prettier setup of its own yet.

## Image credits

Homepage photos are from [Pexels](https://www.pexels.com/), used under the [Pexels License](https://www.pexels.com/license/):

- Hero: "Woman Cleaning the House" by Tima Miroshnichenko ([photo 6195198](https://www.pexels.com/photo/woman-cleaning-the-house-6195198/))
- Cleaner recruitment: "A Bearded Man in Orange Jumper Holding a Brush" by Tima Miroshnichenko ([photo 6196696](https://www.pexels.com/photo/a-bearded-man-in-orange-jumper-holding-a-brush-6196696/))

The people pictured are models, not HomeLink cleaners, and do not endorse HomeLink.
