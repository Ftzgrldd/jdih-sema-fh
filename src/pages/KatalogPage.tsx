import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

export default function KatalogPage() {
  return (
    <>
      <PageHeader
        judul="Katalog Dokumen"
        deskripsi="Daftar produk hukum Senat Mahasiswa Fakultas Hukum UPNVJ."
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          Halaman placeholder. Fitur pencarian dan daftar dokumen dibuat pada tahap berikutnya.
        </div>
        <p className="mt-6 text-sm text-slate-600">
          Uji navigasi:{' '}
          <Link to="/dokumen/contoh" className="font-medium text-navy-700 underline">
            buka halaman detail contoh
          </Link>
        </p>
      </div>
    </>
  )
}