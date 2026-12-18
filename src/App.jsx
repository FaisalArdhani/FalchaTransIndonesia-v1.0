import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar.jsx';
import { ScrollManager } from './components/ScrollManager.jsx';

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
  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten</a>
      <Navbar />
      <ScrollManager />
      <Suspense fallback={<div className="page-loading">Memuat halaman…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
