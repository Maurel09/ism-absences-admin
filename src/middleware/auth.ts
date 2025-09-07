import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, extractTokenFromHeader } from '@/utils/jwt';
import { UserRole } from '@/types';

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: string;
    email: string;
    role: UserRole;
  };
}

export function withAuth(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
  return async (req: NextRequest): Promise<NextResponse> => {
    try {
      const token = extractTokenFromHeader(req.headers.get('authorization'));
      
      if (!token) {
        return NextResponse.json(
          { success: false, error: 'Token d\'authentification requis' },
          { status: 401 }
        );
      }

      const decoded = verifyToken(token);
      (req as AuthenticatedRequest).user = {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
      };

      return handler(req as AuthenticatedRequest);
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'Token d\'authentification invalide' },
        { status: 401 }
      );
    }
  };
}

export function withRole(requiredRole: UserRole) {
  return function(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
    return withAuth(async (req: AuthenticatedRequest): Promise<NextResponse> => {
      if (req.user?.role !== requiredRole) {
        return NextResponse.json(
          { success: false, error: 'Accès non autorisé' },
          { status: 403 }
        );
      }

      return handler(req);
    });
  };
}

export function withRoles(requiredRoles: UserRole[]) {
  return function(handler: (req: AuthenticatedRequest) => Promise<NextResponse>) {
    return withAuth(async (req: AuthenticatedRequest): Promise<NextResponse> => {
      if (!req.user?.role || !requiredRoles.includes(req.user.role)) {
        return NextResponse.json(
          { success: false, error: 'Accès non autorisé' },
          { status: 403 }
        );
      }

      return handler(req);
    });
  };
}

export function withStudentAccess(handler: (req: AuthenticatedRequest, studentId: string) => Promise<NextResponse>) {
  return function(req: NextRequest, { params }: { params: { studentId: string } }): Promise<NextResponse> {
    return withAuth(async (authenticatedReq: AuthenticatedRequest): Promise<NextResponse> => {
      const { studentId } = params;
      
      // Si c'est un étudiant, il ne peut accéder qu'à ses propres données
      if (authenticatedReq.user?.role === UserRole.STUDENT && authenticatedReq.user.userId !== studentId) {
        return NextResponse.json(
          { success: false, error: 'Accès non autorisé - Vous ne pouvez accéder qu\'à vos propres données' },
          { status: 403 }
        );
      }

      return handler(authenticatedReq, studentId);
    })(req);
  };
}