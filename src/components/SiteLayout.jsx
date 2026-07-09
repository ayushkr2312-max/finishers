import NavBar from './NavBar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

export default function SiteLayout() {
  return (
    <div className="relative min-h-screen bg-abyss text-white">
      {/* subtle film grain over the whole site */}
      <div className="noise-overlay pointer-events-none fixed inset-0 z-[60] opacity-[0.03]" />

      <NavBar />
      <Outlet />
      <Footer />
    </div>
  )
}
