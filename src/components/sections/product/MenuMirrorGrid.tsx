import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";
import Media from "@/components/kit/Media";
import { Phone, FileText, LayoutGrid, Check } from "lucide-react";

type MenuItem = {
  name: string;
  price: string;
  formulePrice?: string;
  description: string;
  imageSrc: string;
  badge?: string;
  category: "assiettes" | "sandwichs" | "burgers" | "salades" | "desserts";
};

const FLYER_IMAGES = [
  {
    title: "Menu Dépliant — Les Assiettes & Grillades",
    description: "Carte officielle des 18 assiettes, brochettes et grillades au charbon de bois.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N6SmftPupU40xvIHHV3Wv4Sn7e/uploaded-1797263808798-w235t60f.jpg",
  },
  {
    title: "Menu Dépliant — Sandwichs, Burgers, Tacos & Desserts",
    description: "Carte officielle des formules sandwichs, galettes, burgers maison et desserts.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N6SmftPupU40xvIHHV3Wv4Sn7e/uploaded-1797263808800-p99aomi9.jpg",
  },
  {
    title: "Menu Livret — Les Spécialités en Salle",
    description: "Présentation illustrée de nos plats sur place et des entrées turques.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N6SmftPupU40xvIHHV3Wv4Sn7e/uploaded-1797263808803-qsil8wye.jpg",
  },
];

