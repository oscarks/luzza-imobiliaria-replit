# Luzza Imobiliaria

## Overview

Luzza Imobiliaria is a SaaS platform designed to automate real estate agencies with intelligent SDR (Sales Development Representative), calendar management, and CRM functionality. The application follows a monorepo structure with a React frontend and Express backend, using PostgreSQL for data persistence and Stripe for payment processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with shadcn/ui component library
- **UI Components**: Radix UI primitives with custom styling
- **Animations**: Framer Motion
- **Build Tool**: Vite

The frontend is located in `client/` with the entry point at `client/src/main.tsx`. Path aliases are configured:
- `@/*` maps to `client/src/*`
- `@shared/*` maps to `shared/*`
- `@assets` maps to `attached_assets/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with tsx for development
- **API Style**: RESTful JSON APIs under `/api/*` routes
- **Session Management**: Express session with PostgreSQL store (connect-pg-simple)

The server is located in `server/` with the entry point at `server/index.ts`. In development, Vite middleware handles frontend serving with HMR. In production, static files are served from `dist/public/`.

### Database Layer
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Drizzle Kit with migrations output to `./migrations`

Schema includes:
- `users` - User accounts with Stripe integration fields
- `leads` - CRM lead management
- `appointments` - Calendar scheduling
- `conversations` - Lead communication history

### Authentication & Authorization
- User registration with email/username/password
- Password hashing using SHA256
- Stripe customer creation on signup
- Session-based authentication

### Build System
- Development: `npm run dev` runs tsx for server with Vite middleware
- Production build: Custom build script using esbuild for server and Vite for client
- Output: Server bundle to `dist/index.cjs`, client assets to `dist/public/`

## External Dependencies

### Stripe Integration
- **Payment Processing**: Stripe for subscription management
- **Webhook Handling**: Managed webhooks via `stripe-replit-sync` package
- **Credentials**: Retrieved from Replit Connectors API
- **Plans**: Starter (R$97), Professional (R$197), Enterprise (R$497)

### Database
- **PostgreSQL**: Connected via `DATABASE_URL` environment variable
- **Connection Pool**: pg Pool with Drizzle ORM wrapper
- **Schema Sync**: `drizzle-kit push` for schema updates

### Key NPM Packages
- `drizzle-orm` / `drizzle-zod` - Database ORM and validation
- `@tanstack/react-query` - Server state management
- `framer-motion` - Animations
- `zod` - Runtime validation
- Full shadcn/ui component set via Radix primitives

### Environment Variables Required
- `DATABASE_URL` - PostgreSQL connection string
- `REPLIT_DOMAINS` - For webhook URL construction
- Stripe credentials via Replit Connectors