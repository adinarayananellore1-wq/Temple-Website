import { useState } from "react";
import { FONTS, TW, CSS } from "./pages/styles";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Timings from "./pages/Timings";
import Donate from "./pages/Donate";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Lightbox from "./pages/Lightbox";

export default function App() {
  const [lightbox, setLightbox] = useState(null);

  // smooth scroll to a section when a menu link is clicked
  const onNav = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="temple">
      <style>{FONTS}</style>
      <style>{TW}</style>
      <style>{CSS}</style>

      <Navbar onNav={onNav} />

      <main>
        <Home />
        <About />
        <Timings onNav={onNav} />
        <Donate />
        <Gallery onOpen={setLightbox} />
        <Contact />
      </main>

      <Footer onNav={onNav} />
      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}