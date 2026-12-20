import { Hero, SiteFooter, SiteHeader } from "./components/terrain/chrome";
import { BallBand, FilmGeste, NetBand } from "./components/terrain/imagery";
import { Feminin, LeJeu, Legendes, Supporters, Tactique } from "./components/terrain/sections";
import { useScrollReveal } from "./components/terrain/use-scroll-reveal";

export function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#contenu"
        className="label-caps sr-only bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50"
      >
        Aller au contenu
      </a>
      <SiteHeader />
      <main id="contenu">
        <Hero />
        <LeJeu />
        <BallBand />
        <Legendes />
        <NetBand />
        <FilmGeste />
        <Tactique />
        <Supporters />
        <Feminin />
      </main>
      <SiteFooter />
    </div>
  );
}
