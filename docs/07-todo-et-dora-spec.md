# Spécification Technique : Todo List & Module de Suivi DORA

Ce document définit la structure de données et l'architecture logicielle pour la gestion des tâches (Todo List) et le calcul des métriques DORA au sein de l'application Next.js.

---

## 1. Modélisation des Données (Principes SOLID)

Conformément à l'exigence de code propre et modulaire, les entités métier sont strictement séparées de la couche d'accès aux données et de l'interface utilisateur.

### A. Entité Tâche (Task / Todo)
Représente une tâche de développement ou un ticket lié au projet.
```typescript
export type TaskStatus = 'BACKLOG' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly status: TaskStatus;
  readonly priority: TaskPriority;
  readonly jiraIssueKey?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly completedAt?: string;
}
```

### B. Entité Métrique DORA
Représente les points de mesure collectés à chaque cycle de déploiement.
```typescript
export interface DoraMetricsData {
  readonly deploymentFrequency: number;       // Nombre de déploiements / jour
  readonly leadTimeForChangesHours: number;   // Temps moyen commit -> prod en heures
  readonly changeFailureRatePercent: number;  // Taux d'échec en %
  readonly mttrHours: number;                 // Mean Time To Recovery en heures
  readonly calculatedAt: string;
}
```

---

## 2. Architecture du Module DORA
Le calcul des métriques repose sur un service dédié respectant le principe de responsabilité unique (Single Responsibility Principle) :

1. **`DeploymentCollector`** : Récupère l'historique des déploiements (via GitHub API / GHCR / Webhooks).
2. **`LeadTimeCalculator`** : Calcule l'écart temporel entre le premier commit d'une PR et son passage en production.
3. **`FailureRateCalculator`** : Analyse le ratio entre les déploiements normaux et les correctifs urgents (hotfixes / rollbacks).
4. **`DoraDashboardService`** : Agrège ces indicateurs pour les exposer aux composants de l'application Next.js.

---

## 3. Prochaine étape d'implémentation
Une fois l'application Next.js initialisée, nous implémenterons :
- Le store ou l'adaptateur de stockage pour la Todo List.
- Le service de calcul des métriques DORA basé sur des stubs ou des intégrations réelles (GitHub/Jira).
- L'agent Jira en MCP pour automatiser la liaison entre les tâches et le suivi de projet.
