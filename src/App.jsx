import { lazy, Suspense } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar.jsx';
import { ScrollManager } from './components/ScrollManager.jsx';
import { BookingModal } from './components/BookingModal.jsx';
import { BookingProvider } from './context/BookingContext.jsx';
import {
  pageVariants,
  reducedPageVariants,
} from './lib/motion.js';

const HomePage = lazy(() =>
  import('./pages/HomePage.jsx').then((module) => ({ default: module.HomePage })),
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage.jsx').then((module) => ({
    default: module.CatalogPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.jsx').then((module) => ({
    default: module.NotFoundPage,
  })),
);

export default function App() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <BookingProvider>
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <Navbar />
      <ScrollManager />
      <AnimatePresence mode="wait" initial>
        <motion.div
          key={location.pathname}
          variants={reduceMotion ? reducedPageVariants : pageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <Suspense fallback={<div className="page-loading">Memuat halaman…</div>}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/katalog" element={<CatalogPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
      <BookingModal />
    </BookingProvider>
  );
}
