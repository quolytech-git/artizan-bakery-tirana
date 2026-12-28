import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { ReviewProvider } from './context/ReviewContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { GoogleReviewModal } from './components/GoogleReviewModal';
import { GoogleReviewReminder } from './components/GoogleReviewReminder';
import { HomePage } from './pages/HomePage';

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <OrderProvider>
        <ReviewProvider>
          {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
          <Navbar />
          <OrderDrawer />
          <GoogleReviewModal />
          <GoogleReviewReminder />
          <Routes>
            <Route path="*" element={<HomePage />} />
          </Routes>
        </ReviewProvider>
      </OrderProvider>
    </LanguageProvider>
  );
}

export default App;
