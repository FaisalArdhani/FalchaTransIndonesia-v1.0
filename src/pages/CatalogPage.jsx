import { AnimatePresence } from 'motion/react';
import { useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import aboutImage from '../assets/About.jpeg';
import { CARS } from '../data/cars.js';
import { CarGrid } from '../components/CarGrid.jsx';
import { CarModal } from '../components/CarModal.jsx';
import { PageMeta } from '../components/PageMeta.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { searchCars } from '../utils/cars.js';

const CATEGORIES = ['Semua', 'City Car', 'MPV', 'SUV', 'Electric'];

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const returnFocusRef = useRef(null);
  const query = searchParams.get('cari') ?? '';
  const category = searchParams.get('kategori') ?? 'Semua';
  const sort = searchParams.get('urut') ?? 'termurah';
  const carId = searchParams.get('mobil');

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'Semua') next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  const cars = useMemo(() => {
    let result = searchCars(query);
    if (category !== 'Semua') {
      result = result.filter((car) => car.category === category);
    }
    result = [...result].sort((a, b) =>
      sort === 'termahal' ? b.price - a.price : a.price - b.price,
    );
    return result;
  }, [category, query, sort]);

  const selectedCar = CARS.find((car) => car.id === carId);

  const openDetail = (car, event) => {
    returnFocusRef.current = event.currentTarget;
    updateParam('mobil', car.id);
  };

  const closeModal = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('mobil');
    setSearchParams(next);
  };

  return (
    <>
      <PageMeta
        title="Rental Mobil Tangerang + Driver | Katalog Falcha Trans"
        description="Cari rental mobil Tangerang dan Jabodetabek dengan driver. Lihat pilihan unit, kapasitas, kategori, dan tarif dari Falcha Trans Indonesia."
        path="/katalog"
        image={aboutImage}
      />
      <main id="main-content" className="catalog-page">
        <header className="catalog-page__header">
          <SectionHeading
            eyebrow="Katalog"
            title="Rental mobil Tangerang dan Jabodetabek dengan driver"
            text="Pilih unit untuk perjalanan Anda, lihat kapasitas dan tarif, lalu konfirmasi ketersediaan langsung ke Falcha Trans Indonesia."
            headingLevel={1}
          />
        </header>

        <div className="catalog-controls">
          <label className="catalog-search">
            <span>Cari nama atau kategori</span>
            <input
              value={query}
              onChange={(event) => updateParam('cari', event.target.value)}
              placeholder="Contoh: Toyota atau SUV"
            />
          </label>

          <div className="catalog-category" aria-label="Filter kategori">
            {CATEGORIES.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? 'is-active' : ''}
                aria-pressed={category === item}
                onClick={() => updateParam('kategori', item)}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="catalog-sort">
            <span>Urutan harga</span>
            <select
              value={sort}
              onChange={(event) => updateParam('urut', event.target.value)}
            >
              <option value="termurah">Termurah</option>
              <option value="termahal">Termahal</option>
            </select>
          </label>
        </div>

        <p className="catalog-count" aria-live="polite">
          {cars.length} mobil ditemukan
        </p>

        {cars.length ? (
          <CarGrid cars={cars} onDetail={openDetail} />
        ) : (
          <div className="empty-state">
            <h2>Tidak ada mobil yang cocok</h2>
            <p>Coba kata kunci atau kategori lain.</p>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => setSearchParams({})}
            >
              Hapus filter
            </button>
          </div>
        )}
      </main>

      <AnimatePresence>
        {selectedCar && (
          <CarModal
            key={selectedCar.id}
            car={selectedCar}
            onClose={closeModal}
            returnFocusRef={returnFocusRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}
