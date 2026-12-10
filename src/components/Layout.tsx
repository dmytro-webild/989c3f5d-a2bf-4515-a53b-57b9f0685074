import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Le Paristanbul"
          navItems={[
            {
              name: "Notre Carte",
              href: "#menu-mirror-section"
            },
            {
              name: "Formules",
              href: "#pricing-workshop-tickets"
            },
            {
              name: "Avis Clients",
              href: "#testimonial"
            },
            {
              name: "Infos Pratiques",
              href: "#faq-slash-list"
            },
            {
              name: "Nous Trouver",
              href: "#contact-reserve-form"
            }
          ]}
          primaryButton={{
            text: "Appeler l'équipe",
            href: "#contact-reserve-form"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Le Paristanbul"
          stickerText="Fait Maison"
          newsletterTitle="Recevez nos spécialités et nouveautés"
          emailLabel="Votre adresse email"
          emailPlaceholder="contact@leparistanbul.fr"
          submitText="S'inscrire"
          imageSrc="https://img.b2bpic.net/free-photo/iskender-meat-doner-table-top-view_140725-364.jpg"
          imageAlt="Assiette d'Iskender Kebab maison servi chaud au restaurant Le Paristanbul"
          caption="/La vraie tradition de la broche turque au cœur de Paris 2ème"
          columns={[
            {
              title: "Adresse",
              items: [
                {
                  label: "37 Rue des Petits Carreaux, 75002 Paris"
                },
                {
                  label: "Voir l'itinéraire sur Google Maps",
                  href: "https://maps.google.com/?q=37+Rue+des+Petits+Carreaux+75002+Paris"
                }
              ]
            },
            {
              title: "Horaires",
              items: [
                {
                  label: "Tous les jours"
                },
                {
                  label: "Service continu jusqu'à 23:45"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "01 42 33 49 79",
                  href: "tel:0142334979"
                },
                {
                  label: "contact@leparistanbul.fr",
                  href: "mailto:contact@leparistanbul.fr"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Nos spécialités",
                  href: "#product"
                },
                {
                  label: "Avis clients",
                  href: "#testimonial"
                },
                {
                  label: "Questions fréquentes",
                  href: "#faq-slash-list"
                },
                {
                  label: "Contact & Accès",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Restez connectés",
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Le Paristanbul. Tous droits réservés."
          credit="Conçu avec soin"
          successText="Merci, votre inscription est bien prise en compte !"
          sendingText="Envoi en cours..."
          errorText="Une erreur est survenue, veuillez réespayer."
          ariaLabel="Pied de page Le Paristanbul"
        />
      </footer>
    </div>
  );
}
