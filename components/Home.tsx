import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import TrustStrip from "./sections/TrustStrip";
import HostCredibility from "./sections/HostCredibility";
import WhyAttend from "./sections/WhyAttend";
import LearnerTypes from "./sections/LearnerTypes";
import Curriculum from "./sections/Curriculum";
import Outcomes from "./sections/Outcomes";
import Gallery from "./sections/Gallery";
import FAQ from "./sections/FAQ";
import Footer from "./sections/Footer";
import StickyCTA from "./sections/StickyCTA";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary-brand/30">
      <Navbar />
      <Hero />
      <HostCredibility />
      <TrustStrip />
      <WhyAttend />
      <LearnerTypes />
      <Curriculum />
      <Outcomes />
      <Gallery />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
}
