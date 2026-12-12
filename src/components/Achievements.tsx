"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { motion } from "framer-motion";
import AccordionGallery from "./AccordionGallery";

const achievements = [
    {
    image: "/assets/images/envisage24.jpg",
    label: "Envisage 2024 | 2nd Place",
  },
  {
    image: "/assets/images/envisage25.jpg",
    label: "Envisage 2025 | 2nd Place",
  },
  {
    image: "/assets/images/hackrev.jpg",
    label: "ACES Hack Revolution 2025 | 1st Place",
  },
  {
    image: "/assets/images/hackforge.jpg",
    label: "HackForge 2025 | 1st Place",
  },
  {
    image: "/assets/images/datanyx25.jpg",
    label: "DataNyx 2025 | 2nd Place",
  },
  {
    image: "/assets/images/datanyx26.jpg",
    label: "DataNyx 2026 | 2nd Place",
  },
  
];

export default function Achievements() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    if (!heading) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heading.style.visibility = "visible";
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

    let animation: gsap.core.Tween | undefined;

    const trigger = ScrollTrigger.create({
      trigger: heading,
      start: "top 84%",
      once: true,
      onEnter: () => {
        animation = gsap.to(split.chars, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.035,
          clearProps: "transform,visibility,opacity",
        });
      },
    });

    return () => {
      trigger.kill();
      animation?.kill();
      split.revert();
    };
  }, []);

  return (
    <section
      id="awards"
      className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-hidden bg-background px-6 py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <header>
          <h2
            ref={headingRef}
            className="mb-12 text-center font-display text-[clamp(3rem,6vw,6rem)] leading-[0.9] font-normal text-red-bright uppercase"
            style={{ visibility: "hidden" }}
          >
            Achievements
          </h2>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <AccordionGallery
            items={achievements}
            defaultIndex={0}
            trigger="hover"
            accentColor="#ff1e35"
            overlayColor="#080000"
            textColor="#ffffff"
            grayscale
            showLabels
            height={460}
            gap={10}
            radius={12}
            duration={0.6}
          />
        </motion.div>
      </div>
    </section>
  );
}