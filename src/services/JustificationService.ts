import { JustificationRepository } from '@/repositories/JustificationRepository';
import { UserRepository } from '@/repositories/UserRepository';
import { JustificationRequest, JustificationValidationRequest, JustificationStatus } from '@/types';

export class JustificationService {
  private justificationRepository: JustificationRepository;
  private userRepository: UserRepository;

  constructor() {
    this.justificationRepository = new JustificationRepository();
    this.userRepository = new UserRepository();
  }

  async createJustification(justificationData: JustificationRequest) {
    const { studentId, absenceId, reason, attachments } = justificationData;

    // Vérifier que l'étudiant existe
    const student = await this.userRepository.findById(studentId);
    if (!student) {
      throw new Error('Étudiant non trouvé');
    }

    // Créer la justification
    const justification = await this.justificationRepository.create({
      studentId,
      absenceId,
      reason,
      attachments,
    });

    return justification;
  }

  async getJustificationsByStudentId(studentId: string) {
    // Vérifier que l'étudiant existe
    const student = await this.userRepository.findById(studentId);
    if (!student) {
      throw new Error('Étudiant non trouvé');
    }

    return this.justificationRepository.findByStudentId(studentId);
  }

  async getAllJustifications() {
    return this.justificationRepository.findAll();
  }

  async getPendingJustifications() {
    return this.justificationRepository.findPending();
  }

  async getJustificationById(id: string) {
    const justification = await this.justificationRepository.findById(id);
    if (!justification) {
      throw new Error('Justification non trouvée');
    }
    return justification;
  }

  async validateJustification(id: string, validationData: JustificationValidationRequest) {
    const { status, adminNote } = validationData;

    // Vérifier que la justification existe
    const justification = await this.justificationRepository.findById(id);
    if (!justification) {
      throw new Error('Justification non trouvée');
    }

    // Mettre à jour la justification
    const updatedJustification = await this.justificationRepository.update(id, {
      status,
      adminNote,
    });

    return updatedJustification;
  }

  async getJustificationsByStatus(status: JustificationStatus) {
    return this.justificationRepository.findByStatus(status);
  }
}
