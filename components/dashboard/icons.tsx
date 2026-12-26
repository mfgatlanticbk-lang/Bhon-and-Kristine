// Small stroke icons for the dashboard (24×24, currentColor).
const P: Record<string, React.ReactNode> = {
  couple: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></>,
  venues: <><path d="M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11Z" /><circle cx="12" cy="10" r="2.2" /></>,
  photos: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="m21 16-5-5-8 8" /></>,
  dress: <><path d="M9 3h6l-1 4 4 14H6l4-14-1-4Z" /></>,
  entourage: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.2c3 .2 6 2.3 6 5.8" /></>,
  invites: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  wording: <><path d="M5 7V5h14v2M12 5v14M9 19h6" /></>,
  messages: <><path d="M4 5h16v11H8l-4 4V5Z" /><path d="M8 9h8M8 12h5" /></>,
  rsvp: <><rect x="4" y="4" width="16" height="17" rx="2" /><path d="M8 2v4M16 2v4M4 10h16m-11 4 2 2 4-4" /></>,
  gifts: <><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s0 4 4 4Zm0 0s1.5-5 4-4 0 4-4 4Z" /></>,
  music: <><path d="M9 18V5l11-2v13" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></>,
  opening: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="m3 9 9 6 9-6M8 7V4h8v3" /><circle cx="12" cy="13.5" r="1.6" /></>,
  snap: <><path d="M4 8h3l2-3h6l2 3h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /></>,
  drive: <><path d="M8.5 4h7l6 10.5-3.5 6h-12L2.5 14.5Z" /><path d="M8.5 4 15 15.5M15.5 4 9 15.5M2.5 14.5h13" /></>,
  style: <><path d="M4 20 10 4h1l6 16M6.5 14h8" /><circle cx="19" cy="6" r="2.5" /></>,
  layout: <><rect x="3" y="4" width="18" height="5" rx="1" /><rect x="3" y="11" width="18" height="4" rx="1" /><rect x="3" y="17" width="18" height="3" rx="1" /></>,
  responses: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  messenger: <><path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3Z" /><path d="m7.5 13.5 3-3.2 2.2 2 3.8-3.8-3 3.2-2.2-2Z" /></>,
  viber: <><path d="M5 4.5C7 3 10 2.5 12.5 2.6c3.4.2 6 1.6 6.9 4.4.6 1.8.6 4.6 0 6.5-.9 2.8-3.5 4.1-6.7 4.3l-3 2.7v-2.9C6.9 17 5 15.7 4.4 13.3c-.6-2-.5-5 .6-8.8Z" /><path d="M9.5 7.5c.4 2.6 2.5 4.7 5 5.2l.9-1.1-1.6-1-.7.6a3.6 3.6 0 0 1-2.1-2.1l.6-.7-1-1.6Z" /></>,
  whatsapp: <><path d="m3.5 20.5 1.3-4.3A8.5 8.5 0 1 1 8 19.3Z" /><path d="M9 8.5c.2 3 3.4 6.3 6.5 6.5l1-1.5-2-1-.8.8c-1-.4-2.1-1.5-2.5-2.5l.8-.8-1-2Z" /></>,
  telegram: <><path d="M21 4 3 11l6 2.2M21 4l-3 16-9-6.8M21 4 9 13.2V19l3-3.3" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>,
  more: <><circle cx="6" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="18" cy="12" r="1.2" /></>,
  sheet: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M4 9h16M4 15h16M10 9v12" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  logout: <><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" /></>,
  chevron: <><path d="m9 6 6 6-6 6" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>,
  check: <><path d="m5 12 5 5 9-10" /></>,
  up: <><path d="m6 15 6-6 6 6" /></>,
  down: <><path d="m6 9 6 6 6-6" /></>,
  download: <><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" /></>,
  trash: <><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></>,
  edit: <><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" /></>,
  replace: <><path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4" /></>,
  left: <><path d="m15 6-6 6 6 6" /></>,
  right: <><path d="m9 6 6 6-6 6" /></>,
  share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  chat: <><path d="M12 3a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.9-1.1A8.5 8.5 0 1 0 12 3Z" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  alert: <><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></>,
};

export type IconName = keyof typeof P;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg className="db-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
