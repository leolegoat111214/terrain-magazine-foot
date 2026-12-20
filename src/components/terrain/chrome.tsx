import heroPitch from "../../assets/hero-pitch.jpg";

import { CentreCircleMark } from "./diagrams";
import { footerLinks, navLinks } from "./content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <a
        href="#contenu"
        className="label-caps sr-only bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50"
      >
        Aller au contenu
      </a>
      <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between gap-4 px-5 md:h-16 md:px-10">
        <a href="#top" className="font-poster text-2xl leading-none tracking-wide md:text-3xl">
          Terrain
        </a>
        <nav aria-label="Sections du magazine" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="label-caps text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#legendes"
          aria-label="Lire le dernier numéro"
          className="label-caps shrink-0 border border-primary px-3 py-2 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <span aria-hidden="true" className="sm:hidden">
            Numéro 01
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            Lire le dernier numéro
          </span>
        </a>
      </div>
      <nav
        aria-label="Sections du magazine"
        className="border-t border-border lg:hidden"
      >
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 px-5 py-2.5 md:gap-x-7 md:px-10">
          {navLinks.map((l) => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} className="label-caps text-muted-foreground hover:text-primary">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="stadium-night relative flex min-h-[86svh] flex-col overflow-hidden border-b border-border sm:min-h-[calc(100svh-6rem)] lg:min-h-[calc(100svh-4rem)]"
    >
      <img
        src={heroPitch}
        alt="Terrain de football vide dans un stade la nuit, projecteurs allumés au-dessus des tribunes."
        width={1672}
        height={941}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--deep)_4%,color-mix(in_oklab,var(--deep)_72%,transparent)_46%,color-mix(in_oklab,var(--deep)_40%,transparent)_100%)]"
      />
      <CentreCircleMark className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] w-full" />
      <div className="relative mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-5 pb-8 pt-8 md:px-10 md:pt-12">
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <p className="label-caps text-primary">Magazine — Numéro 01</p>
          <p className="label-caps hidden text-muted-foreground sm:block">Culture football</p>
        </div>

        <h1 className="font-poster mt-6 text-[clamp(4.25rem,min(21vw,31svh),24rem)] leading-[0.98] md:mt-8">
          <span className="block">Le jeu</span>
          <span className="block">du monde</span>
        </h1>

        <div className="mt-auto grid gap-8 pt-10 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-foreground md:col-span-7 md:text-xl lg:col-span-5">
            Sur tous les continents, il suffit d’un ballon et de deux repères posés au sol pour que
            des inconnus se comprennent. Le football est une langue commune, et ce magazine en
            raconte la grammaire, les accents et les silences.
          </p>
          <a
            href="#legendes"
            className="label-caps group flex items-center gap-4 text-muted-foreground hover:text-primary md:col-span-5 md:justify-end lg:col-span-7"
          >
            <span>Défiler pour lire</span>
            <span aria-hidden="true" className="relative block h-12 w-px bg-border">
              <span className="scroll-cue absolute inset-0 bg-primary" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer id="a-propos" className="scroll-mt-28 border-t border-border bg-deep">
      <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="label-caps text-primary">À propos</p>
            <p className="mt-5 max-w-xl text-xl leading-relaxed md:text-2xl">
              Magazine indépendant dédié à la culture football.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Ni scores, ni paris : des textes, des schémas et du temps pour regarder le jeu, ceux
              qui le pratiquent et ceux qui le font vivre depuis les tribunes.
            </p>
          </div>
          <nav aria-label="Pied de page" className="md:col-span-4 md:col-start-9">
            <p className="label-caps text-muted-foreground">Sections</p>
            <ul className="mt-5 border-t border-border">
              {footerLinks.map((l, i) => (
                <li key={l.href} className="border-b border-border">
                  <a
                    href={l.href}
                    className="flex items-baseline justify-between gap-4 py-3 transition-colors hover:text-primary"
                  >
                    <span>{l.label}</span>
                    <span className="font-poster text-lg text-primary">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="font-poster mt-16 select-none text-[clamp(4.5rem,25vw,24rem)] leading-[0.8] text-foreground md:mt-24"
        >
          Terrain
        </p>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p>
            <span className="text-foreground">TERRAIN</span> — Magazine indépendant dédié à la
            culture football
          </p>
          <p>Site réalisé avec Lovable — code source sur GitHub</p>
        </div>
      </div>
    </footer>
  );
}
