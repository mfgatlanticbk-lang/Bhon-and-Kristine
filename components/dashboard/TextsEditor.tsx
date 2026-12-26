"use client";
import { TEXTS, TEXT_GROUPS, type TextKey } from "@/lib/texts";
import type { Wedding } from "@/lib/wedding";
import { Card, Grid, Section, Text } from "./fields";

/** Dashboard → Page wording: the headings and buttons around the site. */
export default function TextsEditor({ c, up }: { c: Wedding; up: (fn: (d: Wedding) => void) => void }) {
  const set = (k: TextKey, v: string) => up((d) => {
    const t = { ...(d.texts ?? {}) };
    if (v) t[k] = v; else delete t[k];
    d.texts = t;
  });
  return (
    <Section id="wording" title="Page Wording" desc="The headings and buttons on your website. Leave a box empty to use the original wording, shown in grey. Put *stars* around a word to give it the accent style.">
      {TEXT_GROUPS.map((g) => (
        <Card key={g.title} title={g.title}>
          <Grid>
            {g.items.map(([k, label]) => <Text key={k} label={label} value={c.texts?.[k] ?? ""} placeholder={TEXTS[k]} onChange={(v) => set(k, v)} />)}
          </Grid>
        </Card>
      ))}
    </Section>
  );
}
