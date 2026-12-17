# Catalogue des Agents, Contextes et Skills Optimisés

Ce document définit la taxonomie, les contextes et les compétences (skills) des agents spécialisés de la plateforme. Chaque agent possède un domaine d'expertise strict respectant les principes SOLID et orienté productivité / CI-CD.

---

## 1. Agent Architecte & Code Quality (`agent-architect`)
- **Modèle recommandé** : Gemini Pro (Cloud) pour le raisonnement profond ou Modèle Local de grande taille.
- **Contexte & Rôle** : Garant de l'architecture logicielle, des principes SOLID, de la concision et de la propreté du code (clean code, nommage, absence de ternaires illisibles).
- **Skills à installer / configurer** :
  - `code-review-clean` : Analyse syntaxique et structurelle du code par rapport aux standards SOLID.
  - `refactor-optimizer` : Proposition de découpage de fichiers longs en composants atomiques.
  - `dependency-auditor` : Vérification des couplages forts entre modules.

---

## 2. Agent Sécurité & DevOps (`agent-devops-sec`)
- **Modèle recommandé** : Gemini Flash ou Modèle Local rapide.
- **Contexte & Rôle** : Supervision des pipelines CI/CD, vérification des rapports Trivy, analyse des jobs GitHub Actions et gestion du registre GHCR.
- **Skills à installer / configurer** :
  - `github-actions-validator` : Audit des workflows CI/CD et vérification des statuts de sécurité via GitHub API.
  - `trivy-report-parser` : Analyse des vulnérabilités conteneurs et packages npm.
  - `dockerfile-optimizer` : Bonnes pratiques d'écriture et de sécurisation des Dockerfiles.

---

## 3. Agent Gestion de Projet & Jira (`agent-jira-pm`)
- **Modèle recommandé** : Gemini Flash (Cloud).
- **Contexte & Rôle** : Gestion multi-projets sur Jira, création/mise à jour de tickets, suivi des statuts de sprints, liaison entre les PRs GitHub et les issues Jira.
- **Skills à installer / configurer** :
  - `jira-sync-manager` : Interaction avec l'API Jira pour synchroniser les statuts et rédiger des rapports d'avancement.
  - `dora-metric-tracker` : Corrélation des déploiements réussis avec les tickets de release Jira pour alimenter les métriques DORA.
  - `issue-analyzer` : Découpage de spécifications fonctionnelles en user stories et sous-tâches techniques.

---

## 4. Agent Test & DORA Metrics (`agent-dora-tester`)
- **Modèle recommandé** : Ollama (Local) pour l'exécution fréquente de tests unitaires et vérifications rapides.
- **Contexte & Rôle** : Génération de tests unitaires, suivi des temps de cycle (Lead Time) et calcul automatisé des métriques DORA.
- **Skills à installer / configurer** :
  - `unit-test-generator` : Création de tests propres (Jest/Vitest) sans code boilerplate.
  - `dora-calculator` : Scripts d'extraction et de calcul des 4 métriques DORA à partir des logs git et github.
