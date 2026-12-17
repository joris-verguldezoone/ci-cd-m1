# Plan d'Implémentation et Prochaines Étapes

Ce document résume la feuille de route technique pour construire l'application Next.js d'agents OpenCode (Ollama + Gemini) en l'intégrant dans notre démarche CI/CD et DORA.

---

## Phase 1 : Initialisation du Projet & Structure de Base
- [ ] Initialiser le projet Next.js avec TypeScript et Tailwind CSS.
- [ ] Configurer la structure des dossiers (composants, services API, types, gestion d'état).
- [ ] Mettre en place les linters et configurations de code.

## Phase 2 : Intégration des Moteurs d'IA (Ollama & Gemini)
- [ ] Créer un service d'abstraction pour les appels LLM (Interface unifiée).
- [ ] Implémenter l'adaptateur **Ollama** (connexion à l'API locale).
- [ ] Implémenter l'adaptateur **Gemini** (utilisation du SDK `@google/genai`).
- [ ] Intégrer la logique d'orchestration **OpenCode**.

## Phase 3 : Développement des Fonctionnalités Métier (MVP)
- [ ] Interface de gestion des agents (CRUD des configurations d'agents).
- [ ] Interface de chat / workspace interactif avec basculement de modèle (Local/Cloud).
- [ ] Journalisation et historique des conversations.

## Phase 4 : CI/CD et Suivi DORA
- [ ] Configurer les workflows GitHub Actions (Build, Lint, Tests, Staging/Prod).
- [ ] Mettre en place un script de collecte des métriques DORA.
- [ ] Intégrer un widget ou une vue de suivi DORA dans l'application.

---

*Ce plan sert de guide pour les prochaines étapes de développement. Vous pouvez maintenant initialiser le code source de l'application Next.js selon ces spécifications.*
