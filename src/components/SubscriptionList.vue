<template>
  <div class="container">
    <header class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">SubTracker</h1>
        <p class="text-sm text-gray-600">Gasto mensual estimado: <span class="font-semibold">{{ totalMonthlyFormatted }}</span></p>
        <p class="text-sm text-gray-500">Base: {{ baseCurrency }} • Suscripciones: {{ count }}</p>
      </div>
      <!-- <div class="flex gap-2 items-center">
        <label class="text-sm text-gray-700">Moneda base</label>
        <select v-model="baseCurrency.value" class="rounded border-gray-200 px-2 py-1 bg-white">
          <option value="HNL">HNL</option>
          <option value="USD">USD</option>
        </select>
      </div> -->
    </header>

    <section class="mb-6">
      <button @click="openCreateForm" class="bg-green-600 text-white px-4 py-2 rounded">Agregar suscripción</button>
    </section>

    <section v-if="showForm" class="mb-6">
      <SubscriptionForm :initial="editing" @save="onSave" @cancel="onCancel" />
    </section>

    <section class="grid gap-4">
      <SubscriptionCard
        v-for="sub in items"
        :key="sub.id"
        :subscription="sub"
        :baseCurrency="baseCurrency.value"
        :conversionRate="conversionRateUSDToHNL.value"
        @edit="onEdit"
        @delete="onDelete"
      />
    </section>

    <footer class="mt-8 text-gray-600 text-sm">Conversión USD → HNL: <strong>{{ conversionRateUSDToHNL.value }}</strong></footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useToast } from 'vue-toastification'
import SubscriptionCard from './SubscriptionCard.vue'
import SubscriptionForm from './SubscriptionForm.vue'
import { useSubscriptions } from '../composables/useSubscriptions'

const { items, baseCurrency, conversionRateUSDToHNL, totalMonthly, count, create, update, remove } = useSubscriptions()
const toast = useToast()

const showForm = ref(false)
const editing = ref(null as any)

function openCreateForm() {
  editing.value = null
  showForm.value = true
}

function onEdit(subscription: any) {
  editing.value = subscription
  showForm.value = true
}

function onDelete(id: string) {
  if (confirm('¿Eliminar suscripción?')) remove(id)
}

function onSave(payload: any) {
  if (payload.id) {
    update(payload.id, payload)
    toast.success('Suscripción actualizada')
  } else {
    create({ name: payload.name, price: payload.price, currency: payload.currency, frequency: payload.frequency, nextPayment: payload.nextPayment })
    toast.success('Suscripción agregada')
  }
  showForm.value = false
  editing.value = null
}

function onCancel() {
  showForm.value = false
  editing.value = null
}

const totalMonthlyFormatted = computed(() => {
  const base = baseCurrency.value
  return new Intl.NumberFormat('es-HN', { style: 'currency', currency: base === 'USD' ? 'USD' : 'HNL', maximumFractionDigits: 2 }).format(totalMonthly.value)
})
</script>

<style scoped>
</style>