"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useWedding } from "./WeddingProvider";
import T from "./T";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";
import SectionDeco from "./SectionDeco";

// photos never shown in "Our Story in Frames", even if they are in the gallery list
const HIDDEN = new Set([
  "/images/portrait/couples (4).webp",
  "/images/portrait/couples (15).webp",
  "/images/portrait/couples (60).webp",
]);
const isHidden = (src: string) => {
  try { return HIDDEN.has(decodeURI(src.split(/[?#]/)[0])); } catch { return HIDDEN.has(src); }
};

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const wedding = useWedding();
  const srcs = useMemo(() => wedding.photos.gallery.filter((s) => !isHidden(s)), [wedding.photos.gallery]);
  const toast = useToast();
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + srcs.length) % srcs.length)), [srcs.length]);

  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  return (
    <section id="gallery" className="section sec-ivory has-deco">
      <SectionDeco spots={["tl", "br"]} />
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow"><T k="gallery.eyebrow" /></p>
          <h2 className="title"><T k="gallery.title" /></h2>
          <div className="rule" />
        </header>
        {wedding.hashtag && (
          <div className="gal-tag reveal">
            <p className="gal-tag-hint">Help us capture! Please share your photos and videos with us using our official hashtag</p>
            <p className="gal-tag-name">
              {wedding.hashtag}
              <button type="button" className="gal-tag-copy" aria-label="Copy hashtag" title="Copy hashtag"
                onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <IconCopy />
              </button>
            </p>
          </div>
        )}
        <div className="gallery-grid">
          {srcs.map((src, i) => (
            <button key={src} className="g-item reveal" onClick={() => setIdx(i)} aria-label={`Open photo ${i + 1}`}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <img src={srcs[idx]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <div className="lb-count">{idx + 1} / {srcs.length}</div>
        </div>
      )}
      {toast.node}
    </section>
  );
}
