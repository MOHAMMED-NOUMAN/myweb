
"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { memo, useLayoutEffect, useRef, useState } from "react";

type Project = {
  title: string;
  year: number;
  url: string;
  src: string;
  description: string;
  role: string[];
};

const projects: Project[] = [
  {
    title: "FlowCare",
    year: 2025,
    url: "https://flow-care.vercel.app/",
    src: "/assets/images/Flowcare.png",
    description:
      "A menstrual health platform that educates young girls through period tracking, an AI-powered chatbot, community discussions, expert consultations, and symptom analysis.",
    role: ["UI/UX", "Ideation", "Chatbot Integration"],
  },
  {
    title: "The Cheat School",
    year: 2025,
    url: "https://thecheatschool.in/",
    src: "/assets/images/The cheat school.png",
    description:
      "A 90-day career accelerator helping students and freshers build practical skills through hands-on projects, industry tools, soft skills training, and internship opportunities.",
    role: ["Sanity CMS", "UI", "Blog Automation", "Domain Management"],
  },
  {
    title: "IEEE CIS MJCET",
    year: 2025,
    url: "https://www.ieeecismjcet.in/",
    src: "/assets/images/IEEE CIS.png",
    description:
      "The official IEEE Computational Intelligence Society student chapter at MJCET, promoting innovation in AI, machine learning, and intelligent systems through technical initiatives and collaborative projects.",
    role: [
      "Domain Management",
      "UI/UX",
      "Sanity CMS",
      "Contact Page Backend",
    ],
  },
  {
    title: "Peso",
    year: 2025,
    url: "https://github.com/ArfanCodes/Peso",
    src: "/assets/images/peso.png",
    description:
      "An AI-powered personal finance app featuring real-time risk scoring, smart spending insights, gamified money habits, and an interactive AI mascot coach.",
    role: ["UI/UX", "Backend", "Database", "Machine Learning"],
  },
  {
    title: "Emiratiyo Investments",
    year: 2026,
    url: "https://emiratiyo.vercel.app/",
    src: "/assets/images/emiratiyo.png",
    description:
      "An internship project focused on real estate market intelligence, data visualization, analytics, and an interactive web experience.",
    role: [
      "Data Visualization",
      "Data Analysis",
      "UI/UX",
      "Sanity CMS Integration",
      "Domain Management",
    ],
  },
  {
    title: "PlayIQ",
    year: 2026,
    url: "https://github.com/meer3305/datanyx",
    src: "/assets/images/PLAYIQ.png",
    description:
      "An interactive sports simulation platform that helps learners understand cricket, football, and kabaddi tactics through customizable scenarios, strategic experimentation, outcome analysis, and progress tracking.",
    role: [
      "GSAP",
      "Three.js",
      "Konva.js",
      "D3.js",
      "3D Simulation",
      "RAG Pipelines",
      "AI Chatbot",
    ],
  },
];

function ProjectPreview({ project }: { project: Project }) {
  const frameClassName =
    "group relative block h-full w-full overflow-hidden border border-foreground/10 bg-[#101010] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-bright";

  const image = (
    <Image
      alt={`${project.title} website preview`}
      className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      fill
      sizes="(min-width: 1024px) 60vw, 100vw"
      src={project.src}
    />
  );

  return (
    <div className="relative h-full w-full  ">
      {project.url ? (
        <a
          aria-label={`Open ${project.title} in a new tab`}
          className={frameClassName}
          href={project.url}
          rel="noreferrer"
          target="_blank"
        >
          {image}
          <span className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-foreground/30 bg-background/70 text-foreground transition-colors group-hover:border-red-bright group-hover:bg-red-bright group-hover:text-background">
            ↗
          </span>
        </a>
      ) : (
        <div
          aria-label={`${project.title} preview; destination link not provided`}
          className={`${frameClassName} cursor-not-allowed`}
        >
          {image}
          <span className="absolute right-4 top-4 z-10 border border-foreground/20 bg-background/80 px-3 py-2 text-[9px] tracking-[0.12em] text-muted uppercase">
            Link coming soon
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="grid min-w-0 grid-cols-1 gap-4 border-t border-foreground/15 pt-4 sm:grid-cols-[minmax(0,0.55fr)_minmax(0,1.2fr)_minmax(0,1.7fr)] sm:gap-5"
    >
      <div className="min-w-0">
        <p className="m-0 text-[10px] tracking-[0.12em] text-muted uppercase">
          Year
        </p>
        <p className="mt-1 mb-0 text-sm text-foreground">
          {project.year}
        </p>
      </div>

      <div className="min-w-0">
        <p className="m-0 text-[10px] tracking-[0.12em] text-muted uppercase">
          Role
        </p>
        <ul className="mt-1 mb-0 flex list-none flex-wrap gap-x-2 gap-y-1 p-0 text-xs leading-relaxed text-foreground/80">
          {project.role.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="min-w-0">
        <p className="m-0 text-[10px] tracking-[0.12em] text-muted uppercase">
          Project
        </p>
        <p className="mt-1 mb-0 break-words text-xs leading-relaxed text-foreground/80">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

function AnimatedProjectTitle({
  title,
  className,
}: {
  title: string;
  className: string;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const titleElement = titleRef.current;

    if (
      !titleElement ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(SplitText);

    const split = SplitText.create(titleElement, {
      type: "chars",
      mask: "chars",
    });

    const animation = gsap.from(split.chars, {
      autoAlpha: 0,
      yPercent: 110,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.025,
      clearProps: "transform,visibility",
    });

    return () => {
      animation.kill();
      split.revert();
    };
  }, [title]);

  return (
    <h3 ref={titleRef} className={className}>
      {title}
    </h3>
  );
}

const AnimatedProjectsHeading = memo(function AnimatedProjectsHeading() {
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
    <h2
      ref={headingRef}
      className="mt-2 mb-0 font-display text-[clamp(3rem,6vw,6rem)] leading-[0.9] font-normal text-red-bright uppercase"
      id="projects-heading"
      style={{ visibility: "hidden" }}
    >
      Projects
    </h2>
  );
});

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToProject = (index: number) => {
    if (index < 0 || index >= projects.length || index === activeIndex) {
      return;
    }

    setActiveIndex(index);
  };

  const activeProject = projects[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Projects"
        className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-background text-foreground"
        id="projects"
      >
        <div
          className="relative isolate min-h-[calc(100svh-80px)] w-full overflow-hidden border-y border-foreground/10 px-5 pt-14 pb-12 sm:px-8 lg:h-svh lg:min-h-[640px] lg:px-0 lg:pt-0 lg:pb-0"
        >
          {/* Background */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_30%,rgba(145,32,20,0.34),transparent_44%),radial-gradient(ellipse_at_12%_82%,rgba(105,20,20,0.2),transparent_36%)]"
            aria-hidden="true"
          />

          {/* Projects Heading */}
          <div className="relative z-20 mx-auto mb-7 w-full max-w-[900px] lg:absolute lg:top-[6%] lg:left-[4%] lg:mx-0 lg:mb-0 lg:w-auto">
            <p className="m-0 text-[10px] font-semibold tracking-[0.2em] text-red-bright uppercase">
              Selected work
            </p>
            <AnimatedProjectsHeading />
          </div>

          {/* Mobile Project Tabs */}
          <nav
            aria-label="Select a project"
            className="relative z-20 mx-auto mb-7 flex w-full max-w-[900px] gap-2 overflow-x-auto border-b border-foreground/15 pb-4 lg:hidden"
          >
            {projects.map((project, index) => (
              <button
                aria-current={activeIndex === index ? "step" : undefined}
                aria-label={`Show project ${String(index + 1).padStart(2, "0")}: ${project.title}`}
                className={`min-h-10 min-w-10 border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-bright ${
                  activeIndex === index
                    ? "border-red-bright bg-red-bright text-background"
                    : "border-foreground/20 text-foreground/70 hover:border-red-bright hover:text-red-bright"
                }`}
                key={project.title}
                onClick={() => goToProject(index)}
                type="button"
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </nav>

          {/* Desktop Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="absolute top-1/2 right-[3.5%] z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
          >
            {projects.map((project, index) => (
              <button
                aria-current={activeIndex === index ? "step" : undefined}
                aria-label={`Show project ${String(index + 1).padStart(2, "0")}: ${project.title}`}
                className={`grid h-9 w-10 place-items-center border text-[10px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-bright ${
                  activeIndex === index
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/20 text-foreground/55 hover:border-red-bright hover:text-red-bright"
                }`}
                key={project.title}
                onClick={() => goToProject(index)}
                type="button"
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </nav>

          {/* Active Project */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.title}
              aria-label={`${activeProject.title}, ${activeProject.year}`}
              className="relative mx-auto w-full max-w-[900px] lg:absolute lg:inset-0 lg:max-w-none"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Project Preview */}
              <div className="relative aspect-[1.2/1] w-full shadow-[0_35px_100px_rgba(0,0,0,0.5)] sm:aspect-[16/10] lg:absolute lg:top-[clamp(14rem,24vh,17rem)] lg:left-1/2 lg:h-[min(36svh,360px)] lg:w-[min(58vw,900px)] lg:-translate-x-1/2 lg:aspect-auto">
                <ProjectPreview project={activeProject} />
              </div>

              {/* Bottom Information Row */}
              <div className="relative mt-7 grid items-end gap-8 lg:absolute lg:inset-x-[3.5%] lg:bottom-[4%] lg:mt-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">

                {/* Project Number and Title */}
                <div className="min-w-0">
                  <div className="mb-2 flex items-end gap-3">
                    <span className="font-display text-[clamp(3rem,6.2vw,6rem)] leading-[0.78] text-foreground/40">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </span>

                    <span className="mb-1 text-[10px] tracking-[0.12em] text-muted">
                      / {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <AnimatedProjectTitle
                    className="m-0 max-w-full font-display text-[clamp(2.5rem,5.4vw,5.8rem)] leading-[0.88] font-normal tracking-[-0.025em] text-foreground uppercase"
                    title={activeProject.title}
                  />
                </div>

                {/* Project Metadata */}
                <div className="min-w-0">
                  <ProjectDetails project={activeProject} />
                </div>

              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
