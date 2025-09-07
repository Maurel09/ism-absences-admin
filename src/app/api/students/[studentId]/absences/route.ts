import { NextRequest } from 'next/server';
import { AbsenceController } from '@/controllers/AbsenceController';
import { withAuth, withRoles } from '@/middleware/auth';
import { withCors } from '@/middleware/cors';
import { UserRole } from '@/types';

const absenceController = new AbsenceController();

export async function GET(req: NextRequest, { params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  return withCors(withRoles([UserRole.ADMIN, UserRole.STUDENT, UserRole.GUARD])(
    async (authenticatedReq) => {
      return absenceController.getAbsencesByStudentId(authenticatedReq, studentId);
    }
  ))(req);
}

export const OPTIONS = withCors(async (req: NextRequest) => {
  return new Response(null, { status: 200 });
});
