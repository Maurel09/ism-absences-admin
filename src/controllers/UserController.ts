import { NextRequest, NextResponse } from 'next/server';
import { UserService } from '@/services/UserService';
import { ApiResponse, RegisterRequest } from '@/types';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async createUser(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: RegisterRequest = await req.json();
      const { email, password, firstName, lastName, role } = body;

      if (!email || !password || !firstName || !lastName || !role) {
        return NextResponse.json(
          { success: false, error: 'Tous les champs sont requis' },
          { status: 400 }
        );
      }

      const user = await this.userService.createUser({ email, password, firstName, lastName, role });

      return NextResponse.json({
        success: true,
        data: user,
        message: 'Utilisateur créé avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la création de l\'utilisateur' },
        { status: 400 }
      );
    }
  }

  async getAllUsers(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const users = await this.userService.getAllUsers();

      return NextResponse.json({
        success: true,
        data: users,
        message: 'Utilisateurs récupérés avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des utilisateurs' },
        { status: 500 }
      );
    }
  }

  async getUsersByRole(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const { searchParams } = new URL(req.url);
      const role = searchParams.get('role');

      if (!role) {
        return NextResponse.json(
          { success: false, error: 'Rôle requis' },
          { status: 400 }
        );
      }

      const users = await this.userService.getUsersByRole(role as any);

      return NextResponse.json({
        success: true,
        data: users,
        message: 'Utilisateurs récupérés avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération des utilisateurs' },
        { status: 500 }
      );
    }
  }

  async getUserById(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID utilisateur requis' },
          { status: 400 }
        );
      }

      const user = await this.userService.getUserById(id);

      return NextResponse.json({
        success: true,
        data: user,
        message: 'Utilisateur récupéré avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la récupération de l\'utilisateur' },
        { status: 404 }
      );
    }
  }

  async updateUser(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID utilisateur requis' },
          { status: 400 }
        );
      }

      const body = await req.json();
      const user = await this.userService.updateUser(id, body);

      return NextResponse.json({
        success: true,
        data: user,
        message: 'Utilisateur mis à jour avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la mise à jour de l\'utilisateur' },
        { status: 400 }
      );
    }
  }

  async deleteUser(req: NextRequest, id: string): Promise<NextResponse<ApiResponse>> {
    try {
      if (!id) {
        return NextResponse.json(
          { success: false, error: 'ID utilisateur requis' },
          { status: 400 }
        );
      }

      await this.userService.deleteUser(id);

      return NextResponse.json({
        success: true,
        message: 'Utilisateur supprimé avec succès',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur lors de la suppression de l\'utilisateur' },
        { status: 400 }
      );
    }
  }
}
