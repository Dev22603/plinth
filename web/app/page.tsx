import Nav from "../components/Nav";
import Hero from "../components/hero/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Quotes from "../components/Quotes";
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
        {testimonials.show && <Quotes />}
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
