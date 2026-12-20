import { createFileRoute } from "@tanstack/react-router";

import { Hero, SiteFooter, SiteHeader } from "@/components/terrain/chrome";
import { Feminin, LeJeu, Legendes, Supporters, Tactique } from "@/components/terrain/sections";
import { useScrollReveal } from "@/components/terrain/use-scroll-reveal";

const title = "TERRAIN — Le jeu du monde | Magazine de culture football";
const description =
  "TERRAIN, numéro 01 : le jeu, ses légendes, la tactique, les tribunes et le football au féminin. Un magazine indépendant sur la culture foot, sans scores ni paris.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="contenu">
        <Hero />
        <LeJeu />
        <Legendes />
        <Tactique />
        <Supporters />
        <Feminin />
      </main>
      <SiteFooter />
    </div>
  );
}
