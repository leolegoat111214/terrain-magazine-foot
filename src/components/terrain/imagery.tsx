import ballGrass from "../../assets/ball-penalty.jpg";
import filet from "../../assets/filet.jpg";

type BandProps = {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  className?: string;
  imgClassName?: string;
};

/**
 * Image de rupture pleine largeur, avec légende posée sur un dégradé.
 * Sert de respiration entre deux sections éditoriales.
 */
export function FullBleedFigure({
  src,
  alt,
  caption,
  credit,
  className = "",
  imgClassName = "",
}: BandProps) {
  return (
    <figure className={`relative overflow-hidden border-y border-border bg-deep ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1600}
        height={900}
        className={`h-[40svh] w-full object-cover md:h-[58svh] ${imgClassName}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--deep)_2%,transparent_45%)]"
      />
      <figcaption className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-1 px-5 pb-5 md:flex-row md:items-baseline md:justify-between md:px-10 md:pb-7">
          <p className="label-caps text-foreground/90">{caption}</p>
          {credit ? <p className="label-caps text-muted-foreground">{credit}</p> : null}
        </div>
      </figcaption>
    </figure>
  );
}

export function BallBand() {
  return (
    <FullBleedFigure
      src={ballGrass}
      alt="Un ballon de football posé sur le point de penalty d’un stade vide, la nuit, face au but éclairé par les projecteurs."
      caption="Tout commence par un ballon posé sur un point blanc."
      credit="Terrain — Numéro 01"
      imgClassName="[filter:saturate(0.95)_contrast(1.03)]"
    />
  );
}

export function NetBand() {
  return (
    <FullBleedFigure
      src={filet}
      alt="Filet d’un but de football éclairé à contre-jour par les projecteurs, dans un stade vide."
      caption="La ligne à franchir, et tout ce qu’elle retient."
      credit="Terrain — Numéro 01"
    />
  );
}

import joueurDribble from "../../assets/joueur-dribble.jpg";
import joueurGardien from "../../assets/joueur-gardien.jpg";
import joueurTete from "../../assets/joueur-tete.jpg";
import gesteFoot from "../../assets/geste-foot.mp4";
import gestePoster from "../../assets/geste-poster.jpg";
import { useEffect, useRef, useState } from "react";

const joueurs = [
  {
    src: joueurDribble,
    kicker: "Course",
    caption: "Le numéro 10, dos au but, juste avant que le stade ne se lève.",
    alt: "Un footballeur anonyme vu de dos, maillot sombre numéro 10, en pleine course sur la pelouse d’un stade de nuit.",
    numero: "I",
  },
  {
    src: joueurTete,
    kicker: "Tête",
    caption: "Le jeu de tête, suspension d’un dixième de seconde.",
    alt: "Un footballeur anonyme en plein saut, visage dans l’ombre, s’apprêtant à reprendre un ballon de la tête sous les projecteurs.",
    numero: "II",
  },
  {
    src: joueurGardien,
    kicker: "Arrêt",
    caption: "Le plongeon, dernier recours et premier réflexe.",
    alt: "Un gardien de but anonyme en extension, gants tendus, en plein plongeon devant son but sous la pluie.",
    numero: "III",
  },
] as const;

/**
 * Galerie de trois gestes du jeu, en portraits verticaux.
 */
export function PlayersGallery() {
  return (
    <div data-reveal className="mt-16 md:mt-24">
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <p className="label-caps text-muted-foreground">Trois gestes, trois joueurs</p>
        <p className="label-caps text-muted-foreground">Galerie</p>
      </div>
      <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0 md:mt-8">
        {joueurs.map((j) => (
          <li key={j.kicker} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <figure>
              <div className="relative overflow-hidden border border-border bg-background">
                <img
                  src={j.src}
                  alt={j.alt}
                  loading="lazy"
                  decoding="async"
                  width={1080}
                  height={1440}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] [filter:saturate(0.92)_contrast(1.03)]"
                />
                <span
                  aria-hidden="true"
                  className="font-poster absolute left-3 top-3 text-lg text-primary"
                >
                  {j.numero}
                </span>
              </div>
              <figcaption className="mt-3 border-t border-border pt-3">
                <p className="label-caps text-primary">{j.kicker}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{j.caption}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Film court muet, monté en portraits, avec bouton lecture/pause.
 */
export function FilmGeste() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = videoRef.current;
    if (!el) return;
    if (reduce) {
      el.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <section aria-labelledby="h-film" className="border-y border-border py-20 md:py-32">
      <div className="mx-auto grid max-w-[1500px] items-start gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div data-reveal className="lg:col-span-5 lg:pt-6">
          <p className="label-caps text-primary">Film — Numéro 01</p>
          <h2
            id="h-film"
            className="font-poster mt-5 text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02]"
          >
            Le geste,
            <br />
            avant l’idée
          </h2>
          <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.75] text-foreground/90">
            <p>
              Trois gestes suffisent à raconter le jeu : la course qui emmène le ballon, le saut
              qui le détourne, le plongeon qui l’arrête. Filmés au ralenti, ils montrent ce que le
              commentaire ne dit jamais : le corps décide avant la tête.
            </p>
            <p>
              Ce qui compte ici n’est pas le nom de celui qui court, mais la répétition qui
              transforme un mouvement appris en réflexe.
            </p>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={!playing}
            className="label-caps mt-10 inline-flex items-center gap-3 border border-foreground/50 px-4 py-3 transition-colors hover:border-primary hover:text-primary"
          >
            <span aria-hidden="true" className="text-base leading-none">
              {playing ? "II" : "▶"}
            </span>
            {playing ? "Mettre en pause" : "Lancer le film"}
          </button>
        </div>

        <figure data-reveal className="lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto w-full max-w-[440px] overflow-hidden border border-border bg-background">
            <video
              ref={videoRef}
              className="aspect-[3/4] w-full object-cover"
              poster={gestePoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Film muet en trois plans : un joueur court balle au pied, un autre s’élève pour un jeu de tête, un gardien plonge pour repousser le ballon."
            >
              <source src={gesteFoot} type="video/mp4" />
            </video>
          </div>
          <figcaption className="mx-auto mt-4 flex w-full max-w-[440px] flex-col gap-1 border-t border-border pt-3 md:flex-row md:items-baseline md:justify-between">
            <p className="label-caps text-foreground/90">Le geste, répété jusqu’à devenir réflexe.</p>
            <p className="label-caps text-muted-foreground">Terrain — Film</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
