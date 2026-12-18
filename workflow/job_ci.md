# Documentation du Workflow CI : Sécurisation contre les Attaques Supply Chain (Hashage des Actions GitHub)

## 1. Contexte et Problématique

Dans les pipelines CI/CD actuels, l'utilisation de GitHub Actions via des tags de version mutables (ex: `actions/checkout@v4` ou `actions/setup-node@v3`) expose le projet à des **attaques de supply chain** (chaîne d'approvisionnement). Si un dépôt d'action tierce est compromis, un attaquant pourrait modifier le tag pointant vers la version pour y injecter du code malveillant exécuté directement dans notre pipeline CI.

### La Solution : Épinglage par SHA-256 (Hash)
Pour éliminer ce risque, chaque action tierce ou interne utilisée dans nos workflows GitHub Actions doit être référencée par son **hash de commit SHA-256 complet** (ou SHA-1 de commit complet selon le format Git standard utilisé par GitHub Actions), accompagné d'un commentaire explicite indiquant la version sémantique correspondante.

---

## 2. Procédure de Récupération des Hashes

Pour chaque action utilisée dans nos fichiers `.github/workflows/*.yml` :

1. **Identifier la version cible** souhaitée (ex: `v4.1.1` ou `v3.8.2`) sur le dépôt officiel de l'action sur GitHub (ex: `https://github.com/actions/checkout`).
2. Se rendre dans l'onglet **Tags** ou **Releases** du dépôt de l'action.
3. Cliquer sur le tag ou la release correspondant à la version voulue.
4. Récupérer le **SHA complet du commit** associé à cette release (un identifiant hexadécimal de 40 caractères pour SHA-1, ou l'empreinte complète utilisée par GitHub Actions).
5. Mettre à jour l'appel dans le workflow au format suivant :
   ```yaml
   - uses: actions/checkout@8f4b7f84864484a7bf31766abe9204da3cbe65b3 # v4.1.1
   ```

---

## 3. Cycle de Vie de Mise à Jour des Hashes

Pour maintenir un équilibre entre **sécurité** (protection contre la supply chain) et **stabilité / maintenance** (bénéficier des correctifs de sécurité et des nouvelles fonctionnalités des actions), un **cycle de vie strict de mise à jour** est instauré :

### A. Fréquence des Revues
* **Revue Trimestrielle (Régulière)** : Une vérification de l'ensemble des actions utilisées est planifiée tous les 3 mois pour identifier les versions obsolètes ou vulnérables.
* **Revue de Sécurité (Ad-hoc)** : En cas d'alerte de sécurité (CVE) concernant une action spécifique utilisée dans la CI, une mise à jour immédiate doit être amorcée.

### B. Étapes du Cycle de Mise à Jour

1. **Audit (Audit phase)** :
   * Lister toutes les actions présentes dans `.github/workflows/`.
   * Vérifier sur les dépôts officiels si de nouvelles versions (patch ou minor) sont disponibles.

2. **Récupération & Test (Staging / Branching)** :
   * Créer une branche dédiée `ci/update-actions-YYYY-MM`.
   * Remplacer les hashs obsolètes par les nouveaux hashs des versions cibles.
   * Pousser la modification sur la branche pour déclencher l'exécution de la CI de test.

3. **Validation & Non-régression** :
   * Valider que l'ensemble des jobs de la CI (linter, tests unitaires, build, sécurité) s'exécutent avec succès.
   * En cas d'échec, investiguer si le changement de version introduit un comportement incompatible.

4. **Merge & Documentation** :
   * Ouvrir une Pull Request avec la liste des actions mises à jour et leurs motifs (ex: correctif de bug, mise à jour Node.js de l'action).
   * Valider par un pair (code review) avant fusion sur la branche principale (`main` / `master`).

---

## 4. Exemple Concret (Avant / Après)

### ❌ Avant (Vulnérable aux attaques de supply chain)
```yaml
steps:
  - name: Checkout repository
    uses: actions/checkout@v4

  - name: Set up Node.js
    uses: actions/setup-node@v4
    with:
      node-version: '20'
```

### ✅ Après (Sécurisé par Hash avec version documentée)
```yaml
steps:
  - name: Checkout repository
    uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2

  - name: Set up Node.js
    uses: actions/setup-node@39370839704616162d0099874911ad47184cda5d # v4.0.0
```
