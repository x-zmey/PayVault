import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  Shield,
  ArrowLeft,
  CreditCard,
  Building2,
  CheckCircle2,
  Loader2,
  Lock,
  ChevronRight,
} from 'lucide-react'
import { createCustomerWithPaymentMethod } from '@/lib/api'
import type { SignupFormData } from '@/lib/api'

const personalSchema = z.object({
  parentFirstName: z.string().min(1, 'First name is required'),
  parentLastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Phone number is required'),
  childName: z.string().min(1, "Child's name is required"),
})

const cardSchema = z.object({
  cardNumber: z.string().min(15, 'Valid card number is required'),
  cardExpMonth: z.number().min(1).max(12, 'Valid month (1-12)'),
  cardExpYear: z.number().min(2026, 'Valid expiration year'),
  cardCvc: z.string().min(3, 'CVC is required'),
})

const bankSchema = z.object({
  bankAccountHolderName: z.string().min(1, 'Account holder name is required'),
  bankRoutingNumber: z.string().length(9, 'Routing number must be 9 digits'),
  bankAccountNumber: z.string().min(8, 'Valid account number is required'),
})

type Step = 'personal' | 'payment' | 'success'

export function SetupPage() {
  const [step, setStep] = useState<Step>('personal')
  const [paymentType, setPaymentType] = useState<'card' | 'us_bank_account'>('card')
  const [submitting, setSubmitting] = useState(false)
  const [verifyingBank, setVerifyingBank] = useState(false)
  const [bankVerified, setBankVerified] = useState(false)
  const [personalData, setPersonalData] = useState<z.infer<typeof personalSchema> | null>(null)

  const personalForm = useForm<z.infer<typeof personalSchema>>({
    resolver: zodResolver(personalSchema),
    defaultValues: {
      parentFirstName: '',
      parentLastName: '',
      email: '',
      phone: '',
      childName: '',
    },
  })

  const cardForm = useForm<z.infer<typeof cardSchema>>({
    resolver: zodResolver(cardSchema),
    defaultValues: { cardNumber: '', cardExpMonth: 0, cardExpYear: 0, cardCvc: '' },
  })

  const bankForm = useForm<z.infer<typeof bankSchema>>({
    resolver: zodResolver(bankSchema),
    defaultValues: { bankAccountHolderName: '', bankRoutingNumber: '', bankAccountNumber: '' },
  })

  const onPersonalSubmit = personalForm.handleSubmit((data) => {
    setPersonalData(data)
    setStep('payment')
  })

  const simulateBankVerification = async () => {
    setVerifyingBank(true)
    // Simulate Stripe Financial Connections flow
    await new Promise((r) => setTimeout(r, 2000))
    setBankVerified(true)
    setVerifyingBank(false)
    toast.success('Bank account verified via Financial Connections')
  }

  const onPaymentSubmit = async () => {
    if (!personalData) return

    let paymentData: Partial<SignupFormData> = {}

    if (paymentType === 'card') {
      const valid = await cardForm.trigger()
      if (!valid) return
      paymentData = cardForm.getValues()
    } else {
      const valid = await bankForm.trigger()
      if (!valid) return
      if (!bankVerified) {
        toast.error('Please verify your bank account first')
        return
      }
      paymentData = bankForm.getValues()
    }

    setSubmitting(true)
    try {
      await createCustomerWithPaymentMethod({
        ...personalData,
        paymentType,
        ...paymentData,
      } as SignupFormData)
      setStep('success')
      toast.success('Payment method saved successfully!')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\D/g, '').slice(0, 16)
    return v.replace(/(.{4})/g, '$1 ').trim()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f9fc] to-white">
      {/* Header */}
      <header className="bg-[#0a2540] text-white py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#635bff]" />
            <span className="font-bold">PayVault</span>
          </Link>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Lock className="w-4 h-4" />
            <span>Secure checkout</span>
          </div>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-6 py-12">
        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-10">
          {(['personal', 'payment', 'success'] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                  step === s
                    ? 'bg-[#635bff] text-white'
                    : i < ['personal', 'payment', 'success'].indexOf(step)
                    ? 'bg-[#00d4aa] text-white'
                    : 'bg-[#e3e8ee] text-[#425466]'
                }`}
              >
                {i < ['personal', 'payment', 'success'].indexOf(step) ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  i + 1
                )}
              </div>
              {i < 2 && (
                <div
                  className={`flex-1 h-0.5 transition-colors duration-300 ${
                    i < ['personal', 'payment', 'success'].indexOf(step)
                      ? 'bg-[#00d4aa]'
                      : 'bg-[#e3e8ee]'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Personal Info */}
          {step === 'personal' && (
            <motion.div
              key="personal"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 text-[#425466] hover:text-[#0a2540] text-sm mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to home
                </Link>
                <h1 className="text-2xl font-bold text-[#0a2540]">
                  Parent & Child Information
                </h1>
                <p className="text-[#425466] mt-1">
                  Tell us about yourself and your child.
                </p>
              </div>

              <form onSubmit={onPersonalSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                      First Name
                    </label>
                    <input
                      {...personalForm.register('parentFirstName')}
                      className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                      placeholder="Sarah"
                    />
                    {personalForm.formState.errors.parentFirstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {personalForm.formState.errors.parentFirstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                      Last Name
                    </label>
                    <input
                      {...personalForm.register('parentLastName')}
                      className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                      placeholder="Mitchell"
                    />
                    {personalForm.formState.errors.parentLastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {personalForm.formState.errors.parentLastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...personalForm.register('email')}
                    className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                    placeholder="sarah@example.com"
                  />
                  {personalForm.formState.errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {personalForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...personalForm.register('phone')}
                    className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                    placeholder="(415) 555-0142"
                  />
                  {personalForm.formState.errors.phone && (
                    <p className="text-red-500 text-xs mt-1">
                      {personalForm.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                    Child's Full Name
                  </label>
                  <input
                    {...personalForm.register('childName')}
                    className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                    placeholder="Emma Mitchell"
                  />
                  {personalForm.formState.errors.childName && (
                    <p className="text-red-500 text-xs mt-1">
                      {personalForm.formState.errors.childName.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#635bff] hover:bg-[#5851e0] text-white py-3.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  Continue to Payment
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}

          {/* Step 2: Payment Method */}
          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <button
                  onClick={() => setStep('personal')}
                  className="inline-flex items-center gap-1 text-[#425466] hover:text-[#0a2540] text-sm mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <h1 className="text-2xl font-bold text-[#0a2540]">
                  Save Payment Method
                </h1>
                <p className="text-[#425466] mt-1">
                  Choose how you'd like to pay in the future. No charge today.
                </p>
              </div>

              {/* Payment type selector */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <button
                  type="button"
                  onClick={() => setPaymentType('card')}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                    paymentType === 'card'
                      ? 'border-[#635bff] bg-[#635bff]/5'
                      : 'border-[#e3e8ee] hover:border-[#635bff]/30'
                  }`}
                >
                  <CreditCard
                    className={`w-5 h-5 ${
                      paymentType === 'card' ? 'text-[#635bff]' : 'text-[#425466]'
                    }`}
                  />
                  <div className="text-left">
                    <p
                      className={`font-medium text-sm ${
                        paymentType === 'card' ? 'text-[#635bff]' : 'text-[#0a2540]'
                      }`}
                    >
                      Credit / Debit Card
                    </p>
                    <p className="text-xs text-[#425466]">Visa, MC, Amex, Discover</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('us_bank_account')}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                    paymentType === 'us_bank_account'
                      ? 'border-[#635bff] bg-[#635bff]/5'
                      : 'border-[#e3e8ee] hover:border-[#635bff]/30'
                  }`}
                >
                  <Building2
                    className={`w-5 h-5 ${
                      paymentType === 'us_bank_account'
                        ? 'text-[#635bff]'
                        : 'text-[#425466]'
                    }`}
                  />
                  <div className="text-left">
                    <p
                      className={`font-medium text-sm ${
                        paymentType === 'us_bank_account'
                          ? 'text-[#635bff]'
                          : 'text-[#0a2540]'
                      }`}
                    >
                      US Bank Account
                    </p>
                    <p className="text-xs text-[#425466]">ACH / Instant verify</p>
                  </div>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {paymentType === 'card' ? (
                  <motion.div
                    key="card-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                        Card Number
                      </label>
                      <div className="relative">
                        <input
                          {...cardForm.register('cardNumber', {
                            onChange: (e) => {
                              e.target.value = formatCardNumber(e.target.value)
                            },
                          })}
                          className="w-full px-4 py-3 pl-12 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                          placeholder="4242 4242 4242 4242"
                          maxLength={19}
                        />
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8898aa]" />
                      </div>
                      {cardForm.formState.errors.cardNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {cardForm.formState.errors.cardNumber.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                          Month
                        </label>
                        <input
                          type="number"
                          {...cardForm.register('cardExpMonth')}
                          className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                          placeholder="MM"
                          min={1}
                          max={12}
                        />
                        {cardForm.formState.errors.cardExpMonth && (
                          <p className="text-red-500 text-xs mt-1">
                            {cardForm.formState.errors.cardExpMonth.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                          Year
                        </label>
                        <input
                          type="number"
                          {...cardForm.register('cardExpYear')}
                          className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                          placeholder="YYYY"
                          min={2026}
                        />
                        {cardForm.formState.errors.cardExpYear && (
                          <p className="text-red-500 text-xs mt-1">
                            {cardForm.formState.errors.cardExpYear.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                          CVC
                        </label>
                        <input
                          {...cardForm.register('cardCvc')}
                          className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                          placeholder="123"
                          maxLength={4}
                        />
                        {cardForm.formState.errors.cardCvc && (
                          <p className="text-red-500 text-xs mt-1">
                            {cardForm.formState.errors.cardCvc.message}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="bank-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    {/* Financial Connections simulation */}
                    <div className="bg-[#f6f9fc] border border-[#e3e8ee] rounded-xl p-5 mb-2">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-[#635bff]/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Building2 className="w-4 h-4 text-[#635bff]" />
                        </div>
                        <div>
                          <p className="font-medium text-[#0a2540] text-sm">
                            Stripe Financial Connections
                          </p>
                          <p className="text-[#425466] text-xs mt-0.5">
                            Instant bank account verification — no microdeposits
                          </p>
                        </div>
                      </div>

                      {bankVerified ? (
                        <div className="flex items-center gap-2 bg-[#00d4aa]/10 text-[#00875a] px-4 py-2.5 rounded-lg text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4" />
                          Bank account verified
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={simulateBankVerification}
                          disabled={verifyingBank}
                          className="w-full bg-[#0a2540] hover:bg-[#0d2f50] text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                          {verifyingBank ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Connecting to your bank...
                            </>
                          ) : (
                            <>
                              <Building2 className="w-4 h-4" />
                              Connect Bank Account
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                        Account Holder Name
                      </label>
                      <input
                        {...bankForm.register('bankAccountHolderName')}
                        className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                        placeholder="James Chen"
                      />
                      {bankForm.formState.errors.bankAccountHolderName && (
                        <p className="text-red-500 text-xs mt-1">
                          {bankForm.formState.errors.bankAccountHolderName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                        Routing Number
                      </label>
                      <input
                        {...bankForm.register('bankRoutingNumber')}
                        className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                        placeholder="021000021"
                        maxLength={9}
                      />
                      {bankForm.formState.errors.bankRoutingNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {bankForm.formState.errors.bankRoutingNumber.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#0a2540] mb-1.5">
                        Account Number
                      </label>
                      <input
                        {...bankForm.register('bankAccountNumber')}
                        className="w-full px-4 py-3 rounded-lg border border-[#e3e8ee] bg-white text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent transition-all"
                        placeholder="000123456789"
                      />
                      {bankForm.formState.errors.bankAccountNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {bankForm.formState.errors.bankAccountNumber.message}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={onPaymentSubmit}
                  disabled={submitting}
                  className="w-full bg-[#635bff] hover:bg-[#5851e0] text-white py-3.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving payment method...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Save Payment Method
                    </>
                  )}
                </button>

                <p className="text-center text-[#8898aa] text-xs">
                  No payment will be charged. Your details are securely stored by Stripe.
                </p>
              </div>
            </motion.div>
          )}

          {/* Step 3: Success */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-[#00d4aa]/10 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-[#00d4aa]" />
              </motion.div>

              <h1 className="text-2xl font-bold text-[#0a2540] mb-3">
                Payment Method Saved!
              </h1>
              <p className="text-[#425466] mb-2 max-w-sm mx-auto">
                Your {paymentType === 'card' ? 'card' : 'bank account'} has been
                securely saved to your Stripe account.
              </p>
              <p className="text-[#8898aa] text-sm mb-8">
                No charge has been made. You will only be billed when services are rendered.
              </p>

              <div className="bg-[#f6f9fc] rounded-xl p-6 max-w-sm mx-auto mb-8 text-left">
                <h3 className="font-semibold text-[#0a2540] text-sm mb-3">
                  What happens next?
                </h3>
                <ul className="space-y-2 text-sm text-[#425466]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00d4aa] mt-0.5 shrink-0" />
                    Your payment method is on file
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00d4aa] mt-0.5 shrink-0" />
                    You will receive a confirmation email
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00d4aa] mt-0.5 shrink-0" />
                    Billing begins only when services start
                  </li>
                </ul>
              </div>

              <div className="flex gap-3 justify-center">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 bg-[#635bff] hover:bg-[#5851e0] text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Back to Home
                </Link>
                <button
                  onClick={() => {
                    setStep('personal')
                    personalForm.reset()
                    cardForm.reset()
                    bankForm.reset()
                    setBankVerified(false)
                  }}
                  className="inline-flex items-center gap-2 border border-[#e3e8ee] hover:bg-[#f6f9fc] text-[#0a2540] px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Add Another
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="border-t border-[#e3e8ee] py-6 px-6 text-center">
        <div className="flex items-center justify-center gap-4 text-[#8898aa] text-xs">
          <span>Powered by Stripe</span>
          <span>&middot;</span>
          <span>256-bit SSL</span>
          <span>&middot;</span>
          <span>PCI Compliant</span>
        </div>
      </div>
    </div>
  )
}