const MENU_ITEMS: MenuItem[] = [
  // Assiettes & Grillades
  {
    name: "Assiette Döner Kebab",
    price: "12,00 €",
    description: "Broche artisanale faite maison chaque matin, riz, bulgur & salade fraîche",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg?_wi=1",
    badge: "Best-seller",
    category: "assiettes",
  },
  {
    name: "Assiette Adana",
    price: "13,00 €",
    description: "Brochette de viande hachée épicée cuite au charbon de bois",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-chicken-skewers-cutting-board-with-sauces-tomatoes_23-2148699115.jpg?_wi=1",
    badge: "Spécialité",
    category: "assiettes",
  },
  {
    name: "Assiette Köfte",
    price: "13,00 €",
    description: "Boulettes de viande hachée turques assaisonnées et grillées minute",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Assiette Poulet",
    price: "13,00 €",
    description: "Brochettes de poulet mariné tendre cuites au grill",
    imageSrc: "https://img.b2bpic.net/free-photo/chicken-kebab-tomato-pepper-sumakh-sauce_141793-16728.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Assiette Steak",
    price: "13,00 €",
    description: "Steaks de bœuf grillés servis avec frites, riz et salade",
    imageSrc: "https://img.b2bpic.net/free-photo/roast-steak_1417-162.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Assiette Chicken",
    price: "13,00 €",
    description: "Morceaux de poulet grillés relevés aux épices turques",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-chicken-kebab-with-tomato-sauce-served-with-yogurt-fries-pickles-vegetables_141793-2122.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Brochette Agneau",
    price: "15,00 €",
    description: "Tendres morceaux d'agneau mariné grillés au feu de bois",
    imageSrc: "https://img.b2bpic.net/free-photo/local-food-beef-kebab-with-savalan-red-wine_114579-2497.jpg",
    category: "assiettes",
  },
  {
    name: "Assiette Merguez",
    price: "13,00 €",
    description: "Merguez artisanales dorées au charbon de bois",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-lamb-saj-grilled-lamb-ribs-with-onion-bell-pepper-tomatoes-hot-green-pepper-pita-with-dried-barberry_141793-3656.jpg",
    category: "assiettes",
  },
  {
    name: "Côtelettes d'Agneau",
    price: "15,00 €",
    description: "Côtelettes marinées et grillées minute avec accompagnements",
    imageSrc: "https://img.b2bpic.net/free-photo/roast-steak_1417-162.jpg?_wi=2",
    badge: "Chef",
    category: "assiettes",
  },
  {
    name: "Escalope de Poulet",
    price: "13,00 €",
    description: "Escalope de poulet tendre poêlée et assaisonnée maison",
    imageSrc: "https://img.b2bpic.net/free-photo/chicken-kebab-tomato-pepper-sumakh-sauce_141793-16728.jpg?_wi=2",
    category: "assiettes",
  },
  {
    name: "Cordon Bleu",
    price: "13,00 €",
    description: "Cordon bleu croustillant au fromage fondant avec frites et bulgur",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Assiette Végétarienne",
    price: "11,00 €",
    description: "Plateau fraîcheur garni de bulgur, riz, frites, salade et légumes",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg",
    badge: "Végétarien",
    category: "assiettes",
  },
  {
    name: "Grill Mix",
    price: "17,80 €",
    description: "Assortiment royal : brochettes agneau, poulet, adana et côtelette",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg",
    badge: "Gourmand",
    category: "assiettes",
  },
  {
    name: "Grill Istanbul",
    price: "17,80 €",
    description: "La grande spécialité mixte de grillades cuites au charbon de bois",
    imageSrc: "https://img.b2bpic.net/free-photo/lule-kebab-fried-potato-with-vegetables-onion_141793-688.jpg",
    badge: "Maison",
    category: "assiettes",
  },
  {
    name: "Assiette Falafel",
    price: "12,00 €",
    description: "Falafels dorés faits maison, riz, bulgur & condiments",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg?_wi=2",
    badge: "Végétarien",
    category: "assiettes",
  },
  {
    name: "Émincé de Bœuf",
    price: "15,00 €",
    description: "Bœuf émincé sauté aux poivrons, oignons et épices fines",
    imageSrc: "https://img.b2bpic.net/free-photo/beef-meat-slices-stew-tomato-sauce-with-onions-bell-peppers-served-white-plate-with-basilic-black-pepper_114579-188.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Aubergine Farcie Kebab",
    price: "15,50 €",
    description: "Aubergine rôtie farcie à la viande de broche et mijotée",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-traditional-turkish-iskender-doner-with-yogurt-plate_140725-10333.jpg",
    badge: "Recette Turque",
    category: "assiettes",
  },
  {
    name: "Assiette Américaine",
    price: "14,50 €",
    description: "Steak haché, œuf à cheval, frites et riz traditionnel",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg",
    category: "assiettes",
  },

  // Sandwichs & Galettes
  {
    name: "Sandwich Döner Kebab",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Pain pita chaud garni de viande de broche maison et salade",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg?_wi=1",
    badge: "Incontournable",
    category: "sandwichs",
  },
  {
    name: "Galette Döner Kebab",
    price: "7,50 €",
    formulePrice: "8,50 € (Frites)",
    description: "Galette dürüm roulée avec notre viande broche maison et crudités",
    imageSrc: "https://img.b2bpic.net/free-photo/iskender-meat-doner-table-top-view_140725-364.jpg?_wi=2",
    badge: "Favori",
    category: "sandwichs",
  },
  {
    name: "Berliner Sandwich",
    price: "9,50 €",
    formulePrice: "10,50 € (Frites)",
    description: "Pain brioché grillé, viande rôtie, légumes poêlés & sauce feta",
    imageSrc: "https://img.b2bpic.net/free-photo/view-delicious-shawarma-dish_23-2151805498.jpg",
    badge: "Tendance",
    category: "sandwichs",
  },
  {
    name: "Sandwich Gourmand",
    price: "9,50 €",
    formulePrice: "10,50 € (Frites)",
    description: "Portion généreuse de viandes mixtes avec fromage fondant",
    imageSrc: "https://img.b2bpic.net/free-photo/preparation-mexican-beef-stripes-with-vegetables-tortilla-healthy-lunch_23-2148042466.jpg?_wi=1",
    category: "sandwichs",
  },
  {
    name: "Sandwich Mix",
    price: "9,50 €",
    formulePrice: "10,50 € (Frites)",
    description: "Mélange savoureux de 2 viandes au choix sous pain chaud",
    imageSrc: "https://img.b2bpic.net/free-photo/view-tasty-shawarma-dish_23-2151805468.jpg",
    category: "sandwichs",
  },
  {
    name: "Sandwich Américain",
    price: "9,50 €",
    formulePrice: "10,50 € (Frites)",
    description: "Steak haché, cheddar fondant, œuf au plat et frites",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg?_wi=1",
    category: "sandwichs",
  },
  {
    name: "Sandwich Adana",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Brochette d'Adana épicée servie dans un pain chaud",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-chicken-skewers-cutting-board-with-sauces-tomatoes_23-2148699115.jpg?_wi=2",
    category: "sandwichs",
  },
  {
    name: "Sandwich Poulet",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Morceaux de poulet grillé avec sauces au choix et crudités",
    imageSrc: "https://img.b2bpic.net/free-photo/chicken-kebab-tomato-pepper-sumakh-sauce_141793-16728.jpg?_wi=3",
    category: "sandwichs",
  },
  {
    name: "Sandwich Köfte",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Boulettes turques grillées servies en sandwich pita",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg?_wi=2",
    category: "sandwichs",
  },
  {
    name: "Sandwich Steak",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Steak haché grillé au feu de bois avec condiments",
    imageSrc: "https://img.b2bpic.net/free-photo/roast-steak_1417-162.jpg?_wi=3",
    category: "sandwichs",
  },
  {
    name: "Sandwich Merguez",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Merguez artisanales grillées au charbon en sandwich",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-lamb-saj-grilled-lamb-ribs-with-onion-bell-pepper-tomatoes-hot-green-pepper-pita-with-dried-barberry_141793-3656.jpg?_wi=2",
    category: "sandwichs",
  },
  {
    name: "Sandwich Chicken",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Poulet mariné et grillé en sandwich pita chaud",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-chicken-kebab-with-tomato-sauce-served-with-yogurt-fries-pickles-vegetables_141793-2122.jpg?_wi=3",
    category: "sandwichs",
  },
  {
    name: "Sandwich Agneau",
    price: "8,50 €",
    formulePrice: "9,50 € (Frites)",
    description: "Morceaux d'agneau mariné grillé servis sous pain pita",
    imageSrc: "https://img.b2bpic.net/free-photo/local-food-beef-kebab-with-savalan-red-wine_114579-2497.jpg?_wi=2",
    category: "sandwichs",
  },
  {
    name: "Sandwich Falafel",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Falafels croustillants, salade fraîche et sauce blanche maison",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg?_wi=3",
    badge: "Végétarien",
    category: "sandwichs",
  },
  {
    name: "Sandwich Escalope",
    price: "7,50 €",
    formulePrice: "8,50 € (Frites)",
    description: "Escalope de poulet panée et dorée avec salade et sauce",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg?_wi=2",
    category: "sandwichs",
  },
  {
    name: "Lahmacun (Pizza Turque)",
    price: "4,00 €",
    formulePrice: "5,50 € (Frites) / 10 € (Assiette)",
    description: "Pizza fine turque garnie de viande hachée, oignons et tomates",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg?_wi=3",
    badge: "Tradition",
    category: "sandwichs",
  },

  // Burgers & Tacos
  {
    name: "Burger Poulet Maison",
    price: "8,50 €",
    formulePrice: "9,50 € (Frites)",
    description: "Poulet pané croustillant, cheddar fondant, salade & sauce burger",
    imageSrc: "https://img.b2bpic.net/free-photo/view-delicious-shawarma-dish_23-2151805498.jpg?_wi=2",
    category: "burgers",
  },
  {
    name: "Burger Fish",
    price: "8,50 €",
    formulePrice: "9,50 € (Frites)",
    description: "Filet de poisson pané croustillant, sauce tartare & salade",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg?_wi=2",
    category: "burgers",
  },
  {
    name: "Burger Maison (Steak)",
    price: "9,50 €",
    formulePrice: "10,50 € (Frites)",
    description: "Steak haché pur bœuf, cheddar fondant & condiments maison",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg?_wi=3",
    badge: "Maison",
    category: "burgers",
  },
  {
    name: "Cheeseburger",
    price: "7,00 €",
    formulePrice: "8,00 € (Frites)",
    description: "Steak haché grillé, cheddar fondant & sauce burger classique",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg?_wi=4",
    category: "burgers",
  },
  {
    name: "Double Cheese Burger",
    price: "8,50 €",
    formulePrice: "9,50 € (Frites)",
    description: "Double steak haché, double tranche de cheddar fondant",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg?_wi=5",
    badge: "Gourmand",
    category: "burgers",
  },
  {
    name: "Tacos 1 Viande",
    price: "9,50 €",
    description: "Tacos généreux gratiné servi avec frites et sauce fromagère maison",
    imageSrc: "https://img.b2bpic.net/free-photo/view-tasty-shawarma-dish_23-2151805468.jpg?_wi=2",
    category: "burgers",
  },
  {
    name: "Tacos 2 Viandes",
    price: "10,50 €",
    description: "Tacos gratiné 2 viandes au choix avec frites et sauce fromagère",
    imageSrc: "https://img.b2bpic.net/free-photo/view-tasty-shawarma-dish_23-2151805468.jpg?_wi=3",
    badge: "Populaire",
    category: "burgers",
  },
  {
    name: "Menu Enfant",
    price: "7,50 €",
    description: "Petite assiette viande frites ou Nuggets / Tenders + boisson",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg?_wi=3",
    category: "burgers",
  },
  {
    name: "Nuggets ou Tenders Frites",
    price: "7,50 €",
    description: "6 Nuggets ou 5 Tenders croustillants servis avec frites fraîches",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg?_wi=3",
    category: "burgers",
  },

  // Entrées & Salades
  {
    name: "İmam Bayıldı",
    price: "6,50 €",
    description: "Spécialité turque d'aubergine confite à l'huile d'olive, tomates et oignons",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg?_wi=4",
    badge: "Entrée Fait Maison",
    category: "salades",
  },
  {
    name: "Salade Poulet Grillé",
    price: "10,80 €",
    description: "Poulet mariné grillé chaud servi sur lit de salade croquante",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg?_wi=4",
    category: "salades",
  },
  {
    name: "Salade Thon",
    price: "10,80 €",
    description: "Thon, œuf dur, olives, salade fraîche et vinaigrette maison",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg?_wi=5",
    category: "salades",
  },
  {
    name: "Salade Grecque",
    price: "9,80 €",
    description: "Dés de féta, tomates fraîches, concombres, olives noires et huile d'olive",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg?_wi=6",
    badge: "Végétarien",
    category: "salades",
  },
  {
    name: "Tzatziki Maison",
    price: "5,50 €",
    description: "Entrée turque fraîche au yaourt, concombres râpés, ail et menthe",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-chicken-kebab-with-tomato-sauce-served-with-yogurt-fries-pickles-vegetables_141793-2122.jpg?_wi=4",
    category: "salades",
  },

  // Desserts
  {
    name: "Baklava aux Pistaches",
    price: "3,50 €",
    description: "Feuilleté traditionnel turc pur beurre aux pistaches fraîches",
    imageSrc: "https://img.b2bpic.net/free-photo/caucasian-pakhlava-wooden-platter-with-dry-figs-dates_114579-26489.jpg?_wi=1",
    badge: "Fait Maison",
    category: "desserts",
  },
  {
    name: "Kadayif aux Pistaches",
    price: "3,50 €",
    description: "Cheveux d'ange croustillants dorés au beurre et sirop de miel",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-sweet-delicious-halva-yummy-eastern-sweet-dessert-inside-plate-dark-surface_140725-19810.jpg?_wi=1",
    category: "desserts",
  },
  {
    name: "Tarte aux Daims",
    price: "3,50 €",
    description: "Tarte croquante au chocolat fondant et éclats de Daim",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-colomba-with-pistachio_23-2149341714.jpg?_wi=1",
    category: "desserts",
  },
  {
    name: "Tarte aux Noix",
    price: "3,50 €",
    description: "Pâtisserie gourmande garnie aux noix caramélisées",
    imageSrc: "https://img.b2bpic.net/free-photo/caucasian-pakhlava-wooden-platter-with-dry-figs-dates_114579-26489.jpg?_wi=2",
    category: "desserts",
  },
  {
    name: "Tiramisu Maison",
    price: "3,50 €",
    description: "Dessert fait maison, crème onctueuse au mascarpone et café",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-colomba-with-pistachio_23-2149341714.jpg?_wi=2",
    badge: "Maison",
    category: "desserts",
  },
  {
    name: "Gâteau Semoule",
    price: "3,50 €",
    description: "Gâteau de semoule turc fondant imbibé de sirop parfumé",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-sweet-delicious-halva-yummy-eastern-sweet-dessert-inside-plate-dark-surface_140725-19810.jpg?_wi=2",
    category: "desserts",
  },
  {
    name: "Glace au Choix",
    price: "3,50 €",
    description: "Boules de glace gourmandes aux parfums variés",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-colomba-with-pistachio_23-2149341714.jpg?_wi=3",
    category: "desserts",
  },
];

