# Atlas Fit Studio — Site vitrine

Site vitrine d'une salle de sport fictive à Marrakech, réalisé avec React, TypeScript, Tailwind CSS et Vite. Le projet est entièrement front-end, sans backend, base de données ni paiement.

## Technologie et build

- **Framework UI** : React 18 avec TypeScript
- **Outil de build** : Vite
- **Styles** : Tailwind CSS
- **Icônes** : Lucide React
- **Commande de production** : `npm run build`
- **Dossier généré** : `dist/`

## Développement local

```bash
npm install
npm run dev
```

Pour vérifier le projet avant publication :

```bash
npm run build
npm run typecheck
```

## Déploiement sur GitHub Pages

Le workflow situé dans `.github/workflows/deploy.yml` construit et publie automatiquement le site à chaque nouvelle version envoyée sur la branche `main`. Il peut aussi être lancé manuellement depuis l’onglet **Actions** de GitHub.

### Première configuration

1. Créez un dépôt GitHub et envoyez-y le contenu du projet sur la branche `main`.
2. Ouvrez **Settings > Pages** dans le dépôt.
3. Dans **Build and deployment**, choisissez **GitHub Actions** comme source.
4. Ouvrez l’onglet **Actions** et attendez la fin du workflow **Deploy Atlas Fit Studio to GitHub Pages**.
5. L’adresse publiée sera affichée dans le résumé de l’exécution du workflow et dans **Settings > Pages**.

### Chemin des assets

La configuration Vite lit automatiquement le nom du dépôt fourni par GitHub Actions via `GITHUB_REPOSITORY` et génère le bon chemin `base` pour un dépôt publié sous la forme :

```text
https://<utilisateur>.github.io/<nom-du-depot>/
```

Les images locales, le logo, le favicon, les feuilles de style et les scripts sont donc accessibles depuis un sous-dossier GitHub Pages. Les liens de navigation du site utilisent des ancres internes et restent fonctionnels après publication.

Pour un site publié dans un dépôt utilisateur `<utilisateur>.github.io`, le même workflow fonctionne également.
