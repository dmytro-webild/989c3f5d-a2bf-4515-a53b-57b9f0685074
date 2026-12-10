import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import ProductBestsellerTrack from "@/components/sections/product/ProductBestsellerTrack";
import MenuMirrorGrid from "@/components/sections/product/MenuMirrorGrid";
import PricingWorkshopTickets from "@/components/sections/pricing/PricingWorkshopTickets";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg",
          "https://img.b2bpic.net/free-photo/iskender-meat-doner-table-top-view_140725-364.jpg",
          "https://img.b2bpic.net/free-photo/side-view-lamb-saj-grilled-lamb-ribs-with-onion-bell-pepper-tomatoes-hot-green-pepper-pita-with-dried-barberry_141793-3656.jpg",
          "https://img.b2bpic.net/free-photo/lule-kebab-fried-potato-with-vegetables-onion_141793-688.jpg",
          "https://img.b2bpic.net/free-photo/iskender-kebab-with-fried-tomatoes_140725-362.jpg"
        ]}
        label="/ Broche artisanale en préparation"
        caption="/ Restaurant turc au cœur du Sentier"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Kebab artisanal"
          description="Grillades et kebabs faits maison au 37 Rue des Petits Carreaux Paris 2ème."
          imageSrc="https://img.b2bpic.net/free-photo/top-view-lamb-doner-slices-placed-flatbread-with-green-salad-onions_140725-5141.jpg"
          imageAlt="lamb doner slices on flatbread"
          leftLabel="/Paris 2ème Sentier"
          rightLabel="/Découvrir"
          marquee={[
            "Kebab fait maison",
            "Grillades au charbon",
            "Broche artisanale"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="product" data-webild-section="ProductBestsellerTrack" data-webild-section-id="ProductBestsellerTrack-1" data-section="product" data-scene>
        <ProductBestsellerTrack
          label="/ Nos incontournables"
          title="Nos spécialités faites maison"
          items={[
            {
              name: "Assiette Kebab",
              price: "12,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-chicken-kebab-with-tomato-sauce-served-with-yogurt-fries-pickles-vegetables_141793-2122.jpg",
              imageAlt: "Assiette Kebab"
            },
            {
              name: "Sandwich Grec",
              price: "8,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-mini-cutlet-with-melted-cheese-chopped-vegetable-salad-pickles-sauceon-wooden-platter_140725-12174.jpg",
              imageAlt: "Sandwich Grec"
            },
            {
              name: "Adana Kebab",
              price: "13,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-chicken-skewers-cutting-board-with-sauces-tomatoes_23-2148699115.jpg",
              imageAlt: "High angle chicken skewers on cutting board with sauces and tomatoes"
            },
            {
              name: "Grillade Mixte",
              price: "17,80 €",
              imageSrc: "https://img.b2bpic.net/free-photo/chicken-kebab-tomato-pepper-sumakh-sauce_141793-16728.jpg",
              imageAlt: "Chicken kebab tomato pepper sumakh sauce"
            },
            {
              name: "Chicken Curry",
              price: "13,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/beef-meat-slices-stew-tomato-sauce-with-onions-bell-peppers-served-white-plate-with-basilic-black-pepper_114579-188.jpg",
              imageAlt: "Chicken Curry"
            },
            {
              name: "Côtelettes Agneau",
              price: "15,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/roast-steak_1417-162.jpg",
              imageAlt: "roast steak"
            },
            {
              name: "Iskender Kebab",
              price: "15,00 €",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-sweet-delicious-halva-yummy-eastern-sweet-dessert-inside-plate-dark-surface_140725-19810.jpg",
              imageAlt: "Iskender Kebab"
            },
            {
              name: "Baklava Maison",
              price: "3,50 €",
              imageSrc: "https://img.b2bpic.net/free-photo/caucasian-pakhlava-wooden-platter-with-dry-figs-dates_114579-26489.jpg",
              imageAlt: "Caucasian pakhlava on wooden platter with dry figs and dates."
            }
          ]}
          button={{
            text: "Commander",
            href: "#menu-mirror"
          }}
        />
      </div>

      <div id="menu-mirror-section" data-webild-section="MenuMirrorGrid" data-webild-section-id="MenuMirrorGrid-1" data-section="menu-mirror">
        <MenuMirrorGrid />
      </div>

      <div id="pricing-workshop-tickets" data-webild-section="PricingWorkshopTickets" data-webild-section-id="PricingWorkshopTickets-1" data-section="pricing-workshop-tickets">
        <PricingWorkshopTickets
          label="Nos formules"
          title="Menus et assiettes gourmandes"
          description="Les formules complètes préparées chaque jour avec notre viande marinée maison, nos frites croustillantes et nos boissons au choix."
          featuredTag="Incontournable"
          items={[
            {
              label: "Choix populaire",
              name: "Formule Sandwich Grec",
              price: "9,50 €",
              period: "Sandwich seul : 8,00 €",
              features: [
                "Sandwich au choix sur pain pita",
                "Frites maison croustillantes",
                "Boisson fraîche au choix"
              ],
              cta: {
                text: "Commander",
                href: "tel:0142334979"
              }
            },
            {
              label: "Sur le pouce",
              name: "Assiette Döner Kebab Fait Maison",
              price: "12,00 €",
              period: "Sur place ou à emporter",
              features: [
                "Viande de broche faite maison chaque matin",
                "Accompagnement riz traditionnel et bulgur",
                "Salade fraîche et sauces maison au choix"
              ],
              cta: {
                text: "Réserver une table",
                href: "#contact-reserve-form"
              },
              featured: true
            },
            {
              label: "Grillade d'Exception",
              name: "Formule Grillades Mixte",
              price: "17,80 €",
              period: "Au charbon de bois",
              features: [
                "Brochettes d'agneau, poulet et adana grillées",
                "Riz, bulgur, salade composée et frites",
                "Pain chaud et thé turc offert"
              ],
              cta: {
                text: "Découvrir la carte",
                href: "#menu-mirror"
              }
            }
          ]}
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Repères"
          title="L'adresse du quartier"
          sticker="Fait maison"
          items={[
            {
              value: "100%",
              label: "fait maison au quotidien",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-traditional-turkish-iskender-doner-with-yogurt-plate_140725-10333.jpg",
              imageAlt: "Side view of traditional turkish iskender doner with yogurt on plate"
            },
            {
              value: "4.4",
              suffix: "/5",
              label: "note google (316 avis)",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-lule-kebab-with-red-onions-wooden-board_141793-1487.jpg",
              imageAlt: "Top view of lule kebab with red onions on a wooden board"
            },
            {
              value: "7j/7",
              label: "service continu jusqu'à 23h45",
              imageSrc: "https://img.b2bpic.net/free-photo/preparation-mexican-beef-stripes-with-vegetables-tortilla-healthy-lunch_23-2148042466.jpg",
              imageAlt: "Preparation of mexican beef stripes with vegetables in tortilla for healthy lunch"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Avis clients"
          title="Ce que disent nos visiteurs"
          items={[
            {
              name: "Romain Garnier",
              caption: "Client local dans le 2ème",
              quote: "La broche faite maison change tout. La viande est juteuse et assaisonnée juste comme il faut.",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-tattooed-man-summer-terrace-city-cafe-is-drinking-wine-street-cafe_1321-20.jpg",
              imageAlt: "Handsome tattooed man on a summer terrace in a city cafe is drinking wine. Street Cafe."
            },
            {
              name: "Inès Fournier",
              caption: "Habituée du quartier Sentier",
              quote: "Une assiette kebab très copieuse avec des produits frais. Le service est rapide même le midi.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-woman-sitting-table-with-takeaway-coffee-cup-wooden-table_23-2148148125.jpg",
              imageAlt: "Portrait of a smiling young woman sitting at table with takeaway coffee cup on wooden table"
            },
            {
              name: "Maxime Girard",
              caption: "Amateur de grillades turques",
              quote: "Excellente qualité en plein Paris. Les côtelettes d'agneau sont tendres et parfaites.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-drink_1098-14107.jpg",
              imageAlt: "Man with drink"
            },
            {
              name: "Lucie Roux",
              caption: "Cliente au 37 Rue des Petits",
              quote: "Un accueil chaleureux et une super équipe. On y revient toujours avec plaisir entre collègues.",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-spending-time-outdoors_23-2150361017.jpg",
              imageAlt: "Medium shot smiley woman spending time outdoors"
            },
            {
              name: "Hugo Dubois",
              caption: "Habitué des spécialités",
              quote: "Le meilleur Adana kebab du coin, cuit à la perfection avec de vraies épices turques.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-laptop-sitting-near-wall_23-2147800064.jpg",
              imageAlt: "Man with laptop sitting near wall"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/Informations"
          title="Avant de nous rendre visite"
          description="Les précisions essentielles sur nos horaires, nos formules et l'accueil au 37 Rue des Petits Carreaux."
          sticker="recettes maison"
          items={[
            {
              title: "Quels sont les horaires d'ouverture ?",
              description: "Le restaurant est ouvert tous les jours de la semaine avec un service continu jusqu'à 23h45."
            },
            {
              title: "Peut-on manger sur place ou emporter ?",
              description: "Les deux sont disponibles : installez-vous dans notre salle conviviale ou emportez vos grillades et kebabs."
            },
            {
              title: "Le restaurant est-il inclusif ?",
              description: "Absolument. Le Paristanbul est un établissement LGBTQ+ friendly où tout le monde est accueilli chaleureusement."
            },
            {
              title: "Comment commander par téléphone ?",
              description: "Appelez le 01 42 33 49 79 pour passer votre commande et la récupérer directement au comptoir."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Réservation"
          title="Réservez votre table"
          description="Pour une réservation ou à emporter, contactez-nous directement au 01 42 33 49 79 ou remplissez ce formulaire."
          submitText="Envoyer la demande"
          successText="Merci, votre demande a bien été transmise."
          sendingText="Envoi en cours..."
          errorText="Une erreur est survenue, réessayez."
          details={[
            "37 Rue des Petits Carreaux, 75002 Paris",
            "Ouvert 7j/7 jusqu'à 23h45",
            "Tél : 01 42 33 49 79"
          ]}
          imageAlt="Assiette artisanale kebab grillé au Paristanbul"
          stickerText="Fait maison Paris"
          labels={{
            name: "Nom complet",
            email: "Adresse e-mail",
            date: "Date de venue",
            guests: "Nombre de personnes",
            note: "Demande particulière"
          }}
        />
      </div>
    </>
  );
}
