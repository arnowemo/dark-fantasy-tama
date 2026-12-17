# Dark Fantasy Tama

Jeu de compagnon virtuel dark fantasy en HTML5 Canvas, conçu pour navigateur mobile et Android via Capacitor.

## Jouer

Après activation de GitHub Pages, ouvre l'URL Pages du dépôt, choisis Kael ou Seren, puis nourris, repose, entraîne et fais combattre ton personnage. Les jauges évoluent avec le temps et la progression est sauvegardée localement.

## Développement

Prérequis : Node.js 20+.

```bash
npm install
npm run start
npm test
npm run build
```

## Android

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Le workflow GitHub Actions `Construire l'APK Android` génère un APK debug téléchargeable dans les artefacts du workflow. Pour publier sur Play Store, ajouter une signature release.

## GitHub Pages

Le workflow `Déployer le jeu sur GitHub Pages` construit et publie automatiquement le site à chaque push sur `main`. Dans Settings > Pages, choisir GitHub Actions comme source.

## Contenu

- Deux personnages originaux : Kael et Seren.
- Jauges de faim, fatigue, moral et force.
- Nourrir, dormir, entraînement et combat au tour par tour.
- Cycle jour/nuit, événements, éclipse et fins multiples.
- Sauvegarde locale et progression hors ligne.
- Sprites et décors pixel art procéduraux.
