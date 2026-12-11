"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectMedia } from "../content/projects";

type ProjectGalleryProps = {
  title: string;
  slides: readonly ProjectMedia[];
  leadWith?: ProjectMedia["kind"];
};

export default function ProjectGallery({ title, slides, leadWith }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (slides.length === 0) return null;

  const orderedSlides = leadWith
    ? [...slides].sort((a, b) => Number(b.kind === leadWith) - Number(a.kind === leadWith))
    : slides;
  const index = activeIndex % slides.length;
  const slide = orderedSlides[index];

  function moveSlide(direction: number) {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <figure className="project-gallery" aria-label={`${title} work samples`}>
      <div className="gallery-stage" key={index}>
        {slide.kind === "image" ? (
          <Image src={slide.src} alt={slide.alt} width={slide.width} height={slide.height} />
        ) : (
          <video
            src={slide.src}
            poster={slide.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={slide.label}
          >
            {slide.captions && (
              <track
                kind="captions"
                src={slide.captions.src}
                srcLang={slide.captions.language}
                label={slide.captions.label}
              />
            )}
            Your browser does not support embedded video.
          </video>
        )}
      </div>

      {leadWith && orderedSlides.length > 1 && (
        <ul className="gallery-previews" aria-label={`${title} media`}>
          {orderedSlides.map((entry, entryIndex) => {
            const preview = entry.kind === "image" ? entry.src : entry.poster;
            const label = entry.kind === "image" ? (entry.caption ?? entry.alt) : entry.label;

            return (
              <li key={entry.src}>
                <button type="button" aria-pressed={entryIndex === index} onClick={() => setActiveIndex(entryIndex)}>
                  <span className="gallery-preview" aria-hidden="true">
                    {preview && <Image src={preview} alt="" width={160} height={90} />}
                    {entry.kind === "video" && <span className="gallery-play" />}
                  </span>
                  <span className="gallery-preview-label">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {!leadWith && slides.length > 1 && (
        <div className="gallery-controls">
          <button type="button" onClick={() => moveSlide(-1)}>Previous</button>
          <p role="status">Slide {index + 1} of {slides.length}</p>
          <button type="button" onClick={() => moveSlide(1)}>Next</button>
        </div>
      )}

      {(slide.caption || (leadWith && slide.kind === "image")) && (
        <figcaption>
          {slide.caption && <span>{slide.caption}</span>}
          {leadWith && slide.kind === "image" && <a href={slide.src}>View full-size screenshot</a>}
        </figcaption>
      )}
    </figure>
  );
}
