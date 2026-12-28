import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { useLanguage } from './hooks/useAppContexts';

function ShellPreview() {
  const { t, lang, toggleLanguage } = useLanguage();
  return (
    <main className="section-pad">
      <div className="section-inner">
        <h1 className="heading-xl">
          {t.brand.name} <span className="script-accent script-crimson">{lang.toUpperCase()}</span>
        </h1>
        <button className="btn-bakery btn-primary" onClick={toggleLanguage}>
          {lang === 'en' ? 'SQ' : 'EN'}
        </button>
      </div>
    </main>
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
