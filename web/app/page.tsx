import Navbar from "../components/sections/Navbar";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import Testimonials from "../components/sections/Testimonials";
import Process from "../components/sections/Process";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import { testimonials } from "../lib/data";
import { ramp, tone } from "../lib/dither";

// 1-bit tokens that need the Bayer matrix: dissolve masks and paper/ink ramps.
const LEVELS = [0, 0.04, 0.1, 0.2, 0.34, 0.5, 0.66, 0.82, 0.94];
const vars = {
  ...Object.fromEntries(LEVELS.map((l, i) => [`--m${i}`, tone(l, 3, "#000")])),
  "--ramp-in": ramp(14, 0, 1),
  "--ramp-out": ramp(14, 1, 0),
  "--tone-50": tone(0.5),
  "--tone-25": tone(0.25),
  "--tone-12": tone(0.125),
  "--tone-50-paper": tone(0.5, 2, "#F3F3EF"),
} as React.CSSProperties;

export default function Home() {
  return (
    <div className="site" style={vars}>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        {testimonials.show && <Testimonials items={testimonials.items} />}
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
