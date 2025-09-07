import { CourseRepository } from '@/repositories/CourseRepository';
import { CourseRequest } from '@/types';

export class CourseService {
  private courseRepository: CourseRepository;

  constructor() {
    this.courseRepository = new CourseRepository();
  }

  async createCourse(courseData: CourseRequest) {
    const { name, code, description } = courseData;

    // Vérifier que le code du cours n'existe pas déjà
    const existingCourse = await this.courseRepository.findByCode(code);
    if (existingCourse) {
      throw new Error('Un cours avec ce code existe déjà');
    }

    return this.courseRepository.create({
      name,
      code,
      description,
    });
  }

  async getAllCourses() {
    return this.courseRepository.findAll();
  }

  async getActiveCourses() {
    return this.courseRepository.findActive();
  }

  async getCourseById(id: string) {
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new Error('Cours non trouvé');
    }
    return course;
  }

  async updateCourse(id: string, courseData: Partial<CourseRequest>) {
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new Error('Cours non trouvé');
    }

    // Vérifier que le nouveau code n'existe pas déjà (si modifié)
    if (courseData.code && courseData.code !== course.code) {
      const existingCourse = await this.courseRepository.findByCode(courseData.code);
      if (existingCourse) {
        throw new Error('Un cours avec ce code existe déjà');
      }
    }

    return this.courseRepository.update(id, courseData);
  }

  async deleteCourse(id: string) {
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new Error('Cours non trouvé');
    }

    return this.courseRepository.delete(id);
  }

  async toggleCourseStatus(id: string) {
    return this.courseRepository.toggleActive(id);
  }
}
