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
