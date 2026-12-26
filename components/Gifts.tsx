"use client";
import { useState } from "react";
import { useWedding } from "./WeddingProvider";
import T from "./T";
import Monogram from "./Monogram";
import { IconCopy, IconCheck } from "./Icons";
import { useToast, copyText } from "./useToast";
import SectionDeco from "./SectionDeco";

export default function Gifts() {
  const wedding = useWedding();
  const { intro, accounts } = wedding.gifts;
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(-1);
  const toast = useToast();
  if (!accounts.length) return null;

  const copy = async (k: number, bank: string, num: string) => {
    if (!(await copyText(num.replace(/\s/g, "")))) return;
    toast.show(`${bank} number copied`);
    setCopied(k);
    setTimeout(() => setCopied((c) => (c === k ? -1 : c)), 2200);
  };

  return (
    <section id="gifts" className="section sec-cream grain center gifts has-deco">
      <SectionDeco spots={["tl", "br"]} />
      <div className="container">
        <header className="reveal">
          <p className="gifts-script"><T k="gifts.eyebrow" /></p>
          <h2 className="title"><T k="gifts.title" /></h2>
          <div className="rule" />
        </header>
        <p className="gifts-intro reveal d1">{intro}</p>

        {accounts.length > 1 && (
          <div className="gift-tabs reveal d2" role="tablist" aria-label="Gift accounts">
            {accounts.map((acc, k) => (
              <button key={acc.bank + k} role="tab" aria-selected={k === active} className={k === active ? "on" : ""} onClick={() => setActive(k)}>{acc.bank}</button>
            ))}
          </div>
        )}

        <div className={`gift-cards gift-n${Math.min(accounts.length, 3)} reveal d2`}>
          {accounts.map((a, k) => {
            // a masked number ("****7060") is shown as it is: there is nothing useful to copy
            const masked = /[*•x]{3,}/i.test(a.accountNumber);
            const hasNumber = /\d/.test(a.accountNumber) && !masked;
            const soon = !/\d/.test(a.accountNumber);
            return (
              <article key={a.bank + k} className={`gift-card ${k === active ? "is-active" : ""}`} aria-label={`${a.bank} details`}>
                <span className="gift-frame" aria-hidden />
                <span className="gift-watermark" aria-hidden><Monogram /></span>
                <span className="gift-corner gift-corner-tl" aria-hidden><Monogram /></span>
                <span className="gift-corner gift-corner-br" aria-hidden><Monogram /></span>
                <p className="gift-bank"><span>{a.bank}</span></p>

                <div className="gift-qr">
                  {a.qr ? <img src={a.qr} alt={`${a.bank} QR code`} loading="lazy" /> : (
                    <div className="gift-qr-empty"><Monogram /><span>QR code coming soon</span></div>
                  )}
                </div>

                <dl className="gift-details">
                  {a.accountName.trim() && (
                    <div>
                      <dt className="gift-label">Account name</dt>
                      <dd className="gift-name">{a.accountName}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="gift-label">Account number</dt>
                    <dd className={`gift-num ${soon ? "is-soon" : ""}`}>
                      {hasNumber ? (
                        <button type="button" className="gift-num-copy" onClick={() => copy(k, a.bank, a.accountNumber)} aria-label={`Copy ${a.bank} account number ${a.accountNumber}`}>
                          <span>{a.accountNumber}</span>
                          {copied === k ? <IconCheck width={15} height={15} /> : <IconCopy width={15} height={15} />}
                        </button>
                      ) : a.accountNumber}
                    </dd>
                  </div>
                </dl>

                {(hasNumber || a.qr) && (
                  <div className="gift-actions">
                    {hasNumber && (
                      <button className={`gift-btn ${copied === k ? "is-done" : ""}`} onClick={() => copy(k, a.bank, a.accountNumber)}>
                        {copied === k ? <><IconCheck width={14} height={14} /> Copied</> : <><IconCopy /> Copy number</>}
                      </button>
                    )}
                    {a.qr && <a className="gift-btn gift-btn-ghost" href={a.qr} download={`${a.bank.replace(/\W+/g, "-")}-QR`}>Save QR</a>}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="gifts-note reveal"><span aria-hidden /> Your presence is the greatest gift of all. <span aria-hidden /></p>
      </div>
      {toast.node}
    </section>
  );
}
