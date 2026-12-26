"use client";
import { useWedding } from "./WeddingProvider";
import T from "./T";
import Monogram from "./Monogram";
import SectionDeco from "./SectionDeco";

/** "With Grateful Hearts": a framed card with the monogram, the couple's full names, a flourish and the message. */
export default function Invitation() {
  const wedding = useWedding();
  return (
    <section id="invitation" className="invite center has-deco">
      <SectionDeco spots={["tr", "bl"]} frame={false} />
      <div className="invite-card narrow reveal">
        <span className="invite-mono" aria-hidden><Monogram /></span>
        <p className="eyebrow"><T k="invitation.eyebrow" /></p>
        <p className="invite-names">{wedding.groomFull} <span className="amp">&amp;</span> {wedding.brideFull}</p>
        <span className="invite-orn" aria-hidden>
          <svg viewBox="0 0 160 14" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinecap="round">
            <path d="M8 7 H64 M96 7 H152" />
            <path d="M80 2.5 L84.5 7 L80 11.5 L75.5 7 Z" fill="currentColor" fillOpacity=".25" />
            <path d="M73 7 q -5 -5 -10 -2.5 q 4 3.5 10 2.5 Z M87 7 q 5 -5 10 -2.5 q -4 3.5 -10 2.5 Z" fill="currentColor" fillOpacity=".2" />
          </svg>
        </span>
        <p className="invite-text">{wedding.invitation}</p>
      </div>
    </section>
  );
}
