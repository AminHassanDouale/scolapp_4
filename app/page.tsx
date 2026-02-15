// app/page.tsx - Complete Homepage

import FAQContactSections from './components/FAQContactSections';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navigation from './components/Navigation';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <ServicesSection />
        <FAQContactSections />
      </main>
      <Footer />
    </>
  );
}