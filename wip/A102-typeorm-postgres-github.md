# [WIP-002] Configuration TypeORM, PostgreSQL et Intégration GitHub API

- **Date** : 2026-12-17
- **Auteur** : Agent / Hardjojo
- **Objectif** : Mettre en place PostgreSQL via Docker Compose, configurer TypeORM dans l'application Next.js pour stocker les métriques DORA et préparer l'intégration de l'API GitHub.

---

## Étapes de l'itération :
1. Création du fichier `docker-compose.yml` pour PostgreSQL.
2. Configuration du fichier `.env.example` et `.env`.
3. Installation des dépendances nécessaires (`typeorm`, `pg`, `reflect-metadata`).
4. Création des entités TypeORM pour les déploiements et métriques DORA.
5. Création d'une API Next.js pour exposer/enregistrer ces données.
6. Commit et push de l'étape.
