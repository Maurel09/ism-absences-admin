import { AbsenceRepository } from '@/repositories/AbsenceRepository';
import { UserRepository } from '@/repositories/UserRepository';
import { PointageRequest, AbsenceStatus } from '@/types';

export class AbsenceService {
  private absenceRepository: AbsenceRepository;
  private userRepository: UserRepository;

  constructor() {
    this.absenceRepository = new AbsenceRepository();
    this.userRepository = new UserRepository();
  }

  async createPointage(pointageData: PointageRequest) {
    const { studentId, courseId, status } = pointageData;

    // Vérifier que l'étudiant existe
    const student = await this.userRepository.findById(studentId);
    if (!student) {
      throw new Error('Étudiant non trouvé');
    }

    // Vérifier que le cours existe
    const { CourseRepository } = await import('@/repositories/CourseRepository');
    const courseRepository = new CourseRepository();
    const course = await courseRepository.findById(courseId);
    if (!course) {
      throw new Error('Cours non trouvé');
    }

    // Créer l'absence/pointage
    const absence = await this.absenceRepository.create({
      studentId,
      courseId,
      status,
      date: new Date(),
    });

    return absence;
  }

  async getAbsencesByStudentId(studentId: string) {
    // Vérifier que l'étudiant existe
    const student = await this.userRepository.findById(studentId);
    if (!student) {
      throw new Error('Étudiant non trouvé');
    }

    return this.absenceRepository.findByStudentId(studentId);
  }

  async getAllAbsences() {
    return this.absenceRepository.findAll();
  }

  async getAbsenceById(id: string) {
    const absence = await this.absenceRepository.findById(id);
    if (!absence) {
      throw new Error('Absence non trouvée');
    }
    return absence;
  }

  async getAbsencesByStatus(status: AbsenceStatus) {
    return this.absenceRepository.findByStatus(status);
  }

  async getAbsencesByDateRange(startDate: Date, endDate: Date) {
    return this.absenceRepository.findByDateRange(startDate, endDate);
  }
}
