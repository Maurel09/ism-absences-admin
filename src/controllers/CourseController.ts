import { NextRequest, NextResponse } from 'next/server';
import { CourseService } from '@/services/CourseService';
import { ApiResponse, CourseRequest } from '@/types';

export class CourseController {
  private courseService: CourseService;

  constructor() {
    this.courseService = new CourseService();
  }

  async createCourse(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: CourseRequest = await req.json();
      const { name, code, description } = body;

      if (!name || !code) {
        return NextResponse.json(
          { success: false, error: 'Nom et code du cours requis' },
          { status: 400 }
        );
      }

      const course = await this.courseService.createCourse({ name, code, description });

      return NextResponse.json({
        success: true,
        data: course,
        message: 'Cours créé avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la création du cours' },
        { status: 400 }
      );
    }
  }

  async getAllCourses(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const courses = await this.courseService.getAllCourses();

      return NextResponse.json({
        success: true,
        data: courses,
        message: 'Cours récupérés avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des cours' },
        { status: 500 }
      );
    }
  }

  async getActiveCourses(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const courses = await this.courseService.getActiveCourses();

      return NextResponse.json({
        success: true,
        data: courses,
        message: 'Cours actifs récupérés avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des cours actifs' },
        { status: 500 }
      );
    }
  }

  async getCourseById(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID du cours requis' },
          { status: 400 }
        );
      }

      const course = await this.courseService.getCourseById(id);

      return NextResponse.json({
        success: true,
        data: course,
        message: 'Cours récupéré avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération du cours' },
        { status: 404 }
      );
    }
  }

  async updateCourse(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID du cours requis' },
          { status: 400 }
        );
      }

      const body: Partial<CourseRequest> = await req.json();
      const course = await this.courseService.updateCourse(id, body);

      return NextResponse.json({
        success: true,
        data: course,
        message: 'Cours mis à jour avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la mise à jour du cours' },
        { status: 400 }
      );
    }
  }

  async deleteCourse(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID du cours requis' },
          { status: 400 }
        );
      }

      await this.courseService.deleteCourse(id);

      return NextResponse.json({
        success: true,
        message: 'Cours supprimé avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la suppression du cours' },
        { status: 400 }
      );
    }
  }

  async toggleCourseStatus(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID du cours requis' },
          { status: 400 }
        );
      }

      const course = await this.courseService.toggleCourseStatus(id);

      return NextResponse.json({
        success: true,
        data: course,
        message: `Cours ${course.isActive ? 'activé' : 'désactivé'} avec succès`,
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors du changement de statut du cours' },
        { status: 400 }
      );
    }
  }
}
