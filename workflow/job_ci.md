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

## 3. Cycle de Vie de Mise à Jour des Hashes & Automatisation via Dependabot

Pour maintenir un équilibre entre **sécurité** (protection contre la supply chain) et **stabilité / maintenance** (bénéficier des correctifs de sécurité et des nouvelles fonctionnalités des actions), un **cycle de vie strict de mise à jour** est instauré, combinant automatisation et validation humaine.

### A. Automatisation par Dependabot (`dependabot.yml`)
Le projet intègre une configuration **Dependabot** (`.github/dependabot.yml`) ciblant l'écosystème GitHub Actions (`github-actions`) :
* **Rôle** : Dependabot surveille quotidiennement les nouvelles versions des actions utilisées dans `.github/workflows/` et ouvre automatiquement des Pull Requests lorsqu'une mise à jour (patch, minor, major) est disponible.
* **Bonne pratique** : Lors de la revue des PRs Dependabot, veiller à récupérer le nouveau hash SHA-256 complet correspondant à la nouvelle version proposée, et conserver le commentaire de version sémantique.

### B. Fréquence des Revues et Gouvernance
* **Revue Trimestrielle (Régulière)** : Une vérification de l'ensemble des actions utilisées est planifiée tous les 3 mois pour identifier les versions obsolètes ou non prises en charge.
* **Revue de Sécurité (Ad-hoc)** : En cas d'alerte de sécurité (CVE) concernant une action spécifique, une mise à jour immédiate doit être amorcée.

### C. Étapes du Cycle de Mise à Jour

1. **Audit (Audit phase)** :
   * Analyse des PRs automatiques générées par Dependabot ou inspection manuelle des actions présentes dans `.github/workflows/`.
   * Vérification sur les dépôts officiels des releases et de leurs hashs de commit associés.

2. **Récupération & Test (Staging / Branching)** :
   * Pour chaque mise à jour (qu'elle soit initiée par Dependabot ou manuelle sur une branche dédiée), récupération du hash SHA-256 exact correspondant à la version cible.
   * Poussée de la modification pour déclencher l'exécution automatique de la CI de test.

3. **Validation & Non-régression** :
   * Validation que l'ensemble des jobs de la CI (linter, tests unitaires, build, sécurité) s'exécutent avec succès.
   * Vérification que le hash pointe bien vers le dépôt officiel et le tag attendu.

4. **Merge & Documentation** :
   * Validation de la Pull Request par un pair (code review) avant fusion sur la branche principale (`main` / `master`).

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
