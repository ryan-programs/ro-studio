"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Lightbox } from "./Lightbox";

const columns: Record<number, string> = {
  1: "columns-1 md:w-2/3",
  2: "columns-1 sm:columns-2",
};

/** A project's photographs in natural proportions; each one opens the lightbox. */
export function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState<number | null>(null);
  const layout = columns[project.images.length] ?? "columns-1 sm:columns-2 lg:columns-3";

  return (
    <>
      <ul className={`${layout} gap-4 md:gap-6`} data-gallery={project.slug}>
        {project.images.map((photo, i) => (
          <li key={i} className="mb-4 break-inside-avoid md:mb-6">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in text-left"
              aria-label={`Open photo ${i + 1} of ${project.images.length}: ${photo.alt}`}
              data-index={i}
              data-alt={photo.alt}
            >
              <PhotoFrame
                photo={photo}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                zoomOnHover
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox title={project.title} photos={project.images} index={index} onIndexChange={setIndex} />
    </>
  );
}