const CATEGORIES = [
  { id: "all", label: "Toute la carte" },
  { id: "assiettes", label: "Les Assiettes & Grillades" },
  { id: "sandwichs", label: "Sandwichs & Galettes" },
  { id: "burgers", label: "Burgers & Tacos" },
  { id: "salades", label: "Entrées & Salades" },
  { id: "desserts", label: "Desserts" },
] as const;

export default function MenuMirrorGrid() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "flyers">("grid");
  const [selectedFlyer, setSelectedFlyer] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const filteredItems = activeTab === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="menu-mirror" className="relative z-10 bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mx-auto mb-[clamp(1.5rem,3vw,3rem)] flex max-w-[48rem] flex-col items-center gap-4 text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground"
          >
            / Catalogue Officiel Le Paristanbul
          </motion.p>
          <SnellenbergWordRise
            tag="h2"
            text="Notre Carte Complète & Nos Formules"
            className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-foreground/80"
          >
            Retrouvez ici la réplique exacte de notre menu officiel. Grillades au charbon de bois, viandes marinées maison, sandwichs généreux et pâtisseries turques.
          </motion.p>

          {/* Quick Order Info Box */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 rounded-full border border-primary/30 bg-primary/5 px-6 py-2.5 font-mono text-[length:var(--text-small)]">
            <span className="flex items-center gap-1.5 font-bold text-primary">
              <Phone className="size-4" /> Commandes Téléphoniques Fixe :
            </span>
            <a href="tel:0951968477" className="font-bold underline text-foreground hover:text-primary">
              09 51 96 84 77
            </a>
            <span className="text-muted-foreground">|</span>
            <a href="https://wa.me/33699385995" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
              WhatsApp : 06 99 38 59 95
            </a>
          </div>

          {/* Display Mode Switcher */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "btn-primary" : "btn-secondary"}
            >
              <span className="btn-label flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                <LayoutGrid className="size-4" />
                <span>Catalogue Interactif</span>
              </span>
            </button>
            <button
              onClick={() => setViewMode("flyers")}
              className={viewMode === "flyers" ? "btn-primary" : "btn-secondary"}
            >
              <span className="btn-label flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                <FileText className="size-4" />
                <span>Voir le Dépliant Papier (3 Photos)</span>
              </span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Interactive Product Grid */}
        {viewMode === "grid" && (
          <>
            {/* Category Filter Tabs */}
            <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={activeTab === cat.id ? "btn-primary" : "btn-secondary"}
                >
                  <span className="btn-label font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Product Cards Grid matching physical circular mirror layout */}
            <motion.div layout className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    key={item.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative flex flex-col justify-between border border-border bg-[var(--sand)] p-5 text-foreground shadow-xs transition-all hover:border-primary/50"
                  >
                    <div>
                      {/* Circular Dish Frame matching printed menu style */}
                      <div className="relative mx-auto mb-4 aspect-square w-full max-w-[12rem] overflow-hidden rounded-full border-2 border-foreground/20 bg-muted">
                        <Media
                          src={item.imageSrc}
                          alt={item.name}
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Price Badge */}
                        <div className="absolute top-2 right-2 z-10 flex flex-col items-center justify-center rounded-full bg-primary px-3 py-1 font-mono text-primary-foreground shadow-sm">
                          <span className="text-[9px] uppercase tracking-wider opacity-90">Seul</span>
                          <span className="text-xs font-bold leading-tight">{item.price}</span>
                        </div>

                        {item.badge && (
                          <div className="absolute bottom-2 left-2 z-10 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[var(--label-tracking)] text-primary shadow-xs">
                            {item.badge}
                          </div>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="text-center">
                        <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground [font-family:var(--font-heading)] leading-[var(--heading-leading)]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground/80 leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Formule / Frites Price Banner */}
                    <div className="mt-4 border-t border-dashed border-foreground/30 pt-3 text-center">
                      <div className="flex items-center justify-between font-mono text-[length:var(--text-small)]">
                        <span className="uppercase tracking-[var(--label-tracking)] text-foreground/70">
                          Seul : <strong className="font-bold text-foreground">{item.price}</strong>
                        </span>
                        {item.formulePrice ? (
                          <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-bold text-primary">
                            Formule {item.formulePrice}
                          </span>
                        ) : (
                          <span className="text-[11px] font-mono text-foreground/70 flex items-center gap-1">
                            <Check className="size-3 text-primary" /> Fait maison
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}

        {/* View Mode 2: Physical Menu Flyers Presentation */}
        {viewMode === "flyers" && (
          <div className="flex flex-col gap-10">
            <p className="text-center font-mono text-[length:var(--text-small)] uppercase text-foreground/70">
              Cliquez sur une image pour l'agrandir et lire les détails du menu.
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {FLYER_IMAGES.map((flyer, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedFlyer(flyer.imageSrc)}
                  className="group cursor-pointer flex flex-col border border-border bg-[var(--sand)] p-4 shadow-xs transition-all hover:border-primary"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-border bg-muted">
                    <img
                      src={flyer.imageSrc}
                      alt={flyer.title}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="btn-primary">
                        <span className="btn-label font-mono text-xs uppercase tracking-wider">Agrandir l'image</span>
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-4 text-center font-bold text-[length:var(--text-body)] text-foreground">
                    {flyer.title}
                  </h3>
                  <p className="mt-1 text-center font-mono text-[length:var(--text-small)] text-foreground/70">
                    {flyer.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Lightbox for Full Flyer View */}
        <AnimatePresence>
          {selectedFlyer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFlyer(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
            >
              <div className="relative max-h-[90vh] max-w-[90vw] overflow-hidden border border-border bg-background p-3 shadow-2xl">
                <img
                  src={selectedFlyer}
                  alt="Menu Dépliant Le Paristanbul"
                  className="max-h-[85vh] w-auto object-contain"
                />
                <button
                  onClick={() => setSelectedFlyer(null)}
                  className="absolute top-4 right-4 btn-primary"
                >
                  <span className="btn-label font-mono text-xs uppercase tracking-wider">Fermer (X)</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
