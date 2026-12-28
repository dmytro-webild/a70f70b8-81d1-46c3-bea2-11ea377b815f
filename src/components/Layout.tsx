import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="Elegant Brows"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact-arch-window"
            }
          ]}
          contactLabel="Call (619) 549-3458"
          contactHref="tel:6195493458"
          socials={[
            {
              label: "Directions",
              href: "https://maps.google.com/?q=9735+Campo+Rd+Suite+230+Spring+Valley+CA"
            },
            {
              label: "Walk-Ins Welcome",
              href: "#contact-arch-window"
            }
          ]}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end bg-background pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="Elegant Brows"
          socials={[
            {
              text: "Call",
              href: "tel:6195493458"
            },
            {
              text: "Directions",
              href: "https://maps.google.com/?q=9735+Campo+Rd+Suite+230+Spring+Valley+CA"
            },
            {
              text: "Walk-Ins",
              href: "#contact-arch-window"
            }
          ]}
          message="We welcome walk-ins and phone calls,"
          messageMuted="serving Spring Valley, Casa de Oro, and East County since 2016."
          phone="(619) 549-3458"
          phoneHref="tel:6195493458"
          ctaTitle="Walk-Ins & Chair Rentals"
          ctaDescription="Call (619) 549-3458 for salon chair availability and service questions."
          submitText="Call (619) 549-3458"
          links={[
            {
              text: "Home",
              href: "#hero"
            },
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "FAQ",
              href: "#faq"
            },
            {
              text: "Contact",
              href: "#contact-arch-window"
            }
          ]}
          copyright="© 2026 Elegant Brows. 9735 Campo Rd, Suite 230, Spring Valley, CA 91977 · (619) 549-3458"
        />
      </footer>
    </div>
  );
}
