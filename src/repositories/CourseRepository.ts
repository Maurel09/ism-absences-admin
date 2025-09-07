import { prisma } from '@/utils/prisma';
import { Course } from '@prisma/client';

export class CourseRepository {
  async create(data: {
    name: string;
    code: string;
    description?: string;
  }): Promise<Course> {
    return prisma.course.create({
      data,
    });
  }

  async findById(id: string): Promise<Course | null> {
    return prisma.course.findUnique({
      where: { id },
    });
  }

  async findByCode(code: string): Promise<Course | null> {
    return prisma.course.findUnique({
      where: { code },
    });
  }

  async findAll(): Promise<Course[]> {
    return prisma.course.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findActive(): Promise<Course[]> {
    return prisma.course.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    });
  }

  async update(id: string, data: Partial<Course>): Promise<Course> {
    return prisma.course.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Course> {
    return prisma.course.delete({
      where: { id },
    });
  }

  async toggleActive(id: string): Promise<Course> {
    const course = await this.findById(id);
    if (!course) {
      throw new Error('Cours non trouvé');
    }
    
    return prisma.course.update({
      where: { id },
      data: { isActive: !course.isActive },
    });
  }
}
