import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(d)
}

export function calculateProgress(fulfilled: number, needed: number): number {
  if (needed === 0) return 0
  return Math.min(Math.round((fulfilled / needed) * 100), 100)
}

export function getUrgencyColor(urgency: string): string {
  const colors: Record<string, string> = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  }
  return colors[urgency] || colors.low
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Food: '🍽️',
    Clothing: '👕',
    Shelter: '🏠',
    Medical: '⚕️',
    Hygiene: '🧼',
    Transportation: '🚌',
    Education: '📚',
    Employment: '💼',
    Other: '📦',
  }
  return icons[category] || icons.Other
}

export function formatAddress(address: string): string {
  return address.split(',').slice(0, 2).join(',')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}
