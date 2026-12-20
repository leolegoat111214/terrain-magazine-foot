import type { ReactNode } from "react";

import { formationLegend, legends, pitchLegend } from "./content";
import { FormationDiagram, PitchDiagram } from "./diagrams";
import { PlayersGallery } from "./imagery";
import tribune from "../../assets/tribune.jpg";
import feminin from "../../assets/feminin.jpg";

const prose = "space-y-5 text-[1.0625rem] leading-[1.75] text-foreground/90";

function SectionHead({
  number,
  label,
  title,
  headingId,
}: {
  number: string;
  label: string;
  title: ReactNode;
  headingId: string;
}) {
  return (
    <div data-reveal className="border-t border-foreground pt-4">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-5 md:gap-x-10">
        <span
          aria-hidden="true"
          className="font-poster text-[clamp(5.5rem,17vw,15rem)] leading-[0.8] text-primary"
        >
          {number}
        </span>
        <div className="min-w-0 pb-1 md:pb-3">
          <p className="label-caps text-muted-foreground">
            <span className="sr-only">Section </span>
            {number} — {label}
          </p>
          <h2
            id={headingId}
            className="font-poster mt-3 text-[clamp(2.25rem,6.2vw,6rem)] leading-[1.02]"
          >
            {title}
          </h2>
        </div>
      </div>
    </div>
  );
}

const shell = "mx-auto max-w-[1500px] px-5 md:px-10";

export function LeJeu() {
  return (
    <section id="le-jeu" aria-labelledby="h-le-jeu" className="py-20 md:py-32">
      <div className={shell}>
        <SectionHead
          number="01"
          label="Le jeu"
          headingId="h-le-jeu"
          title={
            <>
              Onze contre onze,
              <br />
              et un ballon
            </>
          }
        />
        <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div data-reveal className={`${prose} lg:col-span-5`}>
            <p className="text-xl leading-relaxed text-foreground md:text-2xl">
              Le football tient en une phrase, et c’est peut-être pour cela qu’il a conquis le
              monde.
            </p>
            <p>
              Deux équipes de onze joueurs se disputent un ballon sur un rectangle d’herbe, pendant
              quatre-vingt-dix minutes partagées en deux mi-temps. Le but du jeu porte bien son nom
              : faire franchir au ballon la ligne adverse, entre deux poteaux et sous une barre.
            </p>
            <p>
              Tout le reste découle d’une contrainte : on ne touche pas le ballon avec les mains,
              sauf le gardien, dans sa surface. De cet interdit naît une langue entière, faite de
              passes, de contrôles, de feintes et de courses sans ballon. Le pied, outil maladroit
              par nature, devient instrument de précision ; l’erreur n’est jamais loin, et c’est
              elle qui donne son prix à chaque geste réussi.
            </p>
            <p>
              Un match est un récit sans scénario. Il peut ne rien s’y passer pendant de longues
              minutes, puis tout basculer sur une action. Cette rareté du but, que d’autres sports
              jugeraient frustrante, fait du football un art de l’attente : on y apprend à regarder
              l’espace autant que le ballon, le mouvement autant que le résultat.
            </p>
          </div>

          <figure data-reveal className="lg:col-span-7 lg:pl-6">
            <div className="-mx-5 border-y border-border bg-deep p-3 md:mx-0 md:border md:p-6">
              <PitchDiagram />
            </div>
            <figcaption className="mt-6">
              <p className="label-caps text-muted-foreground">
                Fig. 1 — Le terrain et ses lignes réglementaires
              </p>
              <ol className="mt-4 grid grid-cols-1 border-t border-border sm:grid-cols-2 sm:gap-x-8">
                {pitchLegend.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-border py-2.5"
                  >
                    <span className="font-poster w-5 text-lg text-primary">{i + 1}</span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const legendLayout = [
  "lg:col-span-7",
  "lg:col-span-5 lg:col-start-8 lg:mt-40",
  "lg:col-span-6 lg:col-start-2 lg:-mt-10",
  "lg:col-span-5 lg:col-start-8 lg:mt-24",
] as const;

export function Legendes() {
  return (
    <section
      id="legendes"
      aria-labelledby="h-legendes"
      className="border-y border-border bg-deep py-20 md:py-32"
    >
      <div className={shell}>
        <SectionHead
          number="02"
          label="Légendes"
          headingId="h-legendes"
          title={
            <>
              Quatre noms
              <br />
              que l’on chante
            </>
          }
        />
        <div className="mt-14 grid gap-y-16 md:mt-24 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {legends.map((l, i) => {
            const featured = i === 2;
            return (
              <article
                key={l.name}
                data-reveal
                className={`${legendLayout[i] ?? ""} ${
                  featured ? "-mx-5 bg-secondary px-5 py-10 md:mx-0 md:px-10 md:py-12" : ""
                }`}
              >
                <div
                  className={`flex items-baseline justify-between gap-4 border-t pt-3 ${
                    featured ? "border-foreground/40" : "border-border"
                  }`}
                >
                  <p
                    className={`label-caps ${featured ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {l.meta}
                  </p>
                  <p aria-hidden="true" className="font-poster text-lg text-primary">
                    {String.fromCharCode(65 + i)}
                  </p>
                </div>
                <h3 className="mt-6">
                  <span
                    className={`block text-sm ${featured ? "text-foreground/85" : "text-muted-foreground"}`}
                  >
                    {l.firstName}
                  </span>
                  <span className="font-poster block pt-[0.14em] text-[clamp(4rem,19vw,8rem)] lg:text-[clamp(4.5rem,8.4vw,8.25rem)]">
                    {l.name}
                  </span>
                </h3>
                <p className="mt-6 max-w-[34rem] leading-[1.75] text-foreground/90">{l.text}</p>
              </article>
            );
          })}
        </div>
        <PlayersGallery />
      </div>
    </section>
  );
}

export function Tactique() {
  return (
    <section id="tactique" aria-labelledby="h-tactique" className="py-20 md:py-32">
      <div className={shell}>
        <SectionHead
          number="03"
          label="Tactique"
          headingId="h-tactique"
          title={
            <>
              Le 4-3-3,
              <br />
              mode d’emploi
            </>
          }
        />
        <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <figure data-reveal className="lg:col-span-5">
            <div className="mx-auto max-w-md border border-border bg-deep p-3 md:p-5 lg:max-w-none">
              <FormationDiagram />
            </div>
            <figcaption className="mx-auto mt-6 max-w-md lg:max-w-none">
              <p className="label-caps text-muted-foreground">
                Fig. 2 — Le 4-3-3 ; les flèches indiquent le sens du pressing
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-8 border-t border-border">
                {formationLegend.map((f) => (
                  <div key={f.code} className="flex items-baseline gap-3 border-b border-border py-2.5">
                    <dt className="w-7 shrink-0 text-xs font-semibold tracking-widest text-primary">
                      {f.code}
                    </dt>
                    <dd className="text-sm">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>

          <div data-reveal className="lg:col-span-6 lg:col-start-7">
            <div className={prose}>
              <h3 className="label-caps text-primary">Le système</h3>
              <p>
                Le 4-3-3 se lit de l’arrière vers l’avant : quatre défenseurs, trois milieux, trois
                attaquants, et un gardien qu’on ne compte pas. Les deux latéraux occupent les
                couloirs, les deux défenseurs centraux protègent l’axe. Au milieu, une sentinelle se
                place devant la défense tandis que deux relayeurs font le lien avec l’attaque.
                Devant, deux ailiers étirent le jeu sur la largeur et un avant-centre fixe la
                défense adverse. L’intérêt du système tient à ses triangles : chaque porteur du
                ballon dispose en permanence de plusieurs solutions de passe.
              </p>
              <h3 className="label-caps border-t border-border pt-8 text-primary">Le pressing</h3>
              <p>
                Le pressing est la manière de défendre en avançant. Plutôt que de reculer vers son
                but, l’équipe va chercher le ballon haut, dès la relance adverse. L’un des
                attaquants déclenche la course, ses partenaires ferment les lignes de passe les plus
                proches, et tout le bloc remonte d’un même mouvement pour ne pas laisser d’espace
                dans son dos. Bien exécuté, il permet de récupérer le ballon près du but adverse ;
                mal coordonné, il ouvre le terrain à l’adversaire. C’est un effort collectif avant
                d’être un effort physique.
              </p>
            </div>
            <p className="font-poster mt-12 border-l-2 border-primary pl-5 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.22]">
              Défendre,
              <br />
              c’est déjà attaquer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Supporters() {
  return (
    <section
      id="supporters"
      aria-labelledby="h-supporters"
      className="border-t border-border bg-deep pt-20 md:pt-32"
    >
      <div className={shell}>
        <SectionHead
          number="04"
          label="Supporters"
          headingId="h-supporters"
          title={
            <>
              La voix
              <br />
              des tribunes
            </>
          }
        />
        <div
          data-reveal
          className={`${prose} mt-12 md:mt-20 md:columns-2 md:gap-10 md:space-y-0 lg:ml-[25%] [&>p]:md:mb-5`}
        >
          <p>
            Un stade vide est un bâtiment ; un stade plein est un lieu. Ce qui fait la différence se
            trouve dans les tribunes : les écharpes tendues, les tambours, les drapeaux, les
            banderoles préparées pendant des semaines dans des locaux associatifs. Les chants se
            transmettent d’une génération à l’autre, empruntent leurs mélodies à la variété, à
            l’opéra ou aux cantiques, et changent de paroles au gré des saisons.
          </p>
          <p>
            Le football est aussi une culture populaire au sens plein. On y vient en famille, entre
            voisins, entre collègues ; on y hérite d’un club comme d’un nom. Autour du match, il y a
            le trajet, le café d’avant, les discussions d’après, les souvenirs qu’on se raconte en
            les arrangeant un peu. Le supporter ne consomme pas un spectacle : il y participe, et il
            en garde la mémoire.
          </p>
        </div>
      </div>

      <figure data-reveal className="relative mt-16 overflow-hidden border-y border-border md:mt-28">
        <img
          src={tribune}
          alt="Tribune populaire bondée la nuit : silhouettes de supporters, écharpes et drapeaux levés au-dessus des têtes."
          loading="lazy"
          decoding="async"
          width={1536}
          height={1024}
          className="h-[38svh] w-full object-cover [filter:grayscale(0.9)_contrast(1.08)_brightness(0.92)] md:h-[54svh]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--deep)_2%,transparent_50%)] mix-blend-multiply"
        />
        <figcaption className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-[1500px] px-5 pb-5 md:px-10 md:pb-7">
            <p className="label-caps text-foreground/90">
              Le chant part d’une tribune et gagne tout le stade.
            </p>
          </div>
        </figcaption>
      </figure>

      <div className="mt-16 bg-secondary md:mt-28">
        <figure data-reveal className={`${shell} grid gap-8 py-16 md:py-28 lg:grid-cols-12`}>
          <span
            aria-hidden="true"
            className="font-sans text-[6rem] leading-[0.6] text-primary lg:col-span-2 lg:text-[9rem]"
          >
            “
          </span>
          <div className="lg:col-span-10">
            <blockquote>
              <p className="font-poster text-[clamp(2.5rem,7.4vw,7.5rem)] leading-[1.02]">
                Le football appartient à ceux qui le regardent.
              </p>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed md:text-2xl">
                Sans eux, il ne reste qu’un ballon et du silence.
              </p>
            </blockquote>
            <figcaption className="label-caps mt-10 border-t border-foreground/40 pt-4 text-foreground">
              Terrain — Numéro 01
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

export function Feminin() {
  return (
    <section id="feminin" aria-labelledby="h-feminin" className="py-20 md:py-32">
      <div className={shell}>
        <SectionHead
          number="05"
          label="Le foot au féminin"
          headingId="h-feminin"
          title={
            <>
              L’autre moitié
              <br />
              du terrain
            </>
          }
        />
        <div className="mt-12 grid gap-10 md:mt-20 lg:grid-cols-12">
          <div
            data-reveal
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xl leading-relaxed md:text-2xl">
              Longtemps tenu à l’écart, le football des femmes a retrouvé ses terrains, puis son
              public.
            </p>
            <figure className="mt-8 border-t border-border pt-5">
              <img
                src={feminin}
                alt="Joueuses de football vues de dos courant après le ballon sur une pelouse, en plein jour."
                loading="lazy"
                decoding="async"
                width={1536}
                height={1024}
                className="w-full object-cover [filter:saturate(0.7)_brightness(0.9)_contrast(1.03)]"
              />
              <figcaption className="label-caps mt-3 text-muted-foreground">
                Des terrains reconquis, un public retrouvé.
              </figcaption>
            </figure>
          </div>
          <div data-reveal className={`${prose} lg:col-span-7 lg:col-start-6`}>
            <p>
              Le football féminin n’est pas une nouveauté : des femmes jouent depuis les débuts du
              jeu, et des équipes attiraient déjà les foules en Angleterre au lendemain de la
              Première Guerre mondiale. Longtemps écartée des terrains officiels par les
              fédérations, la pratique a dû se reconstruire, d’abord à la marge, puis au sein des
              clubs et des sélections. Les championnats se sont structurés, des joueuses sont
              devenues professionnelles, la formation s’est ouverte aux jeunes filles.
            </p>
            <p>
              Le public a suivi. Les grandes compétitions internationales remplissent désormais les
              stades, les audiences télévisées progressent et les clubs ouvrent plus souvent leurs
              enceintes principales à leurs équipes féminines. Il reste beaucoup à faire en matière
              de moyens, de salaires et de visibilité. Mais la question n’est plus de savoir si ce
              football a un public : il s’agit de lui donner la place que ce public réclame.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
