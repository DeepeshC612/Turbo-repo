import { initTRPC } from '@trpc/server';
import { z } from 'zod';
import { Context } from './context';
import { usersService } from '../services/users.service';

const t = initTRPC.context<Context>().create();

const router = t.router;
const publicProcedure = t.procedure;

const userRouter = router({
  list: publicProcedure.query(async () => {
    return await usersService.list();
  }),

  get: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const user = await usersService.get(input.id);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    }),

  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
      })
    )
    .mutation(async ({ input }) => {
      return await usersService.create(input);
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().min(2).optional(),
        email: z.string().email().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      const user = await usersService.update(id, data);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const success = await usersService.delete(input.id);
      if (!success) {
        throw new Error('User not found');
      }
      return { success };
    }),
});

export const appRouter = router({
  user: userRouter,
});

export type AppRouter = typeof appRouter;
