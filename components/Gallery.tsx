"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/content";
import { Arrow, Plate } from "./ui";

/** A home's photos in stepped plates. Each opens full screen in a native <dialog>, with arrow-key paging. */
export function Gallery({ title, photos }: { title: string; photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onClose = () => opener.current?.focus();
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  });

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
    dialog.current?.showModal();
  };

  const photo = photos[index];

  return (
    <>
      <ul className="gallery">
        {photos.map((ph, i) => (
          <li key={ph.src.src} className={ph.src.height > ph.src.width ? "is-tall" : undefined}>
            <button type="button" className="gallery-item" data-cursor="View" onClick={(e) => open(i, e.currentTarget)}>
              <Plate photo={ph} sizes="(max-width: 640px) 50vw, 25vw" />
              <span className="sr-only">
                Open photo {i + 1} of {total} full screen
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label={`${title} photos`}>
        <div className="lightbox-bar">
          <p>
            {title}: photo {index + 1} of {total}
          </p>
          <button className="sheet-close" type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            <span />
            <span />
          </button>
        </div>
        <div className="lightbox-figure">
          <Image key={photo.src.src} src={photo.src} alt={photo.alt} fill sizes="100vw" placeholder="blur" />
        </div>
        <div className="lightbox-foot">
          <p>{photo.alt}</p>
          <div className="lightbox-nav">
            <button className="text-link" type="button" onClick={() => go(-1)}>
              <Arrow back />
              Previous
            </button>
            <button className="text-link" type="button" onClick={() => go(1)}>
              Next
              <Arrow />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
