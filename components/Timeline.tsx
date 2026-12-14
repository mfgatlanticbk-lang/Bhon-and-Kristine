// "Order of the Day": a plain list, an icon and the words for each moment (no animation).
import { timelineIcon } from "@/lib/timeline";
import { IconPin } from "./Icons";

type Item = { time: string; label: string; place?: string; note?: string; icon?: string };

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="tl">
      {items.map((s, i) => {
        const icon = timelineIcon(s);
        return (
          <li key={s.label + i} className="tl-item">
            {icon
              ? <span className="tl-icon" aria-hidden style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} />
              : <span className="tl-dot" aria-hidden />}
            <div className="tl-text">
              <span className="tl-time">{s.time}</span>
              <span className="tl-label">{s.label}</span>
              {s.place && <span className="tl-place"><IconPin aria-hidden />{s.place}</span>}
              {s.note && <span className="tl-note">{s.note}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
