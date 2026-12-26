"use client";
// Dialogs for the RSVP Responses table: edit a reply / a guest-list name, and confirm a delete.
// Rendered into <body> (a table row can't hold them): a centred card on desktop, a bottom sheet on phones.
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./icons";
import { Pax } from "./GuestList";

export function Modal({ title, sub, onClose, busy, children, className = "" }: {
  title: string; sub?: string; onClose: () => void; busy?: boolean; children: React.ReactNode; className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // focus the first field (or the dialog itself), and give focus back to the row's button on close
    const first = box.current?.querySelector<HTMLElement>("[data-autofocus], input, select, textarea, button.db-btn-primary, button.db-btn-danger");
    (first ?? box.current)?.focus();
    return () => { document.body.style.overflow = overflow; prev?.focus?.(); };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) { e.stopPropagation(); onClose(); }
      if (e.key !== "Tab" || !box.current) return; // keep Tab inside the dialog
      const f = [...box.current.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]")].filter((el) => !(el as HTMLButtonElement).disabled);
      if (!f.length) return;
      const [a, z] = [f[0], f[f.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [busy, onClose]);

  return createPortal(
    <div className="db-modal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div ref={box} className={`db-modal ${className}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <div className="db-modal-head">
          <div>
            <strong>{title}</strong>
            {sub && <small>{sub}</small>}
          </div>
          <button type="button" className="db-modal-x" onClick={onClose} disabled={busy} aria-label="Close"><Icon name="close" size={18} /></button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/** "Are you sure?" for a delete: says what happens, red button, shows the error in place if it fails. */
export function ConfirmDialog({ title, body, note, confirm, busy, err, onConfirm, onClose }: {
  title: string; body: React.ReactNode; note?: string; confirm: string; busy?: boolean; err?: string; onConfirm: () => void; onClose: () => void;
}) {
  return (
    <Modal title={title} onClose={onClose} busy={busy} className="db-modal-confirm">
      <div className="db-modal-body">
        <span className="db-modal-ic" aria-hidden><Icon name="trash" size={22} /></span>
        <p>{body}</p>
        {note && <p className="db-modal-note">{note}</p>}
        {err && <p className="db-modal-err" role="alert"><Icon name="alert" size={15} />{err}</p>}
      </div>
      <div className="db-modal-foot">
        <button type="button" className="db-btn db-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
        <button type="button" className="db-btn db-btn-danger" onClick={onConfirm} disabled={busy}>{busy ? "Deleting…" : confirm}</button>
      </div>
    </Modal>
  );
}

export type ReplyDraft = { name: string; attending: string; guests: number; phone: string; message: string; seats: number };

/** Edit (or record) a reply: name, attending/declined, pax, phone, message, and the seats reserved on the guest list. */
export function EditReplyDialog({ draft, set, isNew, hasGuest, busy, err, onSave, onClose, onDelete, onRemoveGuest }: {
  draft: ReplyDraft; set: (d: ReplyDraft) => void; isNew: boolean; hasGuest: boolean; busy: boolean; err: string;
  onSave: () => void; onClose: () => void; onDelete?: () => void; onRemoveGuest?: () => void;
}) {
  const yes = draft.attending === "yes";
  return (
    <Modal title={isNew ? "Record a reply" : "Edit reply"} sub={isNew ? `For ${draft.name || "this guest"}` : "Saved straight to your RSVP sheet"} onClose={onClose} busy={busy}>
      <form className="db-modal-form" onSubmit={(e) => { e.preventDefault(); onSave(); }}>
        <label className="db-field">
          <span className="db-label">Name</span>
          <input data-autofocus value={draft.name} onChange={(e) => set({ ...draft, name: e.target.value.slice(0, 120) })} autoComplete="off" />
        </label>

        <div className="db-field">
          <span className="db-label">Reply</span>
          <div className="db-seg" role="radiogroup" aria-label="Reply">
            {([["yes", "Attending"], ["no", "Declined"]] as const).map(([v, label]) => (
              <button key={v} type="button" role="radio" aria-checked={draft.attending === v} className={`db-seg-${v} ${draft.attending === v ? "on" : ""}`}
                onClick={() => set({ ...draft, attending: v })}>{label}</button>
            ))}
          </div>
        </div>

        <div className="db-modal-row">
          <div className={`db-field ${yes ? "" : "is-off"}`}>
            <span className="db-label">Pax attending</span>
            {yes ? <Pax value={draft.guests} onChange={(guests) => set({ ...draft, guests })} label="Pax attending" /> : <span className="db-modal-na">Not coming</span>}
          </div>
          {hasGuest && (
            <div className="db-field">
              <span className="db-label">Seats reserved</span>
              <Pax value={draft.seats} onChange={(seats) => set({ ...draft, seats })} label="Seats reserved" />
            </div>
          )}
        </div>

        <label className="db-field">
          <span className="db-label">Phone <em>(optional)</em></span>
          <input type="tel" value={draft.phone} placeholder="09xx xxx xxxx" onChange={(e) => set({ ...draft, phone: e.target.value.slice(0, 30) })} />
        </label>
        <label className="db-field">
          <span className="db-label">Message <em>(optional)</em></span>
          <textarea rows={3} value={draft.message} placeholder="A note or wish from the guest…" onChange={(e) => set({ ...draft, message: e.target.value.slice(0, 1000) })} />
        </label>

        {err && <p className="db-modal-err" role="alert"><Icon name="alert" size={15} />{err}</p>}

        <div className="db-modal-foot">
          {(onDelete || onRemoveGuest) && (
            <div className="db-modal-danger">
              {onDelete && <button type="button" className="db-modal-link" onClick={onDelete} disabled={busy}><Icon name="trash" size={14} />Delete reply</button>}
              {onRemoveGuest && <button type="button" className="db-modal-link" onClick={onRemoveGuest} disabled={busy}>Remove from guest list</button>}
            </div>
          )}
          <button type="button" className="db-btn db-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" className="db-btn db-btn-primary" disabled={busy}>{busy ? "Saving…" : isNew ? "Save reply" : "Save changes"}</button>
        </div>
      </form>
    </Modal>
  );
}

/** A guest-list name with no reply yet: rename it or change its seats (saves on its own). */
export function EditGuestDialog({ draft, set, err, onSave, onClose, onRecord, onRemove }: {
  draft: { name: string; seats: number }; set: (d: { name: string; seats: number }) => void; err: string;
  onSave: () => void; onClose: () => void; onRecord: () => void; onRemove: () => void;
}) {
  return (
    <Modal title="Edit guest" sub="On your guest list · no reply yet" onClose={onClose}>
      <form className="db-modal-form" onSubmit={(e) => { e.preventDefault(); onSave(); }}>
        <label className="db-field">
          <span className="db-label">Name</span>
          <input data-autofocus value={draft.name} onChange={(e) => set({ ...draft, name: e.target.value.slice(0, 120) })} autoComplete="off" />
          <small className="db-hint">This is the name they search for when they RSVP.</small>
        </label>
        <div className="db-field">
          <span className="db-label">Seats reserved</span>
          <Pax value={draft.seats} onChange={(seats) => set({ ...draft, seats })} label="Seats reserved" />
        </div>
        <button type="button" className="db-modal-alt" onClick={onRecord}>
          <Icon name="plus" size={15} /><span>Record a reply for them<small>If they answered you by text or call</small></span>
        </button>

        {err && <p className="db-modal-err" role="alert"><Icon name="alert" size={15} />{err}</p>}

        <div className="db-modal-foot">
          <div className="db-modal-danger">
            <button type="button" className="db-modal-link" onClick={onRemove}><Icon name="trash" size={14} />Remove from guest list</button>
          </div>
          <button type="button" className="db-btn db-btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="db-btn db-btn-primary">Save changes</button>
        </div>
      </form>
    </Modal>
  );
}
