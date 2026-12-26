"use client";
import { textOf, type TextKey } from "@/lib/texts";
import { useWedding } from "./WeddingProvider";

/** A heading or label the couple can reword in the dashboard (Page wording). *word* gets the accent style. */
export default function T({ k }: { k: TextKey }) {
  const w = useWedding();
  return <>{textOf(w.texts, k, w).split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}
