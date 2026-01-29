import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import SocialProof from '../sections/SocialProof';
import Features from '../sections/Features';
import DashboardPreview from '../sections/DashboardPreview';
import PremiumFeatures from '../sections/PremiumFeatures';
import Pricing from '../sections/Pricing';
import Docs from '../sections/Docs';
import FAQ from '../sections/FAQ';
import CTA from '../sections/CTA';
import Footer from '../sections/Footer';

function Home() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-obsidian-950">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <DashboardPreview />
        <PremiumFeatures />
        <Pricing />
        <Docs />
        <FAQ />
        <CTA />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
