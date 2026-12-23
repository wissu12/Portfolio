# Portfolio

Portfolio bilingue (FR / EN) construit avec Angular 20.

## Lancer en local

```bash
npm install
npm start          # http://localhost:4200
```

## Modifier le contenu

Tout le texte est dans **`src/app/data/profile.ts`** : nom, titre, présentation,
projets, compétences, parcours, contact. Chaque texte existe en `fr` et en `en`.
Un champ vide (`''`) n'est pas affiché.

- Contact : remplissez `contact.email`, `contact.linkedin`, `contact.github`.
- CV : déposez le PDF dans `public/` puis indiquez son nom dans `contact.cv`.
- Projets : ajoutez des captures dans `public/projects/<projet>/` et listez-les dans `shots`.
- Liens d'un projet : `repo` (code source) et `demo`.

Les libellés fixes (menu, boutons, titres de section) sont dans `src/app/data/ui.ts`.
Les couleurs et polices sont en haut de `src/styles.css`.

## Publier

```bash
npm run build      # résultat dans dist/portfolio/browser
```

Le dossier `dist/portfolio/browser` se dépose tel quel sur Netlify, Vercel ou GitHub Pages.
Pour GitHub Pages dans un sous-dossier : `npx ng build --base-href /nom-du-depot/`.
