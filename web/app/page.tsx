import Nav from "../components/Nav";
import Footer from "../components/Footer";
import CanvasStage from "../components/canvas/CanvasStage";
import HeroCluster from "../components/clusters/HeroCluster";
import ServicesCluster from "../components/clusters/ServicesCluster";
import WorkCluster from "../components/clusters/WorkCluster";
import ClientsCluster from "../components/clusters/ClientsCluster";
import AboutCluster from "../components/clusters/AboutCluster";
import StartCluster from "../components/clusters/StartCluster";
import { testimonials } from "../lib/data";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <CanvasStage count={6}>
        <main id="main" tabIndex={-1}>
          <HeroCluster />
          <ServicesCluster />
          <WorkCluster />
          {testimonials.show && <ClientsCluster />}
          <AboutCluster />
          <StartCluster />
        </main>
        <Footer />
      </CanvasStage>
    </>
  );
}
