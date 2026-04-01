import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Programs from "../components/Programs";
import Contact from "../components/Contact";
import Location from "../components/Location";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-black text-white">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Contact />
      <Location />
    </div>
  );
}
