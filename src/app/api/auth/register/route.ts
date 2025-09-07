import { NextRequest } from 'next/server';
import { AuthController } from '@/controllers/AuthController';
import { withCors } from '@/middleware/cors';

const authController = new AuthController();

export const POST = withCors(async (req: NextRequest) => {
  return authController.register(req);
});

export const OPTIONS = withCors(async (req: NextRequest) => {
  return new Response(null, { status: 200 });
});
