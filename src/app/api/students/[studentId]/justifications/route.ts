import { NextRequest } from 'next/server';
import { JustificationController } from '@/controllers/JustificationController';
import { withAuth, withRoles } from '@/middleware/auth';
import { withCors } from '@/middleware/cors';
import { UserRole } from '@/types';

const justificationController = new JustificationController();

export async function GET(req: NextRequest, { params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  return withCors(withRoles([UserRole.ADMIN, UserRole.STUDENT, UserRole.GUARD])(
    async (authenticatedReq) => {
      return justificationController.getJustificationsByStudentId(authenticatedReq, studentId);
    }
  ))(req);
}

export const OPTIONS = withCors(async (req: NextRequest) => {
  return new Response(null, { status: 200 });
});
