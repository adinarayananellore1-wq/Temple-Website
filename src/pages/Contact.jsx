import { useEffect, useState } from "react";

/* ---------------------------------------------------------------
   EDIT THESE – everything on the page reads from here
---------------------------------------------------------------- */
const TEMPLE = {
  name: "Sri Giri Sankalpasidhi Sri Venkateswara Swamy Temple",
  address: "Renikunta, Rajapet Mandal, Yadadri-Bhuvanagiri District, Telangana",
  phone: "+91 98765 43210", // dummy - replace with the real number
  whatsapp: "919876543210", // dummy - digits only, with country code
  email: "info@srivenkateswaratemple.org", // dummy - replace with the real email
  opens: 7 * 60, // 7:00 AM (minutes from midnight)
  closes: 19 * 60, // 7:00 PM
};

const MAP_QUERY = `${TEMPLE.name}, ${TEMPLE.address}`;
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

const TOPICS = ["General", "Pooja & Seva", "Donation", "Group visit"];
const MSG_MAX = 500;

/* ---------------------------------------------------------------
   SMALL HELPERS
---------------------------------------------------------------- */
const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {d.map((p, i) => <path key={i} d={p} />)}
  </svg>
);

const ICONS = {
  phone: ["M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"],
  chat: ["M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6A8.4 8.4 0 0 1 12.5 3H13a8.5 8.5 0 0 1 8 8z"],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M22 6l-10 7L2 6"],
  pin: ["M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z", "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  copy: ["M9 9h11v11H9z", "M5 15H4V4h11v1"],
  check: ["M20 6L9 17l-5-5"],
  nav: ["M3 11l19-9-9 19-2-8-8-2z"],
};

/* 12-hour label from minutes since midnight, e.g. 1140 -> "7:00 PM" */
const fmt = (min) => {
  const h = Math.floor(min / 60), m = min % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

/* Open / closed is worked out in Indian time, whatever the visitor's timezone */
function minutesInIndia() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const h = +parts.find((p) => p.type === "hour").value;
  const m = +parts.find((p) => p.type === "minute").value;
  return h * 60 + m;
}
function useTempleStatus() {
  const calc = () => {
    const t = minutesInIndia();
    const open = t >= TEMPLE.opens && t < TEMPLE.closes;
    if (open) {
      const soon = TEMPLE.closes - t <= 60;
      return { open, soon, label: soon ? `Closing soon · ${fmt(TEMPLE.closes)}` : `Open now · until ${fmt(TEMPLE.closes)}` };
    }
    return { open, soon: false, label: t < TEMPLE.opens ? `Closed · opens today ${fmt(TEMPLE.opens)}` : `Closed · opens tomorrow ${fmt(TEMPLE.opens)}` };
  };
  const [status, setStatus] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setStatus(calc()), 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}

/* ---------------------------------------------------------------
   QUICK ACTION TILE – link when configured, quiet text when not
---------------------------------------------------------------- */
function Tile({ icon, title, value, href, external }) {
  const inner = (
    <>
      <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-[#4A0B10] text-[#F2B544] transition group-hover:bg-[#7A1015]">
        <Icon d={ICONS[icon]} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-tight text-[#4A0B10]">{title}</span>
        <span className="mt-0.5 block truncate text-[13px] leading-tight text-[#7A4B2A]" title={value}>{value}</span>
      </span>
      {href && <Icon d={ICONS.arrow} size={18} className="flex-none text-[#C98A12] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />}
    </>
  );
  const base = "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left no-underline transition duration-200";
  if (!href) return <div className={`${base} border-[#F2D58A] bg-white/50`}>{inner}</div>;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} border-[#F2D58A] bg-white shadow-[0_2px_10px_rgba(74,11,16,0.06)] hover:-translate-y-0.5 hover:border-[#F2B544] hover:shadow-[0_10px_24px_rgba(74,11,16,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0B10]`}
    >
      {inner}
    </a>
  );
}

/* ---------------------------------------------------------------
   FORM FIELD
---------------------------------------------------------------- */
function Field({ id, label, hint, error, className = "", children }) {
  return (
    <div className={`mb-3 ${className}`}>
      <label htmlFor={id} className="mb-1 flex items-baseline justify-between text-sm font-semibold text-[#3A0A0E]">
        {label}
        {hint && <span className="text-xs font-normal text-[#9A6B45]">{hint}</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} className="m-0 mt-1 text-[13px] text-[#A3171E]">{error}</p>}
    </div>
  );
}
const inputCls = (bad) =>
  `w-full rounded-xl border bg-[#FFFBF1] px-3.5 py-2.5 text-[15px] text-[#3A0A0E] outline-none transition placeholder:text-[#B59A7A] focus:border-[#4A0B10] focus:bg-white focus:shadow-[0_0_0_4px_rgba(242,181,68,0.3)] ${bad ? "border-[#A3171E]" : "border-[#EAD39A]"}`;

/* ---------------------------------------------------------------
   PAGE – fills one screen (under the sticky header) on desktop.
---------------------------------------------------------------- */
export default function Contact() {
  const status = useTempleStatus();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null); // { name, via }
  const [copied, setCopied] = useState(false);
  const [hh, setHh] = useState(109);

  /* measure the real header height, so the page is exactly one screen tall */
  useEffect(() => {
    const measureHeader = () => {
      const header = document.querySelector("header");
      if (header) setHh(Math.ceil(header.getBoundingClientRect().height));
    };
    measureHeader();
    window.addEventListener("resize", measureHeader);
    return () => window.removeEventListener("resize", measureHeader);
  }, []);

  /* menu link "Contact": land exactly under the sticky header */
  useEffect(() => {
    const goToContact = () => {
      const el = document.getElementById("contact");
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
      const link = e.target.closest && e.target.closest('a[href="#contact"]');
      if (!link) return;
      e.preventDefault();
      history.replaceState(null, "", "#contact");
      goToContact();
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === "#contact") requestAnimationFrame(goToContact);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (k) => (e) => {
    const v = k === "message" ? e.target.value.slice(0, MSG_MAX) : e.target.value;
    setForm({ ...form, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(TEMPLE.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard blocked – ignore */ }
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Please tell us your name.";
    const digits = form.phone.replace(/\D/g, "");
    if (form.phone.trim() && (digits.length < 10 || digits.length > 13)) err.phone = "Enter a valid 10-digit phone number.";
    if (form.message.trim().length < 5) err.message = "Please write a short message.";
    setErrors(err);
    return !Object.keys(err).length;
  };

  const summary = () =>
    `Namaste. Enquiry about: ${topic}\nName: ${form.name.trim()}${form.phone.trim() ? `\nPhone: ${form.phone.trim()}` : ""}\n\n${form.message.trim()}`;

  /* The form opens WhatsApp or the email app with the message ready to send */
  const send = (via) => {
    if (!validate()) return;
    const text = encodeURIComponent(summary());
    if (via === "whatsapp") {
      window.open(`https://wa.me/${TEMPLE.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${TEMPLE.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${text}`;
    }
    setSent({ name: form.name.trim(), via });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(TEMPLE.whatsapp ? "whatsapp" : "email");
  };

  const reset = () => { setSent(null); setForm({ name: "", phone: "", message: "" }); setTopic(TOPICS[0]); setErrors({}); };
  const canSend = TEMPLE.whatsapp || TEMPLE.email;

  return (
    <section
      id="contact"
      style={{ "--hh": `${hh}px`, scrollMarginTop: hh }}
      className="flex flex-col bg-[#FBEFD0] pb-12 pt-8 lg:min-h-[calc(100vh-var(--hh))]"
    >
      <div className="wrap flex flex-1 flex-col">
        {/* HEADING: same style as the About, Donate and Gallery pages */}
        <div className="text-center">
          <h1 className="m-0 text-[28px] font-bold leading-tight !text-[#7A1015] md:text-[34px]">Contact Us</h1>
          <p lang="te" className="font-telugu m-0 mt-1 text-[16px] font-medium text-[#C98A12]">సంప్రదించండి</p>
          <div className="mx-auto mt-2 flex w-40 items-center gap-2" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C98A12]" />
            <span className="h-2 w-2 rotate-45 bg-[#C98A12]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C98A12]" />
          </div>
        </div>

        {/* ---------- quick actions ---------- */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Tile icon="phone" title="Call the temple" value={TEMPLE.phone || "Number coming soon"} href={TEMPLE.phone ? `tel:${TEMPLE.phone.replace(/[^\d+]/g, "")}` : ""} />
          <Tile icon="chat" title="WhatsApp" value={TEMPLE.whatsapp ? "Chat with the temple office" : "Coming soon"} href={TEMPLE.whatsapp ? `https://wa.me/${TEMPLE.whatsapp}` : ""} external />
          <Tile icon="mail" title="Email" value={TEMPLE.email || "Coming soon"} href={TEMPLE.email ? `mailto:${TEMPLE.email}` : ""} />
          <Tile icon="pin" title="Get directions" value="Open in Google Maps" href={DIRECTIONS} external />
        </div>

        <div className="mt-5 grid flex-1 items-stretch gap-5 lg:grid-cols-[1.05fr_1fr]">
          {/* ---------- VISIT PANEL ---------- */}
          <div className="flex min-h-[440px] flex-col overflow-hidden rounded-[20px] border-2 border-[#F2B544] bg-[#4A0B10] text-[#FFE9B8] shadow-[0_14px_34px_rgba(74,11,16,0.28)]">
            <div className="px-5 pb-4 pt-5">
              <h3 className="m-0 mb-4 text-xl" style={{ color: "#FFE9B8" }}>Visit the Temple</h3>

              <div className="grid gap-4 sm:grid-cols-2 sm:divide-x sm:divide-[#F2B544]/25">
                {/* address */}
                <div className="flex gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#F2B544]/15 text-[#F2B544]"><Icon d={ICONS.pin} size={18} /></span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold uppercase tracking-wide text-[#F2B544]">Address</div>
                    <p className="m-0 mt-0.5 text-[14.5px] leading-snug">{TEMPLE.address}</p>
                    <button
                      type="button"
                      onClick={copyAddress}
                      className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-[13px] font-semibold text-[#F2B544] hover:text-[#FFD27A]"
                    >
                      <Icon d={copied ? ICONS.check : ICONS.copy} size={14} />
                      {copied ? "Copied" : "Copy address"}
                    </button>
                  </div>
                </div>

                {/* timings */}
                <div className="flex gap-3 sm:pl-4">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#F2B544]/15 text-[#F2B544]"><Icon d={ICONS.clock} size={18} /></span>
                  <div>
                    <div className="text-[13px] font-bold uppercase tracking-wide text-[#F2B544]">Darshan timings</div>
                    <p className="m-0 mt-0.5 text-[14.5px] leading-snug">
                      Every day<br />
                      <span className="whitespace-nowrap text-[17px] font-bold text-white">{fmt(TEMPLE.opens)} – {fmt(TEMPLE.closes)}</span>
                    </p>
                    <span
                      role="status"
                      className={`mt-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-bold ${
                        status.open ? (status.soon ? "bg-[#C98A12] text-white" : "bg-[#1F7A3D] text-white") : "bg-[#FFE9B8]/15 text-[#FFE9B8]"
                      }`}
                    >
                      <span className="relative flex h-2 w-2">
                        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7CF0A0] opacity-70" />}
                        <span className={`relative inline-flex h-2 w-2 rounded-full ${status.open ? "bg-[#7CF0A0]" : "bg-[#FFE9B8]/60"}`} />
                      </span>
                      {status.label}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* live map fills the rest of the panel */}
            <div className="relative min-h-[220px] flex-1 border-t-2 border-[#F2B544]">
              <iframe
                title={`Map showing ${TEMPLE.name}`}
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <a
              className="flex items-center justify-center gap-2 bg-[#F2B544] px-6 py-3 text-center text-[15px] font-bold text-[#4A0B10] no-underline transition hover:bg-[#FFD27A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#4A0B10]"
              href={DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon d={ICONS.nav} size={17} />
              Get Directions
            </a>
          </div>

          {/* ---------- ENQUIRY FORM ---------- */}
          <div className="flex flex-col rounded-[20px] border border-[#EAD39A] bg-white p-5 shadow-[0_10px_28px_rgba(74,11,16,0.1)] sm:p-6">
            <h3 className="m-0 text-xl text-[#4A0B10]">Send an Enquiry</h3>
            <p className="m-0 mb-4 mt-0.5 text-sm leading-snug text-[#7A4B2A]">
              Ask about poojas, sevas, donations or a group visit. We usually reply within a day.
            </p>

            {sent ? (
              <div role="status" aria-live="polite" className="flex flex-1 flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#1F7A3D] text-white shadow-[0_0_0_6px_rgba(31,122,61,0.15)]">
                  <Icon d={ICONS.check} size={28} />
                </span>
                <p className="m-0 mt-4 text-lg font-bold text-[#4A0B10]">Thank you, {sent.name}.</p>
                <p className="m-0 mt-1 max-w-sm leading-relaxed text-[#5A3A22]">
                  Your message is ready in {sent.via === "whatsapp" ? "WhatsApp" : "your email app"}. Please press <b>send</b> there to reach the temple office.
                </p>
                <p lang="te" className="font-telugu m-0 mt-3 text-[15px] font-medium text-[#C98A12]">ఓం నమో వేంకటేశాయ</p>
                <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm font-semibold">
                  <button type="button" onClick={() => send(sent.via)} className="cursor-pointer border-0 bg-transparent p-0 text-[#4A0B10] underline">
                    Didn't open? Try again
                  </button>
                  <button type="button" onClick={reset} className="cursor-pointer border-0 bg-transparent p-0 text-[#4A0B10] underline">
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-1 flex-col">
                <fieldset className="m-0 mb-4 border-0 p-0">
                  <legend className="mb-2 p-0 text-sm font-semibold text-[#3A0A0E]">What is this about?</legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
                        <span className="inline-block rounded-full border border-[#E2C06A] bg-[#FFFBF1] px-3.5 py-1 text-sm font-semibold text-[#4A0B10] transition hover:border-[#4A0B10] peer-checked:border-[#4A0B10] peer-checked:bg-[#4A0B10] peer-checked:text-[#FFE9B8] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4A0B10]">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-x-4 sm:grid-cols-2">
                  <Field id="c-name" label="Name" error={errors.name}>
                    <input id="c-name" className={inputCls(errors.name)} type="text" autoComplete="name" placeholder="Your full name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />
                  </Field>
                  <Field id="c-phone" label="Phone" hint="optional" error={errors.phone}>
                    <input id="c-phone" className={inputCls(errors.phone)} type="tel" autoComplete="tel" inputMode="tel" placeholder="So we can call you back" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "c-phone-err" : undefined} />
                  </Field>
                </div>

                {/* message grows to fill the leftover height */}
                <Field id="c-msg" label="Message" hint={`${form.message.length}/${MSG_MAX}`} error={errors.message} className="flex flex-1 flex-col">
                  <textarea
                    id="c-msg"
                    className={`${inputCls(errors.message)} min-h-[110px] flex-1 resize-none`}
                    placeholder="Write your question here"
                    value={form.message}
                    onChange={set("message")}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "c-msg-err" : undefined}
                  />
                </Field>

                {canSend ? (
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    {TEMPLE.whatsapp && (
                      <button type="submit" className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#1F7A3D] px-5 py-2.5 text-[15px] font-bold text-white shadow-[0_6px_16px_rgba(31,122,61,0.3)] transition hover:-translate-y-0.5 hover:bg-[#186332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0B10]">
                        <Icon d={ICONS.chat} size={18} /> Send on WhatsApp
                      </button>
                    )}
                    {TEMPLE.email && (
                      <button
                        type={TEMPLE.whatsapp ? "button" : "submit"}
                        onClick={TEMPLE.whatsapp ? () => send("email") : undefined}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#4A0B10] bg-white px-5 py-2 text-[15px] font-bold text-[#4A0B10] transition hover:-translate-y-0.5 hover:bg-[#4A0B10] hover:text-[#FFE9B8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0B10]"
                      >
                        <Icon d={ICONS.mail} size={18} /> Send by Email
                      </button>
                    )}
                    <span className="w-full text-xs text-[#9A6B45]">Your message opens ready to send — nothing is stored on this site.</span>
                  </div>
                ) : (
                  <p className="m-0 text-sm text-[#7A4B2A]">Online enquiries are coming soon. Please call the temple for now.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}