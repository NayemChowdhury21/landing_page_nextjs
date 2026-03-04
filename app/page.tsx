import Navbar from './components/Navbar';
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="scroll-smooth bg-gray-100 dark:bg-gray-800">
     <Navbar />
     <Hero />
     <About />
     <Services />
     <Testimonials />
     <Contact />
     <Footer />
    </div>
  );
}
