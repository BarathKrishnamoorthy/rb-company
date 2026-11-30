import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import GoalsSection from '../components/GoalsSection';
import ProductsSection from '../components/ProductsSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseSection from '../components/WhyChooseSection';
import ContactSection from '../components/ContactSection';

export default function HomePage({ selectedInterest, onSelectInterest }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <AboutSection />
      <GoalsSection />
      <ProductsSection onSelectInterest={onSelectInterest} />
      <ServicesSection onSelectInterest={onSelectInterest} />
      <WhyChooseSection />
      <ContactSection selectedInterest={selectedInterest} onSelectInterest={onSelectInterest} />
    </main>
  );
}
