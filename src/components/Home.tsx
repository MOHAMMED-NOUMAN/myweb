"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useLayoutEffect, useRef } from "react";

const stats = [
  {
    value: "6",
    target: 6,
    suffix: "",
    label: "Hackathon Wins",
    detail: "HackRev 2025, HackForge 2025, Datanyx '25 and '26",
  },
  {
    value: "5",
    target: 5,
    suffix: "",
    label: "Technical Chapters",
    detail: "Worked across 5 technical chapters on campus",
  },
  {
    value: "3+",
    target: 3,
    suffix: "+",
    label: "Years of Experience",
    detail: "Frontend design and other creative visuals",
  },
  {
    value: "2+",
    target: 2,
    suffix: "+",
    label: "Internship Projects",
    detail: "Completed successfully",
  },
];

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(SplitText, ScrollTrigger);

    let splitText: SplitText | undefined;
    let context: gsap.Context | undefined;
    let cancelled = false;

    void document.fonts.ready.then(() => {
      const section = aboutRef.current;
      const title = section?.querySelector<HTMLElement>("[data-about-title]");
      const description = section?.querySelector<HTMLElement>(
        "[data-about-description]",
      );
      const counters = section?.querySelectorAll<HTMLElement>("[data-count]");

      if (cancelled || !section || !title || !description || !counters) {
        return;
      }

      context = gsap.context(() => {
        splitText = SplitText.create(title, {
          type: "chars",
          mask: "chars",
        });

        gsap.from(splitText.chars, {
          autoAlpha: 0,
          yPercent: 110,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.035,
          clearProps: "transform,visibility",
          scrollTrigger: {
            trigger: title,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(description.querySelectorAll("p"), {
          autoAlpha: 0,
          y: 24,
          duration: 0.75,
          ease: "power2.out",
          stagger: 0.14,
          clearProps: "transform,visibility",
          scrollTrigger: {
            trigger: description,
            start: "top 82%",
            once: true,
          },
        });

        counters.forEach((element) => {
          const target = Number(element.dataset.countTarget);
          const suffix = element.dataset.countSuffix ?? "";
          const counter = { value: 0 };

          element.textContent = `0${suffix}`;
          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            snap: { value: 1 },
            onUpdate: () => {
              element.textContent = `${Math.round(counter.value)}${suffix}`;
            },
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });
      }, section);

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      context?.revert();
      splitText?.revert();
    };
  }, []);

  return (
    <section
      ref={aboutRef}
      className="mx-auto flex min-h-[calc(100svh-94px)] w-full max-w-[1600px] flex-col bg-background px-5 pb-6 text-foreground md:px-0"
      aria-labelledby="about-title"
    >
      

      <div className="mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-y-12 py-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-x-[clamp(32px,5vw,80px)] md:py-[clamp(28px,5vh,60px)]">
        <div>
          
          <h1
  className="m-0 flex flex-col gap-2 font-display text-[clamp(4rem,8vw,7.5rem)] leading-[0.84] font-normal tracking-[-0.05em] text-red-bright uppercase max-[420px]:text-[clamp(3.25rem,13vw,4rem)]"
  id="about-title"
  data-about-title
>
  <span>About me</span>
  <span>Section</span>
</h1>

          <a
            className="group relative mt-12 grid h-28 w-28 place-items-center self-start rounded-full text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-bright"
            href="/assets/My%20CV.pdf"
            download="My CV.pdf"
            aria-label="Download resume PDF"
          >
            <svg
              className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none"
              viewBox="0 0 160 160"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="resume-text-circle"
                  d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
                />
              </defs>
              <text className="fill-muted font-sans text-[8px] font-medium tracking-[0.2em]">
                <textPath href="#resume-text-circle" startOffset="0%">
                  DOWNLOAD RESUME • DOWNLOAD RESUME • DOWNLOAD RESUME •
                </textPath>
              </text>
            </svg>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-red-bright text-background transition-transform duration-300 group-hover:scale-110">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>

        <div
          className="grid max-w-[480px] gap-4 text-[clamp(14px,1.4vw,18px)] leading-[1.65] font-medium tracking-[0.015em] text-muted uppercase md:max-w-[420px] md:translate-y-8 md:justify-self-end"
          data-about-description
        >
          <p className="m-0">
            Hi, I’m Mohammed Nouman, an IT undergraduate at <a href="https://mjcollege.ac.in" target="_blank" rel="noopener noreferrer" className="text-red-bright  hover:no-underline">Muffakham Jah College of Engineering and Technology</a> passionate
            about software development, AI, and building impactful solutions.
          </p>
          <p className="m-0">
            A{" "}
            <a
              href="#awards"
              className="text-red-bright no-underline hover:no-underline"
            >
              6X Hackathon Winner
            </a>
            , with achievements at HackRev 2025, HackForge 2025, and Datanyx
            ’25 and ’26. I bring leadership and organizational experience
            through active involvement in technical chapters and student-led
            initiatives.
          </p>
          <p className="m-0">
            Currently exploring Full Stack Development, DevOps, and AI while
            continuously learning and building.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-line">
        <dl className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-x-8 gap-y-7 pt-6 pb-6 sm:grid-cols-2 sm:gap-y-8 md:pt-7 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              className="grid grid-cols-[auto_1fr] items-start gap-x-3"
              key={stat.label}
            >
              <dt className="col-start-2 row-start-1 pt-1 text-[10px] font-medium tracking-[0.12em] text-muted uppercase sm:text-xs">
                {stat.label}
              </dt>
              <dd
                className="col-start-1 row-span-2 row-start-1 m-0 font-display text-[clamp(3.5rem,5.5vw,5.25rem)] leading-[0.82] text-red-bright"
                data-count
                data-count-target={stat.target}
                data-count-suffix={stat.suffix}
              >
                {stat.value}
              </dd>
              <dd className="col-start-2 row-start-2 m-0 max-w-[220px] text-[11px] leading-[1.5] text-muted sm:text-xs">
                {stat.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
