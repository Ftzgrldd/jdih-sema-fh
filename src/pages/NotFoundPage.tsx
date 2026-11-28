import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold">Kesalahan 404</p>
      <h1 className="mt-2 text-3xl font-bold text-navy-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-slate-600">Alamat yang Anda buka tidak tersedia.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}