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
import { motion, MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { X } from "lucide-react";
import { certifications } from "./certificationData";

type Certification = {
  title: string;
  achievement: string;
  imgSRC: string;
  link: string;
  description: string;
  date: string;
};

const certificationItems = certifications as Certification[];

// The ring is repeated until it has at least this many slots,
// so cards are evenly spaced around the wheel (like the reference).
const MIN_SLOTS = 14;
const repeatCount = Math.max(
  1,
  Math.ceil(MIN_SLOTS / certificationItems.length),
);
const slots = Array.from(
  { length: certificationItems.length * repeatCount },
  (_, index) => ({
    certification: certificationItems[index % certificationItems.length],
    index,
    isClone: index >= certificationItems.length,
  }),
);
const ANGLE_STEP = 360 / slots.length;

export default function Certifications() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [paused, setPaused] = useState(false);
  const [preview, setPreview] = useState<Certification | null>(null);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  /* ---------- Heading animation (unchanged) ---------- */
  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heading.style.visibility = "visible";
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const split = SplitText.create(heading, {
      type: "chars",
      mask: "chars",
    });
    const headingRect = heading.getBoundingClientRect();
    let skipInitialEnter =
      headingRect.top >= 0 && headingRect.top < window.innerHeight;

    gsap.set(heading, { visibility: "visible" });
    gsap.set(split.chars, { autoAlpha: 0, yPercent: 110 });

    let animation: gsap.core.Tween | undefined;
    const animateHeading = () => {
      animation?.kill();
      gsap.set(split.chars, { autoAlpha: 0, yPercent: 110 });
      animation = gsap.to(split.chars, {
        autoAlpha: 1,
        yPercent: 0,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.035,
        clearProps: "transform,visibility,opacity",
      });
    };

    animateHeading();

    const trigger = ScrollTrigger.create({
      trigger: heading,
      start: "top 84%",
      onEnter: () => {
        if (skipInitialEnter) {
          skipInitialEnter = false;
          return;
        }
        animateHeading();
      },
      onEnterBack: animateHeading,
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
      animation?.kill();
      split.revert();
    };
  }, []);

  /* ---------- Lightbox: lock scroll + Esc to close ---------- */
  useEffect(() => {
    if (!preview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreview(null);
        setPaused(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [preview]);

  const closePreview = () => {
    setPreview(null);
    setPaused(false);
  };

  const lightbox =
    mounted && preview
      ? createPortal(
          <div
            className="fixed inset-0 z-[99999] grid place-items-center bg-black/90 p-5"
            role="dialog"
            aria-modal="true"
            aria-label={`${preview.title} certification preview`}
            onClick={closePreview}
          >
            <button
              type="button"
              className="absolute right-5 top-5 grid size-12 place-items-center rounded-full border border-foreground/40 bg-background text-foreground transition-colors hover:border-red-bright hover:text-red-bright"
              aria-label="Close certification preview"
              onClick={(event) => {
                event.stopPropagation();
                closePreview();
              }}
            >
              <X size={28} aria-hidden="true" />
            </button>
            <Image
              src={preview.imgSRC}
              alt={`${preview.title} certification`}
              width={1600}
              height={1200}
              sizes="90vw"
              className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </div>,
          document.body,
        )
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="certifications"
        className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-hidden bg-background py-24"
        aria-labelledby="certifications-heading"
      >
        <motion.div
          className="relative z-10 w-full"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <header>
            <h2
              ref={headingRef}
              id="certifications-heading"
              className="mx-auto mb-8 w-full max-w-[1320px] px-5 text-center font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] font-normal text-red-bright uppercase sm:px-8"
              style={{ visibility: "hidden" }}
            >
              Certifications
            </h2>
          </header>

          {/* Stage -> Ring -> Cards */}
          <div className="certification-stage">
            <div
              className={`certification-ring${paused ? " is-paused" : ""}`}
              aria-label="Rotating certification cards"
            >
              {slots.map(({ certification, index, isClone }) => (
                <div
                  key={`${certification.title}-${index}`}
                  className="certification-slot"
                  style={
                    {
                      "--slot-angle": `${index * ANGLE_STEP}deg`,
                    } as CSSProperties
                  }
                  aria-hidden={isClone || undefined}
                >
                  <button
                    type="button"
                    className="certification-card-shell"
                    tabIndex={isClone ? -1 : 0}
                    onClick={() => {
                      setPaused(true);
                      setPreview(certification);
                    }}
                    aria-label={`Open ${certification.title} certification`}
                  >
                    <span className="certification-card">
                      <Image
                        src={certification.imgSRC}
                        alt={`${certification.title} certification`}
                        fill
                        sizes="(max-width: 640px) 120px, 230px"
                        className="certification-image"
                      />
                      <span
                        className="certification-overlay"
                        aria-hidden="true"
                      >
                        <span>{certification.description}</span>
                        <span>{certification.date}</span>
                      </span>
                    </span>
                    <span className="certification-tooltip" aria-hidden="true">
                      {certification.title} – {certification.achievement}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <style>{`
          /* ---------- Stage: sets all sizes in one place ---------- */
          .certification-stage {
            --card-w: clamp(120px, 16vw, 230px);
            --card-h: calc(var(--card-w) * 1.33);
            --orbit-radius: clamp(420px, 52vw, 800px);
            --orbit-duration: 90s;
            --stage-pad: calc(var(--card-h) / 2 + 56px);

            position: relative;
            width: 100%;
            height: clamp(460px, 46vw, 680px);
            overflow: hidden;
          }

          /* ---------- Ring: the ONLY thing that animates ---------- */
          /* Zero-size box sitting at the centre of the big circle, far below
             the stage. Rotating it sweeps every card along the arc. */
          .certification-ring {
            position: absolute;
            left: 50%;
            top: calc(var(--orbit-radius) + var(--stage-pad));
            width: 0;
            height: 0;
            animation: certification-ring-spin var(--orbit-duration) linear infinite;
            will-change: transform;
          }

          .certification-stage:hover .certification-ring,
          .certification-ring.is-paused {
            animation-play-state: paused;
          }

          @keyframes certification-ring-spin {
            to {
              transform: rotate(-360deg);
            }
          }

          /* ---------- Slot: static position on the circle ---------- */
          /* rotate() turns the slot to its angle, translateY pushes it out to
             the rim. Because it is rotated, the card automatically tilts along
             the arc. */
          .certification-slot {
            position: absolute;
            left: calc(var(--card-w) / -2);
            top: calc(var(--card-h) / -2);
            width: var(--card-w);
            height: var(--card-h);
            transform: rotate(var(--slot-angle))
              translateY(calc(var(--orbit-radius) * -1));
          }

          /* ---------- Card ---------- */
          .certification-card-shell {
            position: relative;
            display: block;
            width: 100%;
            height: 100%;
            padding: 0;
            border: 0;
            background: transparent;
            cursor: pointer;
          }

          .certification-card {
            position: relative;
            display: block;
            width: 100%;
            height: 100%;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 22px;
            background: #121214;
            box-shadow: 0 24px 70px rgba(0, 0, 0, 0.48);
            transition:
              transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.45s ease;
          }

          .certification-image {
            object-fit: cover;
            transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          }

          .certification-overlay {
            position: absolute;
            inset: auto 0 0;
            display: flex;
            flex-direction: column;
            gap: 6px;
            padding: 20px 16px 16px;
            color: #fff;
            font-family: var(--font-poppins);
            font-size: clamp(0.65rem, 1vw, 0.78rem);
            line-height: 1.35;
            text-align: left;
            opacity: 0;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.94), rgba(0, 0, 0, 0));
            transform: translateY(12px);
            transition:
              opacity 0.35s ease,
              transform 0.35s ease;
          }

          .certification-overlay span:last-child {
            color: rgba(255, 255, 255, 0.65);
            font-size: 0.68em;
            text-transform: uppercase;
            letter-spacing: 0.08em;
          }

          .certification-tooltip {
            position: absolute;
            top: -48px;
            left: 50%;
            width: max-content;
            max-width: 240px;
            padding: 8px 12px;
            border: 1px solid rgba(255, 30, 53, 0.45);
            border-radius: 999px;
            background: rgba(8, 8, 9, 0.92);
            color: #fff;
            font-family: var(--font-poppins);
            font-size: 0.72rem;
            line-height: 1;
            opacity: 0;
            pointer-events: none;
            transform: translate(-50%, 8px);
            transition:
              opacity 0.25s ease,
              transform 0.25s ease;
          }

          /* ---------- Hover / focus ---------- */
          .certification-card-shell:hover .certification-card,
          .certification-card-shell:focus-visible .certification-card {
            transform: translateY(-10px) scale(1.04);
            box-shadow: 0 30px 90px rgba(255, 30, 53, 0.22);
          }

          .certification-card-shell:hover .certification-image,
          .certification-card-shell:focus-visible .certification-image {
            transform: scale(1.09);
          }

          .certification-card-shell:hover .certification-overlay,
          .certification-card-shell:focus-visible .certification-overlay {
            opacity: 1;
            transform: translateY(0);
          }

          .certification-card-shell:hover .certification-tooltip,
          .certification-card-shell:focus-visible .certification-tooltip {
            opacity: 1;
            transform: translate(-50%, 0);
          }

          /* ---------- Responsive ---------- */
          @media (max-width: 640px) {
            .certification-stage {
              --orbit-duration: 120s;
              height: 440px;
            }

            .certification-card {
              border-radius: 16px;
            }

            .certification-tooltip {
              top: -42px;
              max-width: 170px;
              font-size: 0.62rem;
            }

            .certification-overlay {
              padding: 14px 10px 10px;
              font-size: 0.58rem;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .certification-ring {
              animation-play-state: paused;
            }

            .certification-card,
            .certification-image,
            .certification-overlay,
            .certification-tooltip {
              transition-duration: 0.01ms;
            }
          }
        `}</style>
      </section>
      {lightbox}
    </MotionConfig>
  );
}