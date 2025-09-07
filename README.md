# 🎓 ISM Absences Admin

## 📋 Description
Interface d'administration web pour le système de gestion des absences de l'Institut Supérieur de Management (ISM). Développée avec Next.js 15, TypeScript, Prisma et MySQL.

## 🚀 Technologies Utilisées
- **Framework** : Next.js 15
- **Language** : TypeScript
- **Base de données** : MySQL avec Prisma ORM
- **Styling** : Tailwind CSS + Radix UI
- **Authentification** : JWT + bcryptjs
- **Validation** : Zod

## 🏗️ Architecture
Le projet suit les principes SOLID avec une architecture en couches :
- **Controllers** : Gestion des requêtes HTTP
- **Services** : Logique métier
- **Repositories** : Accès aux données
- **Middleware** : Authentification et CORS

## 📦 Installation

### Prérequis
- Node.js 18+ 
- MySQL 8.0+
- npm ou yarn

### Configuration
1. **Cloner le dépôt**
```bash
git clone https://github.com/VOTRE_USERNAME/ism-absences-admin.git
cd ism-absences-admin
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de la base de données**
```bash
# Créer le fichier .env.local
cp .env.example .env.local

# Configurer les variables d'environnement dans .env.local
DATABASE_URL="mysql://username:password@localhost:3306/ism_absences"
JWT_SECRET="votre-secret-jwt"
```

4. **Initialiser la base de données**
```bash
# Générer le client Prisma
npm run db:generate

# Appliquer les migrations
npm run db:push

# Peupler avec des données de test
npm run db:seed
```

5. **Démarrer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 👥 Rôles Utilisateurs
- **ADMIN** : Gestion complète du système
- **STUDENT** : Consultation des absences et justifications  
- **GUARD** : Pointage des présences/absences

## 🔧 Scripts Disponibles
- `npm run dev` : Serveur de développement
- `npm run build` : Build de production
- `npm run start` : Serveur de production
- `npm run lint` : Vérification du code
- `npm run db:generate` : Génération du client Prisma
- `npm run db:push` : Synchronisation de la base de données
- `npm run db:seed` : Peuplement avec des données de test

## 📱 Fonctionnalités
- ✅ Authentification sécurisée (JWT)
- ✅ Gestion des utilisateurs et rôles
- ✅ Système de pointage
- ✅ Justifications avec upload de fichiers
- ✅ Dashboard administrateur responsive
- ✅ Pagination intelligente
- ✅ Design cohérent ISM

## 🏆 Points Forts
- Architecture SOLID respectée
- Sécurité robuste (JWT + bcrypt)
- Design responsive et moderne
- Code maintenable et extensible
- Performance optimisée

## 📁 Structure du Projet
```
src/
├── app/                 # Pages et API routes Next.js
│   ├── api/            # Endpoints API
│   ├── admin/          # Pages d'administration
│   └── login/          # Page de connexion
├── components/         # Composants réutilisables
│   └── ui/            # Composants UI de base
├── controllers/        # Contrôleurs
├── services/          # Services métier
├── repositories/      # Accès aux données
├── middleware/        # Middleware d'authentification
├── types/            # Types TypeScript
└── utils/            # Utilitaires
```

## 🤝 Contribution
1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence
Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Développé avec ❤️ pour l'ISM**