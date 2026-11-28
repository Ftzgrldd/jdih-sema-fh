type PageHeaderProps = {
  judul: string
  deskripsi?: string
}

export default function PageHeader({ judul, deskripsi }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-4 h-1 w-12 bg-gold" />
        <h1 className="text-3xl font-bold text-navy-900">{judul}</h1>
        {deskripsi && <p className="mt-2 max-w-2xl text-slate-600">{deskripsi}</p>}
      </div>
    </section>
  )
}