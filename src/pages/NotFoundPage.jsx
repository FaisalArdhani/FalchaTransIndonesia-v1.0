import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta.jsx';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Halaman Tidak Ditemukan | Falcha Trans Indonesia"
        description="Halaman yang Anda cari tidak ditemukan."
        noIndex
      />
      <main id="main-content" className="not-found">
        <p>404</p>
        <h1>Halaman tidak ditemukan</h1>
        <p>Alamat yang Anda buka tidak tersedia.</p>
        <Link className="button button--primary" to="/">Kembali ke beranda</Link>
      </main>
    </>
  );
}
