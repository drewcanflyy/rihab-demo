// Hôtel Rihab Rabat — Verified details (VisitRabat, TravelWeekly, Booking, rihabhotel.com)
export const WHATSAPP_NUMBER = "212661555058";
export const PHONE_DISPLAY = "+212 6 61 55 50 58";
export const PHONE_LANDLINE = "+212 5 37 70 62 70";
export const EMAIL = "booking@rihabhotel.com";
export const ADDRESS = "45 Avenue Moulay Ismail, Quartier Hassan, Rabat 10000";
export const MAPS_URL = "https://www.google.com/maps/search/Hotel+Rihab+45+Avenue+Moulay+Ismail+Rabat";
export const HERO_IMAGE = "https://rihabhotel.com/building-front.jpeg";

export const ROOMS = [
  {
    id: "chambre-single",
    name: "Chambre Single",
    category: "chambre",
    categoryLabel: "Chambre · Rénovée 2022",
    size: "22 m²",
    beds: "1 Lit Simple ou Queen",
    guests: 1,
    available: true,
    pricePerNight: 550,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    features: ["Climatisation", "TV satellite", "Coffre-fort & Minibar"]
  },
  {
    id: "chambre-double-twin",
    name: "Chambre Double / Twin",
    category: "chambre",
    categoryLabel: "Chambre · Grand Confort",
    size: "28 m²",
    beds: "1 Lit King ou 2 Lits Simples",
    guests: 2,
    available: true,
    pricePerNight: 750,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    features: ["Wi-Fi gratuit", "Salle de bain privée", "Bureau & Minibar"]
  },
  {
    id: "chambre-triple",
    name: "Chambre Triple",
    category: "chambre",
    categoryLabel: "Chambre · Famille & Groupe",
    size: "34 m²",
    beds: "3 Lits Simples ou 1 Double + 1 Simple",
    guests: 3,
    available: true,
    pricePerNight: 950,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    features: ["Balcon sur sélection", "Sèche-cheveux", "Climatisation"]
  },
  {
    id: "suite-panoramique",
    name: "Suite Panoramique",
    category: "suite",
    categoryLabel: "Suite · 6e Étage",
    size: "48 m²",
    beds: "1 Lit King + Salon Privé",
    guests: 4,
    available: true,
    pricePerNight: 1300,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    features: ["Vue sur Rabat", "Accès Sky Garden", "Petit-déjeuner inclus"]
  }
];

export const REVIEWS = [
  {
    name: "Karim B.",
    origin: "Casablanca, Maroc",
    rating: 5,
    date: "Séjour Affaires",
    text: "Emplacement idéal au cœur du quartier Hassan, à 10 minutes à pied de la Tour Hassan. Les chambres rénovées sont calmes, la literie très confortable et le parking avec borne électrique est un vrai plus."
  },
  {
    name: "Sophie L.",
    origin: "Paris, France",
    rating: 5,
    date: "Séjour Couple",
    text: "Très belle découverte à Rabat. Le dîner au restaurant Sky Garden au 6ème étage offre une vue superbe sur la ville. Réservation simple et accueil chaleureux à la réception 24h/24."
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
    a: "L'hôtel est situé au 45 Avenue Moulay Ismail dans le quartier Hassan à Rabat, à environ 10 minutes à pied de la Tour Hassan, du Mausolée Mohammed V et de la Cathédrale Saint-Pierre."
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
    a: "Notre réception est ouverte 24h/24 et 7j/7. Vous pouvez nous joindre au +212 5 37 70 62 70 ou sur WhatsApp au +212 6 61 55 50 58."
  },
  {
    q: "Pourquoi réserver en direct plutôt que sur une plateforme ?",
    a: "En réservant en direct avec l'hôtel, vous évitez les commissions des plateformes, vous bénéficiez du meilleur tarif garanti et d'une confirmation immédiate avec notre équipe."
  }
];
