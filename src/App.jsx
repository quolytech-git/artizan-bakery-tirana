import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { HomePage } from './pages/HomePage';

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <OrderProvider>
        {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
        <Navbar />
        <OrderDrawer />
        <Routes>
          <Route path="*" element={<HomePage />} />
        </Routes>
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
