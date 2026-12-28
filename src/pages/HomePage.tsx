import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import PricingPastelPlans from "@/components/sections/pricing/PricingPastelPlans";
import FaqSoftAccordion from "@/components/sections/faq/FaqSoftAccordion";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="Elegant Brows • Spring Valley, CA"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="Eyebrow Threading & Hair Salon in Spring Valley"
          primaryButton={{
            text: "Call (619) 549-3458",
            href: "tel:6195493458"
          }}
          secondaryButton={{
            text: "Our Services",
            href: "#services"
          }}
          featureImageSrc="https://storage.googleapis.com/webild/users/user_3CAbs2mtVAarsbwSrty8hTuKmCw/uploaded-1798482794375-ohdqzv38.webp"
          featureImageAlt="3d rendering of classic interior"
          introDelay={1.5}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="Serving Spring Valley & Casa de Oro with precise threading and one-on-one care since 2016."
          curveText="Precise eyebrow threading in Spring Valley"
          curveLabel="About Elegant Brows"
          body="Elegant Brows has proudly served Spring Valley and the Casa de Oro community since 2016, offering a calm, welcoming space for effortless beauty care. Tucked inside the Casa de Oro Shopping Center on Campo Road, our salon is known for precise eyebrow threading, gentle techniques, and attentive one-on-one care tailored to your natural features. Rather than rushing clients through a busy assembly line, we take the time to listen, map out balanced shapes, and make sure every visit feels relaxed and personal. From quick brow cleanups and lamination to lash lifts, soothing facials, and full hair services, everything is thoughtfully priced to stay affordable for regular upkeep. Walk-ins are always welcome throughout the week, so you can stop by when it fits your schedule or call ahead at (619) 549-3458. We look forward to helping you feel confident, refreshed, and cared for every time you visit."
          highlights={[
            {
              icon: "calendar",
              title: "Since 2016",
              detail: "Trusted by Spring Valley & Casa de Oro neighbors for years."
            },
            {
              icon: "map",
              title: "Campo Road",
              detail: "Easy parking in Casa de Oro Shopping Center, Suite 230."
            },
            {
              icon: "heart",
              title: "One-on-One Care",
              detail: "Unhurried shaping and services tailored to your features."
            },
            {
              icon: "clock",
              title: "Walk-Ins Welcome",
              detail: "Drop in anytime or call (619) 549-3458 ahead."
            }
          ]}
          gallery={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CAbs2mtVAarsbwSrty8hTuKmCw/uploaded-1798482794375-ohdqzv38.webp",
              imageAlt: "eyebrow threading cotton thread spool and precision tweezers flat lay on soft pink marble",
              caption: "Gentle cotton thread shaping"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tube-skincare-product-with-cream-dripping_23-2152003267.jpg",
              imageAlt: "Tube of skincare product with cream dripping",
              caption: "Lamination & custom tinting"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/headshot-cheerful-woman-applies-lipstick-does-makeup-holds-eyelashes-curler-smiles-broadly-undergoes-beauty-procedures-has-leaked-makeup-hairstyle-focused-away-poss-against-pink-studio-wall_273609-62090.jpg",
              imageAlt: "Headshot of cheerful woman applies lipstick does makeup holds eyelashes curler smiles broadly undergoes beauty procedure",
              caption: "Detailed finishing & care"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Our Services"
          cta={{
            text: "Call (619) 549-3458",
            href: "tel:6195493458"
          }}
          items={[
            {
              title: "Eyebrow Threading",
              description: "Eyebrow threading is a gentle, chemical-free hair removal technique that uses a thin twisted cotton thread to lift stray hairs cleanly from the root for crisp, natural-looking arches. It is ideal for all skin types, especially sensitive skin prone to redness from waxing or tweezers. During your visit to our Spring Valley salon, we shape both brows to frame your face evenly, finishing in about ten to fifteen minutes with minimal discomfort. Results typically last three to four weeks before a quick touch-up is needed.",
              tags: [
                "Threading",
                "Brow Arch",
                "Walk-Ins"
              ]
            },
            {
              title: "Brow Lamination",
              description: "Brow lamination is a smoothing treatment that lifts and sets your natural brow hairs into a fuller, brushed-up shape without needles or permanent pigment. It is great for anyone with unruly, sparse, or downward-growing brows who wants effortless daily styling. During your Spring Valley appointment, we cleanse the brows, apply gentle lifting and setting lotions, and can add custom tinting for extra definition. With simple daily brushing and light moisturizing, your soft, polished results last six to eight weeks.",
              tags: [
                "Lamination",
                "Tinting",
                "Fuller Brows"
              ]
            },
            {
              title: "Lash Lifts & Facials",
              description: "Our lash lifts and facials combine natural eye enhancement with restorative skin care. A lash lift curls and tints your own lashes from the root, ideal for anyone wanting mascara-free mornings. Our soothing facials cleanse, exfoliate, and hydrate dry, tired, or congested skin right here in Spring Valley. You can expect relaxed, one-on-one care from start to finish. Lash lifts last six to eight weeks, while a bright, hydrated facial glow stays fresh for several weeks.",
              tags: [
                "Lash Lift",
                "Facials",
                "Skin Care"
              ]
            },
            {
              title: "Hair Cuts & Color",
              description: "We offer full hair services including tailored haircuts, custom color, balayage, highlights, perms, and extensions. These services suit anyone seeking a fresh everyday trim, soft sun-kissed dimension, or a full style update here in Spring Valley. Each visit begins with a brief consultation to match shades and layering to your texture, followed by careful styling. Precision haircuts hold their shape for six to eight weeks, while hand-painted balayage and highlights grow out softly for three to four months.",
              tags: [
                "Haircuts",
                "Balayage",
                "Color"
              ]
            }
          ]}
        />
      </div>

      <div id="pricing-pastel-plans" data-webild-section="PricingPastelPlans" data-webild-section-id="PricingPastelPlans-1" data-section="pricing-pastel-plans">
        <PricingPastelPlans
          title="Beauty Services & Salon Rental"
          description="Affordable brows, lashes, facials, hair treatments, and independent stylist chair rentals in Spring Valley."
          items={[
            {
              title: "Brow & Lash",
              price: "Call Us",
              period: "per visit",
              description: "Precision eyebrow threading, brow lamination, and lash lifts.",
              features: [
                "Eyebrow threading & shaping",
                "Brow lamination & tinting",
                "Lash lift & tinting",
                "Walk-ins always welcome"
              ],
              cta: {
                text: "Call (619) 549-3458",
                href: "tel:6195493458"
              },
              recommended: false,
              badge: "Popular"
            },
            {
              title: "Hair & Styling",
              price: "Call Us",
              period: "per service",
              description: "Full service haircuts, color, balayage, highlights, and perms.",
              features: [
                "Precision haircuts & styling",
                "Balayage & full color",
                "Highlights & perms",
                "Hair extensions available"
              ],
              cta: {
                text: "Call (619) 549-3458",
                href: "tel:6195493458"
              },
              recommended: true,
              badge: "Most Popular"
            },
            {
              title: "Chair Rental",
              price: "Inquire",
              period: "for stylists",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CAbs2mtVAarsbwSrty8hTuKmCw/uploaded-1798482709231-1j2f1qyu.webp",
              imageAlt: "Shampoo station inside Elegant Brows salon in Spring Valley",
              description: "Salon chair rentals for independent female hair stylists in Casa de Oro.",
              features: [
                "Clean & established salon",
                "Steady walk-in traffic",
                "Casa de Oro Shopping Center",
                "Call to check availability"
              ],
              cta: {
                text: "Call (619) 549-3458",
                href: "tel:6195493458"
              },
              recommended: false,
              badge: "Stylists"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqSoftAccordion" data-webild-section-id="FaqSoftAccordion-1" data-section="faq">
        <FaqSoftAccordion
          label="Frequently Asked Questions"
          title="Questions Before You Visit"
          description="Quick answers about eyebrow threading, brow lamination, hair services, walk-ins, and chair rentals at our Spring Valley salon."
          cta={{
            text: "Call (619) 549-3458",
            href: "tel:6195493458"
          }}
          items={[
            {
              question: "How long does eyebrow threading take?",
              answer: "Most eyebrow threading appointments take just 10 to 15 minutes from start to finish. If you are adding upper lip threading, full face threading, or brow tinting, plan on about 20 to 30 minutes so we never rush your shaping."
            },
            {
              question: "How long does brow lamination last?",
              answer: "Brow lamination typically lasts six to eight weeks depending on your natural hair growth cycle and daily routine. Keeping your brows hydrated with a gentle serum and avoiding steam or heavy oil cleansers for the first 24 hours helps the lifted shape stay smooth longer."
            },
            {
              question: "Do you take walk-ins?",
              answer: "Yes, walk-ins are always welcome at our Casa de Oro Shopping Center salon. If you prefer to check current wait times or make sure someone is ready when you arrive, feel free to call ahead at (619) 549-3458."
            },
            {
              question: "Do you offer hair color and balayage?",
              answer: "Yes, in addition to eyebrow and lash services, we offer full hair services including precision haircuts, custom color, balayage, highlights, perms, and hair extensions. Call us to talk through the look you have in mind and plan your visit."
            },
            {
              question: "Do you have salon chairs for rent?",
              answer: "Yes, we offer salon chair rentals inside our clean, established space on Campo Road for independent female hair stylists. With steady local foot traffic in the Casa de Oro Shopping Center, it is a welcoming place to grow your clientele. Call (619) 549-3458 to check current availability."
            }
          ]}
          areasTitle="Areas We Serve"
          areasText="Conveniently located on Campo Road inside the Casa de Oro Shopping Center, Elegant Brows welcomes neighbors from right here in Spring Valley and Casa de Oro as well as the surrounding hillside communities of Mount Helix and La Mesa. Clients also make the short drive from El Cajon, Lemon Grove, and across East County San Diego for reliable eyebrow threading, brow lamination, facials, and full hair care without the hassle of traveling into downtown."
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Visit Elegant Brows in Spring Valley"
          description="Located in Casa de Oro Shopping Center. Walk-ins welcome, or call (619) 549-3458 for inquiries."
          phone="(619) 549-3458"
          phoneHref="tel:6195493458"
          address="9735 Campo Rd, Suite 230, Spring Valley, CA 91977"
          addressNote="Inside the Casa de Oro Shopping Center"
          directionsHref="https://maps.google.com/?q=9735+Campo+Rd+Suite+230+Spring+Valley+CA"
          walkInNote="Walk-ins welcome throughout the week, or call ahead — all inquiries are handled by phone."
          submitText="Call (619) 549-3458"
        />
      </div>
    </>
  );
}
