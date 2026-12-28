import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { useLanguage } from './hooks/useAppContexts';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { Reveal, RichHeading } from './components/Reveal';

function PlaceholderPage() {
  const { t } = useLanguage();
  return (
    <main className="section-pad">
      <div className="section-inner">
        <Reveal>
          <RichHeading
            as="h1"
            pre={t.home.heroLine1Before}
            script={t.home.heroLine1Script}
            post={t.home.heroLine1After}
          />
        </Reveal>
      </div>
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
          <Route path="*" element={<PlaceholderPage />} />
        </Routes>
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
