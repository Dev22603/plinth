import Navbar from "../components/nav/Navbar";
import Walk from "../components/gallery/Walk";
import Rooms from "../components/sections/Rooms";
import Reviews from "../components/sections/Reviews";
import Visit from "../components/sections/Visit";
import Commission from "../components/sections/Commission";
import Footer from "../components/footer/Footer";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Walk />
        <Rooms />
        {testimonials.show && <Reviews items={testimonials.items} />}
        <Visit />
        <Commission />
      </main>
      <Footer />
    </>
  );
}
