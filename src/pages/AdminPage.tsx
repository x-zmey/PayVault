import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import {
  Shield,
  Users,
  CreditCard,
  Building2,
  Trash2,
  Search,
  ArrowLeft,
  TrendingUp,
  MoreVertical,
  ExternalLink,
} from 'lucide-react'
import {
  getCustomerList,
  getDashboardStats,
  deleteCustomer,
  deletePaymentMethod,
} from '@/lib/api'
import type { Customer, PaymentMethod } from '@/lib/api'
import { formatDate, maskCardNumber, maskBankAccount } from '@/lib/utils'

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string
  value: number | string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  color: string
}) {
  return (
    <div className="bg-white rounded-xl border border-[#e3e8ee] p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <TrendingUp className="w-4 h-4 text-[#00d4aa]" />
      </div>
      <p className="text-2xl font-bold text-[#0a2540]">{value}</p>
      <p className="text-[#425466] text-sm mt-1">{title}</p>
    </div>
  )
}

function PaymentMethodBadge({ pm }: { pm: PaymentMethod }) {
  if (pm.type === 'card' && pm.card) {
    return (
      <div className="flex items-center gap-2">
        <CreditCard className="w-4 h-4 text-[#635bff]" />
        <span className="text-sm">
          <span className="capitalize">{pm.card.brand}</span>{' '}
          <span className="text-[#425466]">{maskCardNumber(pm.card.last4)}</span>
        </span>
        <span className="text-xs text-[#8898aa]">
          {String(pm.card.expMonth).padStart(2, '0')}/{pm.card.expYear}
        </span>
      </div>
    )
  }
  if (pm.type === 'us_bank_account' && pm.bankAccount) {
    return (
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-[#0073e6]" />
        <span className="text-sm">
          {pm.bankAccount.bankName}{' '}
          <span className="text-[#425466]">
            {maskBankAccount(pm.bankAccount.last4)}
          </span>
        </span>
      </div>
    )
  }
  return null
}

export function AdminPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalPaymentMethods: 0,
    cardCount: 0,
    bankAccountCount: 0,
  })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const loadData = async () => {
    setLoading(true)
    try {
      const [customerList, dashStats] = await Promise.all([
        getCustomerList(),
        getDashboardStats(),
      ])
      setCustomers(customerList)
      setStats(dashStats)
    } catch {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleDeleteCustomer = async (id: string) => {
    try {
      await deleteCustomer(id)
      toast.success('Customer deleted')
      setSelectedCustomer(null)
      loadData()
    } catch {
      toast.error('Failed to delete customer')
    }
  }

  const handleDeletePM = async (customerId: string, pmId: string) => {
    try {
      await deletePaymentMethod(customerId, pmId)
      toast.success('Payment method removed')
      loadData()
      if (selectedCustomer?.id === customerId) {
        const updated = customers.find((c) => c.id === customerId)
        if (updated) {
          setSelectedCustomer({
            ...updated,
            paymentMethods: updated.paymentMethods.filter((pm) => pm.id !== pmId),
          })
        }
      }
    } catch {
      toast.error('Failed to remove payment method')
    }
  }

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.childName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#f6f9fc]">
      {/* Admin Header */}
      <header className="bg-[#0a2540] text-white py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#635bff]" />
              <span className="font-bold">PayVault</span>
            </Link>
            <span className="text-white/30">|</span>
            <span className="text-white/70 text-sm">Admin Dashboard</span>
          </div>
          <Link
            to="/"
            className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-[#e3e8ee] p-6 animate-pulse"
              >
                <div className="w-10 h-10 rounded-lg bg-gray-100 mb-4" />
                <div className="h-7 w-16 bg-gray-100 rounded mb-2" />
                <div className="h-4 w-24 bg-gray-100 rounded" />
              </div>
            ))
          ) : (
            <>
              <StatCard
                title="Total Customers"
                value={stats.totalCustomers}
                icon={Users}
                color="#635bff"
              />
              <StatCard
                title="Payment Methods"
                value={stats.totalPaymentMethods}
                icon={CreditCard}
                color="#0073e6"
              />
              <StatCard
                title="Cards on File"
                value={stats.cardCount}
                icon={CreditCard}
                color="#00d4aa"
              />
              <StatCard
                title="Bank Accounts"
                value={stats.bankAccountCount}
                icon={Building2}
                color="#f59e0b"
              />
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Customer List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-[#e3e8ee] overflow-hidden">
              <div className="p-5 border-b border-[#e3e8ee] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-[#0a2540]">
                  Customers
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8898aa]" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search customers..."
                    className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#e3e8ee] bg-[#f6f9fc] text-[#0a2540] placeholder:text-[#8898aa] focus:outline-none focus:ring-2 focus:ring-[#635bff] focus:border-transparent"
                  />
                </div>
              </div>

              {loading ? (
                <div className="p-8 space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 animate-pulse">
                      <div className="w-10 h-10 rounded-full bg-gray-100" />
                      <div className="flex-1">
                        <div className="h-4 w-32 bg-gray-100 rounded mb-2" />
                        <div className="h-3 w-48 bg-gray-100 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-12 text-center text-[#8898aa]">
                  {search ? 'No customers match your search' : 'No customers yet'}
                </div>
              ) : (
                <div className="divide-y divide-[#e3e8ee]">
                  {filtered.map((customer) => (
                    <motion.button
                      key={customer.id}
                      onClick={() => setSelectedCustomer(customer)}
                      className={`w-full flex items-center gap-4 p-4 text-left hover:bg-[#f6f9fc] transition-colors ${
                        selectedCustomer?.id === customer.id ? 'bg-[#635bff]/5' : ''
                      }`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#635bff] to-[#0073e6] flex items-center justify-center text-white font-medium text-sm shrink-0">
                        {customer.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#0a2540] text-sm truncate">
                          {customer.name}
                        </p>
                        <p className="text-[#425466] text-xs truncate">
                          {customer.email}
                        </p>
                      </div>
                      <div className="hidden sm:block text-right">
                        <p className="text-xs text-[#425466]">
                          {customer.childName}
                        </p>
                        <p className="text-xs text-[#8898aa]">
                          {formatDate(customer.createdAt)}
                        </p>
                      </div>
                      <MoreVertical className="w-4 h-4 text-[#8898aa] shrink-0" />
                    </motion.button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Customer Detail */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-[#e3e8ee] sticky top-20">
              {selectedCustomer ? (
                <div>
                  <div className="p-5 border-b border-[#e3e8ee]">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[#0a2540]">
                        Customer Details
                      </h3>
                      <button
                        onClick={() => handleDeleteCustomer(selectedCustomer.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                        title="Delete customer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#635bff] to-[#0073e6] flex items-center justify-center text-white font-medium">
                        {selectedCustomer.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="font-medium text-[#0a2540]">
                          {selectedCustomer.name}
                        </p>
                        <p className="text-[#425466] text-sm">
                          {selectedCustomer.email}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#8898aa]">Phone</span>
                        <span className="text-[#0a2540]">
                          {selectedCustomer.phone}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8898aa]">Child</span>
                        <span className="text-[#0a2540]">
                          {selectedCustomer.childName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8898aa]">Joined</span>
                        <span className="text-[#0a2540]">
                          {formatDate(selectedCustomer.createdAt)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8898aa]">Stripe ID</span>
                        <span className="text-[#635bff] text-xs font-mono flex items-center gap-1">
                          {selectedCustomer.id}
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <h4 className="text-sm font-semibold text-[#0a2540] mb-3">
                      Payment Methods
                    </h4>
                    {selectedCustomer.paymentMethods.length === 0 ? (
                      <p className="text-[#8898aa] text-sm">
                        No payment methods on file
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {selectedCustomer.paymentMethods.map((pm) => (
                          <div
                            key={pm.id}
                            className="bg-[#f6f9fc] rounded-lg p-3 flex items-center justify-between"
                          >
                            <PaymentMethodBadge pm={pm} />
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  pm.status === 'active'
                                    ? 'bg-[#00d4aa]/10 text-[#00875a]'
                                    : 'bg-amber-50 text-amber-600'
                                }`}
                              >
                                {pm.status}
                              </span>
                              <button
                                onClick={() =>
                                  handleDeletePM(selectedCustomer.id, pm.id)
                                }
                                className="text-red-300 hover:text-red-500 transition-colors"
                                title="Remove payment method"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center text-[#8898aa]">
                  <Users className="w-8 h-8 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">
                    Select a customer to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
