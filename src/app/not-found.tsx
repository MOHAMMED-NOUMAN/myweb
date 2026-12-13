"use client";

import {
  motion,
  useAnimationControls,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Stalinist_One } from "next/font/google";
import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";

const stalinistOne = Stalinist_One({
  variable: "--font-stalinist-one",
  subsets: ["latin"],
  weight: "400",
});

type FilterValues = {
  scale: number;
  frequencyX: number;
  frequencyY: number;
  shiftX: number;
  shiftY: number;
};

const REST_FILTER: FilterValues = {
  scale: 0,
  frequencyX: 0.006,
  frequencyY: 0.014,
  shiftX: 0,
  shiftY: 0,
};

// Tweak these to make the lens effect stronger / softer
const BASE_SCALE = 70;
const EXTRA_SCALE = 90;
const NOISE_SHIFT = 120;

// ---- Entrance animation config ----
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeDown: Variants = {
  hidden: { opacity: 0, y: -14 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: EASE },
  }),
};

const digitsContainer: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.6, staggerChildren: 0.16 } },
};

const digit: Variants = {
  hidden: { opacity: 0, y: "35%" },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const wordsContainer: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 1.5, staggerChildren: 0.07 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const DIGITS = ["4", "0", "4"];
const TAGLINE =
  "I am vengeance. I am the night. I am... unable to find this page.".split(
    " ",
  );

export default function NotFound() {
  const reduceMotion = useReducedMotion();
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const offsetRef = useRef<SVGFEOffsetElement>(null);
  const frameRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const currentFilterRef = useRef<FilterValues>({ ...REST_FILTER });
  const targetFilterRef = useRef<FilterValues>({ ...REST_FILTER });

  const batmanControls = useAnimationControls();
  const floatingRef = useRef(false);

  // Batman fades in, then floats once all entrance animations are done
  useEffect(() => {
    if (reduceMotion) return;
    batmanControls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: 0.3, ease: EASE },
    });
  }, [batmanControls, reduceMotion]);

  const startFloating = () => {
    if (reduceMotion || floatingRef.current) return;
    floatingRef.current = true;
    batmanControls.start({
      y: [0, -14, 0],
      transition: {
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity,
      },
    });
  };

  const applyFilterValues = (values: FilterValues) => {
    displacementRef.current?.setAttribute(
      "scale",
      values.scale.toFixed(2),
    );
    turbulenceRef.current?.setAttribute(
      "baseFrequency",
      `${values.frequencyX.toFixed(5)} ${values.frequencyY.toFixed(5)}`,
    );
    offsetRef.current?.setAttribute("dx", values.shiftX.toFixed(2));
    offsetRef.current?.setAttribute("dy", values.shiftY.toFixed(2));
  };

  const startFilterAnimation = () => {
    if (frameRef.current !== null) return;

    const animate = () => {
      const current = currentFilterRef.current;
      const target = targetFilterRef.current;
      const easing = 0.12;

      current.scale += (target.scale - current.scale) * easing;
      current.frequencyX +=
        (target.frequencyX - current.frequencyX) * easing;
      current.frequencyY +=
        (target.frequencyY - current.frequencyY) * easing;
      current.shiftX += (target.shiftX - current.shiftX) * easing;
      current.shiftY += (target.shiftY - current.shiftY) * easing;

      applyFilterValues(current);

      const isSettled =
        Math.abs(target.scale - current.scale) < 0.05 &&
        Math.abs(target.frequencyX - current.frequencyX) < 0.00005 &&
        Math.abs(target.frequencyY - current.frequencyY) < 0.00005 &&
        Math.abs(target.shiftX - current.shiftX) < 0.05 &&
        Math.abs(target.shiftY - current.shiftY) < 0.05;

      if (isSettled) {
        applyFilterValues(target);
        currentFilterRef.current = { ...target };
        frameRef.current = null;
        return;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    },
    [],
  );

  const handlePointerEnter = (
    event: ReactPointerEvent<HTMLSpanElement>,
  ) => {
    if (
      reduceMotion ||
      (event.pointerType !== "mouse" &&
        event.pointerType !== "pen")
    )
      return;

    activeRef.current = true;
    targetFilterRef.current = {
      ...targetFilterRef.current,
      scale: BASE_SCALE,
    };
    startFilterAnimation();
  };

  const handlePointerMove = (
    event: ReactPointerEvent<HTMLSpanElement>,
  ) => {
    if (
      !activeRef.current ||
      reduceMotion ||
      (event.pointerType !== "mouse" &&
        event.pointerType !== "pen")
    )
      return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = Math.max(
      -1,
      Math.min(
        1,
        (event.clientX - (bounds.left + bounds.width / 2)) /
          (bounds.width / 2),
      ),
    );
    const offsetY = Math.max(
      -1,
      Math.min(
        1,
        (event.clientY - (bounds.top + bounds.height / 2)) /
          (bounds.height / 2),
      ),
    );

    const distance = Math.min(1, Math.hypot(offsetX, offsetY));

    targetFilterRef.current = {
      scale: BASE_SCALE + distance * EXTRA_SCALE,
      frequencyX: 0.006 + Math.abs(offsetX) * 0.003,
      frequencyY: 0.014 + Math.abs(offsetY) * 0.008,
      shiftX: offsetX * NOISE_SHIFT,
      shiftY: offsetY * NOISE_SHIFT,
    };
    startFilterAnimation();
  };

  const handlePointerLeave = () => {
    activeRef.current = false;
    targetFilterRef.current = { ...REST_FILTER };

    if (reduceMotion) {
      currentFilterRef.current = { ...REST_FILTER };
      applyFilterValues(REST_FILTER);
      return;
    }

    startFilterAnimation();
  };

  const initial = reduceMotion ? false : "hidden";

  return (
    <main
      className={`${stalinistOne.variable} relative min-h-svh w-full overflow-hidden bg-[#e11c23] text-[#050505]`}
      aria-labelledby="not-found-title"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0"
      >
        <defs>
          <filter
            id="liquid-lens"
            x="-35%"
            y="-35%"
            width="170%"
            height="170%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.006 0.014"
              numOctaves={2}
              seed={4}
              result="rawNoise"
            />
            <feOffset
              ref={offsetRef}
              in="rawNoise"
              dx={0}
              dy={0}
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur
              in="displaced"
              stdDeviation={0.12}
              result="soft"
            />
          </filter>
        </defs>
      </svg>

      {/* Header: stacked on desktop, side by side on mobile */}
      <header className="absolute inset-x-0 top-0 z-10 flex items-start px-[clamp(20px,5vw,72px)] pt-[clamp(20px,3vw,38px)]">
        <div className="flex flex-col items-start max-[640px]:w-full max-[640px]:flex-row max-[640px]:items-center max-[640px]:justify-between">
          <motion.div
            variants={fadeDown}
            custom={0.1}
            initial={initial}
            animate="show"
          >
            <Link
              href="/"
              aria-label="Mohammed Nouman, home"
              className="inline-flex h-[38px] w-[38px] items-center justify-center border border-[#050505]/70 font-display text-[15px] leading-none tracking-[-0.06em] text-[#050505] no-underline max-[760px]:h-[34px] max-[760px]:w-[34px]"
            >
              MN
            </Link>
          </motion.div>

          <motion.div
            className="mt-[clamp(12px,1.5vw,18px)] max-[640px]:mt-0"
            variants={fadeDown}
            custom={0.25}
            initial={initial}
            animate="show"
          >
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center justify-center border-[3px] border-[#050505] bg-[#050505] px-[22px] font-display text-[clamp(0.82rem,1.2vw,1rem)] leading-none tracking-[0.08em] text-[#ed1c24] no-underline transition-[background-color,color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:bg-transparent hover:text-[#050505] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#050505] max-[640px]:min-h-[40px] max-[640px]:px-[18px]"
            >
              HOME
            </Link>
          </motion.div>
        </div>
      </header>

      <div className="grid min-h-svh w-full place-items-start px-[clamp(20px,5vw,72px)] pt-[clamp(72px,7vh,100px)] max-[640px]:pt-[clamp(104px,15vh,140px)]">
        <div className="flex w-full max-w-[1320px] flex-col items-center justify-center justify-self-center text-center">
          {/* mix-blend-multiply lives on the animated wrapper so the blend survives the opacity/transform */}
          <motion.div
            className="mb-[clamp(10px,1.4vw,22px)] w-[clamp(74px,8vw,116px)] mix-blend-multiply max-[640px]:mb-3 max-[640px]:w-[clamp(64px,22vw,88px)]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={batmanControls}
          >
            <Image
              src="/assets/images/batman(2).png"
              alt=""
              width={840}
              height={859}
              priority
              aria-hidden="true"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <span
            className="block select-none"
            onPointerEnter={handlePointerEnter}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerCancel={handlePointerLeave}
          >
            <motion.h1
              id="not-found-title"
              aria-label="404"
              variants={digitsContainer}
              initial={initial}
              animate="show"
              className="m-0 [filter:url(#liquid-lens)] font-[family-name:var(--font-stalinist-one)] text-[clamp(6.5rem,24vw,27rem)] leading-[0.78] font-normal tracking-[-0.045em] text-[#050505] max-[640px]:text-[clamp(4.5rem,25vw,13rem)] max-[640px]:leading-[0.82]"
            >
              {DIGITS.map((char, index) => (
                <motion.span
                  key={index}
                  aria-hidden="true"
                  variants={digit}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </span>

          <motion.p
            variants={wordsContainer}
            initial={initial}
            animate="show"
            onAnimationComplete={startFloating}
            className="mt-[clamp(20px,3vw,34px)] max-w-[760px] font-display text-[clamp(0.95rem,1.5vw,1.25rem)] leading-[1.45] font-normal tracking-[0.015em] max-[640px]:mt-[22px] max-[640px]:max-w-[300px] max-[640px]:text-[0.95rem]"
          >
            {TAGLINE.map((text, index) => (
              <span key={index}>
                <motion.span variants={word} className="inline-block">
                  {text}
                </motion.span>
                {index < TAGLINE.length - 1 ? " " : null}
              </span>
            ))}
          </motion.p>
        </div>
      </div>
    </main>
  );
}