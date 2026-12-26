import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { scriptPost } from "@/lib/appsScript";
import { getContent } from "@/lib/content";
import { WISHES_TAG } from "@/lib/wishes";
import { entourageGuests, entourageKeys, guestByName, searchGuests } from "@/lib/guestList";
import { slugify } from "@/lib/wedding";

// Public RSVP search (search mode): GET /api/rsvp?q=<name>  →  { ok, matches: [{ name, pax }], suggestions: [...] }
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  try {
    return NextResponse.json({ ok: true, ...(await searchGuests(q)) }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("RSVP search failed", e);
    return NextResponse.json({ ok: false, error: "We couldn’t search the guest list. Please try again." }, { status: 502 });
  }
}

const PHONE = /^\+?[0-9][0-9 ()\-.]{6,19}$/;

// Public RSVP endpoint — forwards to the Apps Script so its URL stays private.
//   attending "yes" | "no"  a reply from a guest-list name (or anyone, in input mode)
//   attending "request"     search mode: a name not on the list asks to be added and leaves a message
// Entourage members reply here too: their RSVP is already approved, so they confirm seats and companions.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "Invalid RSVP." }, { status: 400 });
  const clip = (v: unknown, n: number) => String(v ?? "").slice(0, n);
  const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
  let name = clip(b.name, 120).trim().replace(/\s+/g, " ");
  const attending = b.attending === "yes" ? "yes" : b.attending === "no" ? "no" : b.attending === "request" ? "request" : "";
  if (!name || !attending) return bad("Name and attendance are required.");
  const phone = clip(b.phone, 30).trim();

  const content = await getContent();
  const { rsvp } = content;
  // the message box is off, optional or required (dashboard); a request to be added always needs one
  const msgNeeded = attending === "request" || rsvp.messageField === "required";
  const message = msgNeeded || rsvp.messageField === "optional" ? clip(b.message, 1000).trim() : "";
  if (msgNeeded && message.length < 3) return bad("Please leave a message for the couple.");
  const key = slugify(name);
  const ent = entourageKeys(content).has(key) ? entourageGuests(content).find((g) => g.entourage?.link === key) : undefined;
  // seats chosen, and one companion name for each extra seat
  const party = (max: number) => {
    const guests = Math.max(1, Math.min(max, Number(b.guests) || 1));
    const companions = (Array.isArray(b.companions) ? b.companions : []).slice(0, guests - 1)
      .map((c: unknown) => clip(c, 80).trim().replace(/\s+/g, " "));
    return { guests, companions, ok: companions.length === guests - 1 && companions.every((c: string) => c.length >= 2) };
  };
  if (phone && !PHONE.test(phone)) return bad("Please enter a valid phone number.");

  if (ent?.entourage) {
    if (ent.entourage.status !== "approved") return bad("You’re part of our Entourage! Please open your special invitation to give your answer.", 403);
    const p = party(ent.pax);
    if (!p.ok) return bad("Please enter the name of everyone coming with you.");
    let res = await scriptPost("entourageRsvp", { to: ent.entourage.link, guests: p.guests, companions: p.companions.join(", "), phone, message });
    // an Apps Script deployment older than this action can still keep the message
    if (!res.ok && /unknown action/i.test(String(res.error))) {
      console.warn("Redeploy google-apps-script/Code.gs: entourageRsvp is missing, saving only the message.");
      res = await scriptPost("inviteMessage", { to: ent.entourage.link, message });
    }
    if (res.ok) revalidateTag(WISHES_TAG);
    return NextResponse.json({ ok: res.ok, error: res.ok ? undefined : "Could not save your RSVP." }, { status: res.ok ? 200 : 502 });
  }

  if (attending === "request") {
    if (rsvp.mode !== "search") return bad("Invalid RSVP.");
    const res = await scriptPost("rsvp", { name, attending, phone, guests: 0, companions: "", message, guestLink: "", submittedAt: new Date().toISOString() });
    if (res.ok) revalidateTag(WISHES_TAG);
    return NextResponse.json({ ok: res.ok, error: res.ok ? undefined : "Could not send your message." }, { status: res.ok ? 200 : 502 });
  }

  if (attending === "yes" && !PHONE.test(phone)) return bad("Please enter a valid phone number.");
  // search mode: only encoded names can reply, and never for more seats than reserved for them
  let maxPax = Math.max(1, Math.min(10, Number(rsvp.maxGuests) || 1));
  if (rsvp.mode === "search") {
    const entry = await guestByName(name);
    if (!entry) return bad("We couldn’t find your name on the guest list. Please search again or message the couple.", 404);
    if (entry.confirmed) return bad("You’ve already confirmed your attendance. Thank you! Message the couple if you need to change it.", 409);
    name = entry.name;
    maxPax = entry.pax;
  }
  const p = attending === "yes" ? party(maxPax) : { guests: 0, companions: [], ok: true };
  if (!p.ok) return bad("Please enter the name of everyone coming with you.");

  const res = await scriptPost("rsvp", {
    name, attending, phone, guests: p.guests,
    companions: p.companions.join(", "),
    message,
    guestLink: clip(b.guestLink, 80),
    submittedAt: new Date().toISOString(),
  });
  if (res.ok) revalidateTag(WISHES_TAG); // new message shows on the wishes wall right away
  return NextResponse.json({ ok: res.ok, error: res.ok ? undefined : "Could not save your RSVP." }, { status: res.ok ? 200 : 502 });
}
