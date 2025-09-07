import { NextRequest, NextResponse } from 'next/server';
import { JustificationService } from '@/services/JustificationService';
import { ApiResponse, JustificationRequest, JustificationValidationRequest, AuthenticatedRequest } from '@/types';

export class JustificationController {
  private justificationService: JustificationService;

  constructor() {
    this.justificationService = new JustificationService();
  }

  async createJustification(req: AuthenticatedRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: JustificationRequest = await req.json();
      const { studentId, absenceId, reason, attachments } = body;

      if (!studentId || !reason) {
        return NextResponse.json(
          { success: false, error: 'ID étudiant et raison requis' },
          { status: 400 }
        );
      }

      const justification = await this.justificationService.createJustification({
        studentId,
        absenceId,
        reason,
        attachments,
      });

      return NextResponse.json({
        success: true,
        data: justification,
        message: 'Justification créée avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la création de la justification' },
        { status: 400 }
      );
    }
  }

  async getJustificationsByStudentId(req: NextRequest, studentId: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!studentId) {
        return NextResponse.json(
          { success: false, error: 'ID étudiant requis' },
          { status: 400 }
        );
      }

      const justifications = await this.justificationService.getJustificationsByStudentId(studentId);

      return NextResponse.json({
        success: true,
        data: justifications,
        message: 'Justifications récupérées avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des justifications' },
        { status: 400 }
      );
    }
  }

  async getAllJustifications(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const justifications = await this.justificationService.getAllJustifications();

      return NextResponse.json({
        success: true,
        data: justifications,
        message: 'Toutes les justifications récupérées avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des justifications' },
        { status: 500 }
      );
    }
  }

  async getPendingJustifications(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const justifications = await this.justificationService.getPendingJustifications();

      return NextResponse.json({
        success: true,
        data: justifications,
        message: 'Justifications en attente récupérées avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des justifications en attente' },
        { status: 500 }
      );
    }
  }

  async validateJustification(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID justification requis' },
          { status: 400 }
        );
      }

      const body: JustificationValidationRequest = await req.json();
      const { status, adminNote } = body;

      if (!status) {
        return NextResponse.json(
          { success: false, error: 'Statut requis' },
          { status: 400 }
        );
      }

      const justification = await this.justificationService.validateJustification(id, {
        status,
        adminNote,
      });

      return NextResponse.json({
        success: true,
        data: justification,
        message: 'Justification validée avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la validation de la justification' },
        { status: 400 }
      );
    }
  }

  async getJustificationById(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const { searchParams } = new URL(req.url);
      const id = searchParams.get('id');

      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID justification requis' },
          { status: 400 }
        );
      }

      const justification = await this.justificationService.getJustificationById(id);

      return NextResponse.json({
        success: true,
        data: justification,
        message: 'Justification récupérée avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération de la justification' },
        { status: 404 }
      );
    }
  }
}
