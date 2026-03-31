import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Cours = lazy(() => import('./pages/Cours'))
const Tarifs = lazy(() => import('./pages/Tarifs'))
const Contact = lazy(() => import('./pages/Contact'))

function PageSpinner() {
  return (
    <div className="min-h-screen bg-noir flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-energie/20 border-t-energie rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-blanc flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cours" element={<Cours />} />
                <Route path="/tarifs" element={<Tarifs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingCTA />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  )
}
