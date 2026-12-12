"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion, MotionConfig } from "framer-motion";
import { Globe2 } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Awards", href: "#awards" },
  { label: "Certifications", href: "#certifications" },
] as const;

type LinkLabels = {
  base: HTMLSpanElement | null;
  hover: HTMLSpanElement | null;
};

const ROLL_DURATION = 0.4;
const ROLL_EASE = "power3.inOut";

const formatLocalTime = (date: Date) =>
  [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const linkLabelsRef = useRef<LinkLabels[]>([]);
  const hoverTimelinesRef = useRef<(gsap.core.Timeline | null)[]>([]);
  const activeIndexRef = useRef<number | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const previousOpenRef = useRef(false);

  const openMenu = () => {
    if (open) return;
    setOpen(true);
  };

  /**
   * Roll IN: the visible label slides up and out while the (white) copy slides
   * up from below AT THE SAME TIME, so the link is never empty.
   */
  const rollIn = useCallback((index: number) => {
    const labels = linkLabelsRef.current[index];
    if (!labels?.base || !labels.hover) return;

    hoverTimelinesRef.current[index]?.kill();
    gsap.killTweensOf([labels.base, labels.hover]);

    const timeline = gsap.timeline();
    hoverTimelinesRef.current[index] = timeline;
    timeline
      .set(labels.hover, { yPercent: 100 })
      .to(labels.base, { yPercent: -100, duration: ROLL_DURATION, ease: ROLL_EASE }, 0)
      .to(labels.hover, { yPercent: 0, duration: ROLL_DURATION, ease: ROLL_EASE }, 0);
  }, []);

  /**
   * Roll OUT: the white copy keeps travelling up and out while the original
   * label comes back in from below at the same time.
   */
  const rollOut = useCallback((index: number) => {
    const labels = linkLabelsRef.current[index];
    if (!labels?.base || !labels.hover) return;

    hoverTimelinesRef.current[index]?.kill();
    gsap.killTweensOf([labels.base, labels.hover]);

    const timeline = gsap.timeline();
    hoverTimelinesRef.current[index] = timeline;
    timeline
      .set(labels.base, { yPercent: 100 })
      .to(labels.hover, { yPercent: -100, duration: ROLL_DURATION, ease: ROLL_EASE }, 0)
      .to(labels.base, { yPercent: 0, duration: ROLL_DURATION, ease: ROLL_EASE }, 0)
      .set(labels.hover, { yPercent: 100 });
  }, []);

  const resetLinkHover = useCallback(() => {
    const previous = activeIndexRef.current;
    activeIndexRef.current = null;
    setHoveredIndex(null);
    if (previous !== null) rollOut(previous);
  }, [rollOut]);

  const closeMenu = useCallback(() => {
    if (!open) return;
    resetLinkHover();
    setOpen(false);
  }, [open, resetLinkHover]);

  const handleLinkHover = useCallback(
    (index: number) => {
      if (activeIndexRef.current === index) return;

      const previous = activeIndexRef.current;
      if (previous !== null) rollOut(previous);

      activeIndexRef.current = index;
      setHoveredIndex(index);
      rollIn(index);
    },
    [rollIn, rollOut],
  );

  useEffect(() => {
    const overlay = overlayRef.current;
    const menu = menuRef.current;
    if (!overlay || !menu) return;

    const resetLabels = () => {
      activeIndexRef.current = null;
      linkLabelsRef.current.forEach((labels, index) => {
        hoverTimelinesRef.current[index]?.kill();
        if (labels.base) gsap.set(labels.base, { yPercent: 0 });
        if (labels.hover) gsap.set(labels.hover, { yPercent: 100 });
      });
    };

    if (!previousOpenRef.current && !open) {
      gsap.set(overlay, {
        display: "none",
        visibility: "hidden",
        clipPath: "circle(0% at calc(100% - 44px) 44px)",
        borderRadius: "999px",
      });
      gsap.set(menu, { opacity: 0 });
      gsap.set(linksRef.current.filter(Boolean), {
        opacity: 0,
        y: 36,
      });
      resetLabels();
      return;
    }

    timelineRef.current?.kill();
    const timeline = gsap.timeline({
      onComplete: () => {
        if (open) linksRef.current[0]?.focus({ preventScroll: true });
      },
    });

    if (open) {
      previousOpenRef.current = true;
      resetLabels();

      gsap.set(overlay, {
        display: "block",
        visibility: "visible",
        clipPath: "circle(0% at calc(100% - 44px) 44px)",
        borderRadius: "999px",
      });
      gsap.set(menu, { opacity: 0 });
      gsap.set(linksRef.current.filter(Boolean), {
        opacity: 0,
        y: 36,
      });

      timeline
        .to(overlay, {
          clipPath: "circle(145% at calc(100% - 44px) 44px)",
          borderRadius: "0%",
          duration: 0.72,
          ease: "power4.inOut",
        })
        .to(
          menu,
          {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          },
          "-=0.18",
        )
        .to(
          linksRef.current.filter(Boolean),
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.075,
            ease: "power3.out",
          },
          "-=0.12",
        );
    } else {
      gsap.set(overlay, {
        display: "block",
        visibility: "visible",
      });
      timeline
        .to(linksRef.current.filter(Boolean), {
          opacity: 0,
          y: 24,
          duration: 0.22,
          stagger: 0.025,
          ease: "power2.in",
        })
        .to(
          menu,
          {
            opacity: 0,
            duration: 0.18,
            ease: "power2.in",
          },
          "-=0.08",
        )
        .to(
          overlay,
          {
            clipPath: "circle(0% at calc(100% - 44px) 44px)",
            borderRadius: "999px",
            duration: 0.55,
            ease: "power4.inOut",
            onComplete: () => {
              gsap.set(overlay, {
                display: "none",
                visibility: "hidden",
              });
              resetLabels();
            },
          },
          "-=0.05",
        );

      previousOpenRef.current = false;
    }

    timelineRef.current = timeline;

    return () => {
      timeline.kill();
      if (timelineRef.current === timeline) {
        timelineRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;

    body.style.overflow = "hidden";
    root.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;
    };
  }, [open]);

  useEffect(() => {
    const updateTime = () => setTime(formatLocalTime(new Date()));
    updateTime();

    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeMenu, open]);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const header = headerRef.current;
      if (!header) {
        ticking = false;
        return;
      }

      const scrollingDown = currentScrollY > previousScrollY;
      const movement = Math.abs(currentScrollY - previousScrollY);
      const shouldHide =
        currentScrollY > 94 && scrollingDown && movement >= 8;

      if (shouldHide) {
        gsap.to(header, {
          y: -94,
          opacity: 0,
          duration: 0.32,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else if (currentScrollY <= 94 || !scrollingDown) {
        gsap.to(header, {
          y: 0,
          opacity: 1,
          duration: 0.32,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      previousScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <>
        <div className="h-[94px]" aria-hidden="true" />
        <motion.header
          ref={headerRef}
          className="fixed left-1/2 top-0 z-[5] flex h-[94px] w-[calc(100%-clamp(44px,12.2vw,208px))] max-w-[1600px] -translate-x-1/2 items-center justify-between max-[1000px]:w-[90vw] max-[760px]:w-[calc(100%-44px)] max-[420px]:w-[calc(100%-34px)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <a
            className="inline-flex w-fit items-center whitespace-nowrap text-inherit no-underline"
            href="#home"
            aria-label="Mohammed Nouman, home"
          >
            <span className="grid h-[38px] w-[38px] place-items-center border border-[rgba(240,42,66,0.7)] font-display text-[15px] leading-none tracking-[-0.06em] text-red-bright max-[760px]:h-[34px] max-[760px]:w-[34px]">
              MN
            </span>
          </a>

          <button
            type="button"
            className="group grid h-[74px] w-[74px] place-items-center border border-foreground/30 text-foreground transition-colors hover:border-red-bright hover:text-red-bright max-[760px]:h-[58px] max-[760px]:w-[58px]"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={openMenu}
          >
            <span className="flex flex-col items-center gap-2">
              <span className="flex w-6 flex-col gap-[5px]" aria-hidden="true">
                <span className="h-px w-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
                <span className="h-px w-full bg-current transition-transform duration-300 group-hover:-translate-x-1" />
                <span className="h-px w-full bg-current transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="font-display text-[10px] tracking-[0.12em]">
                MENU
              </span>
            </span>
          </button>
        </motion.header>

        <div
          ref={overlayRef}
          className="fixed inset-0 z-[9999] hidden h-[100vh] h-[100dvh] overflow-hidden bg-red-bright text-background"
          aria-hidden={!open}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            ref={menuRef}
            className="relative grid h-full w-full grid-cols-1 grid-rows-[clamp(72px,22dvh,180px)_minmax(0,1fr)] overflow-hidden px-4 py-4 sm:px-8 lg:grid-cols-[45%_55%] lg:grid-rows-1 lg:px-0 lg:py-0"
          >
            <button
              type="button"
              className="absolute right-4 top-4 z-20 grid size-14 place-items-center border border-background/40 text-background transition-colors hover:bg-background hover:text-red-bright sm:right-8 sm:top-8 lg:size-16 lg:right-[3vw] lg:top-[3vw]"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <span className="relative block size-7" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>

            <div className="relative flex min-h-0 items-center justify-center overflow-hidden border-b border-background/35 lg:min-h-full lg:border-b-0 lg:border-r">
              {/* positive tracking so M and N no longer touch */}
              <span className="font-display text-[clamp(4rem,min(31vw,22dvh),31rem)] leading-[0.75] font-normal tracking-[-0.06em] lg:text-[clamp(8rem,min(27vw,62dvh),28rem)]">
                MN
              </span>
            </div>

            <div className="flex min-h-0 flex-col justify-between px-0 py-3 lg:px-[clamp(40px,5vw,88px)] lg:py-[clamp(24px,5dvh,72px)]">
              <nav
                className="flex min-h-0 flex-1 flex-col justify-center"
                aria-label="Expanded main navigation"
              >
                {navigation.map((item, index) => (
                  <a
                    key={item.label}
                    ref={(element) => {
                      linksRef.current[index] = element;
                    }}
                    href={item.href}
                    className={`group flex items-start gap-3 border-b border-background/25 py-[clamp(0.25rem,1.2dvh,0.75rem)] font-display text-[clamp(1.5rem,min(8.5vw,5.5dvh),2.6rem)] leading-[0.92] font-normal uppercase tracking-[-0.035em] transition-colors sm:gap-4 lg:py-[1.4dvh] lg:text-[clamp(2rem,min(5.2vw,8.5dvh),5.2rem)] ${
                      hoveredIndex === null
                        ? "text-background"
                        : hoveredIndex === index
                          ? "text-white"
                          : "text-background"
                    }`}
                    onClick={closeMenu}
                    onMouseEnter={() => handleLinkHover(index)}
                    onMouseLeave={resetLinkHover}
                    onFocus={(event) => {
                      // Ignore the programmatic focus that happens when the
                      // menu opens; only react to keyboard focus.
                      if (event.currentTarget.matches(":focus-visible")) {
                        handleLinkHover(index);
                      }
                    }}
                    onBlur={resetLinkHover}
                    onPointerDown={(event) => {
                      if (event.pointerType === "touch") handleLinkHover(index);
                    }}
                    onPointerUp={(event) => {
                      if (event.pointerType === "touch") resetLinkHover();
                    }}
                  >
                    <span className="pt-[0.15em] font-sans text-[10px] font-semibold tracking-[0.12em]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="relative block overflow-hidden">
                      <span
                        ref={(element) => {
                          linkLabelsRef.current[index] = {
                            base: element,
                            hover: linkLabelsRef.current[index]?.hover ?? null,
                          };
                        }}
                        className="block"
                      >
                        {item.label}
                      </span>
                      {/*
                        No Tailwind translate class here: it uses the CSS
                        `translate` property, which stacks on top of GSAP's
                        transform and kept this copy permanently off-screen.
                        GSAP sets its starting position (yPercent: 100).
                      */}
                      <span
                        ref={(element) => {
                          linkLabelsRef.current[index] = {
                            base: linkLabelsRef.current[index]?.base ?? null,
                            hover: element,
                          };
                        }}
                        className="absolute inset-0 block text-white"
                        style={{ transform: "translateY(100%)" }}
                        aria-hidden="true"
                      >
                        {item.label}
                      </span>
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-[clamp(12px,2.5dvh,28px)] flex shrink-0 items-center justify-between border-t border-background/35 pt-3 text-[clamp(9px,1.4vw,11px)] font-semibold tracking-[0.12em] uppercase lg:pt-5">
                <span className="flex items-center gap-2">
                  <Globe2 className="size-3.5" aria-hidden="true" />
                  HYDERABAD
                </span>
                <time dateTime={time ?? undefined} aria-live="off">
                  {time ?? "--:--:--"}
                </time>
              </div>
            </div>
          </div>
        </div>
      </>
    </MotionConfig>
  );
}