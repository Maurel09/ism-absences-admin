import { prisma } from '@/utils/prisma';
import { Justification, JustificationStatus } from '@prisma/client';

export class JustificationRepository {
  async create(data: {
    studentId: string;
    absenceId?: string;
    reason: string;
    attachments?: string;
  }): Promise<Justification> {
    return prisma.justification.create({
      data,
      include: {
        student: true,
      },
    });
  }

  async findById(id: string): Promise<Justification | null> {
    return prisma.justification.findUnique({
      where: { id },
      include: {
        student: true,
      },
    });
  }

  async findByStudentId(studentId: string): Promise<Justification[]> {
    return prisma.justification.findMany({
      where: { studentId },
      include: {
        student: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAll(): Promise<Justification[]> {
    return prisma.justification.findMany({
      include: {
        student: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByStatus(status: JustificationStatus): Promise<Justification[]> {
    return prisma.justification.findMany({
      where: { status },
      include: {
        student: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findPending(): Promise<Justification[]> {
    return this.findByStatus(JustificationStatus.PENDING);
  }

  async update(id: string, data: Partial<Justification>): Promise<Justification> {
    return prisma.justification.update({
      where: { id },
      data,
      include: {
        student: true,
      },
    });
  }

  async delete(id: string): Promise<Justification> {
    return prisma.justification.delete({
      where: { id },
    });
  }
}
