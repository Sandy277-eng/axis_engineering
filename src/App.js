import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';

import './App.css';

import HomePage from './Home/HomePage';
import ContactPage from './Contact/Contact';
import DetronProducts from './products/DetronProducts';
import AllDetronProducts from './products/AllDetronProducts';
import FixtureProducts from './products/FixtureProducts';
import DetronProductDetailPage from './products/DetronProductDetailPage';
import AboutPage from './About/About';

// Import product files
import FourAxis from './products/FourAxis';
import FiveAxis from './products/FiveAxis';
import RcfSeries from './products/RcfSeries';
import RcxSeries from './products/RcxSeries';
import AutoPalletChanger from './products/AutoPalletChanger';
import SpecialApplications from './products/SpecialApplications';
import Accessories from './products/Accessories';
import IntelligentControl from './products/IntelligentControl';
import DetronModelDetailPage from './products/DetronModelDetailPage';
import ServiceGallery from './services/ServiceGallery';
import GalleryComingSoon from './services/GalleryComingSoon';
import IntroSplash from './IntroSplash';
import AxisChatbot from './Chatbot/AxisChatbot';

// Import new error handling, transition, and fallback components
import ErrorBoundary from './components/ErrorBoundary';
import OfflineNotifier from './components/OfflineNotifier';
import PageTransition from './components/PageTransition';
import NotFoundPage from './pages/NotFoundPage';
import ServerErrorPage from './pages/ServerErrorPage';
import TimeoutPage from './pages/TimeoutPage';

function scrollPageToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!tryScroll()) {
        const t = setTimeout(tryScroll, 260);
        return () => clearTimeout(t);
      }
      return undefined;
    }

    if (navType !== 'POP') {
      scrollPageToTop();
    }
  }, [pathname, hash, navType]);

  return null;
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);

  const handleSplashComplete = () => {
    setShowSplash(false);
    scrollPageToTop();
    requestAnimationFrame(() => {
      scrollPageToTop();
    });
  };

  useEffect(() => {
    const handleShowSplash = () => {
      scrollPageToTop();
      setSplashKey((prev) => prev + 1);
      setShowSplash(true);
    };
    window.addEventListener('showAxisSplash', handleShowSplash);
    return () => window.removeEventListener('showAxisSplash', handleShowSplash);
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        {showSplash && <IntroSplash key={splashKey} onComplete={handleSplashComplete} />}
        <ScrollToTop />
        <OfflineNotifier />
        <AxisChatbot />
        <div className="App">
          <div className="detron-global-backdrop" aria-hidden="true">
            <div
              className="detron-global-backdrop-img"
              style={{ backgroundImage: 'url(/images/detron.jpeg)' }}
            />
          </div>
          <PageTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/services" element={<ServiceGallery />} />
              <Route path="/gallery" element={<ServiceGallery />} />
              <Route path="/service" element={<ServiceGallery />} />
              <Route path="/gallery/service-gallery-2026" element={<ServiceGallery />} />
              <Route path="/gallery/service-gallery" element={<ServiceGallery />} />
              <Route path="/services/service-gallery-2026" element={<ServiceGallery />} />
              <Route path="/gallery/technical-seminar" element={<GalleryComingSoon type="seminar" />} />
              <Route path="/services/technical-seminar" element={<GalleryComingSoon type="seminar" />} />
              <Route path="/gallery/exhibitions" element={<GalleryComingSoon type="exhibitions" />} />
              <Route path="/services/exhibitions" element={<GalleryComingSoon type="exhibitions" />} />
              
              {/* Discover Detron company profile & range overview */}
              <Route path="/products/detron" element={<DetronProducts />} />
              {/* Full All Products catalog */}
              <Route path="/products/detron/all" element={<AllDetronProducts />} />
              <Route path="/products/all" element={<AllDetronProducts />} />
              
              {/* Specific product category routes */}
              <Route path="/products/detron/4-axis" element={<FourAxis />} />
              <Route path="/products/detron/5-axis" element={<FiveAxis />} />
              <Route path="/products/detron/rcf-series" element={<RcfSeries />} />
              <Route path="/products/detron/rcf" element={<RcfSeries />} />
              <Route path="/products/detron/rcx-series" element={<RcxSeries />} />
              <Route path="/products/detron/rcx" element={<RcxSeries />} />
              <Route path="/products/detron/rcs" element={<RcxSeries />} />
              <Route path="/products/detron/auto-pallet-changer" element={<AutoPalletChanger />} />
              <Route path="/products/detron/special-application" element={<SpecialApplications />} />
              <Route path="/products/detron/special-applications" element={<SpecialApplications />} />
              <Route path="/products/detron/accessories" element={<Accessories />} />
              <Route path="/products/detron/intelligent-control" element={<IntelligentControl />} />
              
              {/* Specific model details route */}
              <Route path="/products/detron/:productId/:modelName" element={<DetronModelDetailPage />} />
              <Route path="/products/detron/:productId/:modelName/*" element={<DetronModelDetailPage />} />
              
              {/* Fallback details route */}
              <Route path="/products/detron/:productId" element={<DetronProductDetailPage />} />
              
              <Route path="/products/fixtures" element={<FixtureProducts />} />

              {/* Explicit Fallback & Testing Routes */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/500" element={<ServerErrorPage error={new Error("Simulated 500 API failure for demonstration")} />} />
              <Route path="/timeout" element={<TimeoutPage />} />
              
              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageTransition>
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;