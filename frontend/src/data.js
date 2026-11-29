// Remplacez `img` par vos vraies photos (ex: "/img/oasis.jpg").
export const hotels = [
  { id: "h1", type: "hotel", name: "Hôtel Fréda (Lomé)", city: "Lomé", emoji: "🏨", rating: 4.8, reviews: 320, price: 85000, desc: "Symbole du prestige et de la modernité togolaise, l'hôtel offre une expérience haut de gamme au cœur de Lomé." },
  { id: "h2", type: "hotel", name: "Hôtel 2 Février", city: "Lomé", emoji: "🌆", rating: 4.1, reviews: 210, price: 70000, desc: "Gratte-ciel emblématique avec vue panoramique sur l'océan et la capitale." },
  { id: "h3", type: "hotel", name: "Oasis Hôtel", city: "Lomé", emoji: "🌴", rating: 4.6, reviews: 165, price: 45000, desc: "Un havre de paix avec piscine, jardin tropical et cuisine locale." },
  { id: "h4", type: "hotel", name: "Hôtel Kpalimé Nature", city: "Kpalimé", emoji: "⛰️", rating: 4.7, reviews: 210, price: 38000, desc: "Chambres lumineuses au pied des montagnes, idéal pour les randonnées." },
  { id: "r1", type: "restaurant", name: "Restaurant Table du Ciel", city: "Lomé", emoji: "🍽️", rating: 4.6, reviews: 87, price: 15000, desc: "Cuisine raffinée avec vue panoramique, spécialités locales revisitées." },
  { id: "r2", type: "restaurant", name: "Chez Maman Akossiwa", city: "Lomé", emoji: "🍲", rating: 4.7, reviews: 54, price: 4000, desc: "Akoumé, sauce graine et poisson braisé comme à la maison." },
  { id: "r3", type: "restaurant", name: "Café Le Soleil", city: "Aného", emoji: "☕", rating: 3.9, reviews: 102, price: 6000, desc: "Terrasse face à la mer, jus frais et plats du jour." },
];

export const sites = [
  { id: "s1", type: "site", name: "Palais de Lomé", city: "Lomé", emoji: "🏛️", rating: 4.3, reviews: 410, desc: "Ancien palais du gouverneur, témoin de l'histoire coloniale et de l'architecture togolaise." },
  { id: "s2", type: "site", name: "Maison des Esclaves", city: "Aného", emoji: "🕯️", rating: 4.5, reviews: 273, desc: "Lieu de mémoire majeur de la traite négrière sur la côte togolaise." },
  { id: "s3", type: "site", name: "Château Vial", city: "Aného", emoji: "🏰", rating: 4.1, reviews: 277, desc: "Demeure historique en bord de lagune, ancien centre de pouvoir." },
  { id: "s4", type: "site", name: "Cascade de Kpimé", city: "Kpalimé", emoji: "💧", rating: 4.5, reviews: 14, desc: "Une chute d'eau cachée dans la forêt, parfaite pour une journée nature." },
  { id: "s5", type: "site", name: "Phare d'Aného", city: "Aného", emoji: "🗼", rating: 4.6, reviews: 129, desc: "Vue spectaculaire sur la lagune et l'océan Atlantique." },
];

export const articles = [
  { id: "a1", cat: "Nature & Aventure", title: "24h à Lomé : entre plage et marché", read: 6, body: "Commencez par un petit-déjeuner face à l'océan, flânez au Grand Marché, puis finissez la journée sur la plage de Lomé au coucher du soleil." },
  { id: "a2", cat: "Histoire & Culture", title: "Aného, la mémoire de la côte", read: 8, body: "Ancienne capitale coloniale, Aného garde ses maisons d'époque, sa Maison des Esclaves et un patrimoine vodun toujours vivant." },
  { id: "a3", cat: "Gastronomie locale", title: "Akoumé, sauce graine et poisson braisé", read: 5, body: "Notre sélection des plats à goûter absolument au Togo, avec les bonnes adresses pour chacun." },
  { id: "a4", cat: "Nature & Aventure", title: "Kpalimé : randonnées et cascades", read: 7, body: "Entre forêts, plantations de café et cascades, la région des Plateaux est le paradis des marcheurs." },
];

export const team = [
  { name: "Salomé Rodome", role: "Fondatrice & Directrice" },
  { name: "Kossi Tina Kossi", role: "Responsable partenariats" },
];
export const fmt = (n) => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
