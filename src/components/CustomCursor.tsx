
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(cursor, "x", {
      duration: 0.15,
      ease: "power3.out",
    });

    const yTo = gsap.quickTo(cursor, "y", {
      duration: 0.15,
      ease: "power3.out",
    });

    gsap.set(cursor, {
      x: -100,
      y: -100,
      opacity: 0,
    });

    const moveCursor = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);

      gsap.to(cursor, { opacity: 1, duration: 0.12 });

      const target = e.target;
      const hovering =
        target instanceof Element &&
        !!target.closest("a, button, [data-cursor='hover']");

      gsap.to(cursor, {
        width: hovering ? 48 : 24,
        height: hovering ? 48 : 24,
        marginLeft: hovering ? -24 : -12,
        marginTop: hovering ? -24 : -12,
        duration: 0.2,
        ease: "power2.out",
      });
    };

    const hideCursor = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.12 });
    };

    window.addEventListener("mousemove", moveCursor);
    document.documentElement.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 rounded-full"
      style={{
        zIndex: 2147483647,
        width: 24,
        height: 24,
        marginLeft: -12,
        marginTop: -12,
        opacity: 0,
        backgroundColor: "#fff",
        mixBlendMode: "difference",
        willChange: "transform, width, height, opacity",
      }}
    />
  );
}
