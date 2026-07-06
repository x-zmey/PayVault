import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Server } from 'lucide-react'

const securityFeatures = [
  {
    icon: Shield,
    title: 'PCI Level 1 Certified',
    description:
      'Stripe maintains the highest level of PCI DSS compliance, ensuring your payment data is handled with enterprise-grade security.',
  },
  {
    icon: Lock,
    title: '256-bit SSL Encryption',
    description:
      'All data transmitted between your browser and Stripe is protected by industry-standard TLS/SSL encryption.',
  },
  {
    icon: Eye,
    title: 'We Never See Your Data',
    description:
      'Your card numbers and bank credentials go directly to Stripe. Our servers never store or process sensitive payment information.',
  },
  {
    icon: Server,
    title: 'Stripe Financial Connections',
    description:
      'Bank account linking uses OAuth-based authentication. You log in directly to your bank — we never see your banking credentials.',
  },
]

export function Security() {
  return (
    <section className="py-24 px-6 bg-[#f6f9fc]" id="security">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[#635bff] font-semibold text-sm uppercase tracking-wider mb-3">
              Security First
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a2540] mb-6">
              Your Data Is in Safe Hands
            </h2>
            <p className="text-[#425466] text-lg mb-8 leading-relaxed">
              We partner with Stripe because security is non-negotiable. Your payment
              information is encrypted, tokenized, and stored by Stripe — not on our
              servers. This means your data benefits from the same security
              infrastructure used by companies like Amazon, Google, and Shopify.
            </p>

            <div className="flex items-center gap-6">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=60&fit=crop"
                alt="Secure payments"
                className="h-10 rounded opacity-60"
                loading="lazy"
              />
              <div className="flex items-center gap-2 text-[#425466] text-sm">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#635bff]" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                </svg>
                Verified & Secure
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {securityFeatures.map((feat) => (
              <div
                key={feat.title}
                className="bg-white rounded-xl p-6 border border-[#e3e8ee] hover:shadow-lg transition-shadow duration-300"
              >
                <feat.icon className="w-8 h-8 text-[#635bff] mb-4" />
                <h3 className="font-semibold text-[#0a2540] mb-2">
                  {feat.title}
                </h3>
                <p className="text-[#425466] text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
