import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Process from "../components/Process";
import Voices from "../components/Voices";
import About from "../components/About";
import Contact from "../components/Contact";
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
        {testimonials.show && <Voices />}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
