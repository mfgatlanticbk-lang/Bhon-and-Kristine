"use client";
// Wedding playlist: favourite songs from YouTube. While a track plays, the background song steps aside
// ("wedding:music-hold"); when the guest pauses or stops, or the list ends, it carries on ("wedding:music-release").
import { useCallback, useEffect, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import T from "./T";
import { youtubeId, youtubeThumb } from "@/lib/youtube";

type YTPlayer = {
  loadVideoById: (id: string) => void; playVideo: () => void; pauseVideo: () => void; stopVideo: () => void;
  getCurrentTime: () => number; getDuration: () => number; destroy: () => void;
};
type YTNamespace = { Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer };
declare global { interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void } }

const S = { ENDED: 0, PLAYING: 1, PAUSED: 2 } as const;

let apiPromise: Promise<YTNamespace> | null = null;
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT!); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  });
  return apiPromise;
}

const hold = () => window.dispatchEvent(new Event("wedding:music-hold"));
const release = () => window.dispatchEvent(new Event("wedding:music-release"));
const fmt = (s: number) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

export default function Playlist() {
  const wedding = useWedding();
  const songs = (wedding.playlist?.songs ?? []).map((s) => ({ ...s, id: youtubeId(s.url) })).filter((s): s is typeof s & { id: string } => !!s.id);
  const [cur, setCur] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "playing" | "paused">("idle");
  const [time, setTime] = useState({ t: 0, d: 0 });
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const curRef = useRef<number | null>(null);
  const n = songs.length;

  const songsRef = useRef(songs);
  songsRef.current = songs;

  const onState = useCallback((e: { data: number }) => {
    if (e.data === S.PLAYING) { hold(); setState("playing"); }
    else if (e.data === S.PAUSED) { setState("paused"); release(); }
    else if (e.data === S.ENDED) {
      const i = curRef.current ?? 0;
      const list = songsRef.current;
      if (i + 1 < list.length) { curRef.current = i + 1; setCur(i + 1); setState("loading"); player.current?.loadVideoById(list[i + 1].id); }
      else { setState("idle"); setCur(null); curRef.current = null; release(); }
    }
  }, []);

  const play = async (i: number) => {
    if (curRef.current === i && player.current) {
      if (state === "playing") player.current.pauseVideo(); else player.current.playVideo();
      return;
    }
    curRef.current = i;
    setCur(i);
    setState("loading");
    hold(); // step the background song aside right away, not after buffering
    if (player.current) { player.current.loadVideoById(songs[i].id); return; }
    const YT = await loadApi();
    if (!host.current) return;
    const el = document.createElement("div");
    host.current.replaceChildren(el);
    player.current = new YT.Player(el, {
      host: "https://www.youtube-nocookie.com",
      videoId: songs[i].id,
      playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
      events: { onStateChange: onState, onError: () => { setState("idle"); release(); } },
    });
  };

  const stop = () => {
    player.current?.stopVideo();
    curRef.current = null;
    setCur(null);
    setState("idle");
    release();
  };
  const step = (d: number) => { if (cur !== null && n > 1) play((cur + d + n) % n); };

  // progress readout while playing
  useEffect(() => {
    if (state !== "playing") return;
    const t = setInterval(() => { const p = player.current; if (p) setTime({ t: p.getCurrentTime(), d: p.getDuration() }); }, 500);
    return () => clearInterval(t);
  }, [state]);

  // leaving the page section mid-song is fine; unmounting (navigation) gives the background song back
  useEffect(() => () => { player.current?.destroy(); release(); }, []);

  if (!n) return null;
  const now = cur !== null ? songs[cur] : null;
  const pct = time.d ? Math.min(100, (time.t / time.d) * 100) : 0;

  return (
    <section id="playlist" className="section sec-cream pl">
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow"><T k="playlist.eyebrow" /></p>
          <h2 className="title"><T k="playlist.title" /></h2>
          <div className="rule" />
          {wedding.playlist?.intro && <p className="pl-intro">{wedding.playlist.intro}</p>}
        </header>

        <div className="pl-box reveal d1">
          {/* now playing: the YouTube player (shown while a song is chosen) */}
          <div className={`pl-stage ${now ? "is-on" : ""}`}>
            <div className="pl-video" ref={host} />
            {now && (
              <div className="pl-now">
                <div className="pl-now-text">
                  <small>{state === "playing" ? "Now playing" : state === "paused" ? "Paused" : "Loading…"}</small>
                  <b>{now.title || "Untitled"}</b>
                  {now.artist && <span>{now.artist}</span>}
                </div>
                <div className="pl-bar" aria-hidden><i style={{ width: `${pct}%` }} /></div>
                <div className="pl-time"><span>{fmt(time.t)}</span><span>{fmt(time.d)}</span></div>
                <div className="pl-ctrl">
                  <button type="button" onClick={() => step(-1)} disabled={n < 2} aria-label="Previous song">
                    <svg viewBox="0 0 24 24"><path d="M7 5v14M18 5 9 12l9 7z" /></svg>
                  </button>
                  <button type="button" className="pl-main" onClick={() => play(cur!)} aria-label={state === "playing" ? "Pause" : "Play"}>
                    {state === "playing" ? <svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>}
                  </button>
                  <button type="button" onClick={() => step(1)} disabled={n < 2} aria-label="Next song">
                    <svg viewBox="0 0 24 24"><path d="M17 5v14M6 5l9 7-9 7z" /></svg>
                  </button>
                  <button type="button" onClick={stop} aria-label="Stop and return to the background music">
                    <svg viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5" /></svg>
                  </button>
                </div>
              </div>
            )}
          </div>

          <ol className="pl-list">
            {songs.map((s, i) => {
              const on = cur === i;
              return (
                <li key={s.id + i}>
                  <button type="button" className={`pl-track ${on ? "is-on" : ""} ${on && state === "playing" ? "is-playing" : ""}`} onClick={() => play(i)}
                    aria-label={`${on && state === "playing" ? "Pause" : "Play"} ${s.title || "song"}${s.artist ? ` by ${s.artist}` : ""}`}>
                    <span className="pl-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="pl-thumb"><img src={youtubeThumb(s.id)} alt="" loading="lazy" decoding="async" /></span>
                    <span className="pl-meta"><b>{s.title || "Untitled"}</b>{s.artist && <small>{s.artist}</small>}</span>
                    <span className="pl-icon" aria-hidden>
                      {on && state === "playing" ? <span className="pl-eq"><i /><i /><i /></span> : <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
