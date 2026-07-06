import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a2540]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-[#635bff]" />
          <span className="text-white font-bold text-lg">PayVault</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-white/70 hover:text-white text-sm transition-colors">
            Features
          </a>
          <a href="#how-it-works" className="text-white/70 hover:text-white text-sm transition-colors">
            How It Works
          </a>
          <a href="#security" className="text-white/70 hover:text-white text-sm transition-colors">
            Security
          </a>
          <a href="#faq" className="text-white/70 hover:text-white text-sm transition-colors">
            FAQ
          </a>
          <Link
            to="/setup"
            className="bg-[#635bff] hover:bg-[#5851e0] text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a2540] border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-3">
              <a
                href="#features"
                onClick={() => setMobileOpen(false)}
                className="block text-white/70 hover:text-white text-sm py-2"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="block text-white/70 hover:text-white text-sm py-2"
              >
                How It Works
              </a>
              <a
                href="#security"
                onClick={() => setMobileOpen(false)}
                className="block text-white/70 hover:text-white text-sm py-2"
              >
                Security
              </a>
              <a
                href="#faq"
                onClick={() => setMobileOpen(false)}
                className="block text-white/70 hover:text-white text-sm py-2"
              >
                FAQ
              </a>
              <Link
                to="/setup"
                onClick={() => setMobileOpen(false)}
                className="block bg-[#635bff] hover:bg-[#5851e0] text-white px-5 py-2.5 rounded-full text-sm font-medium text-center"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
