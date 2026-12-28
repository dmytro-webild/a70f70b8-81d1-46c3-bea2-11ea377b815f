import { Fragment, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin, Plus } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSoftAccordionProps = {
  label?: string;
  title: string;
  description?: string;
  items: FaqItem[];
  areasTitle?: string;
  areasText?: string;
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const FaqSoftAccordion = ({
  label = "Common Questions",
  title,
  description,
  items,
  areasTitle,
  areasText,
  cta,
  ariaLabel,
  className,
}: FaqSoftAccordionProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-10 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            {label && (
              <p className="flex items-center gap-2 font-mono text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground before:h-2.5 before:w-2 before:shrink-0 before:rounded-t-full before:bg-accent before:content-['']">
                {label}
              </p>
            )}
            <h2
              aria-label={title}
              className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            >
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <motion.div
                    aria-hidden="true"
                    initial={reduce ? false : { opacity: 0, y: kit.distance }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.04 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h2>
            {description && (
              <p className="max-w-[38ch] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                {description}
              </p>
            )}
            {cta && (
              <a href={cta.href} className="btn-primary mt-2 w-fit">
                <p className="btn-label">{cta.text}</p>
              </a>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${uid}-panel-${index}`;
              const btnId = `${uid}-btn-${index}`;
              return (
                <motion.div
                  key={item.question}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: Math.min(index, 5) * 0.05 }}
                  className={cn(
                    "overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-[var(--dur-fast)]",
                    isOpen ? "border-secondary-accent/40 bg-tint-3 text-foreground" : "border-deep/15 bg-card text-foreground",
                  )}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-[clamp(1.25rem,2.4vw,2rem)] py-[clamp(1.1rem,2vw,1.5rem)] text-left"
                    >
                      <span className="text-[length:var(--text-h3)] leading-[1.15] tracking-[var(--heading-tracking)] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-[var(--dur-fast)] ease-[var(--ease-out)]",
                          isOpen ? "rotate-45 border-accent bg-accent text-white" : "border-deep/30 text-deep",
                        )}
                      >
                        <Plus strokeWidth={2} className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0.15 : 0.35, ease: kit.ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[60ch] px-[clamp(1.25rem,2.4vw,2rem)] pb-[clamp(1.25rem,2.2vw,1.75rem)] text-[length:var(--text-body)] leading-[1.65] text-foreground [overflow-wrap:anywhere]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {areasText && (
          <motion.div
            id="areas-we-serve"
            data-section="areas-we-serve"
            initial={reduce ? false : { opacity: 0, y: kit.distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 items-center gap-6 rounded-[var(--radius-card)] border border-deep/15 bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:grid-cols-12"
          >
            <div className="flex items-center gap-3 lg:col-span-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary-accent text-white">
                <MapPin aria-hidden="true" strokeWidth={1.75} className="size-5" />
              </span>
              <h3 className="text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] text-deep [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                {areasTitle ?? "Areas We Serve"}
              </h3>
            </div>
            <p className="text-[length:var(--text-body)] leading-[1.7] text-foreground [overflow-wrap:anywhere] lg:col-span-8">
              {areasText}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FaqSoftAccordion;
