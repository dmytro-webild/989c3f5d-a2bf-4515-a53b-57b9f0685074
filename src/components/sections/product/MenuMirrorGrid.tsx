import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";
import Media from "@/components/kit/Media";

type MenuItem = {
  name: string;
  price: string;
  formulePrice?: string;
  description: string;
  imageSrc: string;
  badge?: string;
  category: "assiettes" | "sandwichs" | "burgers" | "desserts";
};

const MENU_ITEMS: MenuItem[] = [
  // Assiettes
  {
    name: "Assiette Döner Kebab",
    price: "12,00 €",
    description: "Broche artisanale faite maison, riz, bulgur & salade fraîche",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg?_wi=1",
    badge: "Populaire",
    category: "assiettes",
  },
  {
    name: "Assiette Adana",
    price: "13,00 €",
    description: "Brochette de viande hachée épicée cuite au charbon",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-chicken-skewers-cutting-board-with-sauces-tomatoes_23-2148699115.jpg?_wi=1",
    badge: "Spécialité",
    category: "assiettes",
  },
  {
    name: "Grillades Mixte",
    price: "17,80 €",
    description: "Assortiment d'agneau, poulet et adana avec garnitures",
    imageSrc: "https://img.b2bpic.net/free-photo/chicken-kebab-tomato-pepper-sumakh-sauce_141793-16728.jpg?_wi=1",
    badge: "Chef",
    category: "assiettes",
  },
  {
    name: "Côtelettes d'Agneau",
    price: "15,00 €",
    description: "Côtelettes marinées et grillées minute au feu de bois",
    imageSrc: "https://img.b2bpic.net/free-photo/roast-steak_1417-162.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "3 Brochettes",
    price: "17,80 €",
    description: "Brochettes de viandes sélectionnées au grill",
    imageSrc: "https://img.b2bpic.net/free-photo/local-food-beef-kebab-with-savalan-red-wine_114579-2497.jpg",
    category: "assiettes",
  },
  {
    name: "Émincé de Bœuf",
    price: "15,00 €",
    description: "Bœuf émincé sauté aux poivrons et oignons",
    imageSrc: "https://img.b2bpic.net/free-photo/beef-meat-slices-stew-tomato-sauce-with-onions-bell-peppers-served-white-plate-with-basilic-black-pepper_114579-188.jpg?_wi=1",
    category: "assiettes",
  },
  {
    name: "Assiette Falafel",
    price: "12,00 €",
    description: "Falafels dorés faits maison, humus & crudités fraîches",
    imageSrc: "https://img.b2bpic.net/free-photo/fresh-vegetables-plate-perfect-salad-generated-by-ai_188544-18116.jpg",
    badge: "Végétarien",
    category: "assiettes",
  },
  {
    name: "Poulet Curry",
    price: "13,00 €",
    description: "Poulet tendre mijoté dans notre sauce curry veloutée",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-chicken-kebab-with-tomato-sauce-served-with-yogurt-fries-pickles-vegetables_141793-2122.jpg?_wi=1",
    category: "assiettes",
  },

  // Sandwichs
  {
    name: "Sandwich Döner Kebab",
    price: "8,00 €",
    formulePrice: "9,50 €",
    description: "Pain pita chaud, viande broche maison, salade, tomate, oignon",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg?_wi=1",
    badge: "Incontournable",
    category: "sandwichs",
  },
  {
    name: "Sandwich Adana",
    price: "8,00 €",
    formulePrice: "9,50 €",
    description: "Brochette hachée épicée sous pain pita grillé",
    imageSrc: "https://img.b2bpic.net/free-photo/preparation-mexican-beef-stripes-with-vegetables-tortilla-healthy-lunch_23-2148042466.jpg?_wi=1",
    category: "sandwichs",
  },
  {
    name: "Sandwich Gourmand",
    price: "10,50 €",
    description: "Généreuse portion de viandes mixtes et fromage fondant",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-traditional-turkish-iskender-doner-with-yogurt-plate_140725-10333.jpg?_wi=1",
    category: "sandwichs",
  },
  {
    name: "Galette Döner Kebab",
    price: "8,50 €",
    formulePrice: "10,00 €",
    description: "Galette dürüm roulée avec viande maison et crudités",
    imageSrc: "https://img.b2bpic.net/free-photo/iskender-meat-doner-table-top-view_140725-364.jpg?_wi=2",
    category: "sandwichs",
  },

  // Burgers & Tacos
  {
    name: "Berliner Burger",
    price: "10,50 €",
    formulePrice: "9,50 €",
    description: "Pain brioché, viande rôtie, légumes grillés & sauce blanche",
    imageSrc: "https://img.b2bpic.net/free-photo/view-delicious-shawarma-dish_23-2151805498.jpg",
    badge: "Tendance",
    category: "burgers",
  },
  {
    name: "Burger Bœuf Fait Maison",
    price: "10,50 €",
    description: "Steak haché pur bœuf, cheddar fondant & condiment maison",
    imageSrc: "https://img.b2bpic.net/free-photo/big-sandwich-hamburger-with-juicy-beef-burger-cheese-tomato-red-onion-wooden-table_2829-19636.jpg",
    category: "burgers",
  },
  {
    name: "Tacos 1 ou 2 Viandes",
    price: "9,50 €",
    formulePrice: "10,50 €",
    description: "Tacos gratiné avec frites et notre sauce fromagère maison",
    imageSrc: "https://img.b2bpic.net/free-photo/view-tasty-shawarma-dish_23-2151805468.jpg",
    category: "burgers",
  },
  {
    name: "Menu Enfant",
    price: "7,50 €",
    description: "Assiette viande/frites ou Nuggets/Tenders + boisson",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg?_wi=1",
    category: "burgers",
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
    description: "Cheveux d'ange croustillants imbibés de sirop au miel",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-sweet-delicious-halva-yummy-eastern-sweet-dessert-inside-plate-dark-surface_140725-19810.jpg?_wi=1",
    category: "desserts",
  },
  {
    name: "Tiramisu & Tartes",
    price: "3,50 €",
    description: "Tiramisu fait maison, Tarte aux daims ou Tarte aux noix",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-delicious-colomba-with-pistachio_23-2149341714.jpg",
    category: "desserts",
  },
];

