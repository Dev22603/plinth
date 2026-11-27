import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Testimonials from "../components/Testimonials";
import Process from "../components/Process";
import Studio from "../components/Studio";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Work />
        {testimonials.show && <Testimonials />}
        <Process />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
