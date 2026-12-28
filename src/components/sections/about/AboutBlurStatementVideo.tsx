import { Fragment, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Calendar, Clock, Heart, MapPin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GalleryItem = {
  imageSrc: string;
  imageAlt: string;
  caption?: string;
};

type AboutHighlight = {
  icon: "calendar" | "map" | "heart" | "clock";
  title: string;
  detail: string;
};

type AboutBlurStatementVideoProps = {
  title?: string;
  body?: string;
  highlights?: AboutHighlight[];
  gallery?: GalleryItem[];
  curveText?: string;
  curveLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  playLabel?: string;
  pauseLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const HIGHLIGHT_ICONS = {
  calendar: Calendar,
  map: MapPin,
  heart: Heart,
  clock: Clock,
} as const;

const TRAVEL = 0.18;
const SHIFT = (TRAVEL / (1 + 2 * TRAVEL)) * 100;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const AboutBlurStatementVideo = ({
  title = "Halden® is a design studio shaping bold brands and daring ideas.",
  body,
  highlights,
  gallery,
  curveText = "A studio for brands that want to be remembered",
  curveLabel = "About the studio",
  imageSrc,
  imageAlt = "",
  videoSrc,
  playLabel = "Play film",
  pauseLabel = "Pause film",
  ariaLabel,
  className,
}: AboutBlurStatementVideoProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;
  const words = title.split(/\s+/).filter(Boolean);
  const pathId = useId().replace(/:/g, "");

  const grow = useScroll({ target: mediaRef, offset: ["start end", "start start"] });
  const drift = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const clipPath = useTransform(grow.scrollYProgress, (p) => {
    const a = 1 - clamp01(p);
    return `inset(0% calc((100% - var(--container)) / 2 * ${a}) ${a * 22}% calc((100% - var(--container)) / 2 * ${a}) round calc(var(--radius-image) * ${a}))`;
  });
  const y = useTransform(drift.scrollYProgress, (p) => `${-SHIFT + clamp01(p) * 2 * SHIFT}%`);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative rounded-t-[50vw] bg-background pb-[var(--section-space)] text-foreground [:has(>&)]:bg-transparent!", className)}
    >
      <div className="relative aspect-[2/1] w-full">
        {curveText && (
          <motion.svg
            viewBox="0 0 1000 500"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, ease: kit.ease }}
            className="absolute inset-0 h-full w-full origin-bottom overflow-visible"
          >
            <defs>
              <path id={pathId} d="M 100 500 A 400 400 0 0 1 900 500" fill="none" />
            </defs>
            <text fill="currentColor" fontSize={38} textAnchor="middle" letterSpacing="0.12em" className="[font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
              <textPath href={`#${pathId}`} startOffset="50%">
                {curveText}
              </textPath>
            </text>
          </motion.svg>
        )}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 pb-[clamp(1rem,3vw,3rem)] lg:gap-4">
          <motion.svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            initial={reduce ? false : { rotate: -90, scale: 0.6 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: kit.ease }}
            className="size-6 lg:size-8"
          >
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M20 8v24M8 20h24" stroke="currentColor" strokeWidth="1" />
          </motion.svg>
          <div className="h-8 w-px lg:h-12">
            <DrawOnScroll d="M0.5 0 V48" viewBox="0 0 1 48" strokeWidth={1} className="h-full text-current opacity-50" />
          </div>
          {curveLabel && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 text-center text-[length:var(--text-small)] font-medium leading-none text-muted-foreground before:h-3 before:w-2.5 before:shrink-0 before:rounded-t-full before:bg-tint-3 before:content-['']"
            >
              {curveLabel.replace(/^\(\s*|\s*\)$/g, "")}
            </motion.p>
          )}
        </div>
      </div>
      <div className="mx-auto w-[var(--container)] pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(2.5rem,6vw,5rem)]">
        <h2 ref={titleRef} className="max-w-[22em] text-balance text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
          <p className="sr-only">{title}</p>
          <div aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: kit.distance }}
                  animate={shown ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.04 }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </div>
        </h2>

        {(body || (highlights && highlights.length > 0)) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: kit.distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12"
          >
            {body && (
              <div className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.75rem)] lg:col-span-7">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Our Story
                </p>
                <p className="mt-4 text-[length:var(--text-body)] leading-[1.7] text-foreground [overflow-wrap:anywhere]">
                  {body}
                </p>
              </div>
            )}

            {highlights && highlights.length > 0 && (
              <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:col-span-5">
                {highlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon];
                  const bg = idx % 3 === 0 ? "bg-tint-1" : idx % 3 === 1 ? "bg-tint-2" : "bg-tint-3";
                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className={cn(
                        "flex flex-col justify-between gap-4 rounded-[var(--radius-card)] p-[clamp(1.25rem,2.2vw,1.75rem)] text-deep",
                        bg,
                      )}
                    >
                      <Icon aria-hidden="true" strokeWidth={1.5} className="size-5 opacity-80" />
                      <div>
                        <p className="text-[length:var(--text-h3)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                          {item.title}
                        </p>
                        <p className="mt-1.5 text-[length:var(--text-small)] leading-[1.45] opacity-80">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {gallery && gallery.length > 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: kit.distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.12 }}
            className="mt-[clamp(2rem,4vw,3.25rem)]"
          >
            <p className="mb-4 flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:h-2.5 before:w-2 before:shrink-0 before:rounded-t-full before:bg-tint-3 before:content-['']">
              Brow Work & Tools
            </p>
            <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-3">
              {gallery.slice(0, 3).map((item, idx) => (
                <figure key={`${item.imageAlt}-${idx}`} className="flex flex-col gap-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] bg-card">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  {item.caption && (
                    <figcaption className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {(imageSrc || videoSrc) && (
        <div ref={mediaRef} className="relative h-svh w-full">
          <motion.div data-nav-dark style={reduce ? undefined : { clipPath }} className="absolute inset-0 overflow-hidden bg-black will-change-[clip-path]">
            {videoSrc ? (
              <motion.video
                ref={videoRef}
                src={videoSrc}
                poster={imageSrc}
                muted
                loop
                playsInline
                preload="metadata"
                onClick={toggle}
                aria-label={imageAlt || undefined}
                style={{ y: reduce ? 0 : y, top: `${-TRAVEL * 100}%`, height: `${(1 + 2 * TRAVEL) * 100}%` }}
                className="absolute inset-x-0 w-full cursor-pointer object-cover will-change-transform"
              />
            ) : (
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                style={{ y: reduce ? 0 : y, top: `${-TRAVEL * 100}%`, height: `${(1 + 2 * TRAVEL) * 100}%` }}
                className="absolute inset-x-0 w-full object-cover will-change-transform"
              />
            )}
            {videoSrc && (
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? pauseLabel : playLabel}
                className={cn(
                  "absolute left-1/2 top-[39%] grid size-[clamp(4.5rem,8vw,7.5rem)] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-black transition-opacity duration-[var(--dur-fast)]",
                  playing ? "opacity-0 focus-visible:opacity-100" : "opacity-100",
                )}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-[8%] size-[32%] fill-current">
                  {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
                </svg>
              </button>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default AboutBlurStatementVideo;
