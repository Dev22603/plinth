import { ScopeProvider } from "../components/ScopeContext";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <ScopeProvider>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <Work />
        <Process />
        {testimonials.show && <Testimonials />}
        <About />
        <Contact />
      </main>
      <Footer />
    </ScopeProvider>
  );
}
