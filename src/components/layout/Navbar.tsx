import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Scale, X } from 'lucide-react'

const menu = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/katalog', label: 'Katalog Dokumen', end: false },
  { to: '/tentang', label: 'Tentang Senat Mahasiswa FH UPNVJ', end: false },
]

export default function Navbar() {
  const [terbuka, setTerbuka] = useState(false)

  const kelasDesktop = ({ isActive }: { isActive: boolean }) =>
    `border-b-2 px-1 py-5 text-sm font-medium transition-colors ${
      isActive
        ? 'border-gold text-white'
        : 'border-transparent text-slate-300 hover:text-white'
    }`

  const kelasMobile = ({ isActive }: { isActive: boolean }) =>
    `block border-l-4 px-4 py-3 text-sm font-medium ${
      isActive
        ? 'border-gold bg-navy-800 text-white'
        : 'border-transparent text-slate-300 hover:bg-navy-800 hover:text-white'
    }`

    return (
<header className="sticky top-0 z-50 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 shadow-md">
      <div className="h-1 bg-gold" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 py-3">
          <img
            src="/sema-fh.svg"
            alt="Logo Senat Mahasiswa FH UPNVJ"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <span className="leading-tight">
            <span className="block text-lg font-bold tracking-wide text-white">
              JDIH
            </span>
            <span className="block text-xs text-slate-300">
              Senat Mahasiswa FH UPNVJ
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {menu.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={kelasDesktop}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="rounded p-2 text-white hover:bg-navy-800 md:hidden"
          onClick={() => setTerbuka(!terbuka)}
          aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={terbuka}
        >
          {terbuka ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {terbuka && (
        <nav className="border-t border-navy-700 pb-2 md:hidden" aria-label="Navigasi seluler">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={kelasMobile}
              onClick={() => setTerbuka(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}