import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import KatalogPage from './pages/KatalogPage'
import TentangPage from './pages/TentangPage'
import DetailDokumenPage from './pages/DetailDokumenPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/katalog" element={<KatalogPage />} />
        <Route path="/dokumen/:id" element={<DetailDokumenPage />} />
        <Route path="/tentang" element={<TentangPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}