import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Bhon and Kristine": the site shows the groom first.
  groom: "Bhon",
  bride: "Kristine",
  groomFull: "Bhon Sapuay",
  brideFull: "Kristine Tiamzon",
  monogram: ["K", "B"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from newMonogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // ivory lettering for the dark loading screen and the hero photo (made from coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 4:30 PM, reception to follow at the same venue
  dateISO: "2027-01-09T16:30:00+08:00",
  dateLabel: "January 9, 2027",
  endISO: "2027-01-09T22:00:00+08:00", // end of the reception (for search engines' event listing)

  meta: {
    title: "Bhon & Kristine · January 9, 2027 · Wedding Invitation",
    description: "Together with their families, Bhon & Kristine joyfully invite you to celebrate their wedding on Saturday, January 9, 2027 at 4:30 PM — ceremony and reception at Casa Alva, San Jose, Tarlac City. Open your invitation and kindly RSVP by December 26, 2026.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/LinkPreview.png)
    image: "/og/LinkPreview.png",
    imageWidth: 1731, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 908,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Libu%20Libong%20Buwan%20(Uuwian)%20-%20Kyle%20Raphael%20(Lyrics).mp3",

  // Ceremony and reception are both at Casa Alva: components/Venues.tsx shows them as one "Ceremony & Reception" card.
  ceremony: {
    label: "Ceremony",
    name: "Casa Alva",
    address: "San Jose, Tarlac City, Tarlac",
    time: "4:30 PM",
    image: "ceremony",
    images: ["/images/details/details_1.webp", "/images/details/details_2.webp", "/images/details/details_3.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/8G1eigPfiSAQ6KFCA",
  },
  reception: {
    label: "Reception",
    name: "Casa Alva",
    address: "San Jose, Tarlac City, Tarlac",
    time: "To follow",
    image: "reception",
    images: [] as string[],
    mapUrl: "https://maps.app.goo.gl/8G1eigPfiSAQ6KFCA",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // "" hides the section
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "From Miles to Forever",
    intro: "This is our story. Not a perfect love story, but a love that stayed, grew, and never gave up.",
    chapters: [
      { when: "High School", title: "Where It Began", image: "/images/portrait/couples%20(10).webp",
        text: "Our love story began when we were young, back in high school, when we never imagined that the person who once made our hearts flutter would eventually become the person we would spend our lives with." },
      { when: "Miles Apart", title: "A Long-Distance Love", image: "/images/portrait/couples%20(12).webp",
        text: "Ours was never an easy journey. From the very beginning, we faced the challenges of a long-distance relationship. There were miles between us, days when we wished we could be together, and moments when all we had were phone calls, messages, and the promise that distance would never change what we had." },
      { when: "Through the Years", title: "Choosing Each Other", image: "/images/portrait/couples%20(15).webp",
        text: "Through the years, we learned that love is not simply about being together every day. It is about trust, patience, understanding, sacrifice, and choosing one another even when things are difficult. We grew together, faced challenges together, celebrated milestones, and held on to the dreams we once shared as young lovers." },
      { when: "Almost Six Years", title: "A Beautiful New Page", image: "/images/portrait/couples%20(18).webp",
        text: "And now, after almost six years of loving each other, we are finally turning another beautiful page in our story. From high school sweethearts to long-distance lovers, from countless goodbyes to a lifetime of togetherness, our journey has led us here." },
      { when: "January 9, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(22).webp",
        text: "On January 9, 2027, we will no longer count the miles between us. Instead, we will begin counting the beautiful days of our forever." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "4:00 PM", label: "Guest Arrival", place: "Casa Alva", note: "Kindly be seated 30 minutes before the ceremony" },
    { time: "4:30 PM", label: "Wedding Ceremony", place: "Casa Alva" },
    { time: "5:30 PM", label: "Photo Session" },
    { time: "6:30 PM", label: "Reception", place: "Casa Alva", icon: "program" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Tarlac",
    intro: "Staying a little longer? Here are a few places we love near Casa Alva.",
    spots: [] as Spot[],
  },

  // Color motif: Champagne & Terracotta
  motif: [
    { name: "Burnt Terracotta", hex: "#B65F3D" },
    { name: "Clay Rose", hex: "#D18A68" },
    { name: "Soft Champagne", hex: "#E8D2B8" },
    { name: "Ivory Cream", hex: "#F5EBDD" },
    { name: "Antique Bronze", hex: "#A77B54" },
  ],

  dressCode: {
    subtitle: "Champagne & Terracotta", // under the title (the motif's name); "" = none
    guideImage: "/images/details/guest-attire.webp", // attire illustration under the banner (made from guestAttire.png); "" = none
    showGuide: true,
    kind: "Formal Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "We would love to see you in our wedding colors: terracotta, champagne, ivory and bronze. Kindly avoid white, as it is reserved for the bride.", // "" = none
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Barong Tagalog or a suit in champagne or beige, dark slacks and leather shoes",
        ladies: "Formal floor-length gowns in champagne, warm beige or antique bronze",
        colors: ["#E8D2B8", "#D9BFA3", "#A77B54"],
        image: "",
        hidden: false,
      },
      {
        title: "Entourage",
        gentlemen: "Suits in warm beige or champagne with a terracotta necktie and brown leather shoes",
        ladies: "Floor-length gowns in burnt terracotta or clay rose",
        colors: ["#B65F3D", "#9A452D", "#D18A68", "#E8D2B8"],
        image: "",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Long-sleeved polo, barong or suit in neutral or earth tones, with slacks and closed shoes",
        ladies: "Long or cocktail dresses in terracotta, clay rose, champagne, beige or bronze",
        colors: ["#B65F3D", "#D18A68", "#E8D2B8", "#D9BFA3", "#A77B54"],
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
    // the attire rows (picture on one side, heading, words and color circles on the other, sides alternating);
    // when there is at least one, they replace the guide image, color circles and dropdowns above
    attire: [
      {
        title: "Principal Sponsors",
        subtitle: "",
        text: "We would be delighted if our Principal Sponsors could grace the occasion in any of the following shades:",
        image: "/images/details/sponsors.webp", // made from sponsors.png
        colors: ["#BE6A52", "#E2A89A"],
      },
      {
        title: "Guests",
        subtitle: "Semi-Formal / Formal Attire",
        text: "(earth tones, neutrals and soft colors)",
        image: "/images/details/guest.webp", // made from guest.png
        colors: ["#C9A688", "#AD896F", "#D99F93", "#BB7B67", "#9F5838", "#974225", "#565553"],
      },
    ] as AttireRow[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "Tiamzon & Sapuay",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Mr. Willie C. Tiamzon", nickname: "", role: "Father of the Bride", status: "approved" },
    { name: "Mrs. Epifania C. Tiamzon", nickname: "", role: "Mother of the Bride", status: "approved" },
    { name: "Mr. Bonifacio M. Sapuay", nickname: "", role: "Father of the Groom", status: "approved" },
    { name: "Mrs. Jeraldine T. Sapuay", nickname: "", role: "Mother of the Groom", status: "approved" },
    { name: "Hon. Genaro \"Aro\" Mendoza", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Isabel Fe V. Venzon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rolly Ferdinand Basco", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Evangeline D. Torres", nickname: "", role: "Ninang", status: "approved" },
    { name: "Hon. Henry De Leon", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Lorena T. Manalo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Allan R. Gatpolintan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rosemarie O. Mata", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Romeo C. Capili", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Clemen T. Tiamzon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Junjun P. Lugay", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Theresa Martinez", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Joel M. Teofilo", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Florence T. Teofilo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Prudencio M. Teofilo Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Cenayda B. Teofilo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rogelio Doton", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Perlita M. Sapuay", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jerry Dicipulo", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Precy V. Bareng", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Fernando Sandoval", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Jennipin S. Longga", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Norberto Marcos Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Bella Membrillos", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Manuel Barrocan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Juliet Manuel", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Chito Corpus", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Mary Valdez", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jose Pepito Mendoza", nickname: "", role: "Ninong", status: "approved" },
    { name: "Hon. Riza Eugenio-Joaquin", nickname: "", role: "Ninang", status: "approved" },
    { name: "Jeric Ryan T. Sapuay", nickname: "", role: "Best Man", status: "approved" },
    { name: "Mileyvonne Tiamzon", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "Rhonnel Ayuro", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Junah Myka B. Teofilo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Rea Reign S. Laxamana", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jerlyn T. Sapuay", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Karl Daven P. Andres", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Paulyn Mitch D. Sapongay", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Hubert D. Marcos", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Portia Mae P. Romero", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Jerson T. Sapuay", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Miguel Karlos C. Tiamzon", nickname: "", role: "Coin Bearer", status: "approved" },
    { name: "Ashton Cervelo T. Tiamzon", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Sean Timothy M. Sapuay", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Cassandra Elisse S. Tiamzon", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Stella Anastasia T. Tiamzon", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Ashtrid Elysse T. Tiamzon", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Arianna Gabrielle D. Tiamzon", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Faith Gabrielle D. Barrocan", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  texts: {} as Record<string, string>, // reworded headings and buttons, by key (see lib/texts.ts)

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "December 26, 2026",
    // "A note on guests"
    message:
      "Our wedding is strictly by invitation, and a plus one is by invitation only. Kindly confirm your attendance through this website on or before December 26, 2026. For questions, please reach out to Bhon or Kristine.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // the message box in the RSVP form. Names not on the guest list always write one: it's their request to be added.
    messageField: "off" as "off" | "optional" | "required",
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Wedding Reminders",
    intro: "A few notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(20).webp", "/images/portrait/couples%20(24).webp",
      "/images/portrait/couples%20(21).webp", "/images/portrait/couples%20(23).webp",
    ] as string[],
    items: [
      { title: "Unplugged Ceremony", text: "We kindly ask for minimal photography during the ceremony, and please avoid blocking our official photographers. Feel free to take pictures after the vows." },
      { title: "Formal Attire", text: "Please come in formal attire in our wedding colors: terracotta, champagne, ivory and bronze. Kindly avoid white-colored attire." },
      { title: "Arrival", text: "Kindly arrive at Casa Alva by 4:00 PM. The wedding ceremony begins at 4:30 PM." },
      { title: "Reception", text: "The reception follows right after the ceremony at Casa Alva. Join us for dinner, laughter and dancing." },
      { title: "Seating", text: "All guests will have assigned seats. Kindly follow your assigned seat — our ushers will be happy to help you." },
      { title: "Plus One", text: "Our wedding is strictly by invitation. A plus one is by invitation only." },
      { title: "RSVP", text: "Kindly confirm your attendance through our website on or before December 26, 2026." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "Your presence at our wedding is already the greatest gift we could ask for. However, should you wish to give us something more, a monetary gift would be greatly appreciated as we begin this new chapter of our lives together.\n\nThank you for being part of our love story. Your love and generosity mean so much to us.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["stay", "explore"] as string[], // Where to Stay / Explore: no hotels or places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow", // the venue (ceremony & reception) is named above it on the card
    showReception: false, // the reception is at the same venue as the ceremony
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 09 · 27"] as string[],
    bouquet: "/decoration/flower-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    liner: "/images/details/envelope-liner.webp", // printed paper inside the envelope and its flap; "" = the drawn stripes & peonies
    seal: "/monogram/sealwaxnew.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      schedule: { d: "/images/landscape/couples%20(6).webp" }, // above "Order of the Day" (fades out at the bottom)
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/portrait/couples%20(13).webp", d: "/images/portrait/couples%20(13).webp" },
      entourage: { m: "/images/portrait/couples%20(25).webp", d: "/images/portrait/couples%20(25).webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(13).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(3).webp" },
      envRight: { m: "/images/portrait/couples%20(15).webp" },
      envCenter: { m: "/images/portrait/couples%20(25).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(7).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type AttireRow = { title: string; subtitle?: string; text?: string; image?: string; colors: string[]; hidden?: boolean };
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  schedule: "Order of the Day photo",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
