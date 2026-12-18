# [WIP-003] Sécurisation CI Supply Chain & Intégration GitHub Code Scanning

- **Date** : 2026-12-18
- **Auteur** : Agent / Hardjojo
- **Objectif** : Documenter la sécurisation des workflows GitHub Actions contre les attaques supply chain (hashage SHA + Dependabot), stocker les alertes GitHub Code Scanning en base PostgreSQL, documenter l'API dans Swagger et afficher un tableau de vulnérabilités avec gestion des états archivés/résolus.

---

## Étapes de l'itération :
1. **Documentation Workflow CI** (`workflow/job_ci.md`) :
   - Épinglage des GitHub Actions par hash de commit SHA complet au lieu de tags mutables.
   - Cycle de vie de mise à jour des hashs et automatisation via `.github/dependabot.yml`.
2. **Entité TypeORM** (`app/entities/CodeScanningAlertEntity.ts` & `app/lib/dataSource.ts`) :
   - Stockage complet des alertes (numéro d'alerte, état, sévérité, niveau de sécurité, règle, outil, commit SHA, référence, chemin fichier, lignes et payload brut `rawData`).
3. **Endpoints API** :
   - `GET /api/github/code-scanning/sync` (`app/api/github/code-scanning/sync/route.ts`) : appel à l'API REST GitHub Code Scanning (`X-GitHub-Api-Version: 2026-03-10`) et upsert en base.
   - `GET /api/github/code-scanning/alerts` (`app/api/github/code-scanning/alerts/route.ts`) : lecture rapide des alertes enregistrées en base PostgreSQL.
4. **Documentation Swagger / OpenAPI** (`app/api/swagger/route.ts`) :
   - Ajout de la route `/api/github/code-scanning/sync` et du schéma `CodeScanningAlert`.
5. **Interface Utilisateur** (`app/components/CodeScanningTable.tsx` & `app/page.tsx`) :
   - Tableau des vulnérabilités avec dates de détection et de mise à jour/résolution.
   - Filtres (*Toutes*, *Ouvertes*, *Résolues / Archivées*) et bouton de synchronisation GitHub.
   - Gestion visuelle du `state` : les alertes dont `state !== "open"` apparaissent grisées (`opacity-60 grayscale`, titre barré, badge archivé).
6. **Vérification** :
   - Build Next.js (`npm run build`) validé sans erreur TypeScript.
