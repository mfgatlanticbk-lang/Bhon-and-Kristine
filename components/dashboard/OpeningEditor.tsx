"use client";
import { defaultWedding, photoSlotInfo, type PhotoSlotKey, type Wedding } from "@/lib/wedding";
import { BOUQUETS, OPENING_COLORS, SEALS, bouquetSrc, sealSrc } from "@/lib/opening";
import { Card, Grid, PhotoGrid, PhotoPicker, Section, Text } from "./fields";
import { Icon } from "./icons";

type Up = (fn: (d: Wedding) => void) => void;
type Opening = Wedding["opening"];
const HEX = /^#[0-9a-f]{6}$/i;
// collage prints that are polaroids (the only ones with a caption strip) — see IntroScene's `collage`
const POLAROIDS = [0, 2, 4, 6, 7, 9, 11];


/** Dashboard → Opening: everything on the envelope screen guests see first. */
export default function OpeningEditor({ c, up, connected }: { c: Wedding; up: Up; connected: boolean }) {
  const o: Opening = { ...defaultWedding.opening, ...c.opening };
  o.bouquet = bouquetSrc(o.bouquet, defaultWedding.opening.bouquet);
  o.seal = sealSrc(o.seal, defaultWedding.opening.seal);
  const set = (patch: Partial<Opening>) => up((d) => { d.opening = { ...defaultWedding.opening, ...d.opening, ...patch }; });
  const captions = Array.from({ length: 12 }, (_, i) => o.captions?.[i] ?? "");
  const setColor = (k: string, v: string) => {
    const colors = { ...o.colors };
    if (v && v.toLowerCase() !== OPENING_COLORS.find((x) => x.key === k)!.def) colors[k] = v.toLowerCase(); else delete colors[k];
    set({ colors });
  };

  return (
    <Section id="opening" title="Opening" desc="The envelope screen guests see first: its words, photos, background collage and decorations.">
      <p className="db-hint">
        The couple&apos;s names and the date come from <b>Couple &amp; Date</b>; the time and church on the card come from <b>Ceremony &amp; Reception</b>.{" "}
        <a href="/" target="_blank" rel="noreferrer" className="db-inline-link">Open the site <Icon name="external" size={14} /></a> to see the envelope (save first).
      </p>

      <Card title="Words">
        <Grid>
          <Text label="Line above the names" value={o.eyebrow} onChange={(v) => set({ eyebrow: v })} hint="Leave empty to hide it." />
          <Text label="Hint under the envelope" value={o.hint} onChange={(v) => set({ hint: v })} hint="Shown before the envelope is opened." />
          <Text label="Card — first line" value={o.invited} onChange={(v) => set({ invited: v })} />
          <Text label="Card — second line" value={o.to} onChange={(v) => set({ to: v })} />
          <Text label="Button" value={o.button} onChange={(v) => set({ button: v })} placeholder="View Invitation" />
          <Text label="Countdown words" value={o.countText} onChange={(v) => set({ countText: v })} hint={`Shown as “48 days ${o.countText || "…"}”.`} />
          <Text label="On the wedding day" value={o.todayText} onChange={(v) => set({ todayText: v })} />
        </Grid>
        <label className="db-check">
          <input type="checkbox" checked={o.countdown !== false} onChange={(e) => set({ countdown: e.target.checked })} />
          <span>Show the countdown above the button</span>
        </label>
        <label className="db-check">
          <input type="checkbox" checked={o.showTime !== false} onChange={(e) => set({ showTime: e.target.checked })} />
          <span>Show the ceremony time on the card</span>
        </label>
        <label className="db-check">
          <input type="checkbox" checked={o.showVenue !== false} onChange={(e) => set({ showVenue: e.target.checked })} />
          <span>Show the church name on the card (only with two photos — the centre photo covers it)</span>
        </label>
      </Card>

      <Card title="Lower part of the card">
        <p className="db-hint">Seen while the card is drawn out of the envelope, and when it pops up after “{o.button || "View Invitation"}”.</p>
        <Grid>
          <Text label="Line under the ornament" value={o.cardNote} onChange={(v) => set({ cardNote: v })} placeholder="Reception to follow" hint="Leave empty to hide it." />
          <Text label="Closing line (script)" value={o.cardClosing} onChange={(v) => set({ cardClosing: v })} placeholder="We can't wait to celebrate with you" hint="At the bottom of the card. Leave empty to hide it." />
        </Grid>
        <label className="db-check">
          <input type="checkbox" checked={o.showReception !== false} onChange={(e) => set({ showReception: e.target.checked })} />
          <span>Show the reception venue ({c.reception.name || "set it in Ceremony & Reception"})</span>
        </label>
        <label className="db-check">
          <input type="checkbox" checked={o.showHashtag !== false} onChange={(e) => set({ showHashtag: e.target.checked })} />
          <span>Show the hashtag ({c.hashtag || "set it in Couple & Date"})</span>
        </label>
      </Card>

      <Card title="Photos">
        <p className="db-hint">The photo on the invitation card, and the three photos that slide out of the envelope (left, center and right). Portrait photos suit them best; remove one to show fewer.</p>
        <div className="db-slots">
          {(["card", "envLeft", "envCenter", "envRight"] as const).map((k) => <SlotEditor key={k} c={c} slot={k} up={up} connected={connected} titled />)}
        </div>
      </Card>

      <Card title="Background collage">
        <PhotoGrid label="Collage prints" items={c.photos.collage} enabled={connected} fixed onChange={(v) => up((d) => { d.photos.collage = v; })}
          hint="The 12 photos scattered behind the envelope. Use ⟳ to replace one. Prints 1, 3, 5, 7, 8, 10 and 12 are portrait polaroids; 2, 4, 6, 9 and 11 are landscape prints." />
        <span className="db-label">Polaroid captions</span>
        <Grid cols={3}>
          {POLAROIDS.map((i) => (
            <Text key={i} label={`Print ${i + 1}`} value={captions[i]} placeholder="No caption"
              onChange={(v) => set({ captions: captions.map((x, k) => (k === i ? v : x)) })} />
          ))}
        </Grid>
      </Card>

      <Card title="Decorations">
        <Grid>
          <PhotoPicker label="Bouquet on the envelope corner" value={o.bouquet} enabled={connected} keepPng maxEdge={1200} library={false}
            onChange={(v) => set({ bouquet: v })}
            hint="A PNG with a transparent background works best. Remove it for a plain envelope." />
          <div>
            <label className="db-field">
              <span className="db-label">Bouquet corner</span>
              <select value={o.bouquetSide} onChange={(e) => set({ bouquetSide: e.target.value === "right" ? "right" : "left" })} disabled={!o.bouquet}>
                <option value="left">Bottom left</option>
                <option value="right">Bottom right (mirrored)</option>
              </select>
            </label>
            <span className="db-label" style={{ marginTop: 14, display: "block" }}>Included bouquets</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {BOUQUETS.map(([src, name]) => (
                <button key={src} type="button" className={`db-btn ${o.bouquet === src ? "" : "db-btn-ghost"}`} disabled={o.bouquet === src} onClick={() => set({ bouquet: src })}>
                  {o.bouquet === src && <Icon name="check" size={16} />}{name}
                </button>
              ))}
            </div>
            <label className="db-check">
              <input type="checkbox" checked={o.dust !== false} onChange={(e) => set({ dust: e.target.checked })} />
              <span>Floating golden specks in the background</span>
            </label>
          </div>
        </Grid>
      </Card>

      <Card title="Wax seal">
        <Grid>
          <PhotoPicker label="Seal picture" value={o.seal} enabled={connected} keepPng maxEdge={800} library={false}
            onChange={(v) => set({ seal: v })}
            hint="A square PNG with a transparent background. It cracks in two when the envelope is opened. Remove it to use the drawn seal in the Wax seal color below." />
          <div>
            <span className="db-label">Included seals</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SEALS.map(([src, name]) => (
                <button key={src} type="button" className={`db-btn ${o.seal === src ? "" : "db-btn-ghost"}`} disabled={o.seal === src} onClick={() => set({ seal: src })}>
                  {o.seal === src && <Icon name="check" size={16} />}{name}
                </button>
              ))}
            </div>
          </div>
        </Grid>
      </Card>

      <Card title="Envelope colors" aside={
        <button className="db-btn db-btn-ghost" disabled={!Object.keys(o.colors ?? {}).length}
          onClick={() => window.confirm("Go back to the original envelope colors?") && set({ colors: {} })}>Reset</button>
      }>
        <div className="db-colors">
          {OPENING_COLORS.map((k) => {
            const v = o.colors?.[k.key] ?? "";
            const shown = HEX.test(v) ? v : k.def;
            return (
              <div key={k.key} className={`db-color-row ${v ? "is-set" : ""}`}>
                <input type="color" value={shown} onChange={(e) => setColor(k.key, e.target.value)} aria-label={k.label} />
                <div>
                  <strong>{k.label}</strong>
                  <small className="db-hint">{k.hint}</small>
                </div>
                <input className="db-color-hex" value={shown} spellCheck={false} maxLength={7} aria-label="Hex color code"
                  onChange={(e) => HEX.test(e.target.value.trim()) && setColor(k.key, e.target.value.trim())} />
                <button type="button" className="db-btn db-btn-ghost db-color-reset" disabled={!v} onClick={() => setColor(k.key, "")} title="Back to the original color">Reset</button>
              </div>
            );
          })}
        </div>
        <p className="db-hint">Lighter and darker shades (folds, shadows, the seal&apos;s shine) follow the colors you pick.</p>
      </Card>
    </Section>
  );
}

/** Phone + computer photo for one of the fixed photo slots. */
export function SlotEditor({ c, slot, up, connected, titled }: { c: Wedding; slot: PhotoSlotKey; up: Up; connected: boolean; titled?: boolean }) {
  const s = c.photos.slots[slot] ?? {};
  const set = (k: "m" | "d", v: string) => up((d) => {
    const cur = { ...(d.photos.slots[slot] ?? {}) };
    if (v) cur[k] = v; else delete cur[k];
    d.photos.slots[slot] = cur;
  });
  return (
    <div className="db-slot">
      {titled && <h4>{photoSlotInfo[slot]}</h4>}
      <Grid>
        <PhotoPicker label="Phone (portrait)" value={s.m ?? ""} enabled={connected} maxEdge={1800} prefer="portrait" onChange={(v) => set("m", v)} />
        <PhotoPicker label="Computer (landscape)" value={s.d ?? ""} enabled={connected} maxEdge={2400} prefer="landscape" onChange={(v) => set("d", v)} />
      </Grid>
    </div>
  );
}
