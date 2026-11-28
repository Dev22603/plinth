import Nav from "../components/Nav";
import Hero from "../components/sections/Hero";
import Lines from "../components/sections/Lines";
import Route from "../components/sections/Route";
import Stations from "../components/sections/Stations";
import Testimonials from "../components/sections/Testimonials";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Footer from "../components/Footer";
import MapScale from "../components/MapScale";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Route />
        <Lines />
        <Stations />
        {testimonials.show && <Testimonials />}
        <About />
        <Contact />
      </main>
      <Footer />
      <MapScale />
    </>
  );
}
