import { logo } from "./shared";

/* ---------------------------------------------------------------
   EDIT HERE – footer text and links
---------------------------------------------------------------- */
const TEMPLE_NAME = "Sri Giri Sankalpasidhi Sri Venkateswara Swamy Temple";
const SHORT_ADDRESS = "Renikunta, Rajapet Mandal, Yadadri-Bhuvanagiri District, Telangana";
const FULL_ADDRESS = SHORT_ADDRESS;
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${TEMPLE_NAME}, ${SHORT_ADDRESS}`)}`;

/* Leave empty to show "Awaiting confirmation…", or fill in to show a tap-to-call / tap-to-mail link */
const PHONE = "+91 98765 43210"; // dummy - same as Contact page, replace with the real number
const EMAIL = "info@srivenkateswaratemple.org"; // dummy - same as Contact page, replace with the real email

/* id must match a section id used by your onNav() */
const LINKS = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Contact Us", id: "contact" },
  { label: "Temple Heritage", id: "about" },
  { label: "Darshan Timings", id: "timings" },
  { label: "Photo Gallery", id: "gallery" },
  { label: "Temple Location", id: "contact" },
];

const SANNIDHANAM = [
  "Sri Padmavathi Alamelu Manga Sametha Sri Venkateswara Swamy",
  "Sri Bhoo Varaha Swamy",
  "Sri Vishwaksena",
  "Sri Anjaneya Swamy",
  "Sri Garuda",
  "Vakulamata",
];

/* ---------------------------------------------------------------
   SMALL PIECES
---------------------------------------------------------------- */
const GOLD = "#F2B544";

const Icon = ({ children, size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PinIcon = (p) => <Icon {...p}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></Icon>;
const ClockIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></Icon>;
const PhoneIcon = (p) => <Icon {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></Icon>;
const MailIcon = (p) => <Icon {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></Icon>;
const ExternalIcon = (p) => <Icon {...p}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" /></Icon>;

/* Column heading */
function Heading({ children }) {
  return (
    <div className="mb-3">
      <h4 className="m-0 text-[15px] font-semibold leading-snug" style={{ color: GOLD }}>{children}</h4>
      <span className="mt-1.5 block h-[2px] w-8 rounded-full bg-[#F2B544]/70" />
    </div>
  );
}

/* One row in the Visit & Contact column */
function Row({ icon, children }) {
  return (
    <li className="flex gap-2.5">
      <span className="mt-[3px] flex-none text-[#F2B544]">{icon}</span>
      <div className="min-w-0 break-words text-[13px] leading-snug">{children}</div>
    </li>
  );
}

const linkCls =
  "text-[13px] text-[#FFE9B8] no-underline transition-colors hover:text-[#F2B544] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]";

/* ---------------------------------------------------------------
   FOOTER
---------------------------------------------------------------- */
export default function Footer({ onNav }) {
  return (
    <footer className="border-t-4 border-[#B8862E] bg-[#3B0A10] text-[13px] text-[#FFE9B8]">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
        <div className="pb-4 pt-8">
          <div className="grid gap-x-10 gap-y-7 pb-6 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1.3fr_1.35fr]">
            {/* ---------- brand ---------- */}
            <div>
              <div className="mb-3 flex items-center gap-3">
                <img src={logo} alt="Temple logo" className="h-[52px] w-auto flex-none rounded-lg bg-white object-contain p-1" />
                <div className="min-w-0">
                  <div lang="te" className="font-telugu text-[13px] text-[#F2B544]">ఓం నమో వేంకటేశాయ</div>
                  <div className="text-[15px] font-bold leading-snug text-[#FFE9B8]">{TEMPLE_NAME}</div>
                </div>
              </div>

              <p className="m-0 mb-3 text-[13px] text-[#FFE9B8]/85">A place of peace, prayer and devotion.</p>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#8F3A3E] bg-[#5A121A] px-3 py-1.5 text-[12px] font-semibold text-[#F2B544] no-underline transition hover:bg-[#6C1720] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B544]"
              >
                <PinIcon size={14} />
                View Temple on Google Maps
                <ExternalIcon size={12} />
              </a>
            </div>

            {/* ---------- quick links ---------- */}
            <nav aria-label="Footer">
              <Heading>Quick Links</Heading>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {LINKS.map(({ label, id }) => (
                  <li key={label}>
                    <a href={`#${id}`} onClick={(e) => onNav(e, id)} className={linkCls}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* ---------- sannidhanam ---------- */}
            <div>
              <Heading>Temple Sannidhanam</Heading>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[13px] leading-snug">
                {SANNIDHANAM.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            {/* ---------- visit & contact ---------- */}
            <div>
              <Heading>Visit &amp; Contact</Heading>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                <Row icon={<PinIcon />}>{FULL_ADDRESS}</Row>

                <Row icon={<ClockIcon />}>
                  <div>Sri Venkateswara Swamy: 7:00 AM – 7:00 PM</div>
                  <div className="mt-0.5 text-[12px] text-[#FFE9B8]/80">Sri Tripurantakeswara Swamy: 7:00 AM – 6:30 PM</div>
                </Row>

                <Row icon={<PhoneIcon />}>
                  {PHONE ? (
                    <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`} className={linkCls}>{PHONE}</a>
                  ) : (
                    "Awaiting confirmation from temple management"
                  )}
                </Row>

                <Row icon={<MailIcon />}>
                  {EMAIL ? (
                    <a href={`mailto:${EMAIL}`} className={`${linkCls} break-all`}>{EMAIL}</a>
                  ) : (
                    "Awaiting confirmation from temple management"
                  )}
                </Row>
              </ul>
            </div>
          </div>

          {/* ---------- bottom bar ---------- */}
          <div className="flex flex-col gap-1.5 border-t border-[#8F3A3E]/60 pt-3 text-[12px] text-[#FFE9B8]/75 md:flex-row md:items-center md:justify-between">
            <span>© 2026 {TEMPLE_NAME}. All rights reserved.</span>
            <span>Please give offerings only through the temple hundi or official account.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}