import { useEffect, useRef, useState } from "react";

/* ---------- DUMMY DETAILS: replace with the temple's real information ---------- */
const TEMPLE_NAME = "Sri Venkateswara Swamy Temple Trust";
const ACCOUNT = [
  { label: "Account name", value: TEMPLE_NAME, wide: true },
  { label: "Account number", value: "1234 5678 9012" },
  { label: "IFSC code", value: "SBIN0001234" },
  { label: "Bank and branch", value: "State Bank of India, Uppal", wide: true },
];
const UPI_ID = "venkateswaratemple@sbi";
/* Put your QR code image in /public and set e.g. "/donate-qr.png" */
const QR_IMAGE = null;
/* ------------------------------------------------------------------------------ */

const USES = [
  { title: "Daily poojas", text: "Abhishekam, archana and nitya seva" },
  { title: "Annaprasadam", text: "Prasadam served to visiting devotees" },
  { title: "Festivals", text: "Utsavams and celebrations all year" },
  { title: "Temple upkeep", text: "Better facilities for every devotee" },
];

/* ---------- helpers ---------- */

function Icon({ d, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

/* Copy button. `icon` = small round icon button. `light` = for light backgrounds. */
function CopyButton({ text, label = "Copy", icon = false, light = false, onCopied }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
      } catch {
        document.body.removeChild(el);
        return;
      }
      document.body.removeChild(el);
    }
    setCopied(true);
    onCopied?.();
    setTimeout(() => setCopied(false), 1800);
  };

  const tone = light
    ? copied
      ? "border-[#7A1015] bg-[#7A1015] text-white"
      : "border-[#7A1015]/40 text-[#7A1015] hover:bg-[#7A1015] hover:text-white"
    : copied
    ? "border-[#F2B544] bg-[#F2B544] text-[#4A0B10]"
    : "border-[#E8B64B]/50 text-[#F2B544] hover:bg-[#F2B544] hover:text-[#4A0B10]";
  const ring = light ? "focus-visible:ring-[#7A1015]" : "focus-visible:ring-[#F2B544]";

  if (icon) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label}`}
        className={`grid h-8 w-8 flex-none place-items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 ${ring} ${tone}`}
      >
        <Icon d={copied ? "M5 12l4 4 10-10" : "M8 8h11v11H8zM5 16V5h11"} className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`flex-none rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 ${ring} ${tone}`}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

/* ---------- section ---------- */

export default function Donate() {
  const [hh, setHh] = useState(109);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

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

  // One clean jump to the Donate section, aligned exactly under the sticky header
  useEffect(() => {
    const goToDonate = () => {
      const el = document.getElementById("donate");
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
      const link = e.target.closest && e.target.closest('a[href="#donate"]');
      if (!link) return;
      e.preventDefault();
      history.replaceState(null, "", "#donate");
      goToDonate();
    };

    document.addEventListener("click", onClick);
    if (window.location.hash === "#donate") requestAnimationFrame(goToDonate);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (msg = "Copied to clipboard") => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1800);
  };

  const upiLink =
    `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
    `&pn=${encodeURIComponent(TEMPLE_NAME)}&cu=INR`;

  const allDetails = [
    ...ACCOUNT.map((a) => `${a.label}: ${a.value}`),
    `UPI ID: ${UPI_ID}`,
  ].join("\n");

  return (
    <section
      id="donate"
      className="relative flex items-start overflow-hidden bg-gradient-to-b from-[#FFF8E7] via-[#FDF0D0] to-[#FBEBC4]"
      style={{ minHeight: `calc(100vh - ${hh}px)` }}
    >
      {/* soft background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#E8B64B]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#7A1015]/10 blur-3xl" />

      <div className="relative z-[1] w-full pb-4 pt-4 md:pt-5">
        {/* Same side spacing as About and Timings */}
        <div className="w-full px-4 md:px-10 xl:px-[10.2vw]">
          {/* TITLE */}
          <div className="mt-6 text-center">
            <h1 className="m-0 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[38px]">Sacred Offerings</h1>
            <p className="mx-auto mb-0 mt-2 max-w-2xl text-[14px] leading-relaxed text-[#684A3D]">
              Every offering, big or small, is received with gratitude. Give at the temple hundi,
              by bank transfer or through UPI.
            </p>
          </div>

          {/* MAIN ROW: bank transfer | scan to donate */}
          <Reveal className="mt-5">
            <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]">
              {/* BANK TRANSFER */}
              <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border-2 border-[#E8B64B] bg-gradient-to-br from-[#81151B] via-[#650E14] to-[#43090E] p-5 text-[#FFF0CE] shadow-[0_18px_40px_rgba(74,11,16,0.25)]">
                <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-[#F2B544]/15" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-[#F2B544]/10" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full border border-[#F2B544]/60 bg-black/20 text-[#F2B544]">
                        <Icon d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18" />
                      </span>
                      <div>
                        <h3 className="m-0 text-[22px] font-bold leading-tight !text-[#F2B544]">Bank transfer</h3>
                        <p className="m-0 text-[13px] text-[#FFE9B8]">
                          Official temple account <span lang="te" className="font-telugu">· బ్యాంక్ బదిలీ</span>
                        </p>
                      </div>
                    </div>
                    <CopyButton text={allDetails} label="Copy all details" onCopied={() => showToast("All details copied")} />
                  </div>

                  <dl className="m-0 mt-5 grid grid-cols-2 gap-3">
                    {ACCOUNT.map(({ label, value, wide }) => (
                      <div
                        key={label}
                        className={`flex items-center justify-between gap-2 rounded-xl border border-[#E8B64B]/25 bg-black/15 px-3.5 py-3 ${wide ? "col-span-2" : ""}`}
                      >
                        <div className="min-w-0">
                          <dt className="text-[10.5px] font-semibold uppercase tracking-wider text-[#F2B544]">{label}</dt>
                          <dd className="m-0 break-words text-[16px] font-bold leading-snug text-white">{value}</dd>
                        </div>
                        <CopyButton icon label={label} text={value} onCopied={() => showToast(`${label} copied`)} />
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* SCAN TO DONATE */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7C67A]/80 bg-[#FFFDF8]/90 p-5 text-center shadow-[0_8px_24px_rgba(74,11,16,.08)] backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#E8A317]/70 bg-gradient-to-b from-[#FFF6DC] to-[#FCE7B2] text-[#7A1015]">
                    <Icon d="M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2" className="h-4 w-4" />
                  </span>
                  <h3 className="m-0 text-[22px] font-bold leading-tight !text-[#7A1015]">Scan to donate</h3>
                </div>
                <p lang="te" className="font-telugu m-0 mt-0.5 text-[13px] font-medium text-[#C98A12]">యూపీఐ ద్వారా విరాళం</p>

                {/* QR */}
                <div className="mt-3 grid h-[150px] w-[150px] place-items-center rounded-2xl bg-white p-2.5 shadow-[0_10px_24px_rgba(122,16,21,0.18)] ring-4 ring-[#E8B64B]/60">
                  {QR_IMAGE ? (
                    <img src={QR_IMAGE} alt="UPI QR code for temple donations" className="h-full w-full object-contain" />
                  ) : (
                    <div className="grid h-full w-full place-items-center rounded-lg border-2 border-dashed border-[#E8B64B] text-sm font-semibold text-[#7A1015]">
                      QR code
                    </div>
                  )}
                </div>

                <p className="m-0 mt-3 text-[13px] text-[#684A3D]">Scan with any UPI app, or tap the button below on your phone.</p>

                <div className="mt-2.5 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-[#E7B344]/70 bg-white/80 py-1 pl-3 pr-1.5">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#C18B24]">UPI ID</span>
                  <span className="break-all text-[14px] font-bold text-[#7A1015]">{UPI_ID}</span>
                  <CopyButton icon light label="UPI ID" text={UPI_ID} onCopied={() => showToast("UPI ID copied")} />
                </div>

                <a
                  href={upiLink}
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#F2B544] to-[#E8A317] px-7 py-2.5 text-[15px] font-bold text-[#4A0B10] no-underline shadow-lg transition hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1015]"
                >
                  Pay with UPI app
                </a>
              </div>
            </div>
          </Reveal>

          {/* WHERE YOUR SEVA GOES (plain text, no cards) */}
          <Reveal delay={120} className="mt-6">
            <div className="text-center">
              <h2 className="m-0 text-[20px] font-semibold leading-tight !text-[#7A1015] md:text-[22px]">Where your seva goes</h2>
    
            </div>

            <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-y-3 border-t border-[#E7B344]/60 p-0 pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {USES.map((item, i) => (
                <li
                  key={item.title}
                  className={`flex items-start gap-3 px-2 lg:px-5 ${i > 0 ? "lg:border-l lg:border-[#E7B344]/50" : ""}`}
                >
                  <span className="w-8 flex-none text-[22px] font-bold leading-none text-[#E7B344]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="m-0 text-[15px] font-bold leading-tight text-[#7A1015]">{item.title}</p>
                    <p className="m-0 mt-0.5 text-[13px] leading-snug text-[#684A3D]">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* SAFETY NOTICE */}
          <p className="mx-auto mb-0 mt-5 flex items-center justify-center gap-2 border-t border-[#E7B344]/60 pt-3 text-center text-[12.5px] leading-snug text-[#684A3D]">
            <Icon d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM12 8v5M12 16h.01" className="h-4 w-4 flex-none text-[#7A1015]" />
            <span>
              <strong className="text-[#7A1015]">Stay safe.</strong> The temple never asks for donations through
              personal phone numbers or links in messages. Check the account name before you pay.
            </span>
          </p>
        </div>
      </div>

      {/* COPY TOAST */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#4A0B10] px-5 py-2.5 text-sm font-semibold text-[#F2B544] shadow-xl transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {toast}
      </div>
    </section>
  );
}