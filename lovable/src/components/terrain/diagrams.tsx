const line = {
  fill: "none",
  stroke: "var(--foreground)",
  strokeWidth: 3,
  strokeLinejoin: "miter" as const,
};

const pitchMarkers = [
  { n: 1, x: 590, y: 275 },
  { n: 2, x: 525, y: 95 },
  { n: 3, x: 165, y: 200 },
  { n: 4, x: 55, y: 431.6 },
  { n: 5, x: 940, y: 272 },
  { n: 6, x: 1092, y: 340 },
  { n: 7, x: 1012, y: 642 },
];

/** Terrain vu du dessus, orientation paysage, avec repères numérotés. */
export function PitchDiagram() {
  return (
    <svg
      viewBox="-50 -40 1190 760"
      role="img"
      aria-labelledby="pitch-title pitch-desc"
      className="block h-auto w-full"
    >
      <title id="pitch-title">Schéma d’un terrain de football vu du dessus</title>
      <desc id="pitch-desc">
        Un rectangle partagé par la ligne médiane, avec le rond central, les deux surfaces de
        réparation, les surfaces de but, les points de penalty, les buts et les arcs de corner.
        Sept repères numérotés renvoient à la légende.
      </desc>
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x={i * 105}
          y={0}
          width={105}
          height={680}
          fill={i % 2 === 0 ? "var(--pitch)" : "var(--pitch-alt)"}
        />
      ))}
      <g {...line}>
        <rect x={0} y={0} width={1050} height={680} />
        <path d="M525 0V680" />
        <circle cx={525} cy={340} r={91.5} />
        <rect x={0} y={138.4} width={165} height={403.2} />
        <rect x={885} y={138.4} width={165} height={403.2} />
        <rect x={0} y={248.4} width={55} height={183.2} />
        <rect x={995} y={248.4} width={55} height={183.2} />
        <path d="M165 266.88A91.5 91.5 0 0 1 165 413.12" />
        <path d="M885 266.88A91.5 91.5 0 0 0 885 413.12" />
        <rect x={-22} y={303.4} width={22} height={73.2} />
        <rect x={1050} y={303.4} width={22} height={73.2} />
        <path d="M10 0A10 10 0 0 1 0 10" />
        <path d="M1040 0A10 10 0 0 0 1050 10" />
        <path d="M0 670A10 10 0 0 1 10 680" />
        <path d="M1050 670A10 10 0 0 0 1040 680" />
        <path d="M940 298V334" strokeWidth={2} stroke="var(--primary)" />
      </g>
      <g fill="var(--foreground)">
        <circle cx={525} cy={340} r={5} />
        <circle cx={110} cy={340} r={5} />
        <circle cx={940} cy={340} r={5} />
      </g>
      {pitchMarkers.map((m) => (
        <g key={m.n}>
          <circle cx={m.x} cy={m.y} r={27} fill="var(--primary)" />
          <text
            x={m.x}
            y={m.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="var(--font-display)"
            fontSize={32}
            fill="var(--primary-foreground)"
          >
            {m.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

const players = [
  { code: "G", x: 340, y: 985 },
  { code: "DL", x: 95, y: 775 },
  { code: "DC", x: 255, y: 815 },
  { code: "DC", x: 425, y: 815 },
  { code: "DL", x: 585, y: 775 },
  { code: "S", x: 340, y: 665 },
  { code: "R", x: 200, y: 555 },
  { code: "R", x: 480, y: 555 },
  { code: "AI", x: 105, y: 320 },
  { code: "AC", x: 340, y: 250 },
  { code: "AI", x: 575, y: 320 },
];

/** 4-3-3 sur un terrain en portrait : l'équipe attaque vers le haut. */
export function FormationDiagram() {
  return (
    <svg
      viewBox="-30 -40 740 1130"
      role="img"
      aria-labelledby="formation-title formation-desc"
      className="block h-auto w-full"
    >
      <title id="formation-title">Schéma du 4-3-3 sur un terrain de football</title>
      <desc id="formation-desc">
        Onze points sur un terrain vu du dessus, l’équipe attaquant vers le haut : un gardien,
        quatre défenseurs, trois milieux dont une sentinelle, et trois attaquants. Des flèches
        au-dessus des attaquants indiquent la direction du pressing.
      </desc>
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x={0}
          y={i * 105}
          width={680}
          height={105}
          fill={i % 2 === 0 ? "var(--pitch)" : "var(--pitch-alt)"}
        />
      ))}
      <g {...line} strokeOpacity={0.75}>
        <rect x={0} y={0} width={680} height={1050} />
        <path d="M0 525H680" />
        <circle cx={340} cy={525} r={91.5} />
        <rect x={138.4} y={0} width={403.2} height={165} />
        <rect x={138.4} y={885} width={403.2} height={165} />
        <rect x={248.4} y={0} width={183.2} height={55} />
        <rect x={248.4} y={995} width={183.2} height={55} />
        <path d="M266.88 165A91.5 91.5 0 0 0 413.12 165" />
        <path d="M266.88 885A91.5 91.5 0 0 1 413.12 885" />
        <rect x={303.4} y={-22} width={73.2} height={22} />
        <rect x={303.4} y={1050} width={73.2} height={22} />
      </g>
      <g fill="none" stroke="var(--primary)" strokeWidth={2} strokeDasharray="6 10">
        <path d="M95 775L255 815H425L585 775" />
        <path d="M200 555L340 665L480 555Z" />
        <path d="M105 320L340 250L575 320" />
      </g>
      <g fill="none" stroke="var(--primary)" strokeWidth={4} strokeLinecap="square">
        {[
          { x: 105, y: 275 },
          { x: 340, y: 205 },
          { x: 575, y: 275 },
        ].map((a) => (
          <path
            key={a.x}
            d={`M${a.x} ${a.y}V${a.y - 70}M${a.x - 16} ${a.y - 52}L${a.x} ${a.y - 70}L${a.x + 16} ${a.y - 52}`}
          />
        ))}
      </g>
      {players.map((p, i) => (
        <g key={i}>
          <circle
            cx={p.x}
            cy={p.y}
            r={20}
            fill="var(--primary)"
            stroke="var(--deep)"
            strokeWidth={4}
          />
          <text
            x={p.x}
            y={p.y + 50}
            textAnchor="middle"
            fontFamily="var(--font-sans)"
            fontWeight={600}
            fontSize={24}
            letterSpacing={2}
            fill="var(--foreground)"
          >
            {p.code}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Demi-rond central tracé à la craie, au pied du hero. */
export function CentreCircleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 300"
      role="img"
      aria-label="Tracé à la craie du rond central et de la ligne médiane d’un terrain"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <g fill="none" stroke="var(--foreground)" strokeOpacity={0.28} strokeWidth={1.5}>
        <path d="M0 299H1200" />
        <path d="M340 300A260 260 0 0 1 860 300" />
        <path d="M600 0V300" strokeOpacity={0.14} />
      </g>
      <circle cx={600} cy={298} r={5} fill="var(--primary)" />
    </svg>
  );
}
