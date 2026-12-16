"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import {
  CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { experiences } from "./experiences";

type ExperienceImage = {
  src: string;
  width: number;
  height: number;
};

type ExperienceItem = {
  id: string;
  title: string;
  duration: string;
  description: string;
  link: string;
  images: ExperienceImage[];
};

const experienceItems = experiences as ExperienceItem[];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const timelineUpdateRef = useRef<
    ((index: number, duration?: number) => void) | null
  >(null);
  const hoverIdRef = useRef<string | null>(null);
  const timelineIdRef = useRef<string | null>(null);

  // True while our own smooth scroll is running, so handleTrackScroll ignores it.
  const programmaticScrollRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  // True once the user picks a node/card, so page-scroll stops overriding it.
  const manualRef = useRef(false);

  const [hoverId, setHoverId] = useState<string | null>(null);
  const [timelineId, setTimelineId] = useState<string | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [lightboxImage, setLightboxImage] =
    useState<ExperienceImage | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [galleryPosition, setGalleryPosition] = useState({
    left: 0,
    top: 0,
  });

  const timelineActiveId = hoverId ?? timelineId;
  const galleryId = hoverId;
  const activeExperience = experienceItems.find(
    (experience) => experience.id === galleryId,
  );

  const updateGalleryPosition = (index: number) => {
    const container = containerRef.current;
    const title = titleRefs.current[index];
    if (!container || !title) return;

    const containerRect = container.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    setGalleryPosition({
      left: titleRect.left - containerRect.left + titleRect.width / 2,
      top: titleRect.top - containerRect.top - 210,
    });
  };

  useEffect(() => {
    return () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!galleryId) return;

    const index = experienceItems.findIndex(
      (experience) => experience.id === galleryId,
    );
    if (index < 0) return;

    updateGalleryPosition(index);
    const track = trackRef.current;
    const handleResize = () => updateGalleryPosition(index);
    const handleScroll = () => updateGalleryPosition(index);
    window.addEventListener("resize", handleResize);
    track?.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      track?.removeEventListener("scroll", handleScroll);
    };
  }, [galleryId]);

  useEffect(() => {
    if (!lightboxImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxImage]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const nodes = nodeRefs.current.filter(Boolean) as HTMLButtonElement[];

    if (!section || !heading || !nodes.length) return;

    const updateTimeline = (index: number, duration = 0.45) => {
      const targets = nodes.flatMap((node) =>
        Array.from(
          node.querySelectorAll<HTMLElement>(
            "[data-timeline-segment], [data-timeline-number], [data-timeline-indicator]",
          ),
        ),
      );
      gsap.killTweensOf(targets);

      nodes.forEach((node, nodeIndex) => {
        const segment = node.querySelector<HTMLElement>(
          "[data-timeline-segment]",
        );
        const number = node.querySelector<HTMLElement>(
          "[data-timeline-number]",
        );
        const indicator = node.querySelector<HTMLElement>(
          "[data-timeline-indicator]",
        );
        const current = nodeIndex === index;
        const previous = nodeIndex < index;

        if (segment) {
          gsap.to(segment, {
            backgroundColor: current
              ? "#ff1e35"
              : previous
                ? "#8f2635"
                : "#343434",
            boxShadow: current
              ? "0 0 12px rgba(255, 30, 53, 0.35)"
              : "0 0 0 rgba(255, 30, 53, 0)",
            duration,
            ease: "power2.out",
          });
        }

        if (number) {
          gsap.to(number, {
            color: current ? "#ff1e35" : previous ? "#9a5961" : "#686868",
            duration,
            ease: "power2.out",
          });
        }

        if (indicator) {
          gsap.to(indicator, {
            autoAlpha: current ? 1 : 0,
            y: current ? 0 : -5,
            duration,
            ease: "power2.out",
          });
        }
      });
    };

    timelineUpdateRef.current = updateTimeline;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heading.style.visibility = "visible";
      updateTimeline(experienceItems.length - 1, 0);
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const split = SplitText.create(heading, {
      type: "chars",
      mask: "chars",
    });

    gsap.set(heading, { visibility: "visible" });
    gsap.set(split.chars, {
      autoAlpha: 0,
      yPercent: 110,
    });

    let headingAnimation: gsap.core.Tween | undefined;
    const headingTrigger = ScrollTrigger.create({
      trigger: heading,
      start: "top 84%",
      once: true,
      onEnter: () => {
        headingAnimation = gsap.to(split.chars, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.035,
          clearProps: "transform,visibility,opacity",
        });
      },
    });

    const scrollTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top 72%",
      end: "bottom 32%",
      onToggle: (self) => {
        // Once the section leaves view, scroll-driven mode resumes on re-entry.
        if (!self.isActive) manualRef.current = false;
      },
      onUpdate: (self) => {
        // Yield to an explicit node/card selection.
        if (manualRef.current) return;

        const index = Math.round(
          self.progress * Math.max(experienceItems.length - 1, 0),
        );
        const id = experienceItems[index]?.id ?? null;
        timelineIdRef.current = id;
        setTimelineId(id);

        if (hoverIdRef.current === null) {
          timelineUpdateRef.current?.(index, 0.2);
        }
      },
    });

    ScrollTrigger.refresh();

    return () => {
      headingTrigger.kill();
      headingAnimation?.kill();
      scrollTrigger.kill();
      timelineUpdateRef.current = null;
      split.revert();
    };
  }, []);

  const handleExperienceHover = (index: number) => {
    const id = experienceItems[index]?.id;
    if (!id) return;

    hoverIdRef.current = id;
    setHoverId(id);
    timelineUpdateRef.current?.(index, 0.45);
    updateGalleryPosition(index);
  };

  const handleSectionLeave = () => {
    hoverIdRef.current = null;
    setHoverId(null);

    const fallbackId = timelineIdRef.current;
    const index = experienceItems.findIndex(
      (experience) => experience.id === fallbackId,
    );
    if (index >= 0) timelineUpdateRef.current?.(index, 0.45);
  };

  const activateTimeline = (index: number) => {
    const id = experienceItems[index]?.id;
    if (!id) return;

    timelineIdRef.current = id;
    setTimelineId(id);
    timelineUpdateRef.current?.(index, 0.45);
  };

  // Marks the track as being scrolled by us; cleared shortly after the last
  // scroll event (also covers the case where no scroll event ever fires).
  const holdProgrammaticScroll = (ms = 150) => {
    programmaticScrollRef.current = true;
    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      programmaticScrollRef.current = false;
      settleTimerRef.current = null;
    }, ms);
  };

  const scrollTrackToCard = (index: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;

    // Start-align to match `snap-start`, so snapping doesn't jump afterwards.
    const left =
      track.scrollLeft +
      card.getBoundingClientRect().left -
      track.getBoundingClientRect().left;
    const maxLeft = track.scrollWidth - track.clientWidth;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    holdProgrammaticScroll();
    track.scrollTo({
      left: Math.min(Math.max(left, 0), Math.max(maxLeft, 0)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  // Single navigation path for nodes, cards, titles and mobile chevrons.
  const goToExperience = (index: number) => {
    if (!experienceItems[index]) return;

    manualRef.current = true;
    hoverIdRef.current = null;
    setHoverId(null);
    setMobileIndex(index);
    activateTimeline(index);
    scrollTrackToCard(index);
  };

  const navigateMobile = (direction: -1 | 1) => {
    goToExperience(
      (mobileIndex + direction + experienceItems.length) %
        experienceItems.length,
    );
  };

  const handleTrackScroll = () => {
    // Ignore scroll events caused by our own smooth scroll.
    if (programmaticScrollRef.current) {
      holdProgrammaticScroll();
      return;
    }
    if (!window.matchMedia("(max-width: 1023px)").matches) return;

    const track = trackRef.current;
    const firstCard = cardRefs.current[0];
    if (!track || !firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    if (!cardWidth) return;

    const nextIndex = Math.round(track.scrollLeft / cardWidth);
    setMobileIndex(
      Math.min(Math.max(nextIndex, 0), experienceItems.length - 1),
    );
  };

  const lightbox = mounted && lightboxImage
    ? createPortal(
        <div
          className="fixed inset-0 z-[99999] grid place-items-center bg-black/90 p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Experience image preview"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-foreground/40 bg-background text-foreground transition-colors hover:border-red-bright hover:text-red-bright"
            aria-label="Close image preview"
            onClick={() => setLightboxImage(null)}
          >
            <X size={24} aria-hidden="true" />
          </button>
          <Image
            src={lightboxImage.src}
            alt="Full-size experience preview"
            width={lightboxImage.width}
            height={lightboxImage.height}
            sizes="90vw"
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>,
        document.body,
      )
    : null;

  return (
    <>
    <section
      ref={sectionRef}
      id="experience"
      className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-x-clip bg-background px-5 py-24 sm:px-8 lg:px-0"
      aria-labelledby="experience-heading"
      onMouseLeave={handleSectionLeave}
    >
      <div
        ref={containerRef}
        className="relative z-10 mx-auto w-full max-w-[1320px]"
      >
        <header>
          <h2
            ref={headingRef}
            id="experience-heading"
            className="mb-10 text-center font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] font-normal text-red-bright uppercase"
            style={{ visibility: "hidden" }}
          >
            Experience
          </h2>
        </header>

        <AnimatePresence mode="wait">
          {activeExperience && (
            <div
              key={activeExperience.id}
              data-experience-gallery
              className="absolute z-20 h-[210px] w-[420px] -translate-x-1/2"
              style={{
                left: galleryPosition.left,
                top: galleryPosition.top,
              }}
              aria-live="polite"
              onMouseEnter={() => handleExperienceHover(
                experienceItems.findIndex(
                  (experience) => experience.id === activeExperience.id,
                ),
              )}
              onMouseLeave={handleSectionLeave}
            >
              <motion.div
                className="flex h-full items-end justify-center"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeExperience.images.map((image, index) => (
                  <motion.button
                    key={image.src}
                    type="button"
                    className="relative flex items-end border-0 bg-transparent p-0"
                    initial={{
                      opacity: 0,
                      y: 24,
                      rotate: index === 1 ? 0 : index === 0 ? -8 : 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: index === 1 ? 0 : index === 0 ? -7 : 7,
                    }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -10 }}
                    style={{
                      zIndex: index === 1 ? 2 : 1,
                      marginLeft: index ? -18 : 0,
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setLightboxImage(image);
                    }}
                    aria-label={`Open ${activeExperience.title} image ${index + 1}`}
                  >
                    <Image
                      src={image.src}
                      alt={`${activeExperience.title} ${index + 1}`}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 640px) 110px, 190px"
                      className="rounded-xl border border-foreground/15 object-contain shadow-[0_18px_50px_rgba(0,0,0,.55)]"
                      style={{
                        width: "auto",
                        height:
                          index === 0
                            ? "clamp(110px, 15vw, 170px)"
                            : index === 1
                              ? "clamp(125px, 17vw, 190px)"
                              : "clamp(95px, 13vw, 150px)",
                      }}
                    />
                  </motion.button>
                ))}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            ref={trackRef}
            className="snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none" }}
            onScroll={handleTrackScroll}
          >
            <div
              className="grid w-full gap-0 [grid-template-columns:repeat(var(--experience-count),100%)] lg:w-max lg:gap-[clamp(24px,4vw,48px)] lg:[grid-template-columns:repeat(var(--experience-count),clamp(280px,30vw,360px))]"
              style={{
                "--experience-count": experienceItems.length,
              } as CSSProperties}
            >
              {experienceItems.map((experience, index) => (
                <motion.article
                  key={experience.id}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  className="min-w-0 snap-start cursor-pointer pb-10"
                  animate={{
                    opacity:
                      hoverId && hoverId !== experience.id ? 0.35 : 1,
                  }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  onClick={() => {
                    if (window.matchMedia("(max-width: 1023px)").matches) {
                      goToExperience(index);
                    }
                  }}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      className="min-w-0 flex-1 text-left"
                      onMouseEnter={() => handleExperienceHover(index)}
                      onMouseLeave={handleSectionLeave}
                      onClick={(event) => {
                        event.stopPropagation();
                        if (
                          window.matchMedia("(max-width: 1023px)").matches
                        ) {
                          goToExperience(index);
                        }
                      }}
                    >
                      <h3
                        ref={(element) => {
                          titleRefs.current[index] = element;
                        }}
                        className="m-0 break-words font-display text-[clamp(1.8rem,3vw,2.75rem)] leading-[0.95] font-normal text-red-bright uppercase"
                      >
                        {experience.title}
                      </h3>
                    </button>

                    <a
                      href={experience.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${experience.title} website`}
                      className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-foreground/55 text-foreground transition-all duration-300 hover:translate-x-1 hover:border-red-bright hover:bg-red-bright hover:text-background"
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-4 mb-0 font-display text-[clamp(1.15rem,2vw,1.55rem)] italic text-foreground/65">
                    {experience.duration}
                  </p>
                  <p className="mt-4 mb-0 max-w-[34rem] font-sans text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-foreground/85">
                    {experience.description}
                  </p>

                  {mobileIndex === index && (
                    <div className="mt-7 flex h-[170px] items-end justify-center lg:hidden">
                      {experience.images.map((image, imageIndex) => (
                        <motion.button
                          key={image.src}
                          type="button"
                          className="relative flex items-end border-0 bg-transparent p-0"
                          initial={{
                            opacity: 0,
                            y: 18,
                            rotate:
                              imageIndex === 1
                                ? 0
                                : imageIndex === 0
                                  ? -7
                                  : 7,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            rotate:
                              imageIndex === 1
                                ? 0
                                : imageIndex === 0
                                  ? -7
                                  : 7,
                          }}
                          whileHover={{ y: -10 }}
                          transition={{
                            duration: 0.45,
                            delay: imageIndex * 0.06,
                          }}
                          style={{
                            zIndex: imageIndex === 1 ? 2 : 1,
                            marginLeft: imageIndex ? -14 : 0,
                          }}
                          onClick={(event) => {
                            event.stopPropagation();
                            setLightboxImage(image);
                          }}
                          aria-label={`Open ${experience.title} image ${imageIndex + 1}`}
                        >
                          <Image
                            src={image.src}
                            alt={`${experience.title} ${imageIndex + 1}`}
                            width={image.width}
                            height={image.height}
                            sizes="(max-width: 640px) 95px, 150px"
                            className="rounded-xl border border-foreground/15 object-contain shadow-[0_18px_50px_rgba(0,0,0,.55)]"
                            style={{
                              width: "auto",
                              height:
                                imageIndex === 0
                                  ? "135px"
                                  : imageIndex === 1
                                    ? "150px"
                                    : "115px",
                            }}
                          />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between lg:hidden">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-foreground/35 text-foreground transition-colors hover:border-red-bright hover:text-red-bright"
              aria-label="Previous experience"
              onClick={() => navigateMobile(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <span className="font-display text-sm text-foreground/60">
              {String(mobileIndex + 1).padStart(2, "0")} /{" "}
              {String(experienceItems.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-foreground/35 text-foreground transition-colors hover:border-red-bright hover:text-red-bright"
              aria-label="Next experience"
              onClick={() => navigateMobile(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto mt-3 hidden h-[88px] w-[calc(100%-32px)] max-w-[980px] lg:block">
            <nav
              aria-label="Experience timeline"
              className="grid h-full items-start gap-[clamp(8px,1.2vw,18px)]"
              style={{
                gridTemplateColumns: `repeat(${experienceItems.length}, minmax(0, 1fr))`,
              }}
            >
              {experienceItems.map((experience, index) => (
                <button
                  key={experience.id}
                  ref={(element) => {
                    nodeRefs.current[index] = element;
                  }}
                  type="button"
                  className="group grid min-w-0 grid-rows-[20px_6px_40px] justify-items-stretch gap-2 rounded-sm bg-transparent p-0 text-left transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-bright"
                  aria-label={`Activate ${experience.title}`}
                  aria-pressed={timelineActiveId === experience.id}
                  onClick={() => goToExperience(index)}
                >
                  <span
                    data-timeline-number
                    className="justify-self-center font-mono text-[11px] tracking-[0.2em] text-[#686868] transition-colors duration-300 sm:text-xs"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    data-timeline-segment
                    className="h-[5px] w-full rounded-[2px] bg-[#343434] transition-transform duration-300 ease-out group-hover:scale-y-125"
                    aria-hidden="true"
                  />
                  <span
                    data-timeline-indicator
                    className="invisible flex flex-col items-center gap-0.5 text-red-bright opacity-0"
                    aria-hidden="true"
                  >
                    <ChevronUp
                      size={16}
                      strokeWidth={2}
                      className="shrink-0"
                    />
                    <span className="text-[9px] font-medium tracking-[0.28em] uppercase">
                      Active
                    </span>
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </motion.div>
      </div>
    </section>
    {lightbox}
    </>
  );
}