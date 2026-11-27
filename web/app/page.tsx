import Nav from "../components/Nav";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        <Process />
        {testimonials.show && <Testimonials />}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
