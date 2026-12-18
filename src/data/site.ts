export interface Service {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  icon: 'dumbbell' | 'heart-pulse' | 'whistle';
}

export interface Product {
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  tag?: string;
}

export const SERVICES: Service[] = [
  {
    title: 'Musculation',
    description:
      'Un espace dédié à la force avec des équipements professionnels, des machines de dernière génération et des programmes adaptés à votre niveau.',
    image:
      'https://images.pexels.com/photos/3916766/pexels-photo-3916766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Rack d’haltères lourds dans une salle de musculation',
    features: ['Équipement premium', 'Programmes force', 'Suivi progression'],
    icon: 'dumbbell',
  },
  {
    title: 'Fitness',
    description:
      'Des séances collectives dynamiques : cardio, HIIT, stretching et cours animés par nos coachs dans une ambiance motivante et conviviale.',
    image:
      'https://images.pexels.com/photos/40371848/pexels-photo-40371848.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Salle de fitness spacieuse avec machines modernes et miroirs',
    features: ['Cours collectifs', 'Cardio & HIIT', 'Espace cardio complet'],
    icon: 'heart-pulse',
  },
  {
    title: 'Coaching sportif',
    description:
      'Un accompagnement personnalisé avec des coachs certifiés : plan d’entraînement sur mesure, conseils nutritionnels et suivi régulier de vos objectifs.',
    image:
      'https://images.pexels.com/photos/33846716/pexels-photo-33846716.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Un coach qui guide un adhérent lors d’un exercice avec haltères',
    features: ['Plan sur mesure', 'Coachs certifiés', 'Bilan & suivi'],
    icon: 'whistle',
  },
];

export const PRODUCTS: Product[] = [
  {
    name: 'Gourde sportive',
    description:
      'Gourde isotherme 750 ml, sans BPA, avec bouchon anti-fuite. Restez hydraté pendant toute la séance.',
    price: 80,
    image:
      'https://images.pexels.com/photos/8033006/pexels-photo-8033006.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Gourde de sport grise posée sur un tapis de yoga avec une corde à sauter',
    tag: 'Best-seller',
  },
  {
    name: 'Sac de sport',
    description:
      'Sac de sport robuste avec compartiment chaussures et bandoulière rembourrée. Format cabine idéal.',
    price: 180,
    image:
      'https://images.pexels.com/photos/4162589/pexels-photo-4162589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Athlète portant un sac de sport dans un vestiaire',
  },
  {
    name: 'T-shirt de sport',
    description:
      'T-shirt technique respirant, matière sèche anti-transpiration. Coupe athlète, parfait pour l’entraînement.',
    price: 120,
    image:
      'https://images.pexels.com/photos/806626/pexels-photo-806626.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Homme portant un t-shirt de sport pendant un entraînement en extérieur',
    tag: 'Nouveau',
  },
  {
    name: 'Corde à sauter',
    description:
      'Corde à sauter professionnelle avec roulements à billes et poignées antidérapantes. Idéale pour le cardio.',
    price: 60,
    image:
      'https://images.pexels.com/photos/8032959/pexels-photo-8032959.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Corde à sauter avec haltères et gourde sur un tapis de sport',
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: '850+', label: 'Adhérents actifs' },
  { value: '12', label: 'Coachs certifiés' },
  { value: '25+', label: 'Cours par semaine' },
  { value: '7j/7', label: 'Ouvert tous les jours' },
];

export const VALUES = [
  {
    icon: 'flame',
    title: 'Motivation',
    text: 'Une ambiance énergique et des coachs passionnés qui vous poussent à donner le meilleur de vous-même.',
  },
  {
    icon: 'target',
    title: 'Discipline',
    text: 'La régularité est la clé : nous vous aidons à bâtir des habitudes solides et durables.',
  },
  {
    icon: 'users',
    title: 'Accompagnement',
    text: 'Chaque adhérent est suivi personnellement, du premier bilan jusqu’à l’atteinte de ses objectifs.',
  },
  {
    icon: 'leaf',
    title: 'Bien-être',
    text: 'Le sport pour se sentir bien dans son corps et dans sa tête, dans un espace sain et accueillant.',
  },
] as const;
