import Navbar from "../components/nav/Navbar";
import Footer from "../components/footer/Footer";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Craft from "../components/sections/Craft";
import Hero from "../components/sections/Hero";
import Process from "../components/sections/Process";
import Services from "../components/sections/Services";
import Testimonials from "../components/sections/Testimonials";
import Work from "../components/sections/Work";
import SourceSection from "../components/source/SourceSection";
import { ViewProvider } from "../components/source/ViewProvider";
import { testimonials } from "../lib/data";
import { SOURCES } from "../lib/sources";

// Every file is read at build time, so the page is fully static.
export const dynamic = "force-static";

export default function Home() {
  return (
    <ViewProvider>
      <a className="skip" href="#services">
        Skip to content
      </a>
      <Navbar />
      <main>
        <SourceSection id="top" title="Introduction" files={SOURCES.top}>
          <Hero />
        </SourceSection>
        <SourceSection id="services" title="Services" files={SOURCES.services}>
          <Services />
        </SourceSection>
        <SourceSection id="work" title="Work" files={SOURCES.work}>
          <Work />
        </SourceSection>
        <SourceSection id="process" title="Process" files={SOURCES.process}>
          <Process />
        </SourceSection>
        <SourceSection id="craft" title="Readable code" files={SOURCES.craft} tone="white">
          <Craft />
        </SourceSection>
        {testimonials.show && (
          <SourceSection id="testimonials" title="Testimonials" files={SOURCES.testimonials}>
            <Testimonials items={testimonials.items} />
          </SourceSection>
        )}
        <SourceSection id="about" title="About" files={SOURCES.about}>
          <About />
        </SourceSection>
        <SourceSection id="contact" title="Contact" files={SOURCES.contact} tone="mark">
          <Contact />
        </SourceSection>
      </main>
      <Footer />
    </ViewProvider>
  );
}
