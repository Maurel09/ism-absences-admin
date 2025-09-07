import { NextRequest, NextResponse } from 'next/server';
import { AbsenceService } from '@/services/AbsenceService';
import { ApiResponse, PointageRequest, AuthenticatedRequest } from '@/types';

export class AbsenceController {
  private absenceService: AbsenceService;

  constructor() {
    this.absenceService = new AbsenceService();
  }

  async createPointage(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: PointageRequest = await req.json();
      const { studentId, courseId, status } = body;

      if (!studentId || !courseId || !status) {
        return NextResponse.json(
          { success: false, error: 'ID étudiant, ID cours et statut requis' },
          { status: 400 }
        );
      }

      const absence = await this.absenceService.createPointage({ studentId, courseId, status });

      return NextResponse.json({
        success: true,
        data: absence,
        message: 'Pointage enregistré avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors du pointage' },
        { status: 400 }
      );
    }
  }

  async getAbsencesByStudentId(req: NextRequest, studentId: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!studentId) {
        return NextResponse.json(
          { success: false, error: 'ID étudiant requis' },
          { status: 400 }
        );
      }

      const absences = await this.absenceService.getAbsencesByStudentId(studentId);

      return NextResponse.json({
        success: true,
        data: absences,
        message: 'Absences récupérées avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des absences' },
        { status: 400 }
      );
    }
  }

  async getAllAbsences(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const absences = await this.absenceService.getAllAbsences();

      return NextResponse.json({
        success: true,
        data: absences,
        message: 'Toutes les absences récupérées avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des absences' },
        { status: 500 }
      );
    }
  }

  async getAbsenceById(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const { searchParams } = new URL(req.url);
      const id = searchParams.get('id');

      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID absence requis' },
          { status: 400 }
        );
      }

      const absence = await this.absenceService.getAbsenceById(id);

      return NextResponse.json({
        success: true,
        data: absence,
        message: 'Absence récupérée avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération de l\'absence' },
        { status: 404 }
      );
    }
  }
}
