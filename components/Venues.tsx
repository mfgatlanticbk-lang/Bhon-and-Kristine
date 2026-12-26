"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import qrcode from "qrcode-generator";
import { useWedding, usePhotoSlot } from "./WeddingProvider";
import T from "./T";
import Timeline from "./Timeline";
import Photo from "./Photo";
import SectionDeco from "./SectionDeco";

const SLIDE_MS = 5000;

/** Crisp SVG QR code (one path, burgundy on white). */
export function QR({ value, label }: { value: string; label: string }) {
  const { d, size } = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let path = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
    return { d: path, size: n };
  }, [value]);
  return (
    <svg className="venue-qr" viewBox={`-2 -2 ${size + 4} ${size + 4}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#fff" />
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/** Photo slideshow: soft crossfade with a gentle zoom, every 5 seconds. */
export function VenueSlides({ images, alt, delay }: { images: string[]; alt: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [[idx, prev], setPair] = useState<[number, number | null]>([0, null]);
  const [visible, setVisible] = useState(false);
  const n = images.length;
  const next = () => setPair(([i]) => [(i + 1) % n, i]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => { next(); id = setInterval(next, SLIDE_MS); }, delay);
    return () => { clearTimeout(t); clearInterval(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, n, delay]);

  return (
    <div ref={ref} className="venue-photo" onClick={() => n > 1 && next()}>
      {images.map((src, i) => (
        // Resized, modern-format copies (the originals are up to 1.7 MB PNGs) fetched up front, so every
        // slide is already in memory when the crossfade reaches it. Uploaded/remote photos pass through untouched.
        <Image key={src + i} src={src} alt={i === 0 ? alt : ""} fill sizes="(min-width: 820px) 470px, 100vw" quality={78}
          loading="eager" fetchPriority={i === 0 ? "auto" : "low"} unoptimized={!src.startsWith("/")}
          className={i === idx ? "on" : i === prev ? "prev" : ""} />
      ))}
    </div>
  );
}

type VenueInfo = ReturnType<typeof useWedding>["reception"] & { credit?: string; creditUrl?: string };

function Venue({ v, i }: { v: VenueInfo; i: number }) {
  const slot = usePhotoSlot(v.image);
  const images = v.images?.length ? v.images : [slot.d ?? slot.m].filter(Boolean) as string[];
  return (
    <article className={`venue reveal d${i + 1}`}>
      {images.length > 0 && (
        <div className="venue-media">
          <VenueSlides images={images} alt={v.name} delay={SLIDE_MS} />
          {v.credit && v.images?.length > 0 && (
            <a className="spot-credit" href={v.creditUrl || undefined} target="_blank" rel="noopener noreferrer">Photo: {v.credit}</a>
          )}
        </div>
      )}
      <div className="venue-body">
        <div className="venue-top">
          <span className="venue-label">{v.label}</span>
          <span className="venue-time">{v.time}</span>
        </div>
        <h3 className="venue-name">{v.name}</h3>
        {v.address && <p className="venue-addr">{v.address}</p>}

        {v.mapUrl && (
          <div className="venue-map">
            <QR value={v.mapUrl} label={`QR code: directions to ${v.name}`} />
            <div className="venue-map-text">
              <p className="venue-scan">Scan the code or</p>
              <a className="venue-btn" href={v.mapUrl} target="_blank" rel="noopener noreferrer">
                <span>Get Directions</span>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <p className="venue-via">opens in Google Maps</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Venues() {
  const wedding = useWedding();
  const { ceremony, reception } = wedding;
  // same place for both: one card, "Ceremony & Reception", with the photos of both (no repeats)
  const same = !!ceremony.name.trim() && ceremony.name.trim() === reception.name.trim();
  const venues: VenueInfo[] = same
    ? [{ ...ceremony, label: `${ceremony.label} & ${reception.label}`, images: [...new Set([...(ceremony.images ?? []), ...(reception.images ?? [])])] }]
    : [ceremony, reception];

  return (
    <section id="details" className="section sec-ivory grain has-deco">
      <SectionDeco spots={["tl", "br", "mr", "ml"]} />
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow"><T k="venues.eyebrow" /></p>
          <h2 className="title"><T k="venues.title" /></h2>
          <div className="rule" />
        </header>

        <div className={`venues ${venues.length === 1 ? "venues-one" : ""}`}>
          {venues.map((v, i) => <Venue key={v.label} v={v} i={i} />)}
        </div>

        {wedding.schedule.length > 0 && (
          <div className="schedule">
            <Photo name="schedule" alt="" className="schedule-photo" />
            <header className="sec-head">
              <p className="eyebrow"><T k="schedule.eyebrow" /></p>
            </header>
            <Timeline items={wedding.schedule} />
          </div>
        )}
      </div>
    </section>
  );
}
