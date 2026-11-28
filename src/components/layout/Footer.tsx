import { Link } from 'react-router-dom'
import { Scale } from 'lucide-react'

export default function Footer() {
    return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <img
              src="/sema-fh.svg"
              alt="Logo Senat Mahasiswa FH UPNVJ"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="block text-lg font-bold tracking-wide text-white">JDIH</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed">
            <strong className="font-bold">Jaringan Dokumentasi dan Informasi Hukum</strong>
            <br />
            Komisi A Bidang Legislasi
            <br />
            Senat Mahasiswa Fakultas Hukum UPN "Veteran" Jakarta
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">
            Navigasi
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">Beranda</Link>
            </li>
            <li>
              <Link to="/katalog" className="hover:text-white">Katalog Dokumen</Link>
            </li>
            <li>
              <Link to="/tentang" className="hover:text-white">Tentang Senat Mahasiswa FH UPNVJ</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">
            Catatan
          </h2>
          <p className="mt-3 text-sm leading-relaxed">
            Dokumen yang dimuat merupakan produk hukum organisasi mahasiswa dan
            disediakan untuk keperluan dokumentasi dan informasi.
          </p>
        </div>
      </div>

      <div className="border-t border-navy-800 py-4 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Senat Mahasiswa Fakultas Hukum UPN "Veteran Jakarta
      </div>
    </footer>
  )
}