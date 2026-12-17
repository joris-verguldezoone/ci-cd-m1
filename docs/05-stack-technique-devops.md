# Stack Technique Avancée & Outils DevOps

Ce document complète l'architecture technique avec les outils de sécurité, de conteneurisation, de versioning et d'automatisation.

---

## 1. Qualité, Sécurité & Linting
- **Husky & Lint-Staged** : Validation des pre-commits (lint, formatage, tests unitaires ciblés) pour garantir la propreté du code avant chaque commit.
- **Trivy** : Analyse de vulnérabilités sur les dépendances (npm) et les images conteneurisées (Docker).
- **GitHub API** : Intégration pour automatiser la vérification des statuts de sécurité des workflows, des résultats de scans (Trivy/Dependabot) et de la santé des Pull Requests.

---

## 2. Conteneurisation & Registry
- **Docker & Docker Compose** : 
  - Conteneurisation de l'application Next.js pour un déploiement reproductible.
  - Orchestration locale facilitée (Next.js + Ollama optionnel dans le stack de dev).
- **GitHub Container Registry (GHCR)** :
  - Publication automatisée des images Docker de l'application via les workflows CI/CD.
  - Versionnement strict des images basé sur les tags Git et les versions semantiques.

---

## 3. Standards de Code & Principes de Développement
- **Principes SOLID** : Architecture logicielle modulaire, séparation stricte des responsabilités (Single Responsibility, Open/Closed, etc.).
- **Propreté et Lisibilité** :
  - Fichiers courts et focalisés (composants et fonctions atomiques).
  - Nommage explicite et rigoureux (variables, fonctions, composants).
  - **Bannissement des ternaires complexes/imbriqués** et du code cryptique : privilégier des structures conditionnelles claires (if/guard clauses ou variables explicites).
  - **Pas de commentaires superflus** : le code doit être auto-porteur et s'expliquer par sa structure et son nommage.
