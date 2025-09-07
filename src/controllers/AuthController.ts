import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/services/AuthService';
import { ApiResponse, LoginRequest, RegisterRequest } from '@/types';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async login(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: LoginRequest = await req.json();
      const { email, password } = body;

      if (!email || !password) {
        return NextResponse.json(
          { success: false, error: 'Email et mot de passe requis' },
          { status: 400 }
        );
      }

      const result = await this.authService.login({ email, password });

      return NextResponse.json({
        success: true,
        data: result,
        message: 'Connexion réussie',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur de connexion' },
        { status: 401 }
      );
    }
  }

  async register(req: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
      const body: RegisterRequest = await req.json();
      const { email, password, firstName, lastName, role } = body;

      if (!email || !password || !firstName || !lastName || !role) {
        return NextResponse.json(
          { success: false, error: 'Tous les champs sont requis' },
          { status: 400 }
        );
      }

      const result = await this.authService.register({
        email,
        password,
        firstName,
        lastName,
        role,
      });

      return NextResponse.json({
        success: true,
        data: result,
        message: 'Inscription réussie',
      });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: error instanceof Error ? error.message : 'Erreur d\'inscription' },
        { status: 400 }
      );
    }
  }
}
