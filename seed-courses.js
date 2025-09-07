const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Création des cours de test...');

  const courses = [
    {
      name: 'Développement Web',
      code: 'DEV-WEB-001',
      description: 'Cours de développement web avec HTML, CSS, JavaScript et frameworks modernes',
    },
    {
      name: 'Base de Données',
      code: 'DB-001',
      description: 'Gestion et conception de bases de données relationnelles',
    },
    {
      name: 'Algorithmique',
      code: 'ALGO-001',
      description: 'Structures de données et algorithmes fondamentaux',
    },
    {
      name: 'Réseaux Informatiques',
      code: 'RESEAU-001',
      description: 'Architecture des réseaux et protocoles de communication',
    },
    {
      name: 'Sécurité Informatique',
      code: 'SEC-001',
      description: 'Principes de sécurité et protection des systèmes informatiques',
    },
    {
      name: 'Intelligence Artificielle',
      code: 'IA-001',
      description: 'Introduction à l\'intelligence artificielle et au machine learning',
    },
  ];

  for (const courseData of courses) {
    const course = await prisma.course.upsert({
      where: { code: courseData.code },
      update: {},
      create: courseData,
    });
    console.log(`✅ Cours créé: ${course.name} (${course.code})`);
  }

  console.log('');
  console.log('🎓 Cours créés avec succès !');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors de la création des cours:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
