import HeroSection from "../components/HeroSection";
import FeatureSction from "../components/FeatureSction";
import Workflow from "../components/Workflow";
import Price from "../components/Price";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto  px-6">
      {/* Hero */}
      <section id="hero" className="scroll-mt-28">
        <HeroSection />
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-28">
        <FeatureSction />
      </section>

      {/* Workflow */}
      <section id="workflow" className="scroll-mt-28">
        <Workflow />
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-28">
        <Price />
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="scroll-mt-28">
        <Testimonials />
      </section>

      <Footer />
    </div>
  );
};

export default Home;
