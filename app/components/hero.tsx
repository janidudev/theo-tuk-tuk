"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const SLIDE_MS = 5500;

const slides = [
  [
    "temple-mist",
    "The Temple of the Sacred Tooth Relic overlooking Kandy Lake in golden morning mist",
    1672,
    941,
    "temple-mist-portrait",
    true,
  ],
  [
    "hill-road",
    "A red tuk-tuk rounding a bend in Sri Lanka’s tea country",
    1672,
    941,
    "hill-road-portrait",
    false,
  ],
  [
    "lake-dusk",
    "Sunset behind the white cloud wall around Kandy Lake",
    1350,
    900,
    null,
    false,
  ],
  [
    "tea-estate",
    "Morning light through the trees above Kandy’s tea estates",
    1350,
    900,
    null,
    false,
  ],
] as const;

function Scene({ index, onReady }: { index: number; onReady?: () => void }) {
  const [key, alt, width, height, portrait] = slides[index];
  const readyRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete && img.naturalWidth > 0 && onReady) onReady();
    },
    [onReady],
  );
  return (
    <picture className={`scene ${key}`}>
      {portrait && (
        <source
          media="(max-width: 720px), (max-aspect-ratio: 9/10)"
          srcSet={`/images/kandy/${portrait}.webp`}
        />
      )}
      <img
        ref={readyRef}
        src={`/images/kandy/${key}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading="eager"
        fetchPriority="high"
        onLoad={onReady}
      />
    </picture>
  );
}

export function Hero({
  children,
  review,
}: {
  children: ReactNode;
  review: ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const [target, setTarget] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const light = slides[current][5];

  const move = useCallback((by: number) => {
    setTarget((previous) => (previous + by + slides.length) % slides.length);
  }, []);

  const handleReady = useCallback(() => {
    setCurrent(target);
  }, [target]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setTarget((previous) => (previous + 1) % slides.length);
      }
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [current]);

  return (
    <section
      className={light ? "hero hero-light" : "hero"}
      aria-label="Explore Kandy"
      onTouchStart={(e) => {
        const first = e.touches[0];
        touch.current =
          e.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 56 && Math.abs(dx) > 2 * Math.abs(dy))
          move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div
        className="scenery"
        onError={() => {
          setTarget(current);
        }}
      >
        <Scene key={current} index={current} />
        {target !== current && (
          <Scene key={target} index={target} onReady={handleReady} />
        )}
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">{children}</div>
        <div className="hero-bottom">
          {review}
          <div className="slides" role="group" aria-label="Kandy photographs">
            <span aria-live="polite" className="sr">
              {slides[current][1]}
            </span>
            <div className="progress">
              <span className="slide-num" aria-hidden="true">
                0{current + 1}
              </span>
              <div className="slide-bars" role="tablist" aria-label="Hero scenes">
                {slides.map(([key], i) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={i === current}
                    aria-label={`View scene ${i + 1} of ${slides.length}`}
                    className={
                      i === current
                        ? "slide-bar active"
                        : i < current
                          ? "slide-bar passed"
                          : "slide-bar"
                    }
                    onClick={() => setTarget(i)}
                  >
                    <i key={i === current ? `run-${current}` : `idle-${i}`} />
                  </button>
                ))}
              </div>
              <span className="total" aria-hidden="true">
                0{slides.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}