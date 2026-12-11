import { useEffect, useState } from "react";
import { p1, p8, Icon, Divider } from "./shared";

const FEATURES = [
  { title: "Seven-Door Entrance", text: "Modelled after the seven hills of Tirumala", icon: "M5 21V10a7 7 0 0 1 14 0v11M9 21v-8a3 3 0 0 1 6 0v8M3 21h18" },
  { title: "Tirupati-Style Rituals", text: "Daily poojas in the Tirumala tradition", icon: "M12 3c2 3 2 5 0 7-2-2-2-4 0-7zM3 13h18a9 8 0 0 1-18 0z" },
  { title: "Sacred Homams", text: "Sudarsana, Bhuvaraha & Lakshmi Narasimha", icon: "M7 4v7a5 5 0 0 0 10 0V4M12 7v10" },
  { title: "Saturday Annaprasadam", text: "Food served to devotees every Saturday", icon: "M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" },
];

export default function About() {
  const [hh, setHh] = useState(109);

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

  // One clean jump to the About section, aligned exactly under the sticky header
  useEffect(() => {
    const goToAbout = () => {
      const el = document.getElementById("about");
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
      const link = e.target.closest && e.target.closest('a[href="#about"]');
      if (!link) return;
      e.preventDefault();
      history.replaceState(null, "", "#about");
      goToAbout();
    };

    document.addEventListener("click", onClick);
    if (window.location.hash === "#about") requestAnimationFrame(goToAbout);

    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <section
      id="about"
      className="relative flex items-center overflow-hidden bg-gradient-to-b from-[#FFF8E7] to-[#FBEBC4]"
      style={{ minHeight: `calc(100vh - ${hh}px)` }}
    >
      {/* Background photo */}
      <div
        aria-hidden="true"
        className="bg-zoom pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.22] [filter:sepia(.25)_contrast(1.05)]"
        style={{ backgroundImage: `url(${p1})` }}
      />
      {/* Soft overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,231,.80)_0%,rgba(255,248,231,.40)_45%,rgba(248,230,184,.85)_100%)]"
      />

      <div className="relative z-[1] w-full pb-16 pt-2">
        {/* Same space on the left and right; left edge lines up with the header title */}
        <div className="w-full px-4 md:px-10 xl:px-[10.2vw]">
          {/* Centered title + Telugu line */}
          <div className="mb-3 text-center">
            <h1 className="m-0 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[34px]">About the Temple</h1>
      
          </div>

          {/* Story + deity card */}
          <div className="grid items-center gap-5 md:grid-cols-[1.4fr_.6fr] md:gap-8">
            {/* Our Story block */}
            <div>
              <div className="label !text-[#C98A12]">Our Story</div>
              <h2 className="my-1 text-[20px] font-semibold leading-tight !text-[#7A1015] md:text-[24px]" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                Born from the Sankalpa of Tirumala Devotees
              </h2>
              <Divider align="left" />
              <p className="mb-2 mt-2 text-[15px] leading-[1.55] text-[#3A0A0E]">
                Every month, our devotees climb the Tirumala hill to seek the blessings of Sri Venkateswara. Over the years, a wish grew among us: to build a temple to the Lord in our own region, so that more devotees may receive the same blessings. With the Swamy’s grace, this temple began and was named{" "}
                <b className="text-[#A3171E]">Sri Giri Sankalpasidhi Sri Venkateswara Swamy Temple</b>.
              </p>
              <p className="mb-3 text-[15px] leading-[1.55] text-[#3A0A0E]">Devotees are welcome to take part in sevas and in the temple’s development.</p>
              <a className="btn btn-red" href="#timings">Know More About Our Temple</a>
            </div>

            {/* Deity: landscape rectangle card (smaller) */}
            <div className="mx-auto w-full max-w-[320px] rounded-2xl border-2 border-[#E7B24A] bg-gradient-to-b from-[#7A1015] to-[#4A0B10] p-2 text-center shadow-[0_14px_34px_rgba(74,11,16,.24)] md:ml-auto md:mr-0">
              <img
                src={p8}
                alt="Sri Venkateswara Swamy"
                className="block aspect-[16/11] w-full rounded-xl border border-[#F2B544]/60 object-cover object-center"
              />
              <div className="font-telugu pt-1.5 text-[15px] font-medium text-[#F2B544]">శ్రీ వేంకటేశ్వర స్వామి</div>
              <div className="font-telugu pb-0.5 text-[10px] text-[#FFE9B8]/85">ఓం నమో వేంకటేశాయ</div>
            </div>
          </div>

          {/* 4 feature cards */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group flex flex-col items-center rounded-2xl border border-[#E7C67A]/80 bg-[#FFFDF8]/90 px-3 py-3 text-center shadow-[0_6px_20px_rgba(74,11,16,.06)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#E8A317] hover:bg-white hover:shadow-[0_12px_26px_rgba(122,16,21,.12)]"
              >
                <span className="mb-1 grid h-9 w-9 place-items-center rounded-full border border-[#E8A317]/70 bg-gradient-to-b from-[#FFF6DC] to-[#FCE7B2] transition-transform duration-200 group-hover:scale-105">
                  <Icon d={f.icon} />
                </span>
                <h3 className="m-0 text-[15px] !text-[#7A1015]">{f.title}</h3>
                <p className="m-0 mt-0.5 text-[13px] leading-snug text-[#684A3D]">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}