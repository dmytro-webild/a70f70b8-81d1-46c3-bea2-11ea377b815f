import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import PricingPastelPlans from "@/components/sections/pricing/PricingPastelPlans";
import TestimonialStackPortraits from "@/components/sections/testimonial/TestimonialStackPortraits";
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
          rotatingWords={[
            "brands",
            "websites",
            "campaigns"
          ]}
          rotateIn="middle"
          primaryButton={{
            text: "Call (619) 549-3458",
            href: "tel:6195493458"
          }}
          secondaryButton={{
            text: "Our Services",
            href: "#services"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CAbs2mtVAarsbwSrty8hTuKmCw/uploaded-1798481169579-lhckog7r.webp",
              imageAlt: "shampoo station in salon"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/master-gently-doing-eyebrow-procedure-pretty-female-model_231208-3531.jpg",
              imageAlt: "beautician using thread on brows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-master-checks-contour-eyebrows-with-thread_231208-3527.jpg?_wi=1",
              imageAlt: "Female master checks the contour of the eyebrows with thread"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/calculation-eyebrow-lines-pretty-model-face_231208-3534.jpg",
              imageAlt: "Calculation of eyebrow lines on pretty model face"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-female-master-white-gloves-determine-eyebrow-contour-young-model_231208-3533.jpg",
              imageAlt: "Pretty female master in white gloves determine eyebrow contour on young model"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-master-white-gloves-checks-contour-eyebrows_231208-3529.jpg",
              imageAlt: "Female master in white gloves checks the contour of the eyebrows"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/longhaired-master-white-gloves-cleanes-leftovers-black-paint-with-cosmetic-disk_231208-3579.jpg",
              imageAlt: "Longhaired master in white gloves cleanes leftovers of black paint with cosmetic disk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/master-white-gloves-doing-eyebrow-procedure-pretty-female-model_231208-3532.jpg",
              imageAlt: "Master in white gloves doing eyebrow procedure for pretty Female model"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-young-woman-getting-eyebrow-treatment_23-2148879553.jpg",
              imageAlt: "Close-up of young woman getting an eyebrow treatment"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/female-master-white-gloves-checks-contour-eyebrows-with-thread_231208-3528.jpg",
              imageAlt: "Female master in white gloves checks the contour of the eyebrows with thread"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="Elegant Brows® provides precise eyebrow threading and personal care in Spring Valley since 2016."
          imageSrc="https://img.b2bpic.net/free-photo/female-master-checks-contour-eyebrows-with-thread_231208-3527.jpg?_wi=2"
          imageAlt="Female master checks the contour of the eyebrows with thread"
          curveText="Precise eyebrow threading in Spring Valley"
          curveLabel="About Elegant Brows"
          playLabel="Play video"
          pauseLabel="Pause video"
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
              description: "Precise eyebrow threading for perfectly defined arches. Quick, clean shaping for all skin types in Spring Valley.",
              tags: [
                "Threading",
                "Brow Arch",
                "Walk-Ins"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/master-checks-contour-female-model-eyebrows_231208-3530.jpg",
              imageAlt: "The master checks the contour of female model eyebrows"
            },
            {
              title: "Brow Lamination",
              description: "Achieve smooth, sleek, and fuller-looking brows with long-lasting lamination and custom brow tinting.",
              tags: [
                "Lamination",
                "Tinting",
                "Fuller Brows"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-going-through-microblading-treatment_23-2149102657.jpg",
              imageAlt: "Young woman going through a microblading treatment"
            },
            {
              title: "Lash Lifts & Facials",
              description: "Enhance your natural lashes with lift and tinting, paired with soothing custom facials for glowing skin.",
              tags: [
                "Lash Lift",
                "Facials",
                "Skin Care"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/woman-using-eyelash-curler_23-2148752480.jpg",
              imageAlt: "Woman using a eyelash curler"
            },
            {
              title: "Hair Cuts & Color",
              description: "Full hair services including haircuts, custom color, balayage, highlights, perms, and extensions in Spring Valley.",
              tags: [
                "Haircuts",
                "Balayage",
                "Color"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/woman-getting-treatment-hairdresser-shop_23-2149230934.jpg",
              imageAlt: "Woman getting treatment at hairdresser shop"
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

      <div id="testimonial" data-webild-section="TestimonialStackPortraits" data-webild-section-id="TestimonialStackPortraits-1" data-section="testimonial">
        <TestimonialStackPortraits
          label="Client Reviews"
          items={[
            {
              quote: "I have been coming here for eyebrow threading since 2016. The shape is always clean and precise, and the walk-in service makes it so convenient.",
              name: "Priya Reid",
              role: "Spring Valley Resident",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-happy-young-caucasian-girl-with-wide-smile-looks-camera-blurred-background-brunette-with-long-hair-wears-green-shirt-emotions-people-concept_197531-32280.jpg"
            },
            {
              quote: "The brow lamination and lash lift transformed my look completely. The staff in Casa de Oro is so welcoming and meticulous with their work.",
              name: "Tyler Hughes",
              role: "Casa de Oro Client",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-portrait-beautiful-smiling-brunette-model-trendy-female-posing-street_158538-17211.jpg"
            },
            {
              quote: "Got a fresh hair color and balayage done here. My hair feels healthy and bright, and the salon environment is light and relaxing.",
              name: "Katie Morales",
              role: "Mount Helix Resident",
              imageSrc: "https://img.b2bpic.net/free-photo/young-lady-arranging-her-red-hair_23-2148321273.jpg"
            },
            {
              quote: "Best eyebrow shaping in East County San Diego. They pay great attention to detail and always take good care of walk-in customers.",
              name: "Lauren Sullivan",
              role: "La Mesa Client",
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-beauty-portrait-young-brunette-woman-with-evening-stylish-makeup-perfect-clean-skin-sexy-model-with-hair-bun-posing-studio-near-blue-wall-with-pink-bright-natural-lips_158538-24188.jpg"
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Visit Elegant Brows in Spring Valley"
          description="Located in Casa de Oro Shopping Center. Walk-ins welcome, or call (619) 549-3458 for inquiries."
          projectTypes={[
            "Eyebrow Threading",
            "Brow Lamination",
            "Lash Lift & Tint",
            "Haircuts & Color"
          ]}
          submitText="Call (619) 549-3458"
          successTitle="Thank you for reaching out"
          successDescription="We look forward to seeing you at our Spring Valley salon!"
          sendingText="Connecting..."
          errorText="Please call (619) 549-3458"
          fields={{
            name: "Your Name",
            email: "Phone Number",
            projectType: "Service Interested In",
            message: "Notes or Questions"
          }}
        />
      </div>
    </>
  );
}
