"use client";
// Full-screen view of a dashboard photo, uncropped (portrait or landscape), with prev/next, arrow keys and swipe.
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./icons";

const nameOf = (src: string) => decodeURI(src.split("/").pop() ?? "").replace(/\.webp$/i, "");

export function PhotoViewer({ items, index, onIndex, onClose }: {
  items: string[]; index: number | null; onIndex: (i: number) => void; onClose: () => void;
}) {
  const touch = useRef<number | null>(null);
  const open = index !== null && index >= 0 && index < items.length;
  const n = items.length;
  const step = (d: number) => { if (open && n > 1) onIndex((index + d + n) % n); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey, true);
    return () => { window.removeEventListener("keydown", onKey, true); document.body.style.overflow = overflow; };
  });

  if (!open) return null;
  const src = items[index];
  return createPortal(
    <div className="db-gp-view db-pv" role="dialog" aria-modal="true" aria-label="Photo"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}>
      <div className="db-gp-view-top">
        <span><b>{nameOf(src)}</b>{n > 1 && <small>{index + 1} of {n}</small>}</span>
        <button type="button" className="db-gp-view-x" onClick={onClose} aria-label="Close"><Icon name="close" size={20} /></button>
      </div>
      <div className="db-gp-view-stage" onClick={onClose}>
        <img src={src} alt="" onClick={(e) => e.stopPropagation()} />
        {n > 1 && <>
          <button type="button" className="db-gp-view-nav prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo"><Icon name="left" size={22} /></button>
          <button type="button" className="db-gp-view-nav next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo"><Icon name="right" size={22} /></button>
        </>}
      </div>
    </div>,
    document.body,
  );
}
