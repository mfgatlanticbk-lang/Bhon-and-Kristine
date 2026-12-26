// Small headings and button labels around the site, editable in the dashboard (Page wording).
// `wedding.texts` holds only the ones the couple changed; anything missing or blank uses the wording below.
// *word* is shown in the accent style; {groom} and {bride} become the couple's names.
export const TEXTS = {
  "hero.cta": "Kindly RSVP",
  "hero.today": "Today, we say “I do”",
  "savedate.title": "Save the Date",
  "invitation.eyebrow": "With Grateful Hearts",
  "venues.eyebrow": "The Wedding Day",
  "venues.title": "Ceremony & Reception",
  "schedule.eyebrow": "Order of the Day",
  "gallery.eyebrow": "Moments",
  "gallery.title": "Our *Story* in Frames",
  "dress.eyebrow": "Dress Code",
  "dress.title": "What to *Wear*",
  "dress.guide": "Attire Inspiration",
  "entourage.title": "The Entourage",
  "gifts.eyebrow": "With Gratitude",
  "gifts.title": "Gift Suggestion",
  "playlist.eyebrow": "Our Wedding Playlist",
  "playlist.title": "Songs of *Us*",
  "rsvp.eyebrow": "Will you join us?",
  "rsvp.title": "RSVP",
  "rsvp.deadline": "Kindly reply by",
  "rsvp.button": "Respond Now",
  "rsvp.formTitle": "Will you join us?",
  "rsvp.messageLabel": "A message for the couple",
  "wishes.eyebrow": "Love Notes",
  "wishes.title": "Wishes for {groom} & {bride}",
  "wishes.button": "Leave a wish",
  "thanks.eyebrow": "A Note of Thanks",
  "thanks.sign": "With all our love,",
} as const;

export type TextKey = keyof typeof TEXTS;

export const TEXT_GROUPS: { title: string; items: [TextKey, string][] }[] = [
  { title: "First screen", items: [["hero.cta", "RSVP button"], ["hero.today", "Line on the wedding day"]] },
  { title: "Save the Date & Invitation", items: [["savedate.title", "Save the Date title"], ["invitation.eyebrow", "Line above your names"]] },
  { title: "Ceremony & Reception", items: [["venues.eyebrow", "Small title"], ["venues.title", "Title"], ["schedule.eyebrow", "Schedule title"]] },
  { title: "Gallery", items: [["gallery.eyebrow", "Small title"], ["gallery.title", "Title"]] },
  { title: "Dress Code", items: [["dress.eyebrow", "Small title"], ["dress.title", "Title"], ["dress.guide", "Attire guide caption"]] },
  { title: "Entourage", items: [["entourage.title", "Title"]] },
  { title: "Gifts", items: [["gifts.eyebrow", "Small title"], ["gifts.title", "Title"]] },
  { title: "Playlist", items: [["playlist.eyebrow", "Small title"], ["playlist.title", "Title"]] },
  { title: "RSVP", items: [["rsvp.eyebrow", "Small title"], ["rsvp.title", "Title"], ["rsvp.deadline", "Line above the deadline"], ["rsvp.button", "Button"], ["rsvp.formTitle", "Title inside the form"], ["rsvp.messageLabel", "Message field label"]] },
  { title: "Wishes wall", items: [["wishes.eyebrow", "Small title"], ["wishes.title", "Title"], ["wishes.button", "Button (when the RSVP message field is on)"]] },
  { title: "Thank you", items: [["thanks.eyebrow", "Small title"], ["thanks.sign", "Line above your names"]] },
];

export function textOf(saved: Record<string, string> | undefined, key: TextKey, names: { groom: string; bride: string }): string {
  const own = saved?.[key];
  const text = typeof own === "string" && own.trim() ? own.trim() : TEXTS[key];
  return text.replace(/\{(groom|bride)\}/g, (_, k: "groom" | "bride") => names[k]);
}
