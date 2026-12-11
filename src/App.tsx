import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import DemoVideo from './components/DemoVideo';
import Reviews from './components/Reviews';
import Pricing from './components/Pricing';
import Download from './components/Download';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BecomePartner from './components/BecomePartner';
import CursorGlow from './components/CursorGlow';
import MessageBlast from './components/MessageBlast';
import OfficialApi from './components/OfficialApi';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'partner'>('home');

  const handleNavigate = (page: 'home' | 'partner') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black">
      <CursorGlow />
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      {currentPage === 'partner' ? (
        <BecomePartner onBack={() => handleNavigate('home')} />
      ) : (
        <>
          <Hero />
          <TrustSection />
          <MessageBlast />
          <Features />
          <HowItWorks />
          <OfficialApi />
          <DemoVideo />
          <Reviews />
          <Pricing />
          <Download />
          <FAQ />
        </>
      )}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
