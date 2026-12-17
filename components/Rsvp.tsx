"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useWedding } from "./WeddingProvider";
import { findInvite, type RsvpMode } from "@/lib/wedding";
import type { FoundGuest } from "@/lib/guestList";
import Photo from "./Photo";
import Monogram from "./Monogram";
import { IconArrow } from "./Icons";
import { GuestFinder, GuestTicket, PaxPicker, initials } from "./RsvpFinder";
import { useVisualViewport } from "./useVisualViewport";

type Status = "idle" | "sending" | "done" | "error";
const MAX_MSG = 500;

/** Other sections can open the form with: window.dispatchEvent(new Event("open-rsvp")) */
export const openRsvp = () => window.dispatchEvent(new Event("open-rsvp"));

export default function Rsvp() {
  const wedding = useWedding();
  const { deadline, message, maxGuests } = wedding.rsvp;
  const mode: RsvpMode = wedding.rsvp.mode === "search" ? "search" : "input";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const end = Date.parse(`${deadline} 23:59:59`);
    if (!Number.isNaN(end)) setDaysLeft(Math.max(-1, Math.floor((end - Date.now()) / 86400000)));
    const onOpen = () => setOpen(true);
    window.addEventListener("open-rsvp", onOpen);
    return () => window.removeEventListener("open-rsvp", onOpen);
  }, [deadline]);

  return (
    <section id="rsvp" className="rsvp">
      <div className="bg-photo kenburns"><Photo name="rsvp" alt="" /></div>
      <div className="shade" />
      <div className="rsvp-panel reveal">
        <Monogram />
        <p className="rsvp-script">Will you join us?</p>
        <h2 className="rsvp-title">RSVP</h2>
        <div className="rsvp-deadline">
          <span>Kindly reply by</span>
          <strong>{deadline}</strong>
          {daysLeft !== null && daysLeft >= 0 && <small>{daysLeft === 0 ? "Today is the last day" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left to respond`}</small>}
        </div>
        <p className="rsvp-text">{message}</p>
        <button className="rsvp-btn" onClick={() => setOpen(true)}>
          <span>Respond Now</span> <IconArrow />
        </button>
      </div>

      {mounted && open && createPortal(
        <RsvpModal deadline={deadline} maxGuests={maxGuests} mode={mode} onClose={() => setOpen(false)}
          defaultName={findInvite(wedding, new URLSearchParams(window.location.search).get("to"))?.name ?? ""} />,
        document.body
      )}
    </section>
  );
}

function RsvpModal({ deadline, maxGuests, mode, defaultName, onClose }: { deadline: string; maxGuests: number; mode: RsvpMode; defaultName: string; onClose: () => void }) {
  const { groom, bride } = useWedding();
  const couple = `${groom} & ${bride}`;
  const search = mode === "search";
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState(search ? "" : defaultName);
  const [picked, setPicked] = useState<FoundGuest | null>(null);
  // search mode: the name isn't on the list, so they leave a message for the couple (and ask to be added)
  const [request, setRequest] = useState(false);
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [guests, setGuests] = useState(1);
  const [companions, setCompanions] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useVisualViewport();

  useEffect(() => {
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    if (search || !defaultName) setTimeout(() => first.current?.focus({ preventScroll: true }), 350);
    return () => { document.body.classList.remove("locked"); window.removeEventListener("keydown", onKey); };
  }, [onClose, defaultName, search]);

  const seats = search ? picked?.pax ?? 1 : maxGuests;
  const ent = picked?.entourage;
  const entApproved = ent?.status === "approved";
  const pick = (g: FoundGuest | null) => {
    setPicked(g); setName(g?.name ?? ""); setGuests(g?.pax ?? 1); setCompanions([]); setErr(""); setRequest(false);
    // the Entourage is already confirmed: straight to seats, companions and a message
    setAttending(g?.entourage?.status === "approved" ? "yes" : "");
    if (!g) setTimeout(() => first.current?.focus({ preventScroll: true }), 60);
  };
  const notListed = (typed: string) => { setPicked(null); setName(typed); setAttending(""); setErr(""); setRequest(true); };
  const inviteHref = ent ? `/?to=${encodeURIComponent(ent.link)}` : "";
  const answer = (v: "yes" | "no") => {
    setAttending(v); setErr("");
    // bring the newly revealed details into view
    if (!search) setTimeout(() => body.current?.querySelector(".rm-reveal")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
    else body.current?.scrollTo({ top: 0 });
  };
  // search mode reveals one question at a time: find your name → will you attend? → the details
  const step = !search ? 0 : request ? 3 : !picked ? 1 : !attending ? 2 : 3;
  // everyone coming besides the guest: one name each
  const party = attending === "yes" ? Math.min(guests, seats) : 1;
  const others = Array.from({ length: party - 1 }, (_, i) => companions[i] ?? "");
  const setCompanion = (i: number, v: string) => setCompanions((cur) => { const next = [...cur]; next[i] = v.slice(0, 80); return next; });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (search && !picked && !request) return setErr("Please search for your name and select it.");
    if (!name.trim()) return setErr("Please enter your name.");
    if (!attending && !request) return setErr("Please let us know if you can attend.");
    const missing = others.findIndex((c) => c.trim().length < 2);
    if (missing !== -1) return setErr(`Please enter the name of guest ${missing + 2} coming with you.`);
    const needPhone = attending === "yes" && !ent && !request;
    if ((needPhone || phone.trim()) && !/^\+?[0-9][0-9 ()\-.]{6,19}$/.test(phone.trim())) return setErr("Please enter a valid phone number.");
    if (msg.trim().length < 3) return setErr("Please leave a short message for the couple.");
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(), attending: request ? "request" : attending, guests: attending === "yes" && !request ? party : 0, phone: phone.trim(), message: msg.trim(),
          companions: request ? [] : others.map((c) => c.trim().replace(/\s+/g, " ")),
          guestLink: new URLSearchParams(window.location.search).get("to") ?? "",
        }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if ([400, 403, 404, 409].includes(res.status)) { setStatus("idle"); return setErr(data.error || "Please check your reply."); }
      if (!res.ok || !data.ok) throw new Error(data.error || `RSVP failed (${res.status})`);
      setStatus("done");
      if (msg.trim()) window.dispatchEvent(new Event("wishes-refresh"));
    } catch (ex) {
      console.error(ex);
      setStatus("error");
    }
  }

  const seeWishes = () => { onClose(); setTimeout(() => document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" }), 50); };

  const choices = (
    <fieldset className="rm-field">
      <legend className="rm-label">Will you attend?</legend>
      <div className={`rm-choices ${search ? "rm-choices-big" : ""}`}>
        {([["yes", "Joyfully accept", "I’ll be there"], ["no", "Regretfully decline", "I can’t make it"]] as const).map(([v, t, sub]) => (
          <button key={v} type="button" className={`rm-choice rm-choice-${v} ${attending === v ? "on" : ""}`} aria-pressed={attending === v} onClick={() => answer(v)}>
            {search ? (
              <>
                <span className="rm-choice-ico" aria-hidden>
                  {v === "yes"
                    ? <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                    : <svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg>}
                </span>
                <span className="rm-choice-t">{t}</span>
                <small>{sub}</small>
              </>
            ) : (
              <>
                <span className="rm-radio" aria-hidden />
                <span>{t}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </fieldset>
  );

  const details = (
    <>
      {attending === "yes" && seats > 1 && (
        <div className="rm-field rm-guests">
          <span className="rm-label">
            {search ? `${seats} seats are reserved for you. How many will you use?` : "Guests"} <em>(including you{search ? "" : `, up to ${seats}`})</em>
          </span>
          <PaxPicker max={seats} value={party} onChange={setGuests} />
        </div>
      )}
      {others.length > 0 && (
        <fieldset className="rm-field rm-companions">
          <legend className="rm-label">Who’s coming with you? <em>(full name{others.length > 1 ? "s" : ""})</em></legend>
          {others.map((c, i) => (
            <input key={i} value={c} onChange={(e) => setCompanion(i, e.target.value)} autoComplete="off" autoCapitalize="words"
              aria-label={`Guest ${i + 2} full name`} placeholder={`Guest ${i + 2}: full name`} maxLength={80} />
          ))}
        </fieldset>
      )}
      <label className="rm-field">
        <span className="rm-label">Phone number {(attending !== "yes" || ent || request) && <em>(optional)</em>}</span>
        <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value.slice(0, 20))} autoComplete="tel" placeholder="e.g. 0917 123 4567" />
      </label>
      <label className="rm-field">
        <span className="rm-label">{attending === "no" ? "A few words for the couple" : "A message for the couple"}</span>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} rows={search ? 2 : 3} required
          placeholder={attending === "no" ? "Send your love and best wishes…" : "Share a blessing, a memory or a few kind words…"} />
        <small className="rm-hint rm-count"><span>Shared on our wishes wall</span><span>{msg.length}/{MAX_MSG}</span></small>
      </label>
    </>
  );

  return (
    <div className="rm" role="dialog" aria-modal="true" aria-labelledby="rm-title" onClick={onClose}>
      <div className={`rm-card ${search ? "rm-card-search" : ""} ${search && !picked && !request && status !== "done" ? "rm-card-find" : ""} ${search && (attending || request) && status !== "done" ? "rm-card-details" : ""}`} onClick={(e) => e.stopPropagation()}>
        <span className="rm-frame" aria-hidden />
        <button className="rm-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        {status === "done" ? (
          <div className="rm-done">
            <div className="rm-seal"><Monogram /></div>
            <h3 className="rm-title">Thank you{name ? `, ${name.trim().split(/\s+/)[0]}` : ""}!</h3>
            <p className="rm-lead">
              {request
                ? `Your message is on its way to ${couple}. Please also message them directly so they can add you to the guest list.`
                : attending === "yes"
                ? search ? `${ent ? "As part of our Entourage, your RSVP is approved. " : ""}${party === 1 ? "Your seat is" : `${party} seats are`} confirmed. We can’t wait to celebrate with you.` : "Your seat is saved. We can’t wait to celebrate with you."
                : "You’ll be missed. Thank you for letting us know."}
            </p>
            {ent && <a className="rm-link" href={inviteHref}>Open your special invitation →</a>}
            {msg.trim() && <button className="rm-link" onClick={seeWishes}>See your wish on our wall →</button>}
            <button className="rm-submit" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <header className="rm-head">
              <Monogram />
              <h3 id="rm-title" className="rm-title">Will you join us?</h3>
              <p className="rm-eyebrow">Kindly reply by {deadline}</p>
              {search ? (
                <ol className="rm-steps" aria-label="Steps">
                  {["Find your name", "Your answer", "Details"].map((t, i) => (
                    <li key={t} className={step > i + 1 ? "done" : step === i + 1 ? "on" : ""} aria-current={step === i + 1 ? "step" : undefined}>
                      <span>{step > i + 1 ? "✓" : i + 1}</span><em>{t}</em>
                    </li>
                  ))}
                </ol>
              ) : (
                <span className="rm-sprig" aria-hidden>
                  <svg viewBox="0 0 64 12"><path d="M0 6h24M40 6h24" /><path d="M32 1c-3 2-4 4-4 5s1 3 4 5c3-2 4-4 4-5s-1-3-4-5z" /></svg>
                </span>
              )}
            </header>

            <div className="rm-body" ref={body}>
              {search ? (
                request ? (
                  <div className="rm-stage rm-reveal" key="request">
                    <div className="rm-note">
                      <strong>We couldn’t find you on our guest list</strong>
                      <span>Our wedding is by invitation. Please message {couple} so they can add you, and leave them a few words below.</span>
                      <button type="button" className="rm-sum-change" onClick={() => { setRequest(false); setTimeout(() => first.current?.focus({ preventScroll: true }), 60); }}>Search again</button>
                    </div>
                    <label className="rm-field">
                      <span className="rm-label">Your full name</span>
                      <input value={name} onChange={(e) => setName(e.target.value.slice(0, 120))} autoComplete="name" placeholder="e.g. Juan Dela Cruz" maxLength={120} />
                    </label>
                    {details}
                  </div>
                ) : !picked ? <GuestFinder inputRef={first} onPick={pick} onNotListed={notListed} /> : (
                  <div className="rm-stage" key={picked.name}>
                    {ent && !entApproved ? (
                      <>
                        <GuestTicket guest={picked} onReset={() => pick(null)} />
                        <div className="rm-note rm-note-ent">
                          <strong>You’re part of our Entourage{ent.role ? ` · ${ent.role}` : ""}</strong>
                          <span>We prepared a special invitation just for you. Please open it to give us your answer.</span>
                          <a className="rm-submit rm-ent-open" href={inviteHref}>Open your special invitation</a>
                        </div>
                      </>
                    ) : !attending ? (
                      <>
                        <GuestTicket guest={picked} onReset={() => pick(null)} />
                        {choices}
                      </>
                    ) : (
                      <div className="rm-reveal" key={attending}>
                        {/* answered: the place card and the two big buttons fold into one line */}
                        <div className={`rm-sum rm-sum-${attending} ${ent ? "rm-sum-ent" : ""}`}>
                          <span className="rm-sum-seal" aria-hidden>{initials(picked.name)}</span>
                          <div className="rm-sum-text">
                            <strong>{picked.name}</strong>
                            <small>{ent ? `✓ Part of our Entourage${ent.role ? ` · ${ent.role}` : ""}` : attending === "yes" ? "♥ Joyfully accepts" : "✉ Regretfully declines"}</small>
                          </div>
                          {ent
                            ? <button type="button" className="rm-sum-change" onClick={() => pick(null)}>Not you?</button>
                            : <button type="button" className="rm-sum-change" onClick={() => setAttending("")}>Change</button>}
                        </div>
                        {ent && (
                          <div className="rm-note rm-note-ent">
                            <strong>Your RSVP is already approved</strong>
                            <span>Thank you for being part of our Entourage! {seats > 1 ? "Let us know how many of your reserved seats you’ll use, and " : ""}{seats > 1 ? "leave" : "Leave"} us a few words below.</span>
                            <a className="rm-link" href={inviteHref}>View your special invitation →</a>
                          </div>
                        )}
                        {details}
                      </div>
                    )}
                  </div>
                )
              ) : (
                <>
                  <label className="rm-field">
                    <span className="rm-label">Full name</span>
                    <input ref={first} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Juan Dela Cruz" maxLength={120} />
                  </label>
                  {choices}
                  {attending ? details : (
                    <label className="rm-field">
                      <span className="rm-label">A message for the couple</span>
                      <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} rows={3} required placeholder="Share a blessing, a memory or a few kind words…" />
                      <small className="rm-hint rm-count"><span>Shared on our wishes wall</span><span>{msg.length}/{MAX_MSG}</span></small>
                    </label>
                  )}
                </>
              )}

              {err && <p className="rm-err" role="alert">{err}</p>}
              {status === "error" && <p className="rm-err" role="alert">Sorry, we couldn&apos;t send your RSVP. Please try again or message the couple directly.</p>}
            </div>

            {search && picked && !attending && !ent && (
              <footer className="rm-foot rm-foot-hint" aria-hidden>
                <span className="rm-sprig">
                  <svg viewBox="0 0 64 12"><path d="M0 6h24M40 6h24" /><path d="M32 1c-3 2-4 4-4 5s1 3 4 5c3-2 4-4 4-5s-1-3-4-5z" /></svg>
                </span>
                <small>Tap your answer to continue</small>
              </footer>
            )}
            {(!search || attending || request) && (
              <footer className="rm-foot">
                <button className="rm-submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : !search ? "Send RSVP" : request ? "Send my message"
                    : attending === "yes" ? (party > 1 ? `Confirm ${party} seats` : ent ? "Send my message" : "Confirm my seat") : "Send my regrets"}
                </button>
              </footer>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
