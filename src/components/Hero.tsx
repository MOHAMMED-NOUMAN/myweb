"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

const focusAreas = [
  "Software development",
  "Artificial intelligence",
  "Full stack · DevOps",
];

const backgroundWord = "NOUMAN".split("");

/* ---------- 3D wireframe globe geometry ---------- */
// Meridians: each full circle gives two longitude lines. Rotated around Y.
const meridianAngles = [0, 30, 60, 90, 120, 150];
// Parallels: latitude rings (degrees). Flattened circles stacked along Y.
const latitudes = [-60, -30, 0, 30, 60];

function Globe() {
  return (
    <div className="hero-globe" aria-hidden="true">
      {/* tilt = earth's axial tilt, spin = rotation around that axis */}
      <div className="hero-globe-tilt">
        <div className="hero-globe-spin">
          <span className="hero-globe-outline" />

          {meridianAngles.map((angle) => (
            <span
              key={`m-${angle}`}
              className="hero-globe-line"
              style={{ transform: `rotateY(${angle}deg)` }}
            />
          ))}

          {latitudes.map((lat) => {
            const rad = (lat * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);

            const style: CSSProperties = {
              width: `calc(var(--globe-size) * ${cos.toFixed(4)})`,
              height: `calc(var(--globe-size) * ${cos.toFixed(4)})`,
              left: `calc(50% - var(--globe-size) * ${(cos / 2).toFixed(4)})`,
              top: `calc(50% - var(--globe-size) * ${((cos + sin) / 2).toFixed(4)})`,
              transform: "rotateX(90deg)",
            };

            return (
              <span
                key={`l-${lat}`}
                className="hero-globe-line"
                style={style}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(SplitText);

    let splitText: SplitText | undefined;
    let focusSplit: SplitText | undefined;
    let animation: gsap.core.Timeline | undefined;
    let backgroundAnimation: gsap.core.Tween | undefined;
    let cancelled = false;

    // Hide the giant background letters before first paint so they don't flash
    // before the staggered reveal starts.
    const backgroundChars =
      heroRef.current?.querySelectorAll<HTMLElement>("[data-hero-bg-char]");
    const title =
      heroRef.current?.querySelector<HTMLElement>("[data-hero-title]");
    const bodyText =
      heroRef.current?.querySelectorAll<HTMLElement>("[data-hero-body]");
    const focusTitle =
      heroRef.current?.querySelector<HTMLElement>("[data-focus-title]");

    if (backgroundChars?.length) {
      gsap.set(backgroundChars, { autoAlpha: 0, yPercent: 40 });
    }

    if (title && bodyText?.length && focusTitle) {
      gsap.set([title, ...bodyText, focusTitle], {
        autoAlpha: 0,
      });
    }

    void document.fonts.ready.then(() => {
      if (cancelled || !title || !bodyText) {
        return;
      }

      gsap.set([title, focusTitle].filter(Boolean), {
        autoAlpha: 1,
      });

      if (backgroundChars?.length) {
        backgroundAnimation = gsap.to(backgroundChars, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,visibility,opacity",
        });
      }

      splitText = SplitText.create(title, { type: "chars", mask: "chars" });
      animation = gsap.timeline();
      animation.from(splitText.chars, {
        autoAlpha: 0,
        yPercent: 110,
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.025,
        clearProps: "transform,visibility",
      });
      animation.fromTo(
        bodyText,
        {
          opacity: 0,
          y: 22,
          visibility: "hidden",
        },
        {
          opacity: 1,
          y: 0,
          visibility: "visible",
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.14,
          clearProps: "all",
        },
        "-=0.5"
      );

      if (focusTitle) {
        focusSplit = SplitText.create(focusTitle, {
          type: "chars",
          mask: "chars",
        });

        animation.from(
          focusSplit.chars,
          {
            yPercent: 110,
            autoAlpha: 0,
            duration: 0.5,
            stagger: 0.035,
            ease: "power3.out",
          },
          0.4
        );
      }
    });

    return () => {
      cancelled = true;
      backgroundAnimation?.kill();
      animation?.kill();
      focusSplit?.revert();
      splitText?.revert();

      if (backgroundChars?.length) {
        gsap.set(backgroundChars, { clearProps: "all" });
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={heroRef}
        className="relative mx-auto w-full max-w-[1600px]"
        id="home"
        aria-labelledby="hero-title"
      >
        {/*
          GLOBE LAYER
          Lives OUTSIDE the overflow-hidden grid and is broken out to the full
          viewport width, so `right` is measured from the real right edge of
          the screen instead of the 1600px hero container. This is what stops
          it looking like a cutout and keeps it from breaking on resize.
        */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-screen -translate-x-1/2 overflow-hidden sm:block"
          aria-hidden="true"
        >
          <motion.div
            className="absolute top-[14%] right-[clamp(8px,1.6vw,32px)]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 1.35, ease: "easeOut" }}
          >
            <Globe />
          </motion.div>
        </div>

        <div className="relative isolate grid min-h-[calc(100svh-94px)] grid-cols-1 items-center gap-y-10 overflow-hidden pt-12 pb-10 sm:grid-cols-2 sm:gap-x-8 lg:h-[min(calc(100svh-94px),900px)] lg:min-h-0 lg:grid-cols-[minmax(0,0.82fr)_minmax(320px,1.35fr)_minmax(0,0.9fr)] lg:items-end lg:gap-x-[clamp(16px,2vw,32px)] lg:pt-14 lg:pb-0">
          {/* Spinning text badge (unchanged position) */}
          <motion.div
            className="pointer-events-none absolute top-[22%] left-[1.5%] z-[3] hidden size-[clamp(92px,7vw,118px)] items-center justify-center sm:flex lg:left-[2.5%]"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 1.15, ease: "easeOut" }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 40 40"
              className="absolute inset-[38%] size-[24%] text-[#f4c56b]"
              aria-hidden="true"
            >
              <path
                d="M20 2c1.8 10.7 7.3 16.2 18 18-10.7 1.8-16.2 7.3-18 18-1.8-10.7-7.3-16.2-18-18C12.7 18.2 18.2 12.7 20 2Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full animate-[hero-text-spin_14s_linear_infinite]"
            >
              <defs>
                <path
                  id="hero-spin-path"
                  d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
                />
              </defs>
              <text
                fill="#f1efed"
                fontFamily="var(--font-poppins)"
                fontSize="8.6"
                fontWeight="600"
                letterSpacing="1.65"
              >
                <textPath href="#hero-spin-path" startOffset="0%">
                  . ENGINEERING . CREATIVE . SOLUTIONS  .  24/7 
                </textPath>
              </text>
            </svg>
          </motion.div>

          {/* Giant background word */}
          <div
            className="pointer-events-none absolute top-[4%] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(6rem,min(27vw,34svh),19rem)] leading-[0.8] tracking-[-0.04em] text-red-bright uppercase max-[400px]:text-[clamp(6rem,26vw,7.25rem)]"
            aria-hidden="true"
          >
            {backgroundWord.map((char, index) => (
              <span className="inline-block" data-hero-bg-char key={index}>
                {char}
              </span>
            ))}
          </div>

          {/*
            CURRENT FOCUS
            Anchored to the bottom of the hero with a small padding, so the
            whole block (incl. the button) stays inside one viewport. The
            NOUMAN word scales with viewport height (34svh) so it never
            grows down into this block on short screens.
          */}
          <aside className="relative z-10 order-3 mx-auto flex w-full max-w-[320px] flex-col gap-6 sm:order-3 sm:mx-0 sm:justify-self-start lg:order-1 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-[clamp(1.5rem,5vh,3.5rem)]">
            <p
              data-focus-title
              className="m-0 flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-red-bright uppercase sm:text-xs"
            >
              <span className="text-foreground/45">01 /</span>
              <span>Current focus</span>
              <span
                className="h-px w-10 bg-gradient-to-r from-red-bright/60 to-transparent"
                aria-hidden="true"
              />
            </p>
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.35,
                    delayChildren: 1.2,
                  },
                },
              }}
              className="m-0 grid list-none gap-4 p-0"
            >
              {focusAreas.map((area) => (
                <motion.li
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 1.2, ease: "easeOut" },
                    },
                  }}
                  className="relative border-l border-red-bright/70 pl-3 text-[11px] leading-[1.5] font-medium tracking-[0.1em] text-foreground/75 uppercase transition-[color,padding,border-color] duration-300 ease-out after:absolute after:inset-x-0 after:-bottom-2 after:h-px after:bg-red-bright/15 last:after:hidden hover:border-red-bright hover:pl-4 hover:text-foreground sm:text-xs"
                  key={area}
                >
                  {area}
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 2.5, ease: "easeOut" }}
              href="#contact"
              aria-label="Contact me"
              className="group relative mt-3 inline-flex h-12 w-48 items-center overflow-hidden rounded-full"
            >
              {/* Expanding circle */}
              <span className="absolute left-0 top-0 z-0 h-12 w-12 rounded-full bg-red-bright transition-all duration-500 ease-[cubic-bezier(0.65,0,0.076,1)] group-hover:w-full" />

              {/* Arrow */}
              <span className="absolute left-4 z-10 flex h-4 w-4 items-center justify-center text-white transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.076,1)] group-hover:translate-x-1">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 10H16M10 4L16 10L10 16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              {/* Button text */}
              <span className="absolute left-16 z-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-500 ease-[cubic-bezier(0.65,0,0.076,1)] group-hover:left-12">
                Get in touch
              </span>
            </motion.a>
          </aside>

          {/* Portrait */}
          <motion.div
            className="group overflow-hidden relative order-1 mx-auto h-[min(58svh,560px)] min-h-[360px] w-full max-w-[560px] sm:col-span-2 sm:h-[min(64svh,620px)] sm:min-h-[420px] lg:order-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:h-[min(78svh,calc(100svh-140px),700px)] lg:min-h-[min(560px,calc(100svh-160px))] lg:max-w-[680px]"
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="absolute bottom-[3%] left-1/2 aspect-square w-[min(78%,520px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,22,45,0.28),rgba(201,22,45,0.04)_70%,transparent_100%)]" />
            <Image
              src="/assets/images/nouman-1.png"
              alt="Portrait of Mohammed Nouman"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, (min-width: 640px) 70vw, 100vw"
              className="relative z-[1] object-contain object-[center_bottom] transition-transform duration-700 ease-out group-hover:scale-[1.06] [filter:saturate(0.82)_contrast(1.05)_drop-shadow(0_18px_22px_rgba(0,0,0,0.55))]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[30%] bg-gradient-to-t from-[#080808] via-[#080808] to-transparent" />
          </motion.div>

          {/* Intro text */}
          <div className="relative z-10 order-2 mx-auto w-full max-w-[560px] self-center pb-4 sm:order-2 sm:col-span-1 sm:justify-self-end lg:order-3 lg:col-start-3 lg:row-start-1 lg:self-end lg:pb-[clamp(1rem,3vh,2rem)]">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="m-0 mb-0 font-script text-[clamp(24px,2.5vw,34px)] leading-none text-foreground/70 [text-shadow:0_2px_14px_rgba(8,8,8,0.7)]"
            >
              Hello ! I&apos;m
            </motion.p>
            <h1
              className="m-0 flex flex-col font-display text-[clamp(40px,4.3vw,68px)] leading-[0.95] font-normal tracking-[-0.02em] uppercase max-[1000px]:text-[clamp(42px,6vw,62px)] max-[760px]:text-[clamp(44px,12vw,64px)]"
              id="hero-title"
              data-hero-title
            >
              <span className="whitespace-nowrap text-foreground">
                Mohammed
              </span>
              <span className="whitespace-nowrap text-red-bright">Nouman</span>
            </h1>
            <p
              className="mt-5 mb-0 text-[10px] font-semibold tracking-[0.14em] text-red-bright uppercase sm:text-xs"
              data-hero-body
            >
              IT undergraduate · MJCET
            </p>
            <p
              className="mt-4 mb-0 max-w-[480px] text-[clamp(14px,1.1vw,16px)] leading-[1.75] text-muted"
              data-hero-body
            >
              I enjoy turning ideas into thoughtful digital experiences, with a
              focus on modern web design and development.
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes hero-text-spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* ---------- Globe: stays put, spins on its own axis ---------- */
        .hero-globe {
          --globe-size: clamp(150px, 13vw, 220px);
          width: var(--globe-size);
          height: var(--globe-size);
          perspective: 900px;
        }

        .hero-globe-tilt,
        .hero-globe-spin {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        /* Earth-like axial tilt */
        .hero-globe-tilt {
          transform: rotateZ(-18deg) rotateX(8deg);
        }

        .hero-globe-spin {
          animation: hero-globe-rotate 18s linear infinite;
        }

        .hero-globe-line,
        .hero-globe-outline {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 1.25px solid rgba(255, 30, 53, 0.85);
          box-sizing: border-box;
        }

        /* Silhouette stays flat to the viewer so the edge never disappears */
        .hero-globe-outline {
          border-color: rgba(255, 30, 53, 0.95);
          transform: translateZ(0);
        }

        @keyframes hero-globe-rotate {
          from {
            transform: rotateY(0deg);
          }
          to {
            transform: rotateY(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-globe-spin {
            animation: none;
          }
        }
      `}</style>
    </MotionConfig>
  );
}