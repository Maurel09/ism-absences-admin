import { NextRequest } from 'next/server';
import { AbsenceController } from '@/controllers/AbsenceController';
import { withAuth, withRoles } from '@/middleware/auth';
import { withCors } from '@/middleware/cors';
import { UserRole } from '@/types';

const absenceController = new AbsenceController();

export const GET = withCors(withRoles([UserRole.ADMIN, UserRole.STUDENT, UserRole.GUARD])(
  async (req) => {
    return absenceController.getAllAbsences(req);
  }
));

export const OPTIONS = withCors(async (req: NextRequest) => {
  return new Response(null, { status: 200 });
});
