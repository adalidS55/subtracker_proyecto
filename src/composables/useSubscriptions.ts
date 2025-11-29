import { ref, computed, watch } from 'vue'
import type { Subscription, Currency, Frequency } from '../types/Subscription'

const STORAGE_KEY = 'subtracker.subscriptions'
const DEFAULT_USD_TO_HNL = 26 // tasa fija, se puede cambiar

function loadFromStorage(): Subscription[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Subscription[]
    return parsed
  } catch (e) {
    return []
  }
}

export function useSubscriptions() {
  const items = ref<Subscription[]>(loadFromStorage())
  const baseCurrency = ref<Currency>('HNL')
  const conversionRateUSDToHNL = ref<number>(DEFAULT_USD_TO_HNL)

  // Persistence
  watch(items, (newValue) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue))
    } catch (e) {
      // ignore
    }
  }, { deep: true })

  // CRUD
  function create(subscription: Omit<Subscription, 'id'>) {
    const id = cryptoRandomId()
    const newSub: Subscription = { id, ...subscription }
    items.value.push(newSub)
    return newSub
  }

  function update(id: string, patch: Partial<Omit<Subscription, 'id'>>) {
    const index = items.value.findIndex(s => s.id === id)
    if (index === -1) return null
    items.value[index] = { ...items.value[index], ...patch }
    return items.value[index]
  }

  function remove(id: string) {
    const index = items.value.findIndex(s => s.id === id)
    if (index === -1) return false
    items.value.splice(index, 1)
    return true
  }

  // Helper: convert to base currency
  function toBaseCurrency(price: number, currency: Currency) {
    if (currency === baseCurrency.value) return price
    // only other option is USD -> HNL for now
    if (currency === 'USD' && baseCurrency.value === 'HNL') {
      return price * conversionRateUSDToHNL.value
    }
    if (currency === 'HNL' && baseCurrency.value === 'USD') {
      return price / conversionRateUSDToHNL.value
    }
    return price
  }

  // Monthly value normalized
  function monthlyValue(s: Subscription) {
    const normalized = s.frequency === 'ANNUAL' ? (s.price / 12) : s.price
    return toBaseCurrency(normalized, s.currency)
  }

  const totalMonthly = computed(() => {
    return items.value.reduce((acc, s) => acc + monthlyValue(s), 0)
  })

  const count = computed(() => items.value.length)

  function findById(id: string) {
    return items.value.find(s => s.id === id) || null
  }

  return {
    items,
    baseCurrency,
    conversionRateUSDToHNL,
    totalMonthly,
    count,
    create,
    update,
    remove,
    findById,
  }
}

// Simple random id generator
function cryptoRandomId() {
  try {
    return crypto.randomUUID()
  } catch (e) {
    return Math.random().toString(36).slice(2, 9)
  }
}
