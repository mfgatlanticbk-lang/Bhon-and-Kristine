import { defaultWedding, mergeContent, type Wedding } from "./wedding";
import { appsScriptConfigured, scriptGet } from "./appsScript";
import { normalizeInvites } from "./entourage";
import { defaultGuestList } from "./guestListData";

export const CONTENT_TAG = "wedding-content";

/** Where the invite names came from: the sheet, no "Invites" tab yet, or an Apps Script deployment too old to send them. */
export type InvitesSource = "sheet" | "no-tab" | "old-script" | "offline";
export type LoadedContent = Wedding & { invitesSource?: InvitesSource };

// Live content = defaults (lib/wedding.ts) overlaid with what the dashboard saved to the Google Sheet.
// Personal invites (and so the Entourage) come only from the sheet's "Invites" tab; it can be edited by hand there.
// Cached and refreshed every 5 minutes, or immediately when the dashboard saves (revalidateTag).
export async function getContent(opts: { fresh?: boolean } = {}): Promise<LoadedContent> {
  if (!appsScriptConfigured()) return { ...defaultWedding, invitesSource: "offline" };
  try {
    const res = await scriptGet(
      "content",
      opts.fresh ? { cache: "no-store" } : { next: { revalidate: 300, tags: [CONTENT_TAG] } }
    );
    if (!res.ok) return defaultWedding;
    const content = res.content ? mergeContent(defaultWedding, res.content) : { ...defaultWedding };
    // A saved photo slot replaces the default one as a whole, so a phone/computer photo removed in the
    // dashboard stays removed instead of falling back to the built-in default.
    const savedSlots = (res.content as { photos?: { slots?: Record<string, unknown> } } | undefined)?.photos?.slots;
    if (savedSlots && typeof savedSlots === "object") {
      for (const [k, v] of Object.entries(savedSlots)) {
        if (v && typeof v === "object" && !Array.isArray(v)) (content.photos.slots as Record<string, unknown>)[k] = { ...v };
      }
    }
    // the built-in guest list until one is saved from the dashboard
    if (!Array.isArray(content.rsvp.guestList) || !content.rsvp.guestList.length) content.rsvp.guestList = defaultGuestList;
    const sheetInvites = normalizeInvites(res.invites); // [] until the Invites tab exists
    content.invites = sheetInvites.length ? sheetInvites : defaultWedding.invites; // the built-in entourage until the tab has names
    // the current Code.gs always sends `invites` (null when the tab is missing); older deployments don't send it
    const invitesSource: InvitesSource = Array.isArray(res.invites) ? "sheet" : res.invites === null ? "no-tab" : "old-script";
    if (invitesSource !== "sheet") console.warn(`Invite names not loaded from Google: ${invitesSource === "no-tab" ? "the sheet has no \"Invites\" tab — run setup() in Apps Script" : "the deployed Apps Script is an older version — redeploy google-apps-script/Code.gs as a New version"}.`);
    return { ...content, invitesSource };
  } catch (e) {
    console.error("Could not load content from Apps Script — using defaults.", e);
    return defaultWedding;
  }
}
