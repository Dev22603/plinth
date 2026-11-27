import Sky from "../components/sky/Sky";
import Navbar from "../components/nav/Navbar";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Work from "../components/sections/Work";
import Testimonials from "../components/sections/Testimonials";
import Process from "../components/sections/Process";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/footer/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <Sky />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <Work />
        {testimonials.show && <Testimonials title={testimonials.title} items={testimonials.items} />}
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
