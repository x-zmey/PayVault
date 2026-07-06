import { delay, generateId } from './utils'

// Types
export interface Customer {
  id: string
  email: string
  name: string
  childName: string
  phone: string
  createdAt: string
  paymentMethods: PaymentMethod[]
}

export interface PaymentMethod {
  id: string
  customerId: string
  type: 'card' | 'us_bank_account'
  status: 'active' | 'pending' | 'failed'
  createdAt: string
  card?: {
    brand: string
    last4: string
    expMonth: number
    expYear: number
  }
  bankAccount?: {
    bankName: string
    last4: string
    accountHolderName: string
    routingNumber: string
  }
}

export interface SignupFormData {
  parentFirstName: string
  parentLastName: string
  email: string
  phone: string
  childName: string
  paymentType: 'card' | 'us_bank_account'
  cardNumber?: string
  cardExpMonth?: number
  cardExpYear?: number
  cardCvc?: string
  bankAccountNumber?: string
  bankRoutingNumber?: string
  bankAccountHolderName?: string
}

// Seed data
const SEED_CUSTOMERS: Customer[] = [
  {
    id: 'cus_R8kLm3nP',
    email: 'sarah.mitchell@gmail.com',
    name: 'Sarah Mitchell',
    childName: 'Emma Mitchell',
    phone: '(415) 555-0142',
    createdAt: '2026-05-12T14:30:00Z',
    paymentMethods: [
      {
        id: 'pm_4Hn9kWxZ',
        customerId: 'cus_R8kLm3nP',
        type: 'card',
        status: 'active',
        createdAt: '2026-05-12T14:30:00Z',
        card: { brand: 'visa', last4: '4242', expMonth: 8, expYear: 2028 },
      },
    ],
  },
  {
    id: 'cus_T2pQr7sV',
    email: 'james.chen@outlook.com',
    name: 'James Chen',
    childName: 'Lily Chen',
    phone: '(650) 555-0198',
    createdAt: '2026-04-28T09:15:00Z',
    paymentMethods: [
      {
        id: 'pm_7Bm2xKpL',
        customerId: 'cus_T2pQr7sV',
        type: 'us_bank_account',
        status: 'active',
        createdAt: '2026-04-28T09:15:00Z',
        bankAccount: {
          bankName: 'Chase',
          last4: '6789',
          accountHolderName: 'James Chen',
          routingNumber: '021000021',
        },
      },
    ],
  },
  {
    id: 'cus_W5jNv1dF',
    email: 'maria.gonzalez@yahoo.com',
    name: 'Maria Gonzalez',
    childName: 'Diego Gonzalez',
    phone: '(213) 555-0167',
    createdAt: '2026-06-01T11:45:00Z',
    paymentMethods: [
      {
        id: 'pm_9Qk5tRnH',
        customerId: 'cus_W5jNv1dF',
        type: 'card',
        status: 'active',
        createdAt: '2026-06-01T11:45:00Z',
        card: { brand: 'mastercard', last4: '8531', expMonth: 3, expYear: 2027 },
      },
    ],
  },
  {
    id: 'cus_X9mBc4hK',
    email: 'david.park@gmail.com',
    name: 'David Park',
    childName: 'Mia Park',
    phone: '(408) 555-0234',
    createdAt: '2026-03-15T16:20:00Z',
    paymentMethods: [
      {
        id: 'pm_3Fw8zJvN',
        customerId: 'cus_X9mBc4hK',
        type: 'us_bank_account',
        status: 'active',
        createdAt: '2026-03-15T16:20:00Z',
        bankAccount: {
          bankName: 'Bank of America',
          last4: '3456',
          accountHolderName: 'David Park',
          routingNumber: '026009593',
        },
      },
    ],
  },
  {
    id: 'cus_Y1nDf6gM',
    email: 'jennifer.taylor@icloud.com',
    name: 'Jennifer Taylor',
    childName: 'Noah Taylor',
    phone: '(312) 555-0189',
    createdAt: '2026-06-10T08:00:00Z',
    paymentMethods: [
      {
        id: 'pm_6Gt3wHbQ',
        customerId: 'cus_Y1nDf6gM',
        type: 'card',
        status: 'active',
        createdAt: '2026-06-10T08:00:00Z',
        card: { brand: 'amex', last4: '0005', expMonth: 12, expYear: 2029 },
      },
    ],
  },
  {
    id: 'cus_Z3pEg8iR',
    email: 'robert.williams@gmail.com',
    name: 'Robert Williams',
    childName: 'Ava Williams',
    phone: '(202) 555-0145',
    createdAt: '2026-05-22T13:10:00Z',
    paymentMethods: [
      {
        id: 'pm_1Ds6yFcP',
        customerId: 'cus_Z3pEg8iR',
        type: 'us_bank_account',
        status: 'active',
        createdAt: '2026-05-22T13:10:00Z',
        bankAccount: {
          bankName: 'Wells Fargo',
          last4: '7890',
          accountHolderName: 'Robert Williams',
          routingNumber: '121000248',
        },
      },
    ],
  },
  {
    id: 'cus_A4qFh9jS',
    email: 'amanda.brown@hotmail.com',
    name: 'Amanda Brown',
    childName: 'Ethan Brown',
    phone: '(617) 555-0176',
    createdAt: '2026-06-18T10:30:00Z',
    paymentMethods: [
      {
        id: 'pm_8Kv4uImW',
        customerId: 'cus_A4qFh9jS',
        type: 'card',
        status: 'active',
        createdAt: '2026-06-18T10:30:00Z',
        card: { brand: 'visa', last4: '1234', expMonth: 6, expYear: 2028 },
      },
    ],
  },
  {
    id: 'cus_B5rGi0kT',
    email: 'kevin.johnson@gmail.com',
    name: 'Kevin Johnson',
    childName: 'Sophia Johnson',
    phone: '(503) 555-0123',
    createdAt: '2026-04-05T15:45:00Z',
    paymentMethods: [
      {
        id: 'pm_2Eu7xGdR',
        customerId: 'cus_B5rGi0kT',
        type: 'card',
        status: 'active',
        createdAt: '2026-04-05T15:45:00Z',
        card: { brand: 'discover', last4: '9012', expMonth: 11, expYear: 2027 },
      },
    ],
  },
  {
    id: 'cus_C6sHj1lU',
    email: 'rachel.davis@gmail.com',
    name: 'Rachel Davis',
    childName: 'Lucas Davis',
    phone: '(206) 555-0156',
    createdAt: '2026-06-25T12:00:00Z',
    paymentMethods: [
      {
        id: 'pm_5Jt9vHnS',
        customerId: 'cus_C6sHj1lU',
        type: 'us_bank_account',
        status: 'active',
        createdAt: '2026-06-25T12:00:00Z',
        bankAccount: {
          bankName: 'US Bank',
          last4: '2345',
          accountHolderName: 'Rachel Davis',
          routingNumber: '091000019',
        },
      },
    ],
  },
  {
    id: 'cus_D7tIk2mV',
    email: 'michael.anderson@gmail.com',
    name: 'Michael Anderson',
    childName: 'Oliver Anderson',
    phone: '(718) 555-0198',
    createdAt: '2026-07-01T09:30:00Z',
    paymentMethods: [
      {
        id: 'pm_0Ar1sEbO',
        customerId: 'cus_D7tIk2mV',
        type: 'card',
        status: 'active',
        createdAt: '2026-07-01T09:30:00Z',
        card: { brand: 'visa', last4: '5678', expMonth: 2, expYear: 2029 },
      },
    ],
  },
  {
    id: 'cus_E8uJl3nW',
    email: 'lisa.martinez@gmail.com',
    name: 'Lisa Martinez',
    childName: 'Isabella Martinez',
    phone: '(305) 555-0134',
    createdAt: '2026-06-30T14:15:00Z',
    paymentMethods: [
      {
        id: 'pm_4Cs8wJfT',
        customerId: 'cus_E8uJl3nW',
        type: 'us_bank_account',
        status: 'active',
        createdAt: '2026-06-30T14:15:00Z',
        bankAccount: {
          bankName: 'Citibank',
          last4: '4567',
          accountHolderName: 'Lisa Martinez',
          routingNumber: '021000089',
        },
      },
    ],
  },
  {
    id: 'cus_F9vKm4oX',
    email: 'thomas.lee@yahoo.com',
    name: 'Thomas Lee',
    childName: 'Charlotte Lee',
    phone: '(469) 555-0167',
    createdAt: '2026-05-08T17:00:00Z',
    paymentMethods: [
      {
        id: 'pm_7Bu2xKpU',
        customerId: 'cus_F9vKm4oX',
        type: 'card',
        status: 'active',
        createdAt: '2026-05-08T17:00:00Z',
        card: { brand: 'mastercard', last4: '3456', expMonth: 9, expYear: 2028 },
      },
    ],
  },
]

const STORAGE_KEY = 'stripe_mvp_customers'

function getCustomers(): Customer[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored) as Customer[]
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_CUSTOMERS))
  return SEED_CUSTOMERS
}

function saveCustomers(customers: Customer[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers))
}

// API functions

export async function getCustomerList(): Promise<Customer[]> {
  await delay()
  return getCustomers()
}

export async function getCustomerById(id: string): Promise<Customer | null> {
  await delay()
  const customers = getCustomers()
  return customers.find((c) => c.id === id) ?? null
}

export async function createCustomerWithPaymentMethod(
  data: SignupFormData
): Promise<{ customer: Customer; paymentMethod: PaymentMethod }> {
  await delay(800)

  const customerId = `cus_${generateId().slice(0, 8)}`
  const paymentMethodId = `pm_${generateId().slice(0, 8)}`
  const now = new Date().toISOString()

  const paymentMethod: PaymentMethod = {
    id: paymentMethodId,
    customerId,
    type: data.paymentType,
    status: 'active',
    createdAt: now,
    ...(data.paymentType === 'card'
      ? {
          card: {
            brand: detectCardBrand(data.cardNumber ?? ''),
            last4: (data.cardNumber ?? '').slice(-4),
            expMonth: data.cardExpMonth ?? 1,
            expYear: data.cardExpYear ?? 2027,
          },
        }
      : {
          bankAccount: {
            bankName: detectBankName(data.bankRoutingNumber ?? ''),
            last4: (data.bankAccountNumber ?? '').slice(-4),
            accountHolderName:
              data.bankAccountHolderName ??
              `${data.parentFirstName} ${data.parentLastName}`,
            routingNumber: data.bankRoutingNumber ?? '',
          },
        }),
  }

  const customer: Customer = {
    id: customerId,
    email: data.email,
    name: `${data.parentFirstName} ${data.parentLastName}`,
    childName: data.childName,
    phone: data.phone,
    createdAt: now,
    paymentMethods: [paymentMethod],
  }

  const customers = getCustomers()
  customers.unshift(customer)
  saveCustomers(customers)

  return { customer, paymentMethod }
}

