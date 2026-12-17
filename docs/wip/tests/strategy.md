# Stratégie de Test & Validation

Ce document décrit la stratégie de test appliquée au projet, garantissant la non-régression et la robustesse des fonctionnalités (DORA, Agents, Jira).

## 1. Niveaux de Test
- **Tests Unitaires** : Validation des services métier purs (`doraService.ts`, calculs de métriques).
- **Tests d'Intégration** : Validation du rendu des composants Next.js et des liaisons de données.
- **Tests de Validation CI/CD** : Vérification des workflows GitHub Actions et des scans de sécurité (Trivy).
