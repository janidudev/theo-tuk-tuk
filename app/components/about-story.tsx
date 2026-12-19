"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function AboutStory({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<"idle" | "ready" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("shown");
      return;
    }
    setPhase("ready");
    let raf1 = 0;
    let raf2 = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          raf1 = requestAnimationFrame(() => {
            raf2 = requestAnimationFrame(() => setPhase("shown"));
          });
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      io.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`wrap section split guide about-story${phase === "ready" ? " is-ready" : ""}${phase === "shown" ? " is-shown" : ""}`}
    >
      {children}
    </section>
  );
}