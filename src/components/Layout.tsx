import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Le Paristanbul"
          logoSrc="https://storage.googleapis.com/webild/users/user_3N6SmftPupU40xvIHHV3Wv4Sn7e/uploaded-1797263808794-gkdoxa9w.jpg"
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
            text: "Commandes : 09 51 96 84 77",
            href: "tel:0951968477"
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
          imageSrc="https://img.b2bpic.net/free-photo/iskender-meat-doner-table-top-view_140725-364.jpg?_wi=1"
          imageAlt="Assiette d'Iskender Kebab maison servi chaud au restaurant Le Paristanbul"
          caption="/La vraie tradition de la broche turque à Joinville-le-Pont"
          columns={[
            {
              title: "Adresse",
              items: [
                {
                  label: "6 Rue Jean Mermoz, 94340 Joinville-le-Pont"
                },
                {
                  label: "Itinéraire Google Maps",
                  href: "https://www.google.com/maps/dir/?api=1&destination=6+rue+jean+mermoz+Joinville+le+pont"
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
              title: "Commandes & WhatsApp",
              items: [
                {
                  label: "Tél. Fixe : 09 51 96 84 77",
                  href: "tel:0951968477"
                },
                {
                  label: "WhatsApp : 06 99 38 59 95",
                  href: "https://wa.me/33699385995"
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
              title: "Livraison & Social",
              items: [
                {
                  label: "Disponible sur Uber Eats",
                  href: "https://www.ubereats.com"
                },
                {
                  label: "Disponible sur Deliveroo",
                  href: "https://deliveroo.fr"
                },
                {
                  label: "Instagram : @restoran",
                  href: "https://instagram.com/restoran"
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
