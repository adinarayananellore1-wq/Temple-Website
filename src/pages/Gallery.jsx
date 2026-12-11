import { useState, useEffect, useRef } from "react";
import { p1, p2, p3, p4, p5, p6 } from "./shared";

/* ---------------------------------------------------------------
   PHOTOS  – add new photos here. `cat` must match a FILTERS value.
---------------------------------------------------------------- */
const FILTERS = ["All", "Swamy", "Alankaram", "Temple"];

const GALLERY = [
  { src: p1, pos: "center 30%", caption: "Sri Venkateswara Swamy", cat: "Swamy" },
  { src: p2, pos: "center 28%", caption: "Sri Venkateswara Swamy", cat: "Swamy" },
  { src: p3, pos: "center 35%", caption: "Divine alankaram", cat: "Alankaram" },
  { src: p4, pos: "center 50%", caption: "Sri Venkateswara Swamy", cat: "Swamy" },
  { src: p5, pos: "center 28%", caption: "Temple from above", cat: "Temple" },
  { src: p6, pos: "center 30%", caption: "Above the gopuram", cat: "Temple" },
];

/* Photo strip settings
   CARD_MIN / CARD_MAX = the photo width is picked automatically so the
                         photos fit the screen height, but never
                         smaller / bigger than these.
   SPEED               = pixels moved per second (lower = slower)
   PAUSE_ON_HOVER      = true: strip stops while the mouse is on it.
   PAGE_OVERHEAD       = height of heading + chips + note + paddings.
                         If space is left at the bottom, make it smaller;
                         if the note gets cut off, make it bigger. */
const CARD_MIN = 200;
const CARD_MAX = 300;
const GAP = 16;
const SPEED = 35;
const PAUSE_ON_HOVER = true;
const PAGE_OVERHEAD = 260;

/* ---------------------------------------------------------------
   YOUTUBE CHANNEL  – paste the temple's channel link here, e.g.
   "https://www.youtube.com/@yourchannel"
   While it is empty, the "Visit YouTube Channel" button opens a
   YouTube search for the temple's name instead.
---------------------------------------------------------------- */
const CHANNEL_URL = "";
const CHANNEL_FALLBACK =
  "https://www.youtube.com/results?search_query=" +
  encodeURIComponent("Sankalpa Siddhi Sri Venkateswara Swamy Temple Trust Renigunta");
const channelHref = CHANNEL_URL || CHANNEL_FALLBACK;

/* ---------------------------------------------------------------
   VIDEOS  – `id` is the part after youtu.be/ (before ?si=) or
   after v= in the YouTube link.
   titleTe = Telugu title (big), title = English title (small).
---------------------------------------------------------------- */
const VIDEOS = [
  {
    id: "Jv4AbpSVYCg",
    titleTe: "సంకల్ప సిద్ధి శ్రీ వేంకటేశ్వర స్వామి దర్శనం",
    title: "Sri Venkateswara Swamy Darshan",
  },
  {
    id: "O3nbxg33xd0",
    titleTe: "వైకుంఠ చతుర్దశి ప్రత్యేకం – సంకల్ప సిద్ధి శ్రీ వేంకటేశ్వర స్వామి ఆలయం",
    title: "Vaikuntha Chaturdashi Special",
  },
  {
    id: "1DcUVvgoQBA",
    titleTe: "నూతన ఆలయ ప్రతిష్ఠా మహోత్సవాలకు ఆహ్వానం",
    title: "Invitation to the Temple Pratishtha Mahotsavam",
  },
  {
    id: "9kNi_0Uyp6U",
    titleTe: "సంకల్ప సిద్ధి శ్రీ వేంకటేశ్వర స్వామి ఆలయ నిర్మాణం",
    title: "Temple Construction",
  },
];

const thumbUrl = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

