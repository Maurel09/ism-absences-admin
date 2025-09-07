import { prisma } from '@/utils/prisma';
import { Absence, AbsenceStatus } from '@prisma/client';

export class AbsenceRepository {
  async create(data: {
    studentId: string;
    courseId: string;
    status: AbsenceStatus;
    date: Date;
  }): Promise<Absence> {
    return prisma.absence.create({
      data,
      include: {
        student: true,
        course: true,
      },
    });
  }

  async findByStudentId(studentId: string): Promise<Absence[]> {
    return prisma.absence.findMany({
      where: { studentId },
      include: {
        student: true,
        course: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findById(id: string): Promise<Absence | null> {
    return prisma.absence.findUnique({
      where: { id },
      include: {
        student: true,
        course: true,
      },
    });
  }

  async findAll(): Promise<Absence[]> {
    return prisma.absence.findMany({
      include: {
        student: true,
        course: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Absence[]> {
    return prisma.absence.findMany({
      where: {
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        student: true,
        course: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async findByStatus(status: AbsenceStatus): Promise<Absence[]> {
    return prisma.absence.findMany({
      where: { status },
      include: {
        student: true,
        course: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async update(id: string, data: Partial<Absence>): Promise<Absence> {
    return prisma.absence.update({
      where: { id },
      data,
      include: {
        student: true,
        course: true,
      },
    });
  }

  async delete(id: string): Promise<Absence> {
    return prisma.absence.delete({
      where: { id },
    });
  }
}
