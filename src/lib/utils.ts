import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function delay(ms?: number): Promise<void> {
  const time = ms ?? Math.floor(Math.random() * 400) + 200
  return new Promise((resolve) => setTimeout(resolve, time))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

export function maskCardNumber(last4: string): string {
  return `**** **** **** ${last4}`
}

export function maskBankAccount(last4: string): string {
  return `****${last4}`
}

export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}
