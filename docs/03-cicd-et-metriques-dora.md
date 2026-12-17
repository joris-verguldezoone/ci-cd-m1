# Stratégie CI/CD Avancée et Calcul des Métriques DORA

Ce document détaille la stratégie d'intégration continue, de déploiement continu (CI/CD) et la méthodologie de calcul des **métriques DORA** appliquée au développement et à l'évolution de notre application Next.js.

---

## 1. Pipeline CI/CD Avancé
Le pipeline est conçu pour automatiser les contrôles de qualité, les tests et le déploiement à chaque itération (push sur `main` ou `develop`, ou création de pull requests).

### Étapes du Pipeline :
1. **Lint & TypeCheck** : Vérification statique du code TypeScript et respect des règles ESLint.
2. **Tests Automatisés** :
   - Tests unitaires (Jest / Vitest).
   - Tests d'intégration des routes API (Next.js API Routes / Server Actions).
3. **Build de l'Application** : Validation que le projet Next.js compile sans erreur.
4. **Analyse de Sécurité (SAST)** : Scan des dépendances et du code source.
5. **Déploiement Automatisé** :
   - Environnement de Staging (sur chaque merge en `develop`).
   - Environnement de Production (sur chaque release / tag ou merge validé sur `main`).

---

## 2. Collecte et Calcul des Métriques DORA
Pour mesurer notre agilité et la fiabilité de nos livraisons, nous suivons automatiquement les 4 métriques DORA fondamentales :

### A. Fréquence de Déploiement (Deployment Frequency)
- **Définition** : À quelle fréquence l'organisation déploie du code en production.
- **Mode de calcul** : Comptage du nombre de déploiements réussis en production par jour/semaine/mois via l'historique des releases GitHub / GitLab.
- **Cible** : Déploiements quotidiens (On-Demand / Continuous Deployment).

### B. Délai de mise en production (Lead Time for Changes)
- **Définition** : Le temps nécessaire pour qu'un commit passe de la première ligne de code à un déploiement réussi en production.
- **Mode de calcul** : Timestamp du déploiement en production moins le timestamp du premier commit de la Pull Request associée.

### C. Taux d'échec des changements (Change Failure Rate)
- **Définition** : Le pourcentage de déploiements entraînant une dégradation de service ou nécessitant un correctif immédiat (rollback, hotfix).
- **Mode de calcul** : (Nombre de déploiements ayant nécessité un hotfix ou ayant échoué / Nombre total de déploiements) * 100.

### D. Temps moyen de restauration (Mean Time to Recovery - MTTR)
- **Définition** : Le temps nécessaire pour rétablir le service suite à une panne en production.
- **Mode de calcul** : Durée entre le signalement d'un incident de production (fermeture d'un ticket de bug urgent ou rollback) et la résolution validée en production.

---

## 3. Outils de Reporting
- Export automatisé des métriques collectées vers un tableau de bord centralisé (Grafana / Dashboard intégré dans Next.js).
- Utilisation des données de commit, des pull requests et des statuts de déploiement GitHub Actions pour alimenter les calculs en temps réel.
