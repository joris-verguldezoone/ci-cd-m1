# Vision et Architecture du Projet : Agents OpenCode avec IA Locale (Ollama) et Cloud (Gemini)

## 1. Introduction & Contexte
Ce projet fait partie d'un écosystème plus large visant à automatiser, mesurer et optimiser les cycles de livraison logicielle (CI/CD poussé) et à suivre rigoureusement les **métriques DORA** (Deployment Frequency, Lead Time for Changes, Mean Time to Recovery, Change Failure Rate) basées sur nos itérations et notre productivité.

L'application est une plateforme web moderne construite avec **Next.js** permettant de configurer, orchestrer et superviser des agents intelligents propulsés par :
- **OpenCode** (comme framework/moteur d'agents et harness de développement).
- **Ollama** pour l'exécution d'IA locale (confidentialité, rapidité, hors-ligne).
- **Google Gemini** (et autres fournisseurs cloud) pour des capacités de raisonnement avancé et de gestion de contextes larges.

---

## 2. Objectifs du Projet (MVP)
1. **Gestion des Agents** : Création, édition et suppression d'agents spécialisés (rôles, instructions système, choix du modèle d'IA assigné).
2. **Hybridation Local/Cloud** : Routage intelligent des requêtes entre Ollama (local) et Gemini (cloud) selon la complexité de la tâche ou le besoin de confidentialité.
3. **Interface de Chat & Supervision** : Un espace de discussion et d'exécution de tâches avec les agents, avec journalisation des interactions.
4. **Intégration CI/CD & Métriques DORA** : Suivi du cycle de vie du code généré/déployé via des pipelines automatisés et collecte des indicateurs de performance de livraison.

---

## 3. Stack Technique
- **Framework Web** : Next.js (App Router, TypeScript, Tailwind CSS).
- **Moteur d'Agents** : OpenCode (Intégration SDK / API).
- **IA Locale** : Ollama (API REST locale).
- **IA Cloud** : Google Gemini API (`@google/genai`).
- **Base de Données / Stockage** : SQLite / Prisma (ou stockage local JSON pour le MVP selon la simplicité).
- **CI/CD & Observabilité** : GitHub Actions / GitLab CI, scripts de mesure des métriques DORA.
