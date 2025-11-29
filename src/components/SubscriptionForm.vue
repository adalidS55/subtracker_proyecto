<template>
  <form @submit.prevent="onSubmit" class="bg-white p-4 rounded shadow">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Nombre</label>
        <input v-model="form.name" class="mt-1 block w-full rounded border-gray-200" placeholder="Netflix" required />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Precio</label>
        <input v-model.number="form.price" type="number" min="0" step="0.01" class="mt-1 block w-full rounded border-gray-200" required />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Moneda</label>
        <select v-model="form.currency" class="mt-1 block w-full rounded border-gray-200">
          <option value="HNL">HNL</option>
          <option value="USD">USD</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700">Frecuencia</label>
        <select v-model="form.frequency" class="mt-1 block w-full rounded border-gray-200">
          <option value="MONTHLY">Mensual</option>
          <option value="ANNUAL">Anual</option>
        </select>
      </div>
      <div class="sm:col-span-2">
        <label class="block text-sm font-medium text-gray-700">Próximo pago (opcional)</label>
        <input v-model="form.nextPayment" type="date" class="mt-1 block w-full rounded border-gray-200" />
      </div>
    </div>

    <div class="mt-4 flex gap-2 justify-end">
      <button type="button" @click="onCancel" class="px-4 py-2 bg-gray-100 text-gray-800 rounded">Cancelar</button>
      <button type="submit" class="px-4 py-2 bg-green-600 text-white rounded">{{ isEdit ? 'Guardar' : 'Agregar' }}</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { Subscription } from '../types/Subscription'
import { reactive, toRefs, watch, computed } from 'vue'

const props = defineProps<{ initial?: Subscription | null }>()
const emit = defineEmits<{
  (e: 'save', payload: Partial<Subscription> & { id?: string }): void
  (e: 'cancel'): void
}>()

const isEdit = computed(() => !!props.initial)

const form = reactive<Partial<Subscription>>({
  name: props.initial?.name ?? '',
  price: props.initial?.price ?? 0,
  currency: props.initial?.currency ?? 'HNL',
  frequency: props.initial?.frequency ?? 'MONTHLY',
  nextPayment: props.initial?.nextPayment ?? '',
  id: props.initial?.id
})

watch(() => props.initial, (next) => {
  if (!next) {
    form.name = ''
    form.price = 0
    form.currency = 'HNL'
    form.frequency = 'MONTHLY'
    form.nextPayment = ''
    form.id = undefined
  } else {
    form.name = next.name
    form.price = next.price
    form.currency = next.currency
    form.frequency = next.frequency
    form.nextPayment = next.nextPayment ?? ''
    form.id = next.id
  }
})

function onSubmit() {
  if (!form.name || (form.price === undefined || form.price < 0)) return
  emit('save', { ...form })
}

function onCancel() {
  emit('cancel')
}
</script>

<style scoped>
</style>