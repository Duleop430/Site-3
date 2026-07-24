// Toutes les informations du bar sont centralisées ici pour être facilement modifiables.

export const barInfo = {
  name: "Le Métro",
  tagline: "Bar à cocktails, sport & karaoké",
  description:
    "Un bar convivial en plein centre-ville, où les matchs se regardent entre amis, où le micro du karaoké tourne tous les week-ends, et où l'on organise votre anniversaire comme il se doit.",
  address: {
    street: "194 rue du Faubourg Saint Antoine",
    postalCode: "75012",
    city: "Paris",
    country: "France",
  },
  phone: "+33 1 43 72 12 91",
  email: "contact@lemetro.fr",
  socials: {
    instagram: "https://www.instagram.com/lemetro",
    facebook: "https://www.facebook.com/lemetro",
  },
  hours: [
    { day: "Lundi", hours: "Fermé" },
    { day: "Mardi", hours: "17h00 – 2h00" },
    { day: "Mercredi", hours: "17h00 – 2h00" },
    { day: "Jeudi", hours: "17h00 – 2h00" },
    { day: "Vendredi", hours: "17h00 – 4h00" },
    { day: "Samedi", hours: "15h00 – 4h00" },
    { day: "Dimanche", hours: "15h00 – 1h00" },
  ],
};

export function getFullAddress() {
  const { street, postalCode, city, country } = barInfo.address;
  return `${street}, ${postalCode} ${city}, ${country}`;
}

export type Feature = {
  id: string;
  title: string;
  description: string;
  icon: "ball" | "mic" | "cake" | "glass";
};

export const features: Feature[] = [
  {
    id: "foot",
    title: "Tous les matchs en direct",
    description:
      "Ligue 1, Ligue des Champions, grands tournois internationaux... nos écrans grand format et notre son immersif retransmettent toutes les grandes rencontres de football. Ambiance garantie les soirs de match.",
    icon: "ball",
  },
  {
    id: "karaoke",
    title: "Soirées karaoké",
    description:
      "Chaque vendredi et samedi soir, notre scène et notre catalogue de plus de 5000 titres sont à vous. Seul, entre amis ou pour enterrer une vie de garçon, le micro n'attend que vous.",
    icon: "mic",
  },
  {
    id: "anniversaires",
    title: "Anniversaires sur mesure",
    description:
      "Réservez un espace privatisable, un gâteau, une décoration et une playlist personnalisée pour fêter votre anniversaire ou celui d'un proche dans une ambiance chaleureuse.",
    icon: "cake",
  },
  {
    id: "cocktails",
    title: "Cocktails maison",
    description:
      "Une carte de cocktails signature revisitée chaque saison par nos barmen, aux côtés d'une sélection de bières artisanales et de vins choisis.",
    icon: "glass",
  },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "cocktails-signature",
    title: "Cocktails signature",
    items: [
      { name: "Comptoir Spritz", description: "Aperol, prosecco, agrumes frais", price: "9,00 €" },
      { name: "Mule du Central", description: "Vodka, gingembre, citron vert", price: "9,50 €" },
      { name: "Old Fashioned Maison", description: "Bourbon, angostura, zeste d'orange", price: "10,50 €" },
      { name: "Karaoké Colada", description: "Rhum, ananas, coco, une touche de fête", price: "9,50 €" },
    ],
  },
  {
    id: "bieres",
    title: "Bières",
    items: [
      { name: "Pression blonde", description: "33cl / 50cl", price: "5,00 € / 7,00 €" },
      { name: "IPA artisanale", description: "Houblonnée, brasserie locale", price: "6,50 €" },
      { name: "Bière sans alcool", description: "33cl", price: "4,50 €" },
    ],
  },
  {
    id: "vins",
    title: "Vins",
    items: [
      { name: "Verre de vin rouge", description: "Sélection du moment", price: "5,50 €" },
      { name: "Verre de vin blanc", description: "Sélection du moment", price: "5,50 €" },
      { name: "Bouteille de champagne", description: "Idéal pour les anniversaires", price: "45,00 €" },
    ],
  },
  {
    id: "sans-alcool",
    title: "Softs & mocktails",
    items: [
      { name: "Virgin Mojito", description: "Menthe, citron vert, sucre de canne", price: "6,00 €" },
      { name: "Sodas & jus", description: "Sélection de boissons fraîches", price: "3,50 €" },
    ],
  },
  {
    id: "planches",
    title: "À grignoter",
    items: [
      { name: "Planche à partager", description: "Charcuterie, fromages, condiments", price: "16,00 €" },
      { name: "Nachos maison", description: "Guacamole, cheddar, jalapeños", price: "8,50 €" },
    ],
  },
];

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
};

export const gallery: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1000&q=80",
    alt: "Salle du bar avec ambiance tamisée",
  },
  {
    id: "photo-2",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1000&q=80",
    alt: "Cocktails signature du bar",
  },
  {
    id: "photo-3",
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1000&q=80",
    alt: "Soirée karaoké animée",
  },
  {
    id: "photo-4",
    src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1000&q=80",
    alt: "Écran géant pour la retransmission des matchs",
  },
  {
    id: "photo-5",
    src: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=1000&q=80",
    alt: "Comptoir du bar et sélection de bières",
  },
  {
    id: "photo-6",
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&q=80",
    alt: "Décoration pour une soirée anniversaire",
  },
];
