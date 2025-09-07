const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Création des utilisateurs de test...');

  // Hacher les mots de passe
  const adminPassword = await bcrypt.hash('admin123', 12);
  const studentPassword = await bcrypt.hash('etudiant123', 12);
  const guardPassword = await bcrypt.hash('vigile123', 12);

  // Créer l'administrateur
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ism.sn' },
    update: {},
    create: {
      email: 'admin@ism.sn',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'ISM',
      role: 'ADMIN',
    },
  });

  // Créer l'étudiant
  const student = await prisma.user.upsert({
    where: { email: 'etudiant@ism.sn' },
    update: {},
    create: {
      email: 'etudiant@ism.sn',
      password: studentPassword,
      firstName: 'Moussa',
      lastName: 'Diop',
      role: 'STUDENT',
    },
  });

  // Créer le vigile
  const guard = await prisma.user.upsert({
    where: { email: 'vigile@ism.sn' },
    update: {},
    create: {
      email: 'vigile@ism.sn',
      password: guardPassword,
      firstName: 'Amadou',
      lastName: 'Fall',
      role: 'GUARD',
    },
  });

  console.log('✅ Utilisateurs créés avec succès :');
  console.log('👑 Admin:', admin.email);
  console.log('🎓 Étudiant:', student.email);
  console.log('🛡️ Vigile:', guard.email);
  console.log('');
  console.log('🔑 Identifiants de connexion :');
  console.log('Admin: admin@ism.sn / admin123');
  console.log('Étudiant: etudiant@ism.sn / etudiant123');
  console.log('Vigile: vigile@ism.sn / vigile123');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors de la création des utilisateurs:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
