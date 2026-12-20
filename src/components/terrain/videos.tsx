type LegendVideoProps = {
  videoId: string;
  channel: string;
  title: string;
  name: string;
};

/**
 * Compilation de dribbles hébergée sur YouTube, lue dans un lecteur intégré.
 * Le lecteur ne se charge qu'au clic. Si le lecteur ne répond pas (navigation
 * qui bloque les iframes, lecteur désactivé), la carte bascule sur un accès
 * direct à la vidéo au lieu de laisser un écran noir.
 */
import { useEffect, useRef, useState } from "react";

const PLAYER_TIMEOUT_MS = 9000;

export function LegendVideo({ videoId, channel, title, name }: LegendVideoProps) {
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const posterUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  useEffect(() => {
    if (!playing) return;

    let answered = false;
    const markAnswered = () => {
      if (answered) return;
      answered = true;
      setLoaded(true);
    };

    const onMessage = (event: MessageEvent) => {
      if (!event.origin.includes("youtube")) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      markAnswered();
    };

    window.addEventListener("message", onMessage);

    const timer = window.setTimeout(() => {
      if (!answered) setBlocked(true);
    }, PLAYER_TIMEOUT_MS);

    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
    };
  }, [playing]);

  const handleIframeLoad = () => {
    // Réveille l'API du lecteur intégré : sa réponse confirme que la lecture
    // est possible dans ce navigateur.
    const frame = iframeRef.current;
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      JSON.stringify({ event: "listening", id: videoId }),
      "*",
    );
  };

  const embedUrl = [
    `https://www.youtube.com/embed/${videoId}`,
    "?autoplay=1",
    "&mute=1",
    "&rel=0",
    "&modestbranding=1",
    "&playsinline=1",
    "&enablejsapi=1",
    typeof window !== "undefined" && window.location.protocol.startsWith("http")
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : "",
  ].join("");

  return (
    <figure className="mt-8">
      <div className="relative overflow-hidden border border-border bg-background">
        {playing && !blocked ? (
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title={`Compilation de dribbles de ${name} — ${title}`}
            onLoad={handleIframeLoad}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-video w-full"
          />
        ) : null}

        {playing && !blocked && !loaded ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/90">
            <p className="label-caps text-muted-foreground">Chargement de la compilation…</p>
          </div>
        ) : null}

        {blocked ? (
          <div className="relative aspect-video w-full">
            <img
              src={posterUrl}
              onError={(event) => {
                event.currentTarget.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
              }}
              alt={`Aperçu de la compilation de dribbles de ${name}`}
              className="h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/85 px-6 text-center">
              <p className="max-w-sm text-sm text-foreground/85">
                La lecture dans la page est bloquée par ce navigateur. La compilation
                reste disponible sur YouTube.
              </p>
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="label-caps border border-primary bg-primary px-5 py-3 text-primary-foreground transition-opacity hover:opacity-85"
              >
                Regarder sur YouTube
              </a>
              <button
                type="button"
                onClick={() => {
                  setBlocked(false);
                  setPlaying(false);
                  setLoaded(false);
                }}
                className="label-caps cursor-pointer text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                Réessayer dans la page
              </button>
            </div>
          </div>
        ) : null}

        {!playing && !blocked ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Lire la compilation de dribbles de ${name}`}
            className="group relative block w-full cursor-pointer"
          >
            <img
              src={posterUrl}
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
        ) : null}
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
            Ouvrir sur YouTube
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
