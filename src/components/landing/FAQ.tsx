import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Will I be charged when I save my payment method?',
    answer:
      'No. Saving your payment method does not initiate any charge. We only store your payment details securely through Stripe so we can bill you in the future when services are rendered.',
  },
  {
    question: 'Is it safe to save my credit card or bank account online?',
    answer:
      'Absolutely. We use Stripe, one of the world\'s largest and most trusted payment processors. Your sensitive payment information is encrypted and stored directly by Stripe — it never touches our servers. Stripe is PCI Level 1 certified, the highest level of security in the payments industry.',
  },
  {
    question: 'What is Stripe Financial Connections?',
    answer:
      'Stripe Financial Connections is a secure way to link your bank account instantly. Instead of waiting days for microdeposit verification, you log in directly to your bank through Stripe\'s secure portal, select your account, and it is verified in seconds.',
  },
  {
    question: 'Can I use a bank account instead of a credit card?',
    answer:
      'Yes. We accept both credit/debit cards and US bank accounts (ACH). Bank accounts are verified instantly using Stripe Financial Connections — no microdeposit verification required.',
  },
  {
    question: 'Can I change my payment method later?',
    answer:
      'Yes. You can contact us at any time to update or replace your saved payment method. We will guide you through the process.',
  },
  {
    question: 'What card brands do you accept?',
    answer:
      'We accept Visa, Mastercard, American Express, and Discover. Both credit and debit cards are supported.',
  },
  {
    question: 'What if my bank is not supported by Financial Connections?',
    answer:
      'Stripe Financial Connections supports thousands of US banks and credit unions. If your bank is not listed, you can always save a credit or debit card instead.',
  },
]

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-[#e3e8ee] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-[#0a2540] font-medium text-lg pr-4 group-hover:text-[#635bff] transition-colors">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#425466] shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[#425466] leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 px-6 bg-white" id="faq">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[#635bff] font-semibold text-sm uppercase tracking-wider mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a2540] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#425466] text-lg">
            Everything you need to know about saving your payment method.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