const CATEGORIES = [
  { id: "all", label: "Toute la carte" },
  { id: "assiettes", label: "Les Assiettes" },
  { id: "sandwichs", label: "Les Sandwichs" },
  { id: "burgers", label: "Burgers & Tacos" },
  { id: "desserts", label: "Desserts" },
] as const;

export default function MenuMirrorGrid() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const reduce = useReducedMotion();

  const filteredItems = activeTab === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="menu-mirror" className="relative z-10 bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mx-auto mb-[clamp(1.5rem,3vw,3rem)] flex max-w-[44rem] flex-col items-center gap-4 text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground"
          >
            / La Carte Authentique
          </motion.p>
          <SnellenbergWordRise
            tag="h2"
            text="Le Menu Le Paristanbul"
            className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="max-w-[32em] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-foreground/80"
          >
            Tous les prix et spécialités de notre dépliant officiel. Viandes artisanales grillées au charbon et recettes 100% maison.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={activeTab === cat.id ? "btn-primary" : "btn-secondary"}
            >
              <span className="btn-label font-mono uppercase tracking-[var(--label-tracking)]">
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Dish Grid - Circular mirror physical layout rendered in site design language */}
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
                className="group relative flex flex-col justify-between border border-[var(--border)] bg-[var(--sand)] p-5 text-foreground shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  {/* Circular Mirror Dish Frame */}
                  <div className="relative mx-auto mb-5 aspect-square w-full max-w-[13rem] overflow-hidden rounded-full border-2 border-foreground/20 bg-muted">
                    <Media
                      src={item.imageSrc}
                      alt={item.name}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Price Badge */}
                    <div className="absolute top-2 right-2 z-10 flex flex-col items-center justify-center rounded-full bg-primary px-3 py-1 text-primary-foreground shadow-md font-mono">
                      <span className="text-[10px] uppercase tracking-wider opacity-90">Prix</span>
                      <span className="text-xs font-bold leading-tight">{item.price}</span>
                    </div>

                    {item.badge && (
                      <div className="absolute bottom-2 left-2 z-10 rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-background shadow-sm">
                        {item.badge}
                      </div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="text-center">
                    <h3 className="text-[length:var(--text-h3)] font-normal text-foreground [font-family:var(--font-heading)] leading-[var(--heading-leading)]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[length:var(--text-small)] text-foreground/80 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Formule Tag / Price Detail */}
                <div className="mt-4 border-t border-dashed border-foreground/20 pt-3 text-center">
                  <div className="flex items-center justify-between font-mono text-[length:var(--text-small)]">
                    <span className="uppercase tracking-[var(--label-tracking)] text-foreground/70">
                      Seul : <strong className="font-bold text-foreground">{item.price}</strong>
                    </span>
                    {item.formulePrice && (
                      <span className="rounded bg-primary/10 px-2 py-0.5 font-bold text-primary">
                        Formule {item.formulePrice}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
