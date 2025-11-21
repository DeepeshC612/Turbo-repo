import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter } from './trpc/trpcRouter';
import { createContext } from './trpc/context';
import { initDatabase } from './db';
import User from './models/user.model';

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    // Initialize database
    await initDatabase();
    
    // Sync models (in production, use migrations instead)
    await User.sync({ alter: true });
    console.log('Database models synchronized.');

    const app = express();

    app.use(cors());
    app.use(express.json());

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ status: 'ok' });
    });

    // tRPC middleware
    app.use(
      '/trpc',
      createExpressMiddleware({
        router: appRouter,
        createContext,
      })
    );

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`tRPC endpoint: http://localhost:${PORT}/trpc`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
