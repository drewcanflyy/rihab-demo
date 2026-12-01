// Hôtel Rihab Rabat — Real property details
export const WHATSAPP_NUMBER = "212661555058";
export const PHONE_DISPLAY = "+212 661-555 058";
export const EMAIL = "booking@rihabhotel.com";
export const ADDRESS = "45 Avenue Moulay Ismail, Quartier Hassan, Rabat 10000";
export const MAPS_URL = "https://www.google.com/maps/search/Hotel+Rihab+45+Avenue+Moulay+Ismail+Rabat";
export const HERO_IMAGE = "https://rihabhotel.com/building-front.jpeg";

export const ROOMS = [
  {
    id: "chambre-standard",
    name: "Chambre Standard",
    category: "chambre",
    categoryLabel: "Chambre · Rénovée",
    size: "24 m²",
    beds: "1 Lit Queen ou 2 Lits Simples",
    guests: 2,
    available: true,
    pricePerNight: 750,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    features: ["Climatisation", "Wi-Fi haut débit", "Coffre-fort & Minibar"]
  },
  {
    id: "chambre-superieure",
    name: "Chambre Supérieure",
    category: "chambre",
    categoryLabel: "Chambre · Vue Calme",
    size: "30 m²",
    beds: "1 Grand Lit King",
    guests: 2,
    available: true,
    pricePerNight: 950,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    features: ["Literie King Size", "Espace bureau", "Machine à café"]
  },
  {
    id: "suite-junior",
    name: "Suite Junior",
    category: "suite",
    categoryLabel: "Suite · Salon Séparé",
    size: "42 m²",
    beds: "1 Lit King + Salon",
    guests: 3,
    available: true,
    pricePerNight: 1350,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    features: ["Salon privé", "Vue sur Rabat", "Petit-déjeuner inclus"]
  },
  {
    id: "suite-executive",
    name: "Suite Exécutive",
    category: "suite",
    categoryLabel: "Suite · Dernier Étage",
    size: "55 m²",
    beds: "1 Lit King + Espace Réception",
    guests: 4,
    available: true,
    pricePerNight: 1750,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    features: ["Accès Sky Garden", "Salon d'affaires", "Petit-déjeuner inclus"]
  }
];

export const REVIEWS = [
  {
    name: "Karim B.",
    origin: "Casablanca, Maroc",
    rating: 5,
    date: "Séjour Affaires",
    text: "Emplacement idéal au cœur du quartier Hassan, à 10 minutes de la Tour Hassan. Les chambres rénovées sont calmes, la literie très confortable et le parking avec borne électrique est un vrai plus."
  },
  {
    name: "Sophie L.",
    origin: "Paris, France",
    rating: 5,
    date: "Séjour Couple",
    text: "Très belle découverte à Rabat. Le dîner au restaurant Sky Garden au dernier étage offre une vue superbe sur la ville. Réservation simple et accueil chaleureux à la réception."
  },
  {
    name: "Nabil T.",
    origin: "Tanger, Maroc",
    rating: 5,
    date: "Séminaire",
    text: "Nous avons organisé une réunion professionnelle avec hébergement sur place. Salles bien équipées, Wi-Fi rapide et équipe réactive dès le premier contact."
  }
];

export const FAQS = [
  {
    q: "Où se situe exactement l'Hôtel Rihab ?",
    a: "L'hôtel est situé au 45 Avenue Moulay Ismail dans le quartier Hassan à Rabat, à environ 10 minutes à pied de la Tour Hassan et du Mausolée Mohammed V."
  },
  {
    q: "Le parking et la recharge électrique sont-ils inclus ?",
    a: "Oui, l'Hôtel Rihab dispose d'un parking privé gratuit pour ses clients, équipé d'une borne de recharge pour véhicules électriques."
  },
  {
    q: "Le petit-déjeuner est-il compris dans la réservation ?",
    a: "Le petit-déjeuner est inclus dans nos Suites et sur les tarifs directs avec option petit-déjeuner. Vous pouvez l'ajouter directement lors de votre demande de réservation."
  },
  {
    q: "Quels sont les horaires de réception et de check-in ?",
    a: "Notre réception est ouverte 24h/24 et 7j/7. Vous pouvez arriver à toute heure et nous prévenir directement sur WhatsApp."
  },
  {
    q: "Pourquoi réserver en direct sur le site plutôt que sur une plateforme ?",
    a: "En réservant en direct avec l'hôtel, vous évitez les commissions des plateformes, vous bénéficiez du meilleur tarif garanti et d'une confirmation immédiate avec notre équipe."
  }
];
