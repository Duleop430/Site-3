"use client";

import { useState } from "react";
import type { GalleryPhoto } from "@/lib/bar-data";

export default function GalleryLightbox({ photos }: { photos: GalleryPhoto[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = () => setOpenIndex(null);
  const showPrev = () =>
    setOpenIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length
    );
  const showNext = () =>
    setOpenIndex((current) => (current === null ? null : (current + 1) % photos.length));

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="glow-card group overflow-hidden rounded-xl border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-violet"
            aria-label={`Voir la photo : ${photo.alt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-square w-full object-cover contrast-[1.1] saturate-[0.9] transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[openIndex].alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fermer la galerie"
            className="absolute right-4 top-4 text-3xl leading-none text-mist/80 hover:text-neon-violet"
          >
            &times;
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Photo précédente"
            className="absolute left-4 text-3xl text-mist/80 hover:text-neon-violet sm:left-8"
          >
            &#8249;
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[openIndex].src}
            alt={photos[openIndex].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain contrast-[1.1] saturate-[0.9] shadow-[0_0_60px_rgba(179,145,255,0.15)]"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Photo suivante"
            className="absolute right-4 text-3xl text-mist/80 hover:text-neon-violet sm:right-8"
          >
            &#8250;
          </button>
        </div>
      )}
    </>
  );
}
