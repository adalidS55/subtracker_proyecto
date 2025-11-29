<template>
  <div class="bg-white shadow rounded p-4 flex items-start justify-between gap-4">
    <div class="flex-1">
      <div class="font-bold text-lg">{{ subscription.name }}</div>
      <div class="text-sm text-gray-600">{{ currencyLabel(subscription) }} • {{ frequencyLabel(subscription) }}</div>
      <div class="mt-2 text-sm text-gray-800">Próximo pago: <span class="font-medium">{{ subscription.nextPayment || '—' }}</span></div>
    </div>
    <div class="text-right">
      <div class="text-xl font-semibold">{{ priceLabel }}</div>
      <div class="text-sm text-gray-500">(~ {{ monthlyEquivalentFormatted }})</div>
      <div class="flex gap-2 mt-3 justify-end">
        <button @click="$emit('edit', subscription)" class="px-3 py-1 rounded bg-blue-100 text-blue-600 hover:bg-blue-200">Editar</button>
        <button @click="$emit('delete', subscription.id)" class="px-3 py-1 rounded bg-red-100 text-red-600 hover:bg-red-200">Eliminar</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Subscription } from '../types/Subscription'

const props = defineProps<{ subscription: Subscription, baseCurrency?: 'HNL' | 'USD', conversionRate?: number }>()
const emit = defineEmits(['edit', 'delete'])

const monthlyEquivalent = computed(() => {
  const s = props.subscription
  const normalized = s.frequency === 'ANNUAL' ? s.price / 12 : s.price
  if (s.currency === props.baseCurrency || !props.baseCurrency) return normalized
  if (s.currency === 'USD' && props.baseCurrency === 'HNL') return normalized * (props.conversionRate ?? 26)
  if (s.currency === 'HNL' && props.baseCurrency === 'USD') return normalized / (props.conversionRate ?? 26)
  return normalized
})

const priceLabel = computed(() => `${formatCurrency(props.subscription.price, props.subscription.currency)}`)

function formatCurrency(value: number, currency?: string) {
  return new Intl.NumberFormat('es-HN', { style: 'currency', currency: currency === 'USD' ? 'USD' : 'HNL', maximumFractionDigits: 2 }).format(value)
}

function currencyLabel(sub: Subscription) {
  return sub.currency
}

function frequencyLabel(sub: Subscription) {
  return sub.frequency === 'ANNUAL' ? 'Anual' : 'Mensual'
}

const monthlyEquivalentFormatted = computed(() => {
  const base = props.baseCurrency ?? 'HNL'
  const value = monthlyEquivalent.value
  return new Intl.NumberFormat('es-HN', { style: 'currency', currency: base === 'USD' ? 'USD' : 'HNL', maximumFractionDigits: 2 }).format(value)
})
</script>

<!-- No filters; all formatting is handled with computed values in script setup -->

<style scoped>
</style>