import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import BackToTop from '../components/ui/BackToTop'

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-bg text-text font-body antialiased">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <BackToTop />
    </div>
  )
}
