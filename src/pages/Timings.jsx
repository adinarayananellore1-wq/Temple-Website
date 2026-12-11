import { useEffect, useState } from "react";
import { p8 } from "./shared";

/* img = the small god photo shown in the round frame.
   Swamy uses p8 from ./shared.
   For Tripurantakeswara, put a photo in the /public folder named
   tripurantakeswara.jpg (or change the path below). */
const TEMPLES = [
  { name: "Sri Venkateswara Swamy", te: "శ్రీ వేంకటేశ్వర స్వామి", img: p8, open: 7 * 60, close: 19 * 60, label: ["7:00 AM", "7:00 PM"] },
  { name: "Sri Tripurantakeswara Swamy", te: "శ్రీ త్రిపురాంతకేశ్వర స్వామి", img: "/tripurantakeswara.jpg", open: 7 * 60, close: 18 * 60 + 30, label: ["7:00 AM", "6:30 PM"] },
];

const START = 5 * 60; // 5 AM
const END = 21 * 60; // 9 PM
const TICKS = ["5 AM", "9 AM", "1 PM", "5 PM", "9 PM"];

const pct = (m) => Math.min(100, Math.max(0, ((m - START) / (END - START)) * 100));

function useNowMinutes() {
  const get = () => {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  };
  const [now, setNow] = useState(get);
  useEffect(() => {
    const t = setInterval(() => setNow(get()), 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function fmtLeft(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h} hr ${m} min` : `${m} min`;
}

function TempleCard({ t, now }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isOpen = now >= t.open && now < t.close;
  const status = isOpen
    ? `Closes at ${t.label[1]}, in ${fmtLeft(t.close - now)}`
    : now < t.open
    ? `Opens at ${t.label[0]}, in ${fmtLeft(t.open - now)}`
    : `Closed for today. Opens tomorrow at ${t.label[0]}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E7C67A]/80 bg-[#FFFDF8] p-6 pl-7 shadow-[0_8px_24px_rgba(74,11,16,.08)]">
      <span className="absolute inset-y-0 left-0 w-1.5 bg-[#E8A317]" />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Small round photo of the deity */}
          {t.img && !imgFailed ? (
            <img
              src={t.img}
              alt={t.name}
              onError={() => setImgFailed(true)}
              className="h-14 w-14 flex-none rounded-full border-2 border-[#E8A317] object-cover object-top shadow-[0_4px_12px_rgba(74,11,16,.25)]"
            />
          ) : (
            <span className="grid h-14 w-14 flex-none place-items-center rounded-full border-2 border-[#E8A317] bg-gradient-to-b from-[#7A1015] to-[#4A0B10] text-[#F2B544]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 4l5 14 5-14" />
              </svg>
            </span>
          )}
          <div>
            <h3 className="m-0 text-[20px] font-bold leading-tight !text-[#7A1015]">{t.name}</h3>
            <p lang="te" className="font-telugu m-0 text-[13px] text-[#684A3D]">{t.te}</p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-semibold ${
            isOpen ? "border-green-300 bg-green-50 text-green-800" : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"}`} />
          {isOpen ? "Open now" : "Closed"}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3 text-[32px] font-bold text-[#A3171E]">
        <span>{t.label[0]}</span>
        <span className="h-px w-6 bg-[#E8A317]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#E8A317]" />
        <span className="h-px w-6 bg-[#E8A317]" />
        <span>{t.label[1]}</span>
      </div>
      <p className="m-0 mt-1 text-[15px] text-[#684A3D]">{status}</p>

      {/* Day progress bar */}
      <div className="mt-4 rounded-xl border border-[#E7C67A]/70 bg-[#FFF8E7] px-4 pb-2.5 pt-3">
        <div className="relative h-5 text-[13px] font-semibold text-[#7A1015]">
          <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${pct(t.open)}%` }}>Opens {t.label[0]}</span>
          <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${pct(t.close)}%` }}>Closes {t.label[1]}</span>
        </div>
        <div className="relative mt-1 h-3 rounded-full bg-[#EADFC0]">
          <div
            className="absolute inset-y-0 rounded-full bg-gradient-to-r from-[#F2B544] to-[#E8A317]"
            style={{ left: `${pct(t.open)}%`, width: `${pct(t.close) - pct(t.open)}%` }}
          />
          <span
            className="absolute top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#E8A317] bg-white shadow"
            style={{ left: `${pct(now)}%` }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#C2410C]" />
          </span>
        </div>
        <div className="mt-2 flex justify-between text-[13px] text-[#684A3D]">
          {TICKS.map((x) => <span key={x}>{x}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function Timings() {
  const [hh, setHh] = useState(109);
  const now = useNowMinutes();

  // measure the real header height so the section is exactly one screen tall
  useEffect(() => {
    const measureHeader = () => {
      const header = document.querySelector("header");
      if (header) setHh(Math.ceil(header.getBoundingClientRect().height));
    };
    measureHeader();
    window.addEventListener("resize", measureHeader);
    return () => window.removeEventListener("resize", measureHeader);
  }, []);

  // One clean jump to the Timings section, aligned exactly under the sticky header
  useEffect(() => {
    const goToTimings = () => {
      const el = document.getElementById("timings");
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
      const link = e.target.closest && e.target.closest('a[href="#timings"]');
      if (!link) return;
      e.preventDefault();
      history.replaceState(null, "", "#timings");
      goToTimings();
    };

    document.addEventListener("click", onClick);
    if (window.location.hash === "#timings") requestAnimationFrame(goToTimings);

    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <section
      id="timings"
      className="relative flex items-start overflow-hidden bg-gradient-to-b from-[#FFF8E7] to-[#FBEBC4]"
      style={{ minHeight: `calc(100vh - ${hh}px)` }}
    >
      <div className="relative z-[1] w-full pb-4 pt-4 md:pt-5">
        {/* Same side spacing as About; left edge lines up with the header title */}
        <div className="w-full px-4 md:px-10 xl:px-[10.2vw]">
          {/* Title */}
          <div className="mt-6 text-center">
            <h1 className="m-0 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[38px]">Darshan Timings</h1>
          </div>

          {/* Two temple cards */}
          <div className="grid gap-5 md:grid-cols-2 mt-4">
            {TEMPLES.map((t) => (
              <TempleCard key={t.name} t={t} now={now} />
            ))}
          </div>

          {/* Annaprasadam banner */}
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E7B24A]/60 bg-gradient-to-r from-[#7A1015] to-[#4A0B10] px-6 py-5 shadow-[0_14px_34px_rgba(74,11,16,.24)] sm:flex-row sm:items-center">
            <div>
              <h3 className="m-0 text-[24px] font-bold !text-[#F2B544]">Annaprasadam</h3>
              <p className="m-0 text-[17px] text-[#FFE9B8]">Served to devotees every Saturday</p>
            </div>
            <a href="#donate" className="rounded-full bg-gradient-to-b from-[#F2B544] to-[#E8A317] px-8 py-3 text-[18px] font-bold text-[#4A0B10] no-underline">
              Offer Your Seva
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}