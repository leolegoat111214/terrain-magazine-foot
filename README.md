# TERRAIN — magazine de culture football

Site éditorial français consacré à la culture du football : le jeu, ses légendes, la tactique, les tribunes et le football au féminin. Ni scores, ni paris — des textes, des schémas et du temps pour regarder le jeu.

Le site est une page unique, avec navigation par ancres.

## Contenu

| Section | Sujet |
| --- | --- |
| 01 — Le jeu | Ce qu'est le football, les règles de base, schéma du terrain légendé |
| 02 — Légendes | Pelé, Maradona, Zidane, Marta |
| 03 — Tactique | Le 4-3-3 et le pressing, schéma de formation |
| 04 — Supporters | Les tribunes et la culture populaire du football |
| 05 — Le foot au féminin | Le développement du football féminin |

## Direction artistique

Stade la nuit : fond charbon (`#11150F`), vert pelouse profond, blanc craie et un vert lime acide (`#C8F751`) réservé aux accents. Titres en Anton, texte courant en Inter. Les schémas de terrain sont des SVG dessinés à la main, sans image externe.

## Stack

- TanStack Start + React
- TypeScript
- Tailwind CSS v4
- Composants shadcn/ui disponibles dans `src/components/ui`

Le code du site vit dans `src/components/terrain` :

- `chrome.tsx` — en-tête, hero, pied de page
- `sections.tsx` — les cinq sections éditoriales
- `diagrams.tsx` — les schémas SVG du terrain et du 4-3-3
- `content.ts` — tous les textes et libellés
- `use-scroll-reveal.ts` — apparitions sobres au scroll

## Lancer le projet en local

Node.js et npm sont nécessaires.

```sh
npm install
npm run dev
```

Le site est servi sur `http://localhost:3000`.

Autres commandes :

```sh
npm run build     # build de production
npm run preview   # prévisualiser le build
npm run lint      # ESLint
npm run test      # tests Vitest
```

## Origine du projet

Le site a été généré avec [Lovable](https://lovable.dev) à partir d'un brief éditorial et graphique, puis repris dans ce dépôt. Les correctifs de finition (navigation mobile sur deux lignes sans débordement, hauteur du hero sur mobile, guillemet de la citation, mention du pied de page) ont été appliqués dans le code de ce dépôt.
