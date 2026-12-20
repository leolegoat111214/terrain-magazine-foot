export const navLinks = [
  { href: "#legendes", label: "Légendes" },
  { href: "#tactique", label: "Tactique" },
  { href: "#supporters", label: "Supporters" },
  { href: "#a-propos", label: "À propos" },
] as const;

export const footerLinks = [
  { href: "#legendes", label: "Légendes" },
  { href: "#tactique", label: "Tactique" },
  { href: "#supporters", label: "Supporters" },
  { href: "#feminin", label: "Le foot au féminin" },
] as const;

export const legends = [
  {
    firstName: "Edson Arantes do Nascimento, dit",
    name: "Pelé",
    meta: "Brésil — Attaquant",
    video: { id: "uqLG9WPKvUE", channel: "febmariano", title: "Pelé | Legendary Dribbling Skills" },
    text: "Né Edson Arantes do Nascimento dans l’État du Minas Gerais, Pelé reste indissociable du Santos FC et du maillot jaune du Brésil. Révélé adolescent lors de la Coupe du monde en Suède, il a incarné un football d’instinct, fait de feintes, de détente et de sang-froid devant le but. Parti finir sa carrière au Cosmos de New York, il a contribué à populariser le jeu aux États-Unis. On l’appelait simplement « le Roi ».",
  },
  {
    firstName: "Diego",
    name: "Maradona",
    meta: "Argentine — Meneur de jeu",
    video: { id: "UwfqJHnNFAY", channel: "rudy14240", title: "Diego Maradona dribbles & skills - A Short Compilation" },
    text: "Enfant de Villa Fiorito, dans la banlieue de Buenos Aires, Diego Maradona a porté l’Argentine jusqu’au titre mondial au Mexique, dont il fut le capitaine. Gaucher au centre de gravité très bas, il conduisait le ballon comme s’il lui était attaché. À Naples, il a offert au club ses premiers titres de champion d’Italie et y demeure une figure quasi religieuse. Son génie et ses excès sont restés indissociables.",
  },
  {
    firstName: "Zinédine",
    name: "Zidane",
    meta: "France — Meneur de jeu",
    video: { id: "Bz181MU9aWQ", channel: "IBM Football", title: "Zinedine Zidane — The legend, Goals, Dribbles, Top 119 Magical Skills" },
    text: "Né à Marseille, dans le quartier de la Castellane, Zinédine Zidane a été formé à Cannes avant de s’imposer à Bordeaux, à la Juventus puis au Real Madrid. Meneur de jeu au contrôle soyeux, il a marqué de la tête en finale de la Coupe du monde remportée par la France à domicile. Ballon d’or, champion d’Europe avec les Bleus, il est ensuite devenu entraîneur du Real Madrid, avec le même calme apparent.",
  },
  {
    firstName: "Marta Vieira da Silva, dite",
    name: "Marta",
    meta: "Brésil — Attaquante",
    video: { id: "X28R1XH4W6A", channel: "Sport LS17", title: "Marta Vieira — Legendary Dribbling Skills, Goals, Tricks" },
    text: "Marta Vieira da Silva a grandi à Dois Riachos, dans le Nordeste brésilien, où elle jouait dans la rue avec les garçons faute d’équipe féminine. Partie très jeune en Suède, elle y a imposé sa vitesse, son pied gauche et son sens du dribble. Désignée à plusieurs reprises meilleure joueuse du monde par la FIFA, meilleure buteuse de l’histoire de la Coupe du monde, elle a fait de sa notoriété une tribune pour l’égalité.",
  },
] as const;

export const pitchLegend = [
  "Rond central",
  "Ligne médiane",
  "Surface de réparation",
  "Surface de but",
  "Point de penalty",
  "But",
  "Arc de corner",
] as const;

export const formationLegend = [
  { code: "G", label: "Gardien" },
  { code: "DL", label: "Défenseurs latéraux" },
  { code: "DC", label: "Défenseurs centraux" },
  { code: "S", label: "Sentinelle" },
  { code: "R", label: "Relayeurs" },
  { code: "AI", label: "Ailiers" },
  { code: "AC", label: "Avant-centre" },
] as const;
