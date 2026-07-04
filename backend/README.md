# NetPark — Backend API

Backend NestJS avec architecture Clean, Prisma ORM et MySQL.

## Prérequis

- Node.js 18+
- MySQL 8+ en cours d'exécution

## Installation

```bash
cd backend
npm install
```

## Configuration

Copiez `.env.example` vers `.env` et ajustez :

```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/netpark"
JWT_SECRET="votre-cle-secrete"
PORT=3000
FRONTEND_URL="http://127.0.0.1:5500"
```

Créez la base MySQL :

```sql
CREATE DATABASE netpark CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Base de données

```bash
npx prisma migrate dev --name init
npm run prisma:seed
```

## Démarrage

```bash
npm run start:dev
```

L'API est disponible sur `http://localhost:3000/api`

## Endpoints principaux

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/auth/setup` | Vérifie si un admin doit être créé |
| POST | `/api/auth/register` | Création du premier admin |
| POST | `/api/auth/login` | Connexion |
| GET | `/api/auth/me` | Profil (JWT requis) |
| GET/POST | `/api/equipements` | CRUD équipements |
| GET/POST | `/api/personnel` | CRUD personnel |
| GET/POST | `/api/incidents` | CRUD incidents |
| GET | `/api/dashboard/stats` | KPIs tableau de bord |
| GET | `/api/dashboard/donut` | Répartition par type |
| GET | `/api/dashboard/activity` | Activité récente |
| GET | `/api/dashboard/monthly-incidents` | Graphique rapports |

## Architecture Clean

```
src/
  core/           → Prisma, infra partagée
  modules/
    auth/         → domain / application / infrastructure / presentation
    equipements/
    personnel/
    incidents/
    dashboard/
```
