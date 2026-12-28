import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Clock, MapPin, Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactArchWindowProps = {
  title?: string;
  description?: string;
  phone?: string;
  phoneHref?: string;
  address?: string;
  addressNote?: string;
  directionsHref?: string;
  walkInNote?: string;
  submitText?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactArchWindow = ({
  title = "Visit Elegant Brows in Spring Valley",
  description = "Located in Casa de Oro Shopping Center. Walk-ins welcome, or call ahead for service inquiries.",
  phone = "(619) 549-3458",
  phoneHref = "tel:6195493458",
  address = "9735 Campo Rd, Suite 230, Spring Valley, CA 91977",
  addressNote = "Inside the Casa de Oro Shopping Center",
  directionsHref = "https://maps.google.com/?q=9735+Campo+Rd+Suite+230+Spring+Valley+CA",
  walkInNote = "Walk-ins welcome throughout the week, or call ahead — all inquiries are handled by phone.",
  submitText = "Call (619) 549-3458",
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactArchWindowProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const onPhoto = Boolean(imageSrc);
  const words = title.split(/\s+/).filter(Boolean);

  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const clipPath = useTransform(enter, (p) => {
    const o = 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 2);
    const side = (1 - o) * 32;
    const radius = ((100 - side * 2) / 2) * (1 - o);
    const corner = (1 - o) * 1.5;
    return `inset(${(1 - o) * 12}% ${side}% ${(1 - o) * 4}% ${side}% round ${radius}vw ${radius}vw ${corner}rem ${corner}rem)`;
  });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(pass, (p) => `${(Math.min(1, Math.max(0, p)) * 2 - 1) * 8}%`);
  const innerScale = useTransform(enter, (p) => 1.12 - Math.min(1, Math.max(0, p)) * 0.12);

  const hidden = { opacity: 0, y: kit.distance };
  const shown = { opacity: 1, y: 0 };

  const heading = (
    <div className="flex min-w-0 flex-col gap-5">
      <h2 aria-label={title} className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : hidden}
              whileInView={shown}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease, delay: i * 0.04 }}
              className="inline-block pb-[0.06em]"
            >
              {word}
            </motion.div>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </h2>
      {description && (
        <motion.p
          initial={reduce ? false : hidden}
          whileInView={shown}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
          className={cn("max-w-[32em] text-[length:var(--text-body-lg)] leading-[1.45]", onPhoto ? "text-white" : "text-muted-foreground")}
        >
          {description}
        </motion.p>
      )}
    </div>
  );

  const panel = (
    <div className="flex flex-col gap-6">
      <div className={cn("flex flex-col gap-2 border-b pb-6", onPhoto ? "border-white/25" : "border-deep/20")}>
        <p className={cn("flex items-center gap-2 font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)]", onPhoto ? "text-white" : "text-secondary-accent")}>
          <Phone aria-hidden="true" strokeWidth={1.75} className="size-4" />
          Call Us Directly
        </p>
        <a
          href={phoneHref}
          className={cn(
            "w-fit text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] tabular-nums transition-opacity duration-[var(--dur-fast)] hover:opacity-80 [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]",
            onPhoto ? "text-white" : "text-deep",
          )}
        >
          {phone}
        </a>
      </div>

      <div className="flex items-start gap-3">
        <MapPin aria-hidden="true" strokeWidth={1.75} className={cn("mt-1 size-5 shrink-0", onPhoto ? "text-[#f8d7e8]" : "text-secondary-accent")} />
        <div className="flex flex-col gap-1">
          <p className="text-[length:var(--text-body)] font-semibold leading-[1.4]">{address}</p>
          {addressNote && <p className={cn("text-[length:var(--text-small)] leading-[1.45]", onPhoto ? "text-white" : "text-muted-foreground")}>{addressNote}</p>}
          {directionsHref && (
            <a href={directionsHref} className={cn("btn-link mt-1 w-fit text-[length:var(--text-small)]", onPhoto && "text-white hover:text-[#f8d7e8]")}>
              Get Directions
            </a>
          )}
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Clock aria-hidden="true" strokeWidth={1.75} className={cn("mt-1 size-5 shrink-0", onPhoto ? "text-[#f8d7e8]" : "text-secondary-accent")} />
        <p className={cn("text-[length:var(--text-body)] leading-[1.5]", onPhoto ? "text-white" : "text-muted-foreground")}>{walkInNote}</p>
      </div>

      <a href={phoneHref} className="btn-primary mt-1 w-full">
        <Phone aria-hidden="true" strokeWidth={1.75} className="size-4" />
        <p className="btn-label">{submitText}</p>
      </a>
    </div>
  );

  if (!onPhoto) {
    return (
      <section ref={ref} aria-label={ariaLabel ?? title} className={cn("relative bg-card py-[var(--section-space)] text-foreground", className)}>
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-x-[var(--gap)] gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">{heading}</div>
          <div className="min-w-0 rounded-[var(--radius-card)] border border-deep/15 bg-background p-[clamp(1.5rem,2.8vw,2.75rem)] text-foreground lg:col-span-6 xl:col-span-5 xl:col-start-8">{panel}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={ariaLabel ?? title} className={cn("relative bg-background", className)}>
      <motion.div data-nav-dark style={reduce ? undefined : { clipPath }} className="relative flex min-h-svh items-center overflow-hidden bg-black py-[var(--section-space)] text-white will-change-[clip-path]">
        <motion.div aria-hidden={!imageAlt} style={reduce ? undefined : { scale: innerScale }} className="absolute inset-0 overflow-hidden">
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            style={reduce ? undefined : { y: drift }}
            className="absolute inset-x-0 top-[-10%] h-[120%] w-full object-cover will-change-transform"
          />
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-tr from-[#2a1f2d]/85 via-[#5b2a5e]/70 to-[#7b1fa2]/55" />
        <div className="relative mx-auto grid w-[var(--container)] grid-cols-1 items-center gap-x-[var(--gap)] gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">{heading}</div>
          <div className="min-w-0 rounded-[var(--radius-card)] border border-white/25 bg-[#2a1f2d]/75 p-[clamp(1.25rem,2.4vw,2.5rem)] lg:col-span-6 xl:col-span-5 xl:col-start-8">{panel}</div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactArchWindow;
