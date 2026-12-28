import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { ReviewProvider } from './context/ReviewContext';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { BackToTop } from './components/BackToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { OrderDrawer } from './components/OrderDrawer';
import { GoogleReviewModal } from './components/GoogleReviewModal';
import { GoogleReviewReminder } from './components/GoogleReviewReminder';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { CustomCakesPage } from './pages/CustomCakesPage';
import { JournalPage } from './pages/JournalPage';
import { GalleryPage } from './pages/GalleryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <OrderProvider>
        <ReviewProvider>
          <ScrollToTop />
          <ScrollProgressBar />
          {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
          <Navbar />
          <OrderDrawer />
          <GoogleReviewModal />
          <GoogleReviewReminder />
          <BackToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:slug" element={<ProductDetailPage />} />
            <Route path="/our-team" element={<TeamPage />} />
            <Route path="/custom-cakes" element={<CustomCakesPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <Footer />
        </ReviewProvider>
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
