import { motion } from 'framer-motion'
import { CreditCard, Building2, ShieldCheck, Clock, Zap, Lock } from 'lucide-react'

const features = [
  {
    icon: CreditCard,
    title: 'Credit & Debit Cards',
    description:
      'Save Visa, Mastercard, American Express, or Discover cards securely. Your card details are encrypted and stored directly by Stripe.',
  },
  {
    icon: Building2,
    title: 'Bank Account (ACH)',
    description:
      'Connect your US bank account instantly through Stripe Financial Connections. No microdeposit verification needed — confirm in seconds.',
  },
  {
    icon: ShieldCheck,
    title: 'No Charge at Signup',
    description:
      'We only save your payment method on file. No amount is charged when you sign up. You will be billed only when services are rendered.',
  },
  {
    icon: Zap,
    title: 'Instant Verification',
    description:
      'Bank accounts are verified in real time via Stripe Financial Connections. Log in to your bank, select your account, and you are done.',
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    description:
      'All payment data is handled by Stripe, a PCI Level 1 certified payment processor. We never store sensitive card or bank details on our servers.',
  },
  {
    icon: Clock,
    title: 'Takes Under 2 Minutes',
    description:
      'Fill in your info, choose your payment type, and submit. The entire process takes less than two minutes. Quick, simple, and hassle-free.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Features() {
  return (
    <section className="py-24 px-6 bg-white" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#635bff] font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a2540] mb-4">
            Simple, Secure Payment Setup
          </h2>
          <p className="text-[#425466] text-lg max-w-2xl mx-auto">
            We use Stripe to securely store your payment information. Here is everything you need to know about how it works.
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative bg-[#f6f9fc] rounded-2xl p-8 hover:bg-white hover:shadow-xl hover:shadow-[#635bff]/5 transition-all duration-300 border border-transparent hover:border-[#e3e8ee]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#635bff]/10 flex items-center justify-center mb-5 group-hover:bg-[#635bff] transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-[#635bff] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-[#0a2540] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#425466] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
