export type ZoneId =
  | "tete"
  | "yeux"
  | "ventre"
  | "mainGauche"
  | "mainDroite"
  | "queue"
  | "pieds";

export interface ZoneFact {
  id: ZoneId;
  label: string;
  emoji: string;
  color: string;
  title: string;
  facts: string[];
}

export const zones: ZoneFact[] = [
  {
    id: "tete",
    label: "Tête",
    emoji: "🧠",
    color: "#FF6B6B",
    title: "Qui est Mélanie Watt ?",
    facts: [
      "Elle est née le 20 août 1975 à Montréal, au Québec.",
      "Son vrai nom est bien Mélanie Watt !",
      "Elle a 50 ans.",
      "Elle habite près de Montréal.",
      "Elle a étudié le design graphique à l'UQAM (Université du Québec à Montréal).",
    ],
  },
  {
    id: "yeux",
    label: "Lunettes",
    emoji: "🕶️",
    color: "#4ECDC4",
    title: "Le livre présenté",
    facts: [
      "Titre : Frisson l'écureuil à la plage (Scaredy Squirrel at the Beach).",
      "Publié en 2008 par Kids Can Press.",
      "Écrit ET illustré par Mélanie Watt elle-même !",
      "Frisson aménage une plage sécuritaire sous son arbre… mais quelque chose d'imprévu arrive !",
      "L'idée du livre vient d'un petit garçon du Texas qui lui a suggéré que Frisson devrait aller à la plage !",
    ],
  },
  {
    id: "ventre",
    label: "Ventre",
    emoji: "📖",
    color: "#FFE66D",
    title: "Le style du livre",
    facts: [
      "C'est un album illustré (livre d'images).",
      "Mélanie écrit dans les deux langues officielles du Canada : français ET anglais !",
      "Les histoires suivent toujours le même format amusant :",
      "1) Frisson identifie ses peurs 😱",
      "2) Il les évite et fait un plan d'urgence 📋",
      "3) Il finit par les affronter… et découvre que ce n'est pas si terrible ! 🎉",
    ],
  },
  {
    id: "mainGauche",
    label: "Main gauche",
    emoji: "📚",
    color: "#A78BFA",
    title: "Ses autres livres",
    facts: [
      "Chester (2007) — un chat qui veut être la star du livre !",
      "Léon le caméléon (2001) — son tout premier livre, créé à l'université.",
      "Augustine (2009) — un petit manchot qui déménage au pôle Nord.",
      "La mouche dans l'aspirateur (2015).",
      "Enfin, te voilà ! (2011).",
      "10 faits étonnants sur les capybaras (2026) — son plus récent !",
    ],
  },
  {
    id: "mainDroite",
    label: "Main droite",
    emoji: "🎨",
    color: "#F97316",
    title: "Faits sur l'autrice",
    facts: [
      "Elle est auteure ET illustratrice — elle fait tout elle-même !",
      "Ses passe-temps : la musique, l'art et le design. 🎵",
      "Quand elle était petite, elle adorait dessiner Garfield ! 🐱",
      "Elle a peur des requins depuis qu'elle a vu « Les dents de la mer » — comme Frisson ! 🦈",
      "Elle transporte toujours du désinfectant pour les mains — comme Frisson ! 🧴",
      "Le personnage qui lui ressemble le plus est Augustine, le petit manchot. 🐧",
    ],
  },
  {
    id: "queue",
    label: "Queue",
    emoji: "⭐",
    color: "#EC4899",
    title: "Faits en vrac",
    facts: [
      "Ses livres se sont vendus à plus de 2 millions d'exemplaires ! 📖",
      "Traduits en 23 langues dans le monde entier ! 🌍",
      "Frisson a été adapté en série télévisée animée de 52 épisodes en 2011 ! 📺",
      "Elle a gagné de nombreux prix : Ruth & Sylvia Schwartz, Blue Spruce, Amelia Frances Howard-Gibbon. 🏆",
      "Elle est l'une des rares artistes canadiennes qui publient en français ET en anglais ! 🇨🇦",
    ],
  },
  {
    id: "pieds",
    label: "Pieds",
    emoji: "👋",
    color: "#06B6D4",
    title: "À propos de moi",
    facts: [
      "As-tu lu plus qu'une œuvre de cet auteur ? ___",
      "Qu'aimes-tu de ses livres ? ___",
      "Quelle a été ta plus grande découverte ? ___",
      "Que dirais-tu pour convaincre de lire un livre de cet auteur ? ___",
    ],
  },
];
