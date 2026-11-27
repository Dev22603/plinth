import Navbar from "../components/nav/Navbar";
import Hero from "../components/sections/Hero";
import Layers from "../components/sections/Layers";
import Work from "../components/sections/Work";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/footer/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Layers />
        <Work />
        <Process />
        {testimonials.show && <Testimonials items={testimonials.items} />}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
