import { Link } from 'react-router-dom'
import { BookOpen, Download, Search } from 'lucide-react'

const fitur = [
  {
    ikon: Search,
    judul: 'Pencarian Dokumen',
    isi: 'Cari produk hukum organisasi berdasarkan judul, jenis, nomor, dan tahun.',
  },
  {
    ikon: BookOpen,
    judul: 'Metadata Lengkap',
    isi: 'Baca informasi dokumen: nomor, tahun, status, dan ringkasan.',
  },
  {
    ikon: Download,
    judul: 'Baca dan Unduh',
    isi: 'Lihat dokumen PDF secara langsung atau unduh untuk arsip pribadi.',
  },
]

export default function HomePage() {
  return (
    <>
    <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            Jaringan Dokumentasi dan Informasi Hukum
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-300">
            Senat Mahasiswa Fakultas Hukum Universitas Pembangunan Nasional "Veteran" Jakarta
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/katalog"
              className="rounded bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-ivory"
            >
              Telusuri Katalog
            </Link>
            <Link
              to="/tentang"
              className="rounded border border-slate-400 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Tentang SEMA FH
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900">Layanan</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {fitur.map((item) => (
            <div key={item.judul} className="rounded border border-slate-200 bg-white p-6">
              <item.ikon className="h-7 w-7 text-navy-700" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-navy-900">{item.judul}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.isi}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}