"use client";

import {
  FormEvent,
  KeyboardEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { motion } from "framer-motion";

type TerminalEntry = {
  command: string;
  output: string[];
};

const skillCategories = [
  {
    name: "Frontend",
    items: "React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    name: "Backend",
    items: "Node.js, Express, MongoDB, REST APIs",
  },
  {
    name: "Animation & Design",
    items: "GSAP, Framer Motion, Canvas, UI/UX",
  },
  {
    name: "DevOps & Tools",
    items: "Git, GitHub, Docker, Linux",
  },
  {
    name: "Others",
    items: "AI, LLMs, System Design, Problem Solving",
  },
] as const;

const initialHistory: TerminalEntry[] = [
  {
    command: "skills --list",
    output: skillCategories.flatMap(({ name, items }) => [
      `> ${name}`,
      `  ${items}`,
    ]),
  },
];

const commandOutput = (command: string): string[] => {
  const normalized = command.trim().toLowerCase();

  if (normalized === "help") {
    return [
      "Available commands:",
      "  skills --list  list all skill categories",
      "  frontend       show frontend skills",
      "  backend        show backend skills",
      "  animation      show animation and design skills",
      "  devops         show DevOps and tools",
      "  others         show other skills",
      "  ls             list skill categories",
      "  clear          clear terminal output",
    ];
  }

  if (normalized === "skills --list" || normalized === "ls") {
    return skillCategories.flatMap(({ name, items }) => [
      `> ${name}`,
      `  ${items}`,
    ]);
  }

  if (normalized === "clear") {
    return [];
  }

  const category = skillCategories.find(({ name }) =>
    normalized === name.toLowerCase().replace(/[^a-z]/g, ""),
  );

  if (category) {
    return [`> ${category.name}`, `  ${category.items}`];
  }

  if (normalized === "frontend") {
    return [" > Frontend", "  React, Next.js, TypeScript, Tailwind CSS"];
  }

  if (normalized === "backend") {
    return [" > Backend", "  Node.js, Express, MongoDB, REST APIs"];
  }

  if (normalized === "animation") {
    return [" > Animation & Design", "  GSAP, Framer Motion, Canvas, UI/UX"];
  }

  if (normalized === "devops") {
    return [" > DevOps & Tools", "  Git, GitHub, Docker, Linux"];
  }

  if (normalized === "others") {
    return [
      " > Others",
      "  AI, LLMs, System Design, Problem Solving",
    ];
  }

  return [
    `Command not found: ${command}`,
    "Type 'help' to see available commands.",
  ];
};

export default function Skills() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [history, setHistory] = useState<TerminalEntry[]>(initialHistory);
  const [command, setCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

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

  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entered = command.trim();
    if (!entered) return;

    if (entered.toLowerCase() === "clear") {
      setHistory([]);
    } else {
      setHistory((current) => [
        ...current,
        { command: entered, output: commandOutput(entered) },
      ]);
    }

    setCommandHistory((current) => [...current, entered]);
    setHistoryIndex(-1);
    setCommand("");
  };

  const navigateHistory = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

    event.preventDefault();
    const nextIndex =
      event.key === "ArrowUp"
        ? Math.min(historyIndex + 1, commandHistory.length - 1)
        : Math.max(historyIndex - 1, -1);

    setHistoryIndex(nextIndex);
    setCommand(
      nextIndex === -1 ? "" : commandHistory[commandHistory.length - 1 - nextIndex],
    );
  };

  return (
    <section
      id="skills"
      className="relative left-1/2 isolate w-screen -translate-x-1/2 overflow-hidden bg-background px-5 py-24 sm:px-8 lg:px-0"
      aria-labelledby="skills-heading"
    >
      <div className="relative mx-auto grid min-h-[620px] w-full max-w-[1320px] grid-cols-1 items-center gap-14 lg:grid-cols-[45%_55%] lg:gap-0">
        <div className="relative z-10 lg:pr-[clamp(32px,4vw,64px)]">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(46vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-bright/25 opacity-70"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle at center, transparent 0, transparent 34px, rgba(255,30,53,.18) 35px, transparent 36px), repeating-linear-gradient(90deg, transparent 0, transparent 39px, rgba(255,30,53,.12) 40px, transparent 41px)",
              boxShadow:
                "inset 0 0 70px rgba(255,30,53,.08), 0 0 50px rgba(255,30,53,.06)",
            }}
            aria-hidden="true"
          />

          <header>
            <h2
              ref={headingRef}
              id="skills-heading"
              className="m-0 font-display text-[clamp(3.25rem,7vw,8rem)] leading-[0.9] font-normal text-red-bright uppercase"
              style={{ visibility: "hidden" }}
            >
              <span className="block">My</span>
              <span className="block">Technical</span>
              <span className="block">Arsenal</span>
            </h2>
          </header>
        </div>

        <motion.div
          className="relative z-10 min-w-0 lg:pl-[clamp(32px,4vw,64px)]"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="overflow-hidden rounded-xl border border-foreground/25 bg-[#08090a]/95 shadow-[0_24px_80px_-35px_rgba(255,30,53,.42)]"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex h-11 items-center border-b border-foreground/15 px-4">
            <div className="flex gap-2" aria-hidden="true">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="ml-auto font-mono text-xs text-foreground/50">
              nouman@portfolio:~
            </span>
            </div>

            <div
              className="h-[390px] overflow-y-auto p-5 font-mono text-sm leading-6 text-foreground/80 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:p-6"
              role="log"
              aria-live="polite"
              aria-label="Interactive skills terminal"
            >
            {history.map((entry, entryIndex) => (
              <div className="mb-4" key={`${entry.command}-${entryIndex}`}>
                <p className="m-0">
                  <span className="text-red-bright">›</span>{" "}
                  <span className="text-foreground">{entry.command}</span>
                </p>
                {entry.output.map((line, lineIndex) => (
                  <p
                    className={`m-0 whitespace-pre-wrap ${
                      line.trimStart().startsWith("> ")
                        ? "text-red-bright"
                        : "text-foreground/65"
                    }`}
                    key={`${line}-${lineIndex}`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}

            <form className="flex items-center" onSubmit={runCommand}>
              <label className="mr-2 text-red-bright" htmlFor="skills-command">
                ›
              </label>
              <input
                ref={inputRef}
                id="skills-command"
                className="min-w-0 flex-1 border-0 bg-transparent p-0 text-foreground outline-none caret-red-bright"
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                onKeyDown={navigateHistory}
                autoComplete="off"
                spellCheck={false}
                aria-label="Enter a terminal command"
              />
            </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
