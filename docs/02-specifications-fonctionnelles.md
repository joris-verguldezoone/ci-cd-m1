# Spécifications Fonctionnelles et Parcours Utilisateur (MVP)

Ce document décrit les fonctionnalités attendues pour la première version (MVP) de l'application de gestion d'agents Next.js.

---

## 1. Gestion des Agents
- **Liste des agents** : Tableau de bord affichant tous les agents configurés (nom, avatar, fournisseur assigné, statut).
- **Création / Édition d'un agent** :
  - **Nom & Description** : Identité de l'agent.
  - **System Prompt** : Instructions comportementales et rôle (ex: "Expert en tests unitaires", "Relecteur de code CI/CD").
  - **Sélection du Modèle** :
    - *Local* : Modèles Ollama disponibles (ex: `llama3`, `mistral`, `codellama`).
    - *Cloud* : Modèles Gemini (ex: `gemini-2.5-flash`, `gemini-2.5-pro`).
  - **Paramètres de température et tokens max**.

---

## 2. Espace de Discussion & Exécution (Chat / Workspace)
- **Sélection d'agent** : Choisir un ou plusieurs agents pour une session de travail.
- **Interface de Chat** :
  - Envoi de messages / requêtes.
  - Affichage en temps réel des réponses générées.
  - Indicateur visuel du fournisseur utilisé (Badge "Ollama (Local)" vs "Gemini (Cloud)").
- **Historique** : Sauvegarde des sessions de chat pour analyse ultérieure et traçabilité.

---

## 3. Intégration OpenCode
- Utilisation d'OpenCode comme brique d'exécution sous-jacente pour l'interaction avec le code source et l'orchestration des prompts structurés.
- Possibilité d'exécuter des actions orientées développement (génération de code, analyse de logs de build).

---

## 4. Tableaux de Bord Métriques DORA
- Intégration d'une section dédiée à la visualisation des métriques DORA liées aux itérations de l'équipe sur cet outil :
  - **Deployment Frequency** : Fréquence des déploiements de l'application.
  - **Lead Time for Changes** : Temps écoulé entre le commit et la mise en production.
  - **Mean Time to Recovery (MTTR)** : Temps moyen pour rétablir un service suite à un incident.
  - **Change Failure Rate** : Pourcentage de déploiements échouant en production.