/* ---------------------------------------------------------------
   PHOTO CARD  (`copy` = repeated card used only for the endless loop)
---------------------------------------------------------------- */
function PhotoCard({ g, onOpen, cardW, copy = false }) {
  return (
    <figure
      aria-hidden={copy ? "true" : undefined}
      style={{ width: cardW, marginRight: GAP }}
      className="group relative m-0 flex-none overflow-hidden rounded-2xl border-2 border-[#F2B544] bg-[#F8E6B8] shadow-[0_6px_18px_rgba(74,11,16,0.18)] transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(74,11,16,0.3)]"
    >
      <button
        type="button"
        tabIndex={copy ? -1 : 0}
        onClick={() => onOpen(g.src)}
        aria-label={`Open photo: ${g.caption}`}
        className="block w-full cursor-zoom-in border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#4A0B10]"
      >
        <img
          src={g.src}
          alt={copy ? "" : g.caption}
          loading="lazy"
          draggable={false}
          style={{ objectPosition: g.pos }}
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </button>

      {/* zoom icon (top right, on hover) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-[#F2B544] text-[#4A0B10] opacity-0 shadow transition duration-300 group-hover:opacity-100"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
        </svg>
      </span>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent via-[#4A0B10]/60 to-[#4A0B10]/95 px-3 pb-2.5 pt-9">
        <span className="block text-[13px] font-semibold leading-tight text-[#FFE9B8]">{g.caption}</span>
      </figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------
   VIDEO CARD – thumbnail with play button; clicking plays the
   video right inside the card (YouTube loads only when clicked).
---------------------------------------------------------------- */
function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7C67A]/80 bg-[#FFFDF8] shadow-[0_8px_24px_rgba(74,11,16,.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E8A317] hover:shadow-[0_14px_30px_rgba(122,16,21,.16)]">
      <div className="relative aspect-video w-full overflow-hidden bg-[#4A0B10]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#F2B544]"
          >
            <img
              src={thumbUrl(video.id)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-[#4A0B10]/25 transition group-hover:bg-[#4A0B10]/10" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#F2B544] text-[#4A0B10] shadow-[0_0_0_6px_rgba(242,181,68,0.35)] transition duration-300 group-hover:scale-110">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 py-3">
        <h3 lang="te" className="m-0 line-clamp-2 text-[15px] font-bold leading-snug !text-[#7A1015]">
          {video.titleTe}
        </h3>
        <p className="m-0 mt-1 line-clamp-1 text-[12px] font-semibold uppercase tracking-wide text-[#B45309]">
          {video.title}
        </p>
        <span className="mt-auto pt-2 text-[13px] text-[#684A3D]">Watch Video</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   PAGE
---------------------------------------------------------------- */
export default function Gallery({ onOpen }) {
  const [filter, setFilter] = useState("All");
  const [hh, setHh] = useState(109);
  const [vw, setVw] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1400));
  const [cardW, setCardW] = useState(250);
  const stripRef = useRef(null);

  const shown = filter === "All" ? GALLERY : GALLERY.filter((g) => g.cat === filter);

  /* measure the real header height (used to size the photos) */
  useEffect(() => {
    const measureHeader = () => {
      const header = document.querySelector("header");
      if (header) setHh(Math.ceil(header.getBoundingClientRect().height));
    };
    measureHeader();
    window.addEventListener("resize", measureHeader);
    return () => window.removeEventListener("resize", measureHeader);
  }, []);

  /* pick the photo size so the photos fit the screen height */
  useEffect(() => {
    const fit = () => {
      const available = window.innerHeight - hh - PAGE_OVERHEAD; // height left for the photos
      const w = Math.round(available * 0.75); // cards are 3:4
      setCardW(Math.max(CARD_MIN, Math.min(CARD_MAX, w)));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [hh]);

  /* measure the strip so the loop always has enough photos to fill the full width */
  useEffect(() => {
    const measure = () => {
      if (stripRef.current) setVw(stripRef.current.clientWidth || window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  /* menu link "Gallery": land exactly under the sticky header
     (same method as Donate, About and Timings) */
  useEffect(() => {
    const goToGallery = () => {
      const el = document.getElementById("gallery");
      if (!el) return;

      const place = () => {
        const header = document.querySelector("header");
        const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
        const diff = el.getBoundingClientRect().top - headerBottom;
        if (Math.abs(diff) > 1) window.scrollBy({ top: diff, behavior: "instant" });
      };

      place();
      requestAnimationFrame(() => {
        place();
        requestAnimationFrame(place);
      });
    };

    const onClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href="#gallery"]');
      if (!link) return;
      e.preventDefault();
      history.replaceState(null, "", "#gallery");
      goToGallery();
    };

    document.addEventListener("click", onClick);
    if (window.location.hash === "#gallery") requestAnimationFrame(goToGallery);

    return () => document.removeEventListener("click", onClick);
  }, []);

  const unit = cardW + GAP;
  const setWidth = shown.length * unit;
  const reps = Math.max(1, Math.ceil(vw / setWidth));
  const oneHalf = Array.from({ length: reps }, () => shown).flat();
  const duration = Math.round((oneHalf.length * unit) / SPEED);

  return (
    <section id="gallery">
      {/* local styles for the endless, non-stop scroll */}
      <style>{`
        @keyframes gallery-drift {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .gallery-track { animation: gallery-drift linear infinite; will-change: transform; }
        ${PAUSE_ON_HOVER ? ".gallery-track:hover { animation-play-state: paused; }" : ""}
        @media (prefers-reduced-motion: reduce) {
          .gallery-track { animation: none; }
          .gallery-strip { overflow-x: auto; }
        }
      `}</style>

      {/* ============ PART 1: PHOTOS ============ */}
      {/* pb-6 = space under the photo strip */}
      <div className="pb-6 pt-4">
        <div className="w-full">
          {/* HEADING: same style as the About and Donate pages */}
          <div className="mt-6 text-center">
            <h1 className="m-0 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[34px]">
              Gallery
            </h1>

            {/* filter chips */}
            <div role="tablist" aria-label="Filter photos" className="mb-2 mt-4 flex flex-wrap justify-center gap-2.5">
              {FILTERS.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f)}
                    className={`cursor-pointer rounded-full border-2 px-5 py-1.5 text-sm font-semibold shadow-sm transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0B10] ${
                      active
                        ? "border-[#4A0B10] bg-[#4A0B10] text-[#FFE9B8] shadow-md"
                        : "border-[#F2B544] bg-transparent text-[#4A0B10] hover:-translate-y-0.5 hover:bg-[#F8E6B8]"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FULL-WIDTH photo strip: runs from the left edge to the right edge, never stops */}
          <div ref={stripRef} className="gallery-strip mt-2 w-full overflow-hidden py-2">
            <div
              key={`${filter}-${cardW}`}
              className="gallery-track flex w-max"
              style={{ animationDuration: `${duration}s` }}
            >
              {oneHalf.map((g, n) => (
                <PhotoCard key={`a-${n}`} g={g} onOpen={onOpen} cardW={cardW} />
              ))}
              {oneHalf.map((g, n) => (
                <PhotoCard key={`b-${n}`} g={g} onOpen={onOpen} cardW={cardW} copy />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============ PART 2: TEMPLE VIDEOS ============ */}
      {/* py-10 = space above and below this part */}
      <div className="bg-gradient-to-b from-[#FFF8E7] to-[#FBEBC4] py-10">
        {/* Same side spacing as About, Timings and Donate */}
        <div className="w-full px-4 md:px-10 xl:px-[10.2vw]">
          {/* HEADING */}
          <div className="text-center">
            <p className="m-0 text-[12px] font-bold uppercase tracking-[0.3em] text-[#C98A12]">Temple Videos</p>
            <h1 className="m-0 mt-1 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[38px]">
              Darshan Videos
            </h1>
            <p lang="te" className="font-telugu m-0 mt-1 text-[16px] font-medium text-[#C98A12]">
              ఎక్కడి నుండైనా శ్రీ వేంకటేశ్వర స్వామి దర్శనం
            </p>
            <div className="mx-auto mt-2 h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent via-[#E8A317] to-transparent" />
            <p className="mx-auto mb-0 mt-3 max-w-2xl text-[14px] leading-relaxed text-[#684A3D]">
              Witness the sacred atmosphere, devotional activities and special celebrations of our
              temple. Devotees who cannot travel can watch the darshan online.
            </p>
          </div>

          {/* VIDEO CARDS */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VIDEOS.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>

          {/* BOTTOM BAR */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#E7B344]/60 pt-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="m-0 text-[18px] font-bold !text-[#7A1015]">A Glimpse of Divine Grace</h3>
              <p className="m-0 mt-0.5 text-[13px] text-[#684A3D]">
                Stay connected through devotional videos and temple celebrations.
              </p>
            </div>
            <a
              href={channelHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-none items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A1015] to-[#4A0B10] px-6 py-2.5 text-[14px] font-bold text-[#F2B544] no-underline shadow-lg transition hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1015]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M10 8.5v7l6-3.5z" fill="currentColor" />
              </svg>
              Visit YouTube Channel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}