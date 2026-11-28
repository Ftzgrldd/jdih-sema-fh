import PageHeader from '../components/PageHeader'

export default function TentangPage() {
  return (
    <>
      <PageHeader
        judul="Tentang Senat Mahasiswa"
        deskripsi={<span className="text-sm">Profil singkat Senat Mahasiswa Fakultas Hukum Universitas Pembangunan Nasional "Veteran" Jakarta.</span>}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded border border-dashed border-slate-300 bg-white p-8 text-slate-500">
          Halaman placeholder. Isi profil, dasar pembentukan, dan kontak diisi pada tahap berikutnya.
        </div>
      </div>
    </>
  )
}