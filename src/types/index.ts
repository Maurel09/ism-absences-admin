import { UserRole, AbsenceStatus, JustificationStatus } from '@prisma/client';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
  };
}

export interface PointageRequest {
  studentId: string;
  courseId: string;
  status: AbsenceStatus;
}

export interface CourseRequest {
  name: string;
  code: string;
  description?: string;
}

export interface JustificationRequest {
  studentId: string;
  absenceId?: string;
  reason: string;
  attachments?: string; // JSON string containing file information
}

export interface JustificationValidationRequest {
  status: JustificationStatus;
  adminNote?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

export { UserRole, AbsenceStatus, JustificationStatus };
