import { useState } from "react";
import { logo, NAV, useActiveSection } from "./shared";

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#F2B544]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.2" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#F2B544]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function TopBar({ onNav }) {
  return (
    <div className="border-b border-[#F2B544]/20 bg-[#3B080C] text-[11.5px] text-[#FFE9B8]">
      <div className="mx-auto flex max-w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-[5px] sm:px-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[1.5px] text-[#F2B544]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2B544]" />
            Om Namo Venkatesaya
          </span>
          <span className="hidden text-[#F2B544]/40 md:inline">|</span>
          <span className="hidden items-center gap-1.5 text-[#FFE9B8]/90 md:inline-flex">
            <PinIcon />
            Renikunta, Rajapet Mandal, Yadadri-Bhuvanagiri Dist., Telangana
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[#FFE9B8]/95">
            <ClockIcon />
            Daily Darshan: 7:00 AM – 7:00 PM
          </span>
          <a href="#contact" onClick={(e) => onNav(e, "contact")} className="hidden font-medium text-[#F2B544] no-underline hover:underline sm:inline">
            Directions Map
          </a>
          <a href="#timings" onClick={(e) => onNav(e, "timings")} className="hidden text-[#FFE9B8] no-underline hover:text-[#F2B544] sm:inline">
            Location &amp; Hours
          </a>
          <span className="text-[#F2B544]/40">|</span>
          <span className="inline-flex items-center">
            <a href="#" onClick={(e) => e.preventDefault()} className="font-bold text-[#F2B544] no-underline">EN</a>
            <span className="mx-1">/</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="font-telugu text-[#FFE9B8] no-underline hover:text-[#F2B544]">తెలుగు</a>
          </span>
        </div>
      </div>
    </div>
  );
}

function Header({ active, onNav }) {
  const [open, setOpen] = useState(false);

  // scroll to the section, then close the mobile menu
  const go = (e, id) => {
    onNav(e, id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E9D3A3] bg-white/95 shadow-[0_2px_12px_rgba(74,11,16,.06)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-full items-center justify-between gap-3 px-4 py-1 sm:px-10">
        {/* Logo + name */}
        <a href="#home" onClick={(e) => go(e, "home")} className="flex min-w-0 items-center gap-2 font-bold leading-tight text-[#7A1015] no-underline" style={{ fontFamily: "'Noto Serif',serif" }}>
          <img
            src={logo}
            alt="Sri Giri Sankalpasidhi Sri Venkateswara Swamy Temple logo"
            className="-ml-2 h-[56px] w-auto shrink-0 object-contain mix-blend-multiply [filter:contrast(1.12)_saturate(1.05)] sm:h-[78px]"
          />
          <span className="text-[13px] leading-snug sm:text-[16px]">
            Sri Giri Sankalpasidhi Sri Venkateswara Swamy Temple
            <small className="font-telugu mt-1 block text-[11px] font-medium leading-snug text-[#8A5A3C] sm:text-[12px]">
              శ్రీ గిరి సంకల్పసిద్ధి శ్రీ వేంకటేశ్వర స్వామి దేవాలయం
            </small>
          </span>
        </a>

        {/* Desktop menu */}
        <div className="hidden shrink-0 items-center gap-x-8 md:flex">
          <nav aria-label="Main menu" className="flex items-center gap-x-3.5 xl:gap-x-4">
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                aria-current={active === id ? "true" : undefined}
                className={`border-b-2 py-1.5 text-[13.5px] no-underline transition-colors hover:text-[#A3171E] ${active === id ? "border-[#C88A1E] font-bold text-[#7A1015]" : "border-transparent font-medium text-[#3A1A14]"}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={(e) => go(e, "contact")}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#5E0C12] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[1.1px] text-[#FFE9B8] no-underline shadow-sm transition-colors hover:bg-[#7A1015] hover:text-white"
          >
            <PinIcon />
            Visit &amp; Location
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="shrink-0 cursor-pointer rounded-md border border-[#E9D3A3] bg-transparent p-2 text-[#7A1015] md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav aria-label="Mobile menu" className="border-t border-[#E9D3A3] bg-white px-4 pb-4 pt-2 md:hidden">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => go(e, id)}
              aria-current={active === id ? "true" : undefined}
              className={`block border-l-4 px-3 py-2.5 text-[15px] no-underline ${active === id ? "border-[#C88A1E] bg-[#FFF6DD] font-bold text-[#7A1015]" : "border-transparent font-medium text-[#3A1A14]"}`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => go(e, "contact")}
            className="mt-3 flex items-center justify-center gap-1.5 rounded-md bg-[#5E0C12] px-3.5 py-2.5 text-[12px] font-bold uppercase tracking-[1.1px] text-[#FFE9B8] no-underline"
          >
            <PinIcon />
            Visit &amp; Location
          </a>
        </nav>
      )}
    </header>
  );
}

export default function Navbar({ onNav }) {
  const active = useActiveSection();
  return (
    <>
      <TopBar onNav={onNav} />
      <Header active={active} onNav={onNav} />
    </>
  );
}