// All the CSS for the temple site lives here.

export const FONTS = "@import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&family=Noto+Serif:wght@500;700&family=Noto+Serif+Telugu:wght@500&display=swap');";

export const CSS = `
.temple{font-family:'Noto Sans',system-ui,sans-serif;color:#3A1A14;background:#FFF8E7}
.temple h1,.temple h2,.temple h3,.temple h4{font-family:'Noto Serif',serif;color:#7A1015;margin:0}
.temple .font-telugu{font-family:'Noto Serif Telugu',serif}
.temple .wrap{width:100%;max-width:1100px;margin:0 auto;padding:0 24px;box-sizing:border-box}
.temple section[id]{scroll-margin-top:106px}
.temple .hero-bg{background:radial-gradient(circle,rgba(242,181,68,.20) 1.4px,transparent 1.8px) 0 0/22px 22px,radial-gradient(ellipse at 22% 18%,rgba(196,70,24,.42),transparent 55%),linear-gradient(135deg,#7A1015 0%,#4A0B10 100%)}
.temple .beads{height:14px;background:radial-gradient(circle,#F2B544 4px,transparent 4.6px) 0 50%/20px 14px repeat-x}
@media (min-width:1380px){.temple .hero-copy{padding-left:max(0px,calc(262px - max(0px,(100vw - 1100px)/2) - 24px))}}
.temple .gold-text{background:linear-gradient(180deg,#FFE08A,#E8A317);-webkit-background-clip:text;background-clip:text;color:transparent}
.temple .label{font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#C2410C}
.temple .btn{display:inline-flex;align-items:center;justify-content:center;border-radius:999px;background:linear-gradient(180deg,#F2B544,#E8A317);color:#4A0B10;font-weight:700;padding:12px 28px;text-decoration:none;border:0;cursor:pointer;transition:transform .15s}
.temple .btn:hover{transform:translateY(-2px)}
.temple .btn-outline{background:transparent;border:2px solid #F2B544;color:#FFE9B8}
.temple .btn-red{background:linear-gradient(180deg,#A3171E,#7A1015);color:#FFE9B8}
.temple .card{background:#fff;border:1px solid #E9D3A3;border-radius:16px;padding:24px;text-align:center;box-shadow:0 8px 22px rgba(74,11,16,.08)}
.temple .panel-dark{background:linear-gradient(135deg,#7A1015,#4A0B10);border:2px solid #F2B544;border-radius:18px}
.temple .input{display:block;width:100%;margin-bottom:14px;padding:10px 12px;border:1px solid #E9D3A3;border-radius:10px;font:inherit;background:#FFFCF3}
.temple .diamond::before{content:"◆";color:#F2B544;margin-right:8px;font-size:10px}
.temple .icon{width:28px;height:28px;fill:none;stroke:#A3171E;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.temple .slide{opacity:0;transform:scale(1);transition:opacity 1s ease}
.temple .slide.on{opacity:1}
.temple .slide.on,.temple .slide.prev{animation:tzoom 5.5s ease-out forwards}
@keyframes tzoom{from{transform:scale(1)}to{transform:scale(1.08)}}
.temple .marquee-track{display:inline-flex;animation:tmarq 35s linear infinite}
.temple .marquee-slow{animation-duration:60s}
.temple .marquee:hover .marquee-track{animation-play-state:paused}
@keyframes tmarq{to{transform:translateX(-50%)}}
.temple .live-dot{animation:tpulse 1.6s infinite}
@keyframes tpulse{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,.6)}50%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}
html{scroll-behavior:smooth}
html body{margin:0;padding:0;display:block;min-width:0;min-height:0;place-items:normal;background:#FFF8E7;color:#3A1A14;overflow-x:hidden}
html body #root{max-width:none;width:100%;margin:0;padding:0;text-align:left}
`;

// ⚠️ PASTE STEP: in your OLD file, find the line that starts with
//    const TW = String.raw`...
// (it is one very long line). Cut that whole line, paste it here,
// and put the word "export" in front of it, like this:
//    export const TW = String.raw`...`;
export const TW = String.raw`*,:after,:before{ ...thousands of characters... }`;