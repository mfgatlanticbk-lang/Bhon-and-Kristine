"use client";
// The Entourage, laid out like the printed programme: paired roles face each other across the centre
// (left side right-aligned, right side left-aligned), the sponsor and bearer trios sit side by side,
// and singles are centred. Only Approved people are shown.
import { siteEntourage, customGroups, type Group as GroupKey } from "@/lib/entourage";
import { useWedding } from "./WeddingProvider";
import T from "./T";
import Photo from "./Photo";

type Col = { title?: string; names: string[] };

const Names = ({ names }: { names: string[] }) => (
  <ul className="ent-names">{names.map((n, i) => <li key={n + i} style={{ ["--i" as string]: i }}>{n}</li>)}</ul>
);

/** Two roles facing each other; one alone is centred. */
function Pair({ left, right }: { left?: Col; right?: Col }) {
  const cols = [left, right].filter((c): c is Col => !!c?.names.length);
  if (!cols.length) return null;
  if (cols.length === 1) return <Single col={cols[0]} />;
  return (
    <div className="ent-row ent-pair reveal">
      {cols.map((c, i) => (
        <div key={i} className={`ent-col ${i === 0 ? "is-left" : "is-right"}`}>
          {c.title && <h3 className="ent-role">{c.title}</h3>}
          <Names names={c.names} />
        </div>
      ))}
    </div>
  );
}

/** Principal Sponsors in two columns, gentlemen (Ninong) left and ladies (Ninang) right. A Ninong followed by a
 *  Ninang in the invite list are a couple and share a row; anyone else sits alone on their own side. */
function Sponsors({ title, people }: { title: string; people: { name: string; female: boolean }[] }) {
  if (!people.length) return null;
  const rows: [string, string][] = [];
  for (let i = 0; i < people.length; i++) {
    const p = people[i], next = people[i + 1];
    if (!p.female && next?.female) { rows.push([p.name, next.name]); i++; }
    else rows.push(p.female ? ["", p.name] : [p.name, ""]);
  }
  return (
    <div className="ent-row ent-split reveal">
      <h3 className="ent-role">{title}</h3>
      <ul className="ent-names ent-couples">
        {rows.map(([m, f], i) => (
          <li key={m + f + i} style={{ ["--i" as string]: i }}>
            <span className="is-left">{m}</span>
            <span className="is-right">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Up to three roles side by side, each centred (two per row on phones). */
function Trio({ cols }: { cols: Col[] }) {
  const shown = cols.filter((c) => c.names.length);
  if (!shown.length) return null;
  if (shown.length === 1) return <Single col={shown[0]} />;
  return (
    <div className={`ent-row ent-trio ent-n${shown.length} reveal`}>
      {shown.map((c) => (
        <div key={c.title} className="ent-col">
          <h3 className="ent-role">{c.title}</h3>
          <Names names={c.names} />
        </div>
      ))}
    </div>
  );
}

/** Singers, musicians, coordinators…: each name with its part underneath. */
function Crew({ title, people }: { title: string; people: { name: string; part?: string }[] }) {
  if (!people.length) return null;
  return (
    <div className="ent-row ent-single ent-crew reveal">
      <div className="ent-col">
        <h3 className="ent-role">{title}</h3>
        <ul className="ent-names">
          {people.map((p, i) => (
            <li key={p.name + i} style={{ ["--i" as string]: i }}>
              {p.name}{p.part && <small className="ent-part">{p.part}</small>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Single({ col }: { col: Col }) {
  return (
    <div className="ent-row ent-single reveal">
      <div className="ent-col">
        {col.title && <h3 className="ent-role">{col.title}</h3>}
        <Names names={col.names} />
      </div>
    </div>
  );
}

const BEARER_ORDER = ["Bible Bearer", "Ring Bearer", "Coin Bearer", "Banner Bearer"];

export default function Entourage() {
  const wedding = useWedding();
  // only people who said yes (Approved in the Invites sheet) are shown
  const g = siteEntourage(wedding.invites, wedding.customRoles);
  if (!Object.values(g).some((l) => l.length) && !(wedding.crew ?? []).length) return null;
  const names = (k: GroupKey) => g[k].map((m) => m.invite.name);
  const familyWord = (k: GroupKey) => (g[k].some((m) => /family/i.test(m.invite.role)) ? "Family" : "Parents");
  const crew = (wedding.crew ?? []).map((c) => ({ ...c, people: (c.people ?? []).filter((p) => p.name?.trim()) })).filter((c) => c.people.length);

  // bearers: Bible, Ring, Coin first (in that order), then any other bearer title
  const bearerTitles = [...new Set([...BEARER_ORDER, ...g.bearers.map((m) => m.sub ?? "Bearer")])];
  const bearers: Col[] = bearerTitles.map((t) => ({ title: t, names: g.bearers.filter((m) => (m.sub ?? "Bearer") === t).map((m) => m.invite.name) }));
  const extra = customGroups(g.custom, wedding.customRoles).map((c) => ({ title: c.label, names: c.members.map((m) => m.invite.name) }));
  const chunks = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

  return (
    <section id="entourage" className="sec-dark">
      <div className="ent-hero">
        <div className="bg-photo kenburns"><Photo name="entourage" alt="" /></div>
        <div className="shade" />
      </div>
      <div className="section entourage">
        <div className="container ent-wrap">
          <header className="ent-head reveal">
            <h2 className="ent-heading"><T k="entourage.title" /></h2>
            {wedding.entourageFamilies && <p className="ent-families">{wedding.entourageFamilies}</p>}
          </header>

          {/* "Family of the Groom" when the roles say family, else "Parents of the Groom" */}
          <Pair left={{ title: `${familyWord("parentsGroom")} of the Groom`, names: names("parentsGroom") }} right={{ title: `${familyWord("parentsBride")} of the Bride`, names: names("parentsBride") }} />
          <Sponsors title="Principal Sponsors" people={[...g.ninongs.map((m) => ({ m, female: false })), ...g.ninangs.map((m) => ({ m, female: true }))]
            .sort((a, b) => a.m.index - b.m.index).map(({ m, female }) => ({ name: m.invite.name, female }))} />
          <Trio cols={[
            { title: "Candle Sponsors", names: names("candleSponsors") },
            { title: "Veil Sponsors", names: names("veilSponsors") },
            { title: "Cord Sponsors", names: names("cordSponsors") },
          ]} />
          <Pair left={{ title: "Best Man", names: names("bestMan") }} right={{ title: g.maidOfHonor.some((m) => /matron/i.test(m.invite.role)) ? "Matron of Honor" : "Maid of Honor", names: names("maidOfHonor") }} />
          <Pair left={{ title: "Groomsmen", names: names("groomSquad") }} right={{ title: "Bridesmaids", names: names("brideSquad") }} />
          {chunks(bearers.filter((b) => b.names.length), 3).map((row, i) => <Trio key={`b${i}`} cols={row} />)}
          {g.flowerGirls.length > 0 && <Single col={{ title: "Flower Girls", names: names("flowerGirls") }} />}
          {chunks(extra, 3).map((row, i) => <Trio key={`x${i}`} cols={row} />)}
          {crew.map((c) => <Crew key={c.title} title={c.title} people={c.people} />)}
        </div>
      </div>
      <div className="ent-foot" aria-hidden>
        <img src="/images/entourage-footer.webp" alt="" width={2800} height={560} loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
