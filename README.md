# Monorepo CRUD Application

A full-stack TypeScript monorepo built with Turborepo, featuring a React frontend and Node.js backend with tRPC, Sequelize, and MySQL.

## Project Structure

```
monorepo/
├── packages/
│   ├── client/          # React + Vite + TypeScript frontend
│   ├── server/          # Node.js + Express + tRPC backend
│   └── shared/          # Shared types and utilities
├── package.json         # Root package with workspaces
├── turbo.json          # Turborepo configuration
└── .env                # Environment variables
```

## Prerequisites

- Node.js >= 18.0.0
- MySQL 5.7+ or 8.0+
- npm (comes with Node.js)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all dependencies for all packages in the monorepo.

### 2. Set Up MySQL Database

**Option A: Using Docker (Recommended)**

```bash
docker run --name monorepo-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=monorepo_db \
  -p 3306:3306 \
  -d mysql:8.0
```

**Option B: Local MySQL**

Create a database manually:

```sql
CREATE DATABASE monorepo_db;
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=monorepo_db
DB_USER=root
DB_PASSWORD=password

PORT=4000
NODE_ENV=development

VITE_API_URL=http://localhost:4000
```

### 4. Initialize Database

Sync database schema and seed sample data:

```bash
cd packages/server
npm run db:sync
cd ../..
```

This will create the `users` table and insert 2 sample users.

### 5. Start Development Servers

From the root directory:

```bash
npm run dev
```

This starts both the server and client in parallel:
- **Client**: http://localhost:3000
- **Server**: http://localhost:4000
- **tRPC endpoint**: http://localhost:4000/trpc

## Available Scripts

### Root Level

- `npm run dev` - Start all packages in development mode
- `npm run build` - Build all packages
- `npm run start` - Start production servers
- `npm run lint` - Lint all packages
- `npm run clean` - Clean all build artifacts

### Server Package

```bash
cd packages/server
npm run dev        # Start server in watch mode
npm run build      # Build server
npm run start      # Start production server
npm run db:sync    # Sync database and seed data
```

### Client Package

```bash
cd packages/client
npm run dev        # Start Vite dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Tech Stack

### Frontend (Client)
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **tRPC React Query** - Type-safe API calls
- **React Router** - Routing

### Backend (Server)
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **tRPC** - End-to-end type-safe APIs
- **Sequelize** - ORM
- **MySQL** - Database
- **Zod** - Schema validation

### Shared
- **TypeScript** - Shared types and utilities

## Features

- ✅ Full CRUD operations for Users
- ✅ Type-safe API with tRPC
- ✅ Shared types between frontend and backend
- ✅ React Query for data fetching and caching
- ✅ Form validation
- ✅ Responsive UI with TailwindCSS
- ✅ Turborepo for build caching and task orchestration

## Development Workflow

1. Make changes to any package
2. Changes are automatically picked up by watch mode
3. Frontend hot-reloads on save
4. Backend restarts on TypeScript changes

## Production Build

```bash
# Build all packages
npm run build

# Start production server
cd packages/server
npm run start
```

## Troubleshooting

### Database Connection Issues

- Ensure MySQL is running
- Verify credentials in `.env`
- Check that the database exists

### Port Already in Use

- Change `PORT` in `.env` (default: 4000)
- Change Vite port in `packages/client/vite.config.ts` (default: 3000)

### TypeScript Errors

```bash
# Clean and rebuild
npm run clean
npm run build
```

## Project Highlights

- **Monorepo**: All packages in one repository with shared dependencies
- **Type Safety**: End-to-end TypeScript with shared types
- **Modern Stack**: Latest versions of React, Vite, and Node.js
- **Developer Experience**: Fast rebuilds with Turborepo caching
- **Production Ready**: Includes build scripts and environment configuration

## License

MIT
