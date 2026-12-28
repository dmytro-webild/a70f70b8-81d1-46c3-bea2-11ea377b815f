import { motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href?: string };

type FooterNewsletterRevealProps = {
  brand?: string;
  logoSrc?: string;
  socials?: Link[];
  message?: string;
  messageMuted?: string;
  phone?: string;
  phoneHref?: string;
  ctaTitle?: string;
  ctaDescription?: string;
  submitText?: string;
  links?: Link[];
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterNewsletterReveal = ({
  brand = "Elegant Brows",
  logoSrc,
  socials = [],
  message = "We welcome walk-ins and phone calls,",
  messageMuted = "serving Spring Valley, Casa de Oro, and East County since 2016.",
  phone = "(619) 549-3458",
  phoneHref = "tel:6195493458",
  ctaTitle = "Walk-Ins & Chair Rentals",
  ctaDescription = "Call (619) 549-3458 for salon chair availability and service questions.",
  submitText = "Call (619) 549-3458",
  links = [],
  copyright,
  ariaLabel,
  className,
}: FooterNewsletterRevealProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const letters = Array.from(brand);
  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative overflow-hidden bg-background text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col pt-[clamp(2rem,4vw,3rem)]">
        <div className="flex items-start justify-between gap-6">
          {logoSrc ? (
            <Media src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-10 w-auto" />
          ) : (
            <p className="text-[length:var(--text-h3)] leading-none tracking-[var(--heading-tracking)] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">{brand}</p>
          )}
          {socials.length > 0 && (
            <ul className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-[length:var(--text-small)] font-semibold leading-[1.2]">
              {socials.map((social, index) => (
                <li key={`${social.text}-${index}`} className="flex items-center gap-3">
                  {index > 0 && <p aria-hidden="true" className="text-secondary-accent">/</p>}
                  <a href={social.href ?? "#"} className="whitespace-nowrap transition-colors duration-[var(--dur-fast)] hover:text-accent">
                    {social.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-[clamp(2rem,5vw,4rem)] grid grid-cols-1 gap-x-[var(--gap)] gap-y-14 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-[clamp(2rem,4vw,3.5rem)] lg:col-span-6 xl:col-span-5">
            <motion.div
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="max-w-[18em] text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
            >
              <div className="inline">{message}</div>
              {messageMuted && <> <div className="inline not-italic text-muted-foreground">{messageMuted}</div></>}
            </motion.div>
            {phone && (
              <motion.a
                href={phoneHref}
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="btn-link w-fit text-[length:var(--text-h3)] text-accent [overflow-wrap:anywhere]"
              >
                {phone}
              </motion.a>
            )}
          </div>

          <div className="flex min-w-0 flex-col justify-end lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <motion.h2
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 }}
              className="max-w-[10em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            >
              {ctaTitle}
            </motion.h2>
            {ctaDescription && <p className="mt-3 max-w-[38ch] text-[length:var(--text-body)] font-medium leading-[1.55] text-muted-foreground">{ctaDescription}</p>}
            <a href={phoneHref} className="btn-primary mt-6 w-full sm:w-fit">
              <Phone aria-hidden="true" strokeWidth={1.75} className="size-4" />
              <p className="btn-label">{submitText}</p>
            </a>
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          {links.length > 0 && (
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[length:var(--text-body)] font-medium">
                {links.map((link, index) => (
                  <li key={`${link.text}-${index}`}>
                    <a href={link.href ?? "#"} className="whitespace-nowrap transition-colors duration-[var(--dur-fast)] hover:text-accent">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <p className="text-[length:var(--text-small)] font-medium text-muted-foreground">{copyright ?? `© ${new Date().getFullYear()} ${brand}`}</p>
        </div>

        <div className="@container mt-[clamp(1.5rem,3vw,2.5rem)] w-full">
          <div
            aria-hidden="true"
            style={{ fontSize: `calc(100cqw / ${Math.max(3, letters.length * 0.62).toFixed(2)})` }}
            className="whitespace-nowrap pb-[0.04em] text-center leading-[0.82] tracking-[-0.05em] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          >
            {letters.map((letter, i) => (
              <motion.div
                key={`${letter}-${i}`}
                initial={reduce ? false : { opacity: 0, y: "0.25em" }}
                whileInView={shown}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: i * 0.05 }}
                className="inline-block"
              >
                {letter === " " ? "\u00a0" : letter}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNewsletterReveal;
