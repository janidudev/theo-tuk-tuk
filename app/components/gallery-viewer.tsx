"use client";

import { useRef, useState } from "react";
import { Icon } from "./icons";

export function GalleryViewer({
  photos,
  children,
}: {
  photos: readonly (readonly [string, string, string])[];
  children: React.ReactNode[];
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [src, title, alt] = photos[index];
  function move(by: number) {
    setIndex((i) => (i + by + photos.length) % photos.length);
  }
  return (
    <section className="wrap section" id="gallery">
      <div className="eyeline">Theo’s gallery</div>
      <h2>Moments with <em>Theo</em></h2>
      <div className="gallery">
        {photos.map(([photoSrc, name], i) => (
          <button
            type="button"
            className="photo"
            key={photoSrc}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
            aria-label={"Enlarge photo of " + name}
          >
            {children[i]}
            <Icon name="expand" size={20} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Theo’s photo gallery"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          type="button"
          className="circle dismiss"
          aria-label="Close gallery"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" />
        </button>
        <figure>
          <div className="viewer">
            {/* Only request the larger file while the dialog is visible. */}
            <img
              key={src}
              src={src}
              alt={alt}
              loading="lazy"
            />
          </div>
          <figcaption>
            <button
              type="button"
              className="circle"
              aria-label="Previous gallery photo"
              onClick={() => move(-1)}
            >
              <Icon name="arrow" className="reverse" />
            </button>
            <span aria-live="polite">{title}</span>
            <button
              type="button"
              className="circle"
              aria-label="Next gallery photo"
              onClick={() => move(1)}
            >
              <Icon name="arrow" />
            </button>
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
}