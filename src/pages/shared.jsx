import { useEffect, useState } from "react";

// ---- Images (put them in src/assets: logo, p1..p9, GL, GR) ----
const ASSETS = import.meta.glob("../assets/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", {
  eager: true,
  import: "default",
});
const asset = (name) => {
  const hit = Object.entries(ASSETS).find(
    ([path]) => path.split("/").pop().split(".")[0].toLowerCase() === name.toLowerCase()
  );
  return hit ? hit[1] : "";
};
export const logo = asset("logo");
export const p1 = asset("p1");
export const p2 = asset("p2");
export const p3 = asset("p3");
export const p4 = asset("p4");
export const p5 = asset("p5");
export const p6 = asset("p6");
export const p7 = asset("p7");
export const p8 = asset("p8");
export const p9 = asset("p9");
export const GL = asset("GL");
export const GR = asset("GR");
export const NA = asset("NA");
export const namam = asset("namam");

// ---- Menu links (used by Header, Footer and scroll highlight) ----
export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "timings", label: "Timings" },
  { id: "donate", label: "Donate" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

// ---- Garuda image: trims transparent padding ----
function useTrimmed(src) {
  const [out, setOut] = useState(null);
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth, h = img.naturalHeight;
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const d = ctx.getImageData(0, 0, w, h).data;
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (d[(y * w + x) * 4 + 3] > 24) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        if (x1 < 0) { alive && setOut(src); return; }
        const tw = x1 - x0 + 1, th = y1 - y0 + 1;
        const o = document.createElement("canvas");
        o.width = tw; o.height = th;
        o.getContext("2d").drawImage(c, x0, y0, tw, th, 0, 0, tw, th);
        alive && setOut(o.toDataURL("image/png"));
      } catch {
        alive && setOut(src);
      }
    };
    img.onerror = () => alive && setOut(src);
    img.src = src;
    return () => { alive = false; };
  }, [src]);
  return out;
}
export function Garuda({ src, alt = "", className }) {
  const t = useTrimmed(src);
  return t ? <img src={t} alt={alt} className={className} /> : null;
}

// ---- Time helpers (India time) ----
function istMinutes() {
  const n = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  return n.getHours() * 60 + n.getMinutes();
}
export function useNow() {
  const [m, setM] = useState(istMinutes);
  useEffect(() => {
    const t = setInterval(() => setM(istMinutes()), 60000);
    return () => clearInterval(t);
  }, []);
  return m;
}

// ---- Highlights the menu link of the section you are viewing ----
export function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      let cur = "home";
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

// ---- Small reusable pieces ----
export function Lotus({ color = "#E8A317", size = 44 }) {
  const e = { cx: 30, cy: 20, rx: 8, ry: 17 };
  return (
    <svg width={size} height={(size * 30) / 44} viewBox="0 0 60 40" aria-hidden="true">
      <g fill={color}>
        <ellipse {...e} />
        <ellipse {...e} transform="rotate(-38 30 36)" />
        <ellipse {...e} transform="rotate(38 30 36)" />
        <ellipse cx="30" cy="20" rx="7" ry="13" transform="rotate(-72 30 36)" opacity=".7" />
        <ellipse cx="30" cy="20" rx="7" ry="13" transform="rotate(72 30 36)" opacity=".7" />
      </g>
    </svg>
  );
}
export function Divider({ color = "#E8A317", align = "center" }) {
  return (
    <div className={`mt-3.5 flex items-center gap-3 ${align === "center" ? "justify-center" : "justify-start"}`}>
      <i className="block h-0.5 w-[70px]" style={{ background: color }} />
      <Lotus color={color} />
      <i className="block h-0.5 w-[70px]" style={{ background: color }} />
    </div>
  );
}
export function Icon({ d }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
export function SectionHead({ label, title }) {
  return (
    <div className="mb-7 text-center">
      <div className="label">{label}</div>
      <h2 className="mt-1.5 text-[30px]">{title}</h2>
      <Divider />
    </div>
  );
}
export function PageBanner({ title, beads = true }) {
  return (
    <div className="hero-bg relative overflow-hidden">
      {beads && <div className="beads" />}
      <div className="wrap px-6 py-3 text-center">
        <div className="font-telugu text-[17px] text-[#F2B544]">ఓం నమో వేంకటేశాయ</div>
        <h1 className="mt-0.5 text-[32px] !text-[#FFF8E7]">{title}</h1>
      </div>
    </div>
  );
}