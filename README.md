# TERRAIN — Magazine de football

Site éditorial consacré à la culture football : le jeu, les légendes, la tactique, les supporters et le football au féminin.

Le site est en ligne via GitHub Pages : **https://leolegoat111214.github.io/terrain-magazine-foot/**

## Contenu du dépôt

| Dossier | Rôle |
| --- | --- |
| racine | Version statique du site (Vite + React + Tailwind), celle qui est publiée en ligne |
| `docs/` | Version compilée du site, servie par GitHub Pages |
| `lovable/` | Version d'origine générée dans Lovable (TanStack Start), conservée pour référence |

## Lancer le site en local

```bash
npm install
npm run dev
```

Le site s'ouvre sur `http://localhost:5173`.

## Reconstruire la version publiée

```bash
npm run build
```

Le résultat est écrit dans `dist/`. Pour mettre à jour le site en ligne, copiez ce dossier dans `docs/` puis poussez :

```bash
rm -rf docs && cp -r dist docs && touch docs/.nojekyll
git add -A && git commit -m "Mise à jour du site" && git push
```

GitHub Pages republie automatiquement en une minute environ.

## Images

Les photographies sont dans `public/images/` (originaux PNG) et `src/assets/` (versions JPEG utilisées par les composants) : stade de nuit, ballon sur point de penalty, tribune, filet de but et terrain lors d'un match féminin.

## Structure éditoriale

1. **Le jeu** — ce qui fait du football une langue commune.
2. **Légendes** — les figures qui ont façonné l'histoire du jeu.
3. **Tactique** — schémas de terrain et lecture des systèmes.
4. **Supporters** — la tribune comme moteur du match.
5. **Le foot au féminin** — un public et des terrains retrouvés.

## Technique

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Typographies Anton (titres) et Inter (texte)
