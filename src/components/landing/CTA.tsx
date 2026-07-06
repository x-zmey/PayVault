import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CreditCard, Building2 } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="relative bg-gradient-to-br from-[#0a2540] to-[#1a3a5c] rounded-3xl p-12 sm:p-16 text-center overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#635bff]/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#00d4aa]/15 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#635bff]/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#635bff]" />
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#00d4aa]/20 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#00d4aa]" />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/60 text-lg max-w-lg mx-auto mb-8">
              Set up your payment method in under two minutes. No charges today —
              just a secure, hassle-free way to keep your payment on file.
            </p>

            <Link
              to="/setup"
              className="group inline-flex items-center gap-2 bg-[#635bff] hover:bg-[#5851e0] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 shadow-lg shadow-[#635bff]/30 hover:shadow-xl hover:shadow-[#635bff]/40"
            >
              Save My Payment Method
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>

            <p className="text-white/40 text-sm mt-6">
              Secure checkout powered by Stripe. No payment collected today.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
