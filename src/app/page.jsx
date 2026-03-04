import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import VisionMission from '@/components/VisionMission';
import Academics from '@/components/Academics';
import Facilities from '@/components/Facilities';
import Achievements from '@/components/Achievements';
import Gallery from '@/components/Gallery';
import Admissions from '@/components/Admissions';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/* ============================================
   HOME PAGE
   Assembles all sections in correct order.
   Each component is self-contained with its
   own data, styles, and scroll-triggered
   animations.
   ============================================ */

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Academics />
      <Facilities />
      <Achievements />
      <Gallery />
      <Admissions />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
