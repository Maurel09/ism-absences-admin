import { NextRequest } from 'next/server';
import { JustificationController } from '@/controllers/JustificationController';
import { withAuth, withRoles } from '@/middleware/auth';
import { withCors } from '@/middleware/cors';
import { UserRole } from '@/types';

const justificationController = new JustificationController();

export const GET = withCors(withRoles([UserRole.ADMIN, UserRole.STUDENT])(
  async (req) => {
    return justificationController.getAllJustifications(req);
  }
));

export const POST = withCors(withRoles([UserRole.STUDENT])(
  async (req) => {
    return justificationController.createJustification(req);
  }
));

export const OPTIONS = withCors(async (req: NextRequest) => {
  return new Response(null, { status: 200 });
});
