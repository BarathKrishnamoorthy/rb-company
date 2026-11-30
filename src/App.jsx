import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import LegalPage from './pages/LegalPage';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('rbnextwave_theme_v2') || 'black-gold';
  });
  const [selectedInterest, setSelectedInterest] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rbnextwave_theme_v2', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Navbar theme={theme} setTheme={setTheme} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              selectedInterest={selectedInterest}
              onSelectInterest={setSelectedInterest}
            />
          }
        />
        <Route
          path="/products/:slug"
          element={<ProductDetailPage onSelectInterest={setSelectedInterest} />}
        />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
        <Route
          path="*"
          element={
            <HomePage
              selectedInterest={selectedInterest}
              onSelectInterest={setSelectedInterest}
            />
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
