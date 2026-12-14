"use client";
// "Choose from library": pick photos already in public/images/portrait and public/images/landscape.
import { createContext, useContext, useEffect, useState } from "react";
import type { Library } from "@/lib/library";
import { Icon } from "./icons";
import { PhotoViewer } from "./PhotoViewer";

export const LibraryContext = createContext<Library>({ portrait: [], landscape: [] });
export const useLibrary = () => useContext(LibraryContext);
export function LibraryProvider({ value, children }: { value: Library; children: React.ReactNode }) {
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

type Folder = keyof Library;
const nameOf = (src: string) => decodeURI(src.split("/").pop() ?? "").replace(/\.webp$/i, "");

export function LibraryPicker({ open, onClose, onPick, multiple, prefer = "portrait", current, onUpload }: {
  open: boolean; onClose: () => void; onPick: (srcs: string[]) => void; multiple?: boolean; prefer?: Folder; current?: string;
  onUpload?: () => void; // shows an "Upload from device" button
}) {
  const lib = useLibrary();
  const [folder, setFolder] = useState<Folder>(prefer);
  const [picked, setPicked] = useState<string[]>([]);
  const [view, setView] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setFolder(prefer);
    setPicked([]);
    setView(null);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, prefer, onClose]);

  if (!open) return null;
  const items = lib[folder];
  const choose = (src: string) => {
    if (!multiple) { onPick([src]); onClose(); return; }
    setPicked((p) => (p.includes(src) ? p.filter((x) => x !== src) : [...p, src]));
  };

  return (
    <div className="db-lib-wrap" onClick={onClose}>
      <div className="db-lib" role="dialog" aria-modal="true" aria-label="Photo library" onClick={(e) => e.stopPropagation()}>
        <div className="db-lib-head">
          <strong>Photo library</strong>
          <div className="db-lib-tabs" role="tablist">
            {(["portrait", "landscape"] as const).map((f) => (
              <button key={f} type="button" role="tab" aria-selected={folder === f} className={folder === f ? "on" : ""} onClick={() => setFolder(f)}>
                {f === "portrait" ? "Portrait" : "Landscape"} <em>{lib[f].length}</em>
              </button>
            ))}
          </div>
          <span className="db-lib-actions">
            {onUpload && <button type="button" className="db-btn" onClick={() => { onClose(); onUpload(); }}>Upload from device</button>}
            <button type="button" className="db-btn db-btn-ghost" onClick={onClose}>Close</button>
          </span>
        </div>
        {items.length === 0 ? (
          <p className="db-hint">No photos found in <code>public/images/{folder}</code>. Add photos there, run <code>pnpm images:webp public/images/{folder}</code>, then reload this page.</p>
        ) : (
          <div className="db-lib-grid">
            {items.map((src, i) => {
              const n = picked.indexOf(src);
              return (
                <div key={src} className={`db-lib-cell ${folder === "landscape" ? "is-land" : ""}`}>
                  <button type="button" className={`db-lib-item ${n >= 0 ? "on" : ""} ${src === current ? "cur" : ""}`} onClick={() => choose(src)} title={nameOf(src)}>
                    <img src={src} alt={nameOf(src)} loading="lazy" decoding="async" />
                    <span>{nameOf(src)}</span>
                    {n >= 0 && <b>{n + 1}</b>}
                  </button>
                  <button type="button" className="db-lib-view" onClick={() => setView(i)} aria-label={`View ${nameOf(src)} full size`} title="View full photo"><Icon name="eye" size={15} /></button>
                </div>
              );
            })}
          </div>
        )}
        <PhotoViewer items={items} index={view} onIndex={setView} onClose={() => setView(null)} />
        {multiple && (
          <div className="db-lib-foot">
            <span>{picked.length} selected</span>
            <button type="button" className="db-btn" disabled={!picked.length} onClick={() => { onPick(picked); onClose(); }}>Add {picked.length || ""} photo{picked.length === 1 ? "" : "s"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
