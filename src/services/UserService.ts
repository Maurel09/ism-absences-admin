import { UserRepository } from '@/repositories/UserRepository';
import { RegisterRequest, UserRole } from '@/types';
import bcrypt from 'bcryptjs';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData: RegisterRequest) {
    const { email, password, firstName, lastName, role } = userData;

    // Vérifier que l'email n'existe pas déjà
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('Un utilisateur avec cet email existe déjà');
    }

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    return this.userRepository.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role,
    });
  }

  async getAllUsers() {
    return this.userRepository.findAll();
  }

  async getUsersByRole(role: UserRole) {
    return this.userRepository.findAll(role);
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }
    return user;
  }

  async updateUser(id: string, userData: any) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    // Si le mot de passe est fourni, le hacher
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 12);
    }

    return this.userRepository.update(id, userData);
  }

  async deleteUser(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    return this.userRepository.delete(id);
  }

  async getStudents() {
    return this.userRepository.findStudents();
  }
}
