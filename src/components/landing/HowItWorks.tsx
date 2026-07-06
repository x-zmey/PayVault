import { motion } from 'framer-motion'
import { UserPlus, CreditCard, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Enter Your Details',
    description:
      'Provide your name, email, phone number, and your child\'s name. This helps us create your account.',
  },
  {
    icon: CreditCard,
    step: '02',
    title: 'Choose Payment Type',
    description:
      'Select either a credit/debit card or a US bank account. For bank accounts, you will verify instantly through Stripe Financial Connections.',
  },
  {
    icon: CheckCircle2,
    step: '03',
    title: 'You\'re All Set',
    description:
      'Your payment method is securely saved to your Stripe customer profile. No charges are made. We will only bill you when services are due.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-[#0a2540]" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#00d4aa] font-semibold text-sm uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Three Simple Steps
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Getting your payment method on file is quick and easy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-[#635bff] via-[#00d4aa] to-[#0073e6]" />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              className="relative text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="relative z-10 mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-[#635bff] to-[#00d4aa] flex items-center justify-center mb-6 shadow-lg shadow-[#635bff]/20">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-[#635bff] font-mono text-sm font-bold mb-2 block">
                Step {step.step}
              </span>
              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-white/50 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
