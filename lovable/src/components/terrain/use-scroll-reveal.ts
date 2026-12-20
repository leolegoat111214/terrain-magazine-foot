import { useEffect } from "react";

/**
 * Apparition sobre au scroll. Seuls les blocs encore sous la ligne de flottaison sont masqués,
 * et uniquement une fois le script chargé : sans JavaScript ou avec prefers-reduced-motion,
 * tout le contenu reste visible.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-reveal-state");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.setAttribute("data-reveal-state", "hidden");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of document.querySelectorAll("[data-reveal-state]")) {
        el.removeAttribute("data-reveal-state");
      }
    };
  }, []);
}
