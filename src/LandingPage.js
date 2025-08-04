import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureHighlight from './components/FeatureHighlight';
import BenefitsSection from './components/BenefitsSection';
import Footer from './components/Footer';

function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeatureHighlight />
      <BenefitsSection />
      <Footer />
    </>
  );
}

export default LandingPage;