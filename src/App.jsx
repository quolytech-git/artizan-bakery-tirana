import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { useLanguage } from './hooks/useAppContexts';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { FeaturedFavorite } from './components/FeaturedFavorite';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProducts } from './components/FeaturedProducts';
import './components/HomeSections.css';

function HomePreview() {
  const { t } = useLanguage();
  return (
    <main>
      <HeroSection />
      <MarqueeTicker text={t.home.marquee} />
      <FeaturedFavorite />
      <CategoriesSection />
      <FeaturedProducts />
    </main>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <OrderProvider>
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
        <Navbar />
        <OrderDrawer />
        <Routes>
          <Route path="*" element={<HomePreview />} />
        </Routes>
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
