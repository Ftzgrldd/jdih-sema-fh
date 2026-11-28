import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader'

export default function DetailDokumenPage() {
  const { id } = useParams()

  return (
    <>
      <PageHeader judul="Detail Dokumen" deskripsi={`ID dokumen: ${id}`} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded border border-dashed border-slate-300 bg-white p-8 text-slate-500">
          Halaman placeholder. Metadata, pratinjau PDF, dan tombol unduh dibuat pada tahap berikutnya.
        </div>
        <Link
          to="/katalog"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke katalog
        </Link>
      </div>
    </>
  )
}