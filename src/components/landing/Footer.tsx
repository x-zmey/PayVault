import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#0a2540] text-white/60 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-[#635bff]" />
              <span className="text-white font-bold text-lg">PayVault</span>
            </div>
            <p className="text-sm leading-relaxed">
              Secure payment method storage for families. Powered by Stripe.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-white transition-colors">
                  Security
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            &copy; 2026 PayVault. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span>Powered by</span>
            <svg
              viewBox="0 0 60 25"
              className="h-6"
              fill="currentColor"
            >
              <path
                d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a13.77 13.77 0 0 1-4.56.75c-4.1 0-6.93-2.3-6.93-6.9 0-4.26 2.6-6.93 6.37-6.93 3.66 0 5.97 2.56 5.97 6.5 0 .56-.04 1.22-.04 1.66zm-4.14-5.86c-.98 0-2.05.76-2.05 2.48h3.94c0-1.72-.87-2.48-1.89-2.48zM25.04 6.12c-1.75 0-2.96.74-3.6 1.64l-.05-.01V.64h-4.16v19.92h4.16v-1.21c.69.89 1.89 1.49 3.6 1.49 3.32 0 5.7-2.93 5.7-6.86 0-3.92-2.38-6.86-5.65-6.86zm-.88 10.19c-1.47 0-2.72-1.19-2.72-3.33 0-2.14 1.25-3.33 2.72-3.33s2.72 1.19 2.72 3.33c0 2.14-1.25 3.33-2.72 3.33zm-10.83 4.25V6.4h4.16v14.16h-4.16zM11.17.64v19.92h4.16V.64h-4.16zm-6.98 6.84v13.08h4.16V6.4H0v3.32h4.19V8.48zm30.5-2.12c1.47 0 2.4-.94 2.4-2.12 0-1.2-.93-2.14-2.4-2.14s-2.4.95-2.4 2.14c0 1.18.93 2.12 2.4 2.12zM41.1 6.12c-1.42 0-2.65.62-3.4 1.66V6.4h-4.07v14.16h4.16v-7.72c0-1.84.97-2.75 2.32-2.75.52 0 1.12.12 1.63.38l.65-3.92a4.76 4.76 0 0 0-1.29-.43z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  )
}
