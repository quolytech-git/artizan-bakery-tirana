import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { useLanguage } from './hooks/useAppContexts';
import { LoadingScreen } from './components/LoadingScreen';
import { Reveal, RichHeading } from './components/Reveal';

function ShellPreview() {
  const { t, lang, toggleLanguage } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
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
          <button className="btn-bakery btn-primary" onClick={toggleLanguage}>
            {lang === 'en' ? 'SQ' : 'EN'}
          </button>
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <OrderProvider>
        <ShellPreview />
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