export async function deletePaymentMethod(
  customerId: string,
  paymentMethodId: string
): Promise<void> {
  await delay()
  const customers = getCustomers()
  const customer = customers.find((c) => c.id === customerId)
  if (customer) {
    customer.paymentMethods = customer.paymentMethods.filter(
      (pm) => pm.id !== paymentMethodId
    )
    saveCustomers(customers)
  }
}

export async function deleteCustomer(customerId: string): Promise<void> {
  await delay()
  const customers = getCustomers().filter((c) => c.id !== customerId)
  saveCustomers(customers)
}

export async function getDashboardStats(): Promise<{
  totalCustomers: number
  totalPaymentMethods: number
  cardCount: number
  bankAccountCount: number
  recentSignups: Customer[]
}> {
  await delay()
  const customers = getCustomers()
  const allPMs = customers.flatMap((c) => c.paymentMethods)
  return {
    totalCustomers: customers.length,
    totalPaymentMethods: allPMs.length,
    cardCount: allPMs.filter((pm) => pm.type === 'card').length,
    bankAccountCount: allPMs.filter((pm) => pm.type === 'us_bank_account').length,
    recentSignups: customers.slice(0, 5),
  }
}

// Helpers
function detectCardBrand(number: string): string {
  const n = number.replace(/\s/g, '')
  if (n.startsWith('4')) return 'visa'
  if (n.startsWith('5') || n.startsWith('2')) return 'mastercard'
  if (n.startsWith('3')) return 'amex'
  if (n.startsWith('6')) return 'discover'
  return 'visa'
}

function detectBankName(routing: string): string {
  const bankMap: Record<string, string> = {
    '021000021': 'Chase',
    '026009593': 'Bank of America',
    '121000248': 'Wells Fargo',
    '091000019': 'US Bank',
    '021000089': 'Citibank',
    '031100649': 'PNC Bank',
    '071000013': 'BMO Harris',
  }
  return bankMap[routing] ?? 'National Bank'
}
