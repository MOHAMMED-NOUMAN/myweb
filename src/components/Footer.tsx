"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-nouman-3320a7279/" },
  { label: "Instagram", href: "https://www.instagram.com/noumxn_05/" },
  { label: "GitHub", href: "https://github.com/MOHAMMED-NOUMAN/" },
  { label: "Pinterest", href: "https://in.pinterest.com/mohammednouman063/" },
  { label: "Discord", href: "https://discord.com/users/731194034034573372" },
] as const;

// Column order/spans are set per heading so the layout works on mobile,
// tablet and desktop without any column overlapping its neighbour.
const footerColumns = [
  { heading: "Location", className: "order-1 xl:order-1" },
  { heading: "Social", className: "order-2 xl:order-3" },
  { heading: "Contact", className: "order-3 col-span-2 xl:order-2 xl:col-span-1" },
] as const;

/**
 * Renders text as per-character spans in plain React.
 * GSAP only animates these spans (it never rewrites the DOM), which avoids the
 * "removeChild ... not a child of this node" crash that SplitText causes when
 * React re-renders / unmounts the elements it has modified.
 */
function SplitChars({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi}>
            <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-bottom whitespace-nowrap">
              {word.split("").map((char, ci) => (
                <span
                  key={ci}
                  data-char
                  className="inline-block"
                  style={{ visibility: "hidden" }}
                >
                  {char}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = 2026;

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const reveals = footer.querySelectorAll<HTMLElement>(
      "[data-footer-reveal]",
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      footer
        .querySelectorAll<HTMLElement>("[data-char]")
        .forEach((char) => {
          char.style.visibility = "visible";
        });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    reveals.forEach((element) => {
      const chars = element.querySelectorAll<HTMLElement>("[data-char]");
      gsap.set(chars, { autoAlpha: 0, yPercent: 110 });

      triggers.push(
        ScrollTrigger.create({
          trigger: element,
          start: "top 95%",
          once: true,
          onEnter: () => {
            tweens.push(
              gsap.to(chars, {
                autoAlpha: 1,
                yPercent: 0,
                duration: 0.65,
                ease: "power3.out",
                stagger: 0.035,
                clearProps: "transform,visibility,opacity",
              }),
            );
          },
        }),
      );
    });

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      tweens.forEach((tween) => tween.kill());
      gsap.set(footer.querySelectorAll("[data-char]"), { clearProps: "all" });
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative left-1/2 w-[100vw] max-w-none -translate-x-1/2 overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 pb-0 pt-[clamp(2rem,9svh,6rem)] sm:px-8 xl:px-0">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          {/* Left: headline + CTA */}
          <div className="min-w-0">
            <h2
              data-footer-reveal
              className="m-0 font-sans text-[clamp(1.5rem,7.4vw,3rem)] leading-[1] font-semibold tracking-[-0.045em] sm:text-[clamp(2rem,min(5vw,8svh),4.5rem)] sm:leading-[0.97]"
            >
              <span className="block whitespace-nowrap">
                <SplitChars text="Have a cool idea?" />
              </span>
              <span className="block whitespace-nowrap">
                <SplitChars text="Let's collaborate." />
              </span>
            </h2>
            <a
              href="mailto:mohammednouman063@gmail.com"
              className="group mt-5 inline-flex items-center gap-3 text-sm font-medium tracking-[0.12em] text-foreground/75 uppercase transition-colors hover:text-red-bright sm:mt-[clamp(1.25rem,4svh,2.25rem)]"
            >
              <span>Get in touch</span>
              <span className="grid size-8 place-items-center rounded-full bg-red-bright text-background transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>

          {/* Right: info columns */}
          <div className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-6 xl:grid-cols-[auto_auto_auto] xl:justify-between">
            {footerColumns.map(({ heading, className }) => (
              <div key={heading} className={`min-w-0 ${className}`}>
                <h3
                  data-footer-reveal
                  className="mb-3 font-sans text-sm font-semibold text-foreground sm:mb-4"
                >
                  <SplitChars text={heading} />
                </h3>

                {heading === "Location" && (
                  <p className="m-0 text-xs leading-6 text-foreground/60">
                    Hyderabad, Telangana
                    <br />
                    India
                  </p>
                )}

                {heading === "Contact" && (
                  <div className="flex flex-col gap-2 text-xs text-foreground/60">
                    <a
                      className="w-fit transition-colors hover:text-red-bright"
                      href="tel:+917794921273"
                    >
                      +91 77949 21273
                    </a>
                    <a
                      className="w-fit break-words transition-colors hover:text-red-bright"
                      href="mailto:mohammednouman063@gmail.com"
                    >
                      mohammednouman063@gmail.com
                    </a>
                  </div>
                )}

                {heading === "Social" && (
                  <div className="flex flex-col gap-2">
                    {socialLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex w-fit items-center gap-2 text-xs text-foreground/60 transition-colors hover:text-red-bright"
                      >
                        <span className="relative h-px w-5 shrink-0">
                          <span className="absolute inset-y-0 left-0 w-3 bg-red-bright transition-[width] duration-300 group-hover:w-5" />
                        </span>
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-[clamp(1.5rem,6svh,4rem)] flex flex-col gap-3 border-t border-foreground/15 py-4 text-xs text-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <span>© {currentYear} Mohammed Nouman</span>
          <span className="flex items-center gap-3">
            Made by
            <span className="relative size-9 overflow-hidden rounded-full border border-foreground/35 bg-foreground">
              <Image
                src="/assets/images/nouman-1.png"
                alt="Mohammed Nouman"
                fill
                sizes="36px"
                className="object-cover object-[center_72%]"
              />
            </span>
            <span className="font-script text-xl text-foreground">
              Mohammed Nouman
            </span>
          </span>
        </div>

        {/* Big NOUMAN word – scales with viewport height so the whole footer
            always fits in a single screen */}
        <div className="relative -mx-5 mt-2 overflow-hidden sm:-mx-8 xl:-mx-[calc((100vw-1320px)/2)]">
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-full bg-gradient-to-t from-red-bright/80 via-red-bright/20 to-transparent"
            aria-hidden="true"
          />
          <div
            data-footer-reveal
            className="relative z-0 text-center font-display text-[clamp(4rem,min(18vw,22svh),16rem)] leading-[0.72] font-normal text-white uppercase"
          >
            <SplitChars text="NOUMAN" />
          </div>
        </div>
      </div>
    </footer>
  );
}