import Nav from "../components/Nav";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import About from "../components/sections/About";
import Faq from "../components/sections/Faq";
import Contact from "../components/sections/Contact";
import Footer from "../components/Footer";
import { contactData, testimonials } from "../lib/data";

export default function Home() {
  return (
    <div className="desk" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="device">
        <Nav formUrl={contactData.formUrl} />
        <main id="main">
          <Hero />
          <Services />
          <Work />
          <Process />
          {testimonials.show && <Testimonials heading={testimonials.heading} items={testimonials.items} />}
          <About />
          <Faq />
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}
