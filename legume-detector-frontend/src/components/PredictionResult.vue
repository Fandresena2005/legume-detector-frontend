<script setup lang="ts">
import { computed } from 'vue'
import type { PredictionResult } from '@/types/prediction'

const props = defineProps<{
  result: PredictionResult & { nom?: string }
}>()

const confidencePct = computed(() => Math.round(props.result.confidence))

const etat = computed(() => {
  const prediction = props.result.prediction.toLowerCase()
  if (prediction === 'autre') return 'autre'
  if (props.result.confidence < 70) return 'incertain'
  return prediction.includes('pourri') || prediction.includes('rotten') ? 'pourri' : 'sain'
})

const styles = {
  sain: { icone: '✓', carte: 'border-lime-200 bg-lime-50', fond: 'bg-lime-600' },
  pourri: { icone: '✕', carte: 'border-rose-200 bg-rose-50', fond: 'bg-rose-500' },
  incertain: { icone: '!', carte: 'border-amber-200 bg-amber-50', fond: 'bg-amber-500' },
  autre: { icone: '?', carte: 'border-stone-200 bg-stone-50', fond: 'bg-stone-500' },
}
const style = computed(() => styles[etat.value])

const label = computed(() => {
  if (etat.value === 'autre') return 'Aucun fruit ou légume reconnu'
  if (etat.value === 'incertain') return 'Résultat incertain : reprenez la photo'
  const nom = props.result.nom ?? 'Produit'
  return `${nom} — ${etat.value === 'pourri' ? 'Pourri' : 'Sain'}`
})
</script>

<template>
  <div class="rounded-3xl border p-6 transition-colors" :class="style.carte">
    <div class="flex items-center gap-3">
      <span
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg text-white"
        :class="style.fond"
      >
        {{ style.icone }}
      </span>
      <div>
        <p class="font-semibold text-stone-800">{{ label }}</p>
        <p class="text-sm text-stone-500">Confiance du modèle : {{ confidencePct }}%</p>
      </div>
    </div>

    <div class="mt-4 h-2 w-full overflow-hidden rounded-full bg-stone-200">
      <div
        class="h-full rounded-full transition-all duration-700 ease-out"
        :class="style.fond"
        :style="{ width: confidencePct + '%' }"
      />
    </div>
  </div>
</template>