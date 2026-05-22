import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import ProblemSolution from './components/ProblemSolution';
import HowItWorks from './components/HowItWorks';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

function App() {
  return (
    <div className="font-sans antialiased text-dark bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <SocialProof />
      <Services />
      <ProblemSolution />
      <HowItWorks />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <ContactSection />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
