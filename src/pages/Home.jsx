import { useEffect, useState } from "react";
import { p1, p7, p8, p9, GL, GR, Garuda, NA, namam } from "./shared";

// Background photos (4 slides)
const HERO_SLIDES = [
  { src: p1, pos: "center 40%", caption: "Sri Venkateswara Swamy" },
  { src: p7, pos: "center 25%", caption: "Sri Venkateswara Swamy" },
  { src: p8, pos: "center 25%", caption: "Sri Venkateswara Swamy" },
  { src: p9, pos: "center 25%", caption: "Sri Venkateswara Swamy" },
];

const TICKER = [
  "గోవింద గోవింద! శ్రీనివాస గోవింద!",
  "ఏడు కొండల వాడా… వెంకట రమణా… గోవిందా గోవిందా!",
  "కలియుగ దైవం – శ్రీ వేంకటేశ్వరుడు!",
  "నీ నామమే మా బలం… నీ దర్శనమే మా వరం!",
  "శరణు శరణు శ్రీనివాసా… శరణాగత వత్సలా!",
  "ఏడుకొండలపై వెలసిన దైవం… భక్తుల కొంగుబంగారం!",
  "గోవింద నామమే మోక్ష మార్గం!",
  "స్వామి దయ ఉంటే… అసాధ్యమంటూ ఏదీ లేదు!",
  "శ్రీనివాసుని సన్నిధిలో సకల శుభాలు!",
  "భక్తి మార్గంలో శ్రీహరి నామం… ప్రతి హృదయంలో గోవింద నామం!",
  "ఓం నమో వేంకటేశాయ… సర్వం శ్రీనివాసార్పణం!",
  "గోవింద నామస్మరణే జన్మజన్మల పుణ్యం!",
  "భక్తికి చిరునామా… శ్రీ వేంకటేశ్వర స్వామి సన్నిధానం!",
  "అడుగడుగునా ఆపద్బాంధవుడు… ఏడుకొండల శ్రీనివాసుడు!",
  "నమ్మిన భక్తులకు కొండంత అండ – కలియుగ ప్రత్యక్ష దైవం శ్రీనివాసుడు!",
];

const FEATURES = ["Daily Darshan", "Saturday Annaprasadam", "Tirumala-style Rituals"];

/* Full-section background slider */
function HeroSlider() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);

  // Preload all photos so slides don't flash while loading
  useEffect(() => {
    HERO_SLIDES.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, []);

  // Move to the next photo every 4.5 seconds (restarts after every change)
  useEffect(() => {
    const t = setTimeout(() => {
      setPrev(i);
      setI((i + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearTimeout(t);
  }, [i]);

  const goTo = (n) => {
    if (n === i) return;
    setPrev(i);
    setI(n);
  };

  return (
    <>
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((s, n) => (
          <img
            key={n}
            src={s.src}
            alt={s.caption}
            style={{ objectPosition: s.pos, transformOrigin: s.pos }}
            className={`slide absolute inset-0 h-full w-full object-cover [filter:sepia(.35)_saturate(1.3)_contrast(1.05)] ${n === i ? "on" : n === prev ? "prev" : ""}`}
          />
        ))}
        {/* Overlays for readability (original maroon theme) */}
        <div className="absolute inset-0 bg-[#4A0B10]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(74,11,16,.55)_0%,rgba(74,11,16,.15)_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(74,11,16,.35)_0%,rgba(74,11,16,0)_35%,rgba(74,11,16,.75)_100%)]" />
      </div>

      {/* Slider dots (bigger tap area) */}
      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
        {HERO_SLIDES.map((_, n) => (
          <button
            key={n}
            type="button"
            aria-label={`Photo ${n + 1}`}
            onClick={() => goTo(n)}
            className="cursor-pointer border-0 bg-transparent px-1 py-2"
          >
            <span className={`block h-1.5 rounded ${n === i ? "w-[42px] bg-[#F2B544]" : "w-6 bg-[#F2B544]/40"}`} />
          </button>
        ))}
      </div>
    </>
  );
}

export default function Home() {
  const items = TICKER.map((text) => (
    <span key={text} className="inline-flex shrink-0 items-center gap-4 pr-4">
      <span className="font-telugu whitespace-nowrap text-xs font-bold leading-none">{text}</span>
      <img src={NA} alt="" className="h-5 w-auto flex-none rounded" />
    </span>
  ));

  return (
    <section id="home">
      <div className="hero-bg relative flex min-h-[calc(100vh-148px)] flex-col overflow-hidden text-[#FFF8E7]">
        <HeroSlider />

        <Garuda src={GR} alt="" className="absolute bottom-1.5 left-[1.1%] z-[5] hidden h-[min(560px,68vh)] w-auto drop-shadow-[0_10px_22px_rgba(0,0,0,.45)] min-[1380px]:block" />
        <Garuda src={GL} alt="" className="absolute bottom-1.5 right-[1.1%] z-[5] hidden h-[min(560px,68vh)] w-auto drop-shadow-[0_10px_22px_rgba(0,0,0,.45)] min-[1380px]:block" />

        <div className="beads relative z-10" />

        {/* Centered content */}
        <div className="wrap relative z-10 flex flex-1 items-center justify-center pb-12 pt-6">
          <div className="hero-copy mx-auto flex w-full max-w-[720px] flex-col items-center text-center">
            <div className="mb-5 flex items-center justify-center gap-3 text-[#F2B544]">
              <img src={namam} alt="" className="h-7 w-auto object-contain" />
              <span className="font-telugu text-lg font-semibold">ఓం నమో వేంకటేశాయ</span>
            </div>

            <h1 className="m-0 text-[clamp(34px,5.4vh,52px)] leading-[1.12] !text-[#FFF8E7] [text-shadow:0_2px_14px_rgba(0,0,0,.45)]">
              <span className="gold-text">Sri Giri Sankalpasidhi</span>
              <br />
              Sri Venkateswara Swamy Temple
            </h1>

            <div className="my-5 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#F2B544] to-transparent" />

            <p className="font-telugu m-0 mb-3 text-xl font-semibold text-[#F2B544] [text-shadow:0_2px_10px_rgba(0,0,0,.5)]">
              గోవిందా గోవిందా! ఏడుకొండల వాడా వేంకటరమణా!
            </p>

            <p className="mb-7 max-w-[520px] text-lg leading-[1.7] text-[#FFE9B8] [text-shadow:0_2px_10px_rgba(0,0,0,.5)]">
              A peaceful place of prayer, born from the sankalpa of devotees who visit Tirumala every month.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a className="btn" href="#donate">Donate to Hundi</a>
              <a className="btn btn-outline" href="#about">About the Temple</a>
            </div>

            <div className="mt-7 flex w-full flex-wrap justify-center gap-x-6 gap-y-2 border-t border-[#F2B544]/40 pt-4 text-sm font-semibold text-[#FFE9B8]">
              {FEATURES.map((t) => (
                <span key={t} className="diamond">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Telugu ticker */}
      <div className="marquee overflow-hidden whitespace-nowrap border-b-[3px] border-[#7A1015] bg-[#E8A317]">
        <div className="marquee-track items-center py-1.5 font-bold text-[#4A0B10]" style={{ animationDuration: "110s" }}>
          {items}{items}
        </div>
      </div>
    </section>
  );
}