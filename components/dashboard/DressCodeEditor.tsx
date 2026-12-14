"use client";
import { defaultWedding, type AttireRow, type DressGroup, type Wedding } from "@/lib/wedding";
import { Area, Card, ObjectList, PhotoPicker, Section, Text } from "./fields";
import { SlotEditor } from "./OpeningEditor";

type Up = (fn: (d: Wedding) => void) => void;
type DC = Wedding["dressCode"];

function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="db-check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

/** Dashboard → Dress Code: banner, attire guide, color circles and the dropdowns per group. */
export default function DressCodeEditor({ c, up, connected }: { c: Wedding; up: Up; connected: boolean }) {
  const dc: DC = { ...defaultWedding.dressCode, ...c.dressCode };
  const set = (patch: Partial<DC>) => up((d) => { d.dressCode = { ...defaultWedding.dressCode, ...d.dressCode, ...patch }; });

  return (
    <Section id="dress" title="Dress Code">
      <Card title="Banner photo">
        <SlotEditor c={c} slot="dresscode" up={up} connected={connected} />
        <Text label="Line under the title" value={dc.subtitle ?? ""} onChange={(v) => set({ subtitle: v })} hint="e.g. For our guests. Leave empty to hide it." />
      </Card>

      <Card title="Attire rows">
        <small className="db-hint">A picture on one side with the heading, words and color circles on the other; sides alternate on wider screens; on phones the picture sits on top.
          While there is at least one row, the attire guide, color circles and group dropdowns below are not shown.</small>
        <ObjectList<AttireRow> label="Rows" items={dc.attire ?? []} uploadsEnabled={connected} addLabel="Add row"
          onChange={(v) => set({ attire: v })}
          make={() => ({ title: "", subtitle: "", text: "", image: "", colors: [], hidden: false })}
          titleOf={(it) => it.title} subOf={(it) => (it.hidden ? "hidden" : "")}
          fields={[
            { key: "title", label: "Heading", wide: true }, { key: "subtitle", label: "Line under the heading (optional)", wide: true },
            { key: "text", label: "Words", type: "area" }, { key: "image", label: "Picture", type: "photo", wide: true },
            { key: "colors", label: "Colors", type: "colors" },
          ]}
          extra={(it, i) => (
            <Check checked={!it.hidden} onChange={(v) => set({ attire: (dc.attire ?? []).map((r, k) => (k === i ? { ...r, hidden: !v } : r)) })}>
              Show this row on the site
            </Check>
          )} />
      </Card>

      <Card title="Attire guide">
        <Check checked={dc.showGuide !== false} onChange={(v) => set({ showGuide: v })}>Show the attire guide image</Check>
        <PhotoPicker label="Image" value={dc.guideImage ?? ""} enabled={connected} keepPng maxEdge={2400} prefer="landscape"
          onChange={(v) => set({ guideImage: v })} hint="A wide picture with a transparent background (PNG) looks best." />
      </Card>

      <Card title="Color motif">
        <Check checked={dc.showMotif !== false} onChange={(v) => set({ showMotif: v })}>Show the color circles</Check>
        <Text label="Heading above the colors" value={dc.kind ?? ""} onChange={(v) => set({ kind: v })} hint="e.g. Semi Formal/Formal. Leave empty to hide it." />
        <ObjectList label="Colors" items={c.motif} onChange={(v) => up((d) => { d.motif = v; })}
          make={() => ({ name: "", hex: "#c5aa83" })} titleOf={(it) => it.name} subOf={(it) => it.hex}
          fields={[{ key: "name", label: "Name" }, { key: "hex", label: "Color", type: "color" }]} />
        <Area label="Note under the colors" value={dc.intro} onChange={(v) => set({ intro: v })} hint="Leave empty to hide it." />
      </Card>

      <Card title="Attire by group">
        <Check checked={dc.showGroups !== false} onChange={(v) => set({ showGroups: v })}>Show the group dropdowns (Principal Sponsors, Guests, …)</Check>
        <ObjectList<DressGroup> label="Groups" items={dc.groups} uploadsEnabled={connected} addLabel="Add group"
          onChange={(v) => set({ groups: v })}
          make={() => ({ title: "", gentlemen: "", ladies: "", colors: [], note: "", image: "", hidden: false })}
          titleOf={(it) => it.title} subOf={(it) => (it.hidden ? "hidden" : "")}
          fields={[
            { key: "title", label: "Group", wide: true }, { key: "gentlemen", label: "Gentlemen" }, { key: "ladies", label: "Ladies" },
            { key: "colors", label: "Palette", type: "colors" }, { key: "note", label: "Note (optional)", wide: true },
            { key: "image", label: "Image (optional)", type: "photo", wide: true },
          ]}
          extra={(it, i) => (
            <Check checked={!it.hidden} onChange={(v) => set({ groups: dc.groups.map((g, k) => (k === i ? { ...g, hidden: !v } : g)) })}>
              Show this group on the site
            </Check>
          )} />
      </Card>
    </Section>
  );
}
