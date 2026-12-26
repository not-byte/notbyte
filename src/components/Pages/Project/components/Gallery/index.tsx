"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { ResponsiveImage } from "@/components/shared/ResponsiveImage";
import { useRef, useState } from "react";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import { textFor } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import styles from "./gallery.module.css";

const control =
  "grid size-11 place-items-center hover:bg-white/10 hover:text-coral focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-coral";

type Picture = { src: string; alt: string };

export function Gallery({ gallery }: { gallery: Picture[] }) {
  return <ProjectImages images={gallery} />;
}

export function ArchiveLink({ src, alt, label }: Picture & { label: string }) {
  return <ProjectImages images={[{ src, alt }]} archiveLabel={label} />;
}

function ProjectImages({ images, archiveLabel }: { images: Picture[]; archiveLabel?: string }) {
  const lang = useLocale();
  const hydrated = useHydrated();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [current, setCurrent] = useState(0);
  if (!images.length) return null;

  const mosaic = images.length === 4;
  const multiple = images.length > 1;

  function open(button: HTMLButtonElement, index: number) {
    opener.current = button;
    setCurrent(index);
    dialog.current?.showModal();
  }

  function change(step: number) {
    setCurrent((index) => (index + step + images.length) % images.length);
  }

  return (
    <>
      {archiveLabel ? (
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 text-left text-sm font-medium underline decoration-royal underline-offset-4 outline-offset-2 hover:decoration-coral"
          disabled={!hydrated}
          aria-haspopup="dialog"
          onClick={(event) => open(event.currentTarget, 0)}
        >
          {archiveLabel}
          <Maximize2 size={15} strokeWidth={1.6} aria-hidden="true" />
        </button>
      ) : (
        <div className={mosaic ? styles.mosaic : "grid grid-cols-2 gap-3 md:grid-cols-4"}>
          {images.map(({ src, alt }, index) => (
            <button
              type="button"
              key={src}
              disabled={!hydrated}
              aria-haspopup="dialog"
              onClick={(event) => open(event.currentTarget, index)}
              className={`group relative w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-royal dark:focus-visible:outline-coral ${mosaic ? "" : "aspect-[4/3]"}`}
            >
              <span className="sr-only">{textFor(lang, "Powiększ", "Enlarge", "Vergrößern")} </span>
              <ResponsiveImage
                src={src}
                alt={alt}
                sizes={index === 0
                  ? "(min-width: 1500px) 576px, (min-width: 768px) 40vw, calc(90vw - 28px)"
                  : "(min-width: 1500px) 350px, (min-width: 768px) 24vw, calc(46vw - 18px)"}
              />
              <GlitchSweep surface="project" />
              <span className="absolute right-2 top-2 grid size-8 place-items-center bg-night/80 text-white [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">
                <Maximize2 size={15} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label={archiveLabel ? textFor(lang, "Zrzut ekranu", "Screenshot", "Bildschirmfoto") : textFor(lang, "Galeria projektu", "Project gallery", "Projektgalerie")}
        className={`${styles.lightbox} m-auto w-[94vw] max-w-6xl bg-night p-0 text-white backdrop:bg-night-900/85 backdrop:backdrop-blur-sm`}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (!multiple || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          change(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className="flex items-center justify-end gap-1">
          {multiple && (
            <>
              <div className="mr-auto px-4 text-sm tabular-nums" aria-hidden="true">
                {current + 1} <span className="mx-1 text-coral">/</span> {images.length}
              </div>
              <button
                type="button"
                className={control}
                aria-label={textFor(lang, "Poprzednie zdjęcie", "Previous photo", "Vorheriges Foto")}
                onClick={() => change(-1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={control}
                aria-label={textFor(lang, "Następne zdjęcie", "Next photo", "Nächstes Foto")}
                onClick={() => change(1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
          <button
            type="button"
            className={control}
            aria-label={archiveLabel ? textFor(lang, "Zamknij podgląd", "Close preview", "Vorschau schließen") : textFor(lang, "Zamknij galerię", "Close gallery", "Galerie schließen")}
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="relative min-h-0 bg-night-900/50">
          <Image
            key={images[current].src}
            src={images[current].src}
            alt={images[current].alt}
            fill
            sizes="(min-width: 1226px) 1152px, 94vw"
            className="object-contain"
          />
        </div>
        <p role="status" aria-atomic="true" className="px-4 py-3 text-sm leading-5 text-white/85">
          {multiple && (
            <span className="sr-only">
              {textFor(lang, "Zdjęcie", "Photo", "Foto")} {current + 1} {textFor(lang, "z", "of", "von")} {images.length}.{" "}
            </span>
          )}
          {images[current].alt}
        </p>
      </dialog>
    </>
  );
}
