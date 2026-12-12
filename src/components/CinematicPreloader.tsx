"use client";

import {
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import localFont from "next/font/local";
import { gsap } from "gsap";

const thornvillePrimary = localFont({
  src: "../../public/fonts/thornville.regular.ttf",
  variable: "--font-thornville-primary",
  display: "block",
  weight: "400",
});

const thornvilleSecondary = localFont({
  src: "../../public/fonts/thornville.regular (1).ttf",
  variable: "--font-thornville-secondary",
  display: "block",
  weight: "400",
});

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const subscribeToReducedMotion = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
};

const getReducedMotion = () =>
  window.matchMedia(reducedMotionQuery).matches;

const getServerReducedMotion = () => false;

type CinematicPreloaderProps = {
  children: ReactNode;
};

export default function CinematicPreloader({
  children,
}: CinematicPreloaderProps) {
  const [revealed, setRevealed] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstSentenceRef = useRef<HTMLParagraphElement>(null);
  const secondSentenceRef = useRef<HTMLParagraphElement>(null);
  const attributionRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const killTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReveal = revealed || reducedMotion;

  useLayoutEffect(() => {
    if (shouldReveal) return;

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
  }, [shouldReveal]);

  useLayoutEffect(() => {
    if (window.matchMedia(reducedMotionQuery).matches) return;

    const overlay = overlayRef.current;
    const firstSentence = firstSentenceRef.current;
    const secondSentence = secondSentenceRef.current;
    const attribution = attributionRef.current;
    const logo = logoRef.current;

    if (!overlay || !firstSentence || !secondSentence || !attribution || !logo) {
      return;
    }

    if (killTimeoutRef.current) {
      clearTimeout(killTimeoutRef.current);
      killTimeoutRef.current = null;
    }

    if (timelineRef.current) {
      timelineRef.current.play();
      return () => {
        timelineRef.current?.pause();
        killTimeoutRef.current = setTimeout(() => {
          timelineRef.current?.kill();
          timelineRef.current = null;
        }, 0);
      };
    }

    const logoRect = logo.getBoundingClientRect();
    const initialLogoWidth = logo.offsetWidth;
    const deltaX =
      window.innerWidth / 2 - (logoRect.left + logoRect.width / 2);
    const deltaY =
      window.innerHeight / 2 - (logoRect.top + logoRect.height / 2);
    const maxScale =
      (Math.hypot(window.innerWidth, window.innerHeight) / initialLogoWidth) *
      3.5;

    gsap.set(overlay, { opacity: 1 });
    gsap.set([firstSentence, secondSentence, attribution], {
      opacity: 0,
      y: 14,
    });
    gsap.set(logo, {
      opacity: 0,
      scale: 0.86,
      xPercent: -50,
      yPercent: -50,
    });

    const timeline = gsap.timeline({
      onComplete: () => setRevealed(true),
    });

    timeline
      .to(firstSentence, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
      })
      .to(
        secondSentence,
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
        },
        "+=1",
      )
      .to(
        attribution,
        {
          opacity: 0.3,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
        },
        "+=1",
      )
      .to(
        logo,
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: "power3.out",
        },
        "+=1",
      )
      .to(
        logo,
        {
          x: deltaX,
          y: deltaY,
          scale: maxScale,
          duration: 1.12,
          ease: "power4.inOut",
        },
        "+=0.32",
      )
      .to(
        overlay,
        {
          opacity: 0,
          duration: 0.16,
          ease: "power2.in",
        },
        "-=0.08",
      );

    timelineRef.current = timeline;

    return () => {
      timeline.pause();
      killTimeoutRef.current = setTimeout(() => {
        timeline.kill();
        timelineRef.current = null;
      }, 0);
    };
  }, []);

  if (shouldReveal) {
    return children;
  }

  return (
    <div
      ref={overlayRef}
      className={`${thornvillePrimary.variable} ${thornvilleSecondary.variable} fixed inset-0 z-[10000] h-[100vh] h-[100dvh] overflow-hidden bg-black text-white`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="absolute inset-0 flex items-center justify-center px-5 sm:px-8">
        <div className="flex w-full max-w-[1100px] flex-col items-center text-center">
          <p
            ref={firstSentenceRef}
            className="m-0 text-[clamp(2.1rem,5vw,5.2rem)] leading-[1.05] font-normal tracking-[-0.035em] text-red-bright"
            style={{
              fontFamily: "var(--font-thornville-primary)",
              opacity: 0,
            }}
          >
            <span className="inline-block align-[-0.13em] text-[1.55em] leading-none">
              &ldquo;
            </span>
            It&apos;s not who you are underneath,
          </p>

          <p
            ref={secondSentenceRef}
            className="m-0 mt-[clamp(14px,2.2vh,26px)] text-[clamp(1.8rem,4.2vw,4.4rem)] leading-[1.05] font-normal tracking-[-0.035em] text-red-bright"
            style={{
              fontFamily: "var(--font-thornville-secondary)",
              opacity: 0,
            }}
          >
            it&apos;s what you do that defines you
            <span className="inline-block align-[-0.13em] text-[1.55em] leading-none">
              &rdquo;
            </span>
          </p>

          <p
            ref={attributionRef}
            className="m-0 mt-[clamp(18px,3.2vh,34px)] text-[clamp(0.75rem,1.2vw,1rem)] italic tracking-[0.08em] text-white"
            style={{ opacity: 0 }}
          >
            The Dark Knight, 2005
          </p>
        </div>
      </div>

      <div
        ref={logoRef}
        className="absolute left-1/2 top-[clamp(64px,18dvh,170px)] w-[clamp(112px,18vw,220px)] -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: 0 }}
      >
        <Image
          src="/images/darkknight.png"
          alt=""
          width={736}
          height={736}
          priority
          draggable={false}
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}
