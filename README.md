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

## Images et vidéo

Les originaux haute définition sont dans `assets-sources/` (PNG et MP4). Les versions utilisées par le site sont dans `src/assets/` : stade de nuit, ballon sur point de penalty, tribune, filet de but, terrain lors d'un match féminin, et trois portraits de joueurs (course, jeu de tête, plongeon du gardien).

Le film « Le geste, avant l'idée » est un montage muet de 16 secondes assemblé à partir de ces trois portraits, avec zoom lent et fondus enchaînés (ffmpeg). Il est lu en boucle dans la section du même nom, avec un bouton lecture/pause et une pause automatique si le visiteur a désactivé les animations.

## Structure éditoriale

1. **Légendes** — Pelé, Maradona, Zidane et Marta, chacun accompagné d'une compilation de dribbles.
2. **Tactique** — schémas de terrain et lecture des systèmes.
3. **Supporters** — la tribune comme moteur du match.
4. **Le foot au féminin** — un public et des terrains retrouvés.

## Vidéos des légendes

Chaque légende est accompagnée d'une compilation de dribbles hébergée sur YouTube et lue directement dans la page. L'aperçu affiche une vignette, et le lecteur YouTube n'est chargé qu'au clic, ce qui garde la page légère. Un lien de secours vers YouTube est proposé sous chaque lecteur si le navigateur bloque la lecture intégrée. Les vidéos restent la propriété de leurs auteurs, crédités sous chaque lecteur avec un lien vers la source.

| Légende | Chaîne | Identifiant |
| --- | --- | --- |
| Pelé | febmariano | uqLG9WPKvUE |
| Maradona | rudy14240 | UwfqJHnNFAY |
| Zidane | IBM Football | Bz181MU9aWQ |
| Marta | Sport LS17 | X28R1XH4W6A |

Pour remplacer une vidéo, modifie le champ `video` de la légende concernée dans `src/components/terrain/content.ts`.

## Sections

Le site compte une galerie de trois gestes de joueurs à la fin de « Légendes », puis un film court entre le filet et la partie tactique.

## Technique

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Typographies Anton (titres) et Inter (texte)
