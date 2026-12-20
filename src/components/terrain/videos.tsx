type LegendVideoProps = {
  videoId: string;
  channel: string;
  title: string;
  name: string;
};

/**
 * Compilation de dribbles hébergée sur YouTube, lue dans un lecteur intégré.
 * Le lecteur ne se charge qu'au clic : la vignette sert d'aperçu et évite de
 * charger quatre lecteurs au chargement de la page. Un lien de secours est
 * proposé sous le lecteur si la lecture intégrée est bloquée par le navigateur.
 */
import { useState } from "react";

export function LegendVideo({ videoId, channel, title, name }: LegendVideoProps) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <figure className="mt-8">
      <div className="relative overflow-hidden border border-border bg-background">
        {playing ? (
          <iframe
            src={embedUrl}
            title={`Compilation de dribbles de ${name} — ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-video w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Lire la compilation de dribbles de ${name}`}
            className="group relative block w-full cursor-pointer"
          >
            <img
              src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
              onError={(event) => {
                event.currentTarget.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
              }}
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
              Lire la compilation
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="label-caps text-foreground/90">Compilation de dribbles</p>
        <p className="label-caps flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            {channel} — YouTube
          </a>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
          >
            Lecture bloquée ?
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
