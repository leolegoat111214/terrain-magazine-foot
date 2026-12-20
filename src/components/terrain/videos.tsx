type LegendVideoProps = {
  videoId: string;
  channel: string;
  title: string;
  name: string;
};

/**
 * Compilation de dribbles hébergée sur YouTube.
 * L'aperçu est un lien direct : la lecture s'ouvre sur YouTube, ce qui évite
 * les erreurs de lecture des lecteurs intégrés selon les navigateurs.
 */
export function LegendVideo({ videoId, channel, title, name }: LegendVideoProps) {
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <figure className="mt-8">
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Voir la compilation de dribbles de ${name} sur YouTube`}
        className="group relative block overflow-hidden border border-border bg-background"
      >
        <img
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          alt={`Aperçu de la compilation de dribbles de ${name} — ${title}`}
          loading="lazy"
          decoding="async"
          width={480}
          height={360}
          className="aspect-video w-full object-cover [filter:saturate(0.9)_contrast(1.04)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,oklch(0.16_0.02_140/0.78),transparent_55%)]"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/70 bg-background/70 backdrop-blur-sm transition-colors group-hover:bg-primary">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-6 w-6">
              <path
                d="M8 5.5v13l11-6.5z"
                fill="currentColor"
                className="text-primary transition-colors group-hover:text-primary-foreground"
              />
            </svg>
          </span>
        </span>
        <span className="label-caps pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3 text-foreground/90">
          Voir sur YouTube
        </span>
      </a>
      <figcaption className="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="label-caps text-foreground/90">Compilation de dribbles</p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label-caps text-muted-foreground transition-colors hover:text-primary"
        >
          {channel} — YouTube
        </a>
      </figcaption>
    </figure>
  );
}
