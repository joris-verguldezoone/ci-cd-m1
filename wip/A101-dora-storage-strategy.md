# [WIP-001] Analyse et Stratégie de Stockage des Métriques DORA & Artefacts CI

- **Date** : 2026-12-17
- **Auteur** : Agent / Hardjojo
- **Objectif** : Décider de la stratégie de persistance pour alimenter le tableau de bord DORA à partir des workflows (Forgejo/GitHub Actions) et des artefacts de build/sécurité.

---

## 1. Contexte & Problématique
Les workflows CI/CD actuels échouent car ils manquent de configuration ou de secrets. Cependant, ils génèrent ou généreront des rapports (rapports Trivy, statuts de build, logs de déploiement). 
La question se pose : **Doit-on récupérer les artefacts/résultats de CI, les stocker en base de données, et les utiliser pour alimenter dynamiquement les métriques DORA ?**

---

## 2. Analyse des Options

### Option A : Ne rien stocker (Calcul à la volée ou Statique)
- **Avantages** : Zéro complexité de base de données, pas de maintenance de schéma, mise en place ultra-rapide pour le MVP.
- **Inconvénients** : Métriques fictives ou figées, impossibilité de suivre l'évolution historique réelle de l'équipe (Lead Time et Deployment Frequency déconnectés de la réalité du code).

### Option B : Stocker les métriques et résultats d'artefacts en DB (Recommandé)
- **Avantages** : 
  - Véritable tableau de bord DORA orienté data-driven.
  - Traçabilité complète des échecs (Change Failure Rate) et des temps de cycle (Lead Time).
  - Permet à l'agent DevOps et à l'agent DORA de s'appuyer sur des données réelles pour formuler des recommandations.
- **Inconvénients** : Nécessite un stockage (SQLite / Prisma) et un mécanisme d'ingestion (Webhook ou parsing d'artefacts).

---

## 3. Décision Validée
Nous retenons l'**Option B** (stockage persistant des métriques et des statuts de build/déploiement). Cela s'intègre parfaitement dans la démarche de métriques DORA poussées et donnera toute sa valeur à l'application Next.js et aux agents.
