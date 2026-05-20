# Portfolio Backend API

Backend REST d'une plateforme SaaS de portfolio professionnel. Permet à n'importe quel utilisateur de créer et partager un portfolio professionnel via un lien unique généré automatiquement.

Exemple : `https://monapp.com/idy-cissokho`

---

## Table des matières

- [Présentation](#présentation)
- [Stack technique](#stack-technique)
- [Architecture](#architecture)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Base de données](#base-de-données)
- [Lancer le projet](#lancer-le-projet)
- [Documentation API](#documentation-api)
- [Routes disponibles](#routes-disponibles)
- [Sécurité](#sécurité)
- [Uploads](#uploads)
- [Tests Postman](#tests-postman)
- [Scripts disponibles](#scripts-disponibles)

---

## Présentation

Portfolio Backend est une API REST construite avec NestJS. Elle expose les données nécessaires à une application Flutter (web et mobile) pour :

- Créer et gérer un compte utilisateur
- Remplir les sections du portfolio (profil, expériences, formations, compétences, projets)
- Uploader des fichiers (avatar, CV, images de projets)
- Afficher un portfolio public accessible sans authentification via un slug unique

---

## Stack technique

| Technologie | Version | Rôle |
|---|---|---|
| NestJS | 10.x | Framework backend |
| TypeScript | 5.x | Langage |
| PostgreSQL | 15.x | Base de données |
| Prisma | 5.x | ORM |
| Passport + JWT | - | Authentification |
| Multer | 1.x | Upload de fichiers |
| Swagger | 7.x | Documentation API |
| Helmet | 7.x | Sécurité HTTP |
| class-validator | 0.14.x | Validation des DTOs |
| bcrypt | 5.x | Hashage des mots de passe |

---

## Architecture

```
src/
├── auth/                   # Authentification JWT (register, login, refresh, logout)
│   ├── dto/
│   ├── guards/
│   └── strategies/
├── users/                  # Gestion des utilisateurs
│   └── dto/
├── profiles/               # Profil public de l'utilisateur
│   └── dto/
├── experiences/            # Expériences professionnelles
│   └── dto/
├── education/              # Formations
│   └── dto/
├── skills/                 # Compétences
│   └── dto/
├── projects/               # Projets
│   └── dto/
├── uploads/                # Upload avatar, CV, images projets
├── public-portfolio/       # Route publique GET /portfolio/:slug
├── prisma/                 # Service Prisma
├── common/                 # Décorateurs, guards, filtres, interceptors
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   └── interceptors/
├── config/                 # Configuration app, JWT, upload
├── app.module.ts
└── main.ts

prisma/
├── schema.prisma           # Schéma de la base de données
└── seed.ts                 # Données de démo

uploads/
├── avatars/
├── cvs/
└── projects/
```

---

## Prérequis

- Node.js >= 20.x
- npm >= 9.x
- PostgreSQL >= 15.x

---

## Installation

Cloner le projet et installer les dépendances :

```bash
git clone https://github.com/votre-repo/portfolio-backend.git
cd portfolio-backend
npm install
```

---

## Configuration

Copier le fichier d'exemple et renseigner les variables :

```bash
cp .env.example .env
```

Contenu du fichier `.env` :

```env
# App
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000

# Database
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@localhost:5432/portfolio_db?schema=public"

# JWT
JWT_ACCESS_SECRET=votre_secret_access_tres_long_et_securise
JWT_REFRESH_SECRET=votre_secret_refresh_tres_long_et_securise
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# Uploads
UPLOAD_DEST=./uploads
MAX_FILE_SIZE=5242880
```

> Les secrets JWT doivent être des chaînes longues et aléatoires en production. Ne jamais les committer dans le dépôt.

---

## Base de données

Créer la base de données PostgreSQL, puis exécuter les migrations :

```bash
# Créer les tables
npm run db:migrate

# Générer le client Prisma
npm run db:generate

# Insérer les données de démo
npm run db:seed
```

Les données de démo créent deux comptes :

| Email | Mot de passe | Rôle |
|---|---|---|
| admin@portfolio.com | Admin@123456 | ADMIN |
| idy@portfolio.com | User@123456 | USER |

Le portfolio de démo est accessible sur : `GET /api/v1/portfolio/idy-cissokho`

---

## Lancer le projet

```bash
# Développement (watch mode)
npm run dev

# Production
npm run build
npm run start
```

Le serveur démarre sur `http://localhost:3000`

---

## Documentation API

La documentation Swagger est disponible à l'adresse :

```
http://localhost:3000/api/docs
```

Elle liste toutes les routes, les paramètres attendus et les réponses possibles. Les routes protégées nécessitent un Bearer Token JWT.

---

## Routes disponibles

Toutes les routes sont préfixées par `/api/v1`.

### Authentification

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /auth/register | Non | Créer un compte |
| POST | /auth/login | Non | Se connecter |
| POST | /auth/refresh | Non | Rafraîchir le token |
| POST | /auth/logout | Oui | Se déconnecter |

### Utilisateurs

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /users/me | Oui | Récupérer son compte |
| PATCH | /users/me | Oui | Modifier son compte |
| DELETE | /users/me | Oui | Supprimer son compte |
| GET | /users | Admin | Lister tous les utilisateurs |
| GET | /users/:id | Admin | Récupérer un utilisateur |
| PATCH | /users/:id/toggle-active | Admin | Activer / désactiver un utilisateur |

### Profil

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /profiles/me | Oui | Récupérer son profil |
| PATCH | /profiles/me | Oui | Modifier son profil |

### Expériences

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /experiences | Oui | Lister ses expériences |
| POST | /experiences | Oui | Ajouter une expérience |
| PATCH | /experiences/:id | Oui | Modifier une expérience |
| DELETE | /experiences/:id | Oui | Supprimer une expérience |

### Formations

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /education | Oui | Lister ses formations |
| POST | /education | Oui | Ajouter une formation |
| PATCH | /education/:id | Oui | Modifier une formation |
| DELETE | /education/:id | Oui | Supprimer une formation |

### Compétences

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /skills | Oui | Lister ses compétences |
| POST | /skills | Oui | Ajouter une compétence |
| PATCH | /skills/:id | Oui | Modifier une compétence |
| DELETE | /skills/:id | Oui | Supprimer une compétence |

Niveaux disponibles : `BEGINNER`, `INTERMEDIATE`, `ADVANCED`, `EXPERT`

### Projets

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /projects | Oui | Lister ses projets |
| POST | /projects | Oui | Créer un projet |
| PATCH | /projects/:id | Oui | Modifier un projet |
| DELETE | /projects/:id | Oui | Supprimer un projet |

### Uploads

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | /uploads/avatar | Oui | Uploader son avatar |
| POST | /uploads/cv | Oui | Uploader son CV (PDF) |
| POST | /uploads/projects/:id/image | Oui | Uploader l'image d'un projet |

Les fichiers uploadés sont accessibles via `/uploads/avatars/`, `/uploads/cvs/`, `/uploads/projects/`.

### Portfolio public

| Méthode | Route | Auth | Description |
|---|---|---|---|
| GET | /portfolio/:slug | Non | Récupérer un portfolio public complet |

Cette route retourne le profil, les expériences, les formations, les compétences et les projets d'un utilisateur. Elle retourne une 404 si le slug n'existe pas ou si le profil est privé (`isPublic: false`).

---

## Sécurité

- Authentification par JWT avec access token (15 min) et refresh token (7 jours)
- Refresh token hashé en base de données avec bcrypt
- Mots de passe hashés avec bcrypt (10 rounds)
- Protection des routes avec guards NestJS (JwtAuthGuard, RolesGuard)
- Vérification de l'ownership sur chaque ressource (un utilisateur ne peut modifier que ses propres données)
- Validation stricte des entrées avec class-validator et whitelist: true
- En-têtes de sécurité HTTP avec Helmet
- Rate limiting : 60 requêtes par minute par IP
- CORS activé

---

## Uploads

Les fichiers sont stockés localement dans le dossier `uploads/`. L'architecture est prévue pour migrer vers Cloudinary ou AWS S3 sans modifier les controllers.

| Type | Dossier | Format accepté | Taille max |
|---|---|---|---|
| Avatar | uploads/avatars/ | JPG, PNG, WEBP | 2 MB |
| CV | uploads/cvs/ | PDF | 5 MB |
| Image projet | uploads/projects/ | JPG, PNG, WEBP | 5 MB |

---

## Tests Postman

Une collection Postman est disponible à la racine du projet :

```
Portfolio-API.postman_collection.json
```

Pour l'utiliser :

1. Ouvrir Postman
2. Cliquer sur Import
3. Sélectionner le fichier `Portfolio-API.postman_collection.json`
4. Exécuter d'abord la requête Login pour récupérer automatiquement le token JWT
5. Toutes les requêtes suivantes utilisent le token sauvegardé dans les variables de collection

---

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Lancer en mode développement avec hot reload |
| `npm run build` | Compiler le projet |
| `npm run start` | Lancer la version compilée |
| `npm run lint` | Vérifier le code avec ESLint |
| `npm run db:migrate` | Créer / mettre à jour les tables |
| `npm run db:migrate:prod` | Appliquer les migrations en production |
| `npm run db:generate` | Régénérer le client Prisma |
| `npm run db:studio` | Ouvrir Prisma Studio (interface visuelle) |
| `npm run db:seed` | Insérer les données de démo |
| `npm run db:reset` | Réinitialiser la base de données |

---

## Licence

MIT
