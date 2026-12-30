<script setup lang="ts">
import { computed } from 'vue'
import type { PredictionResult } from '@/types/prediction'

const props = defineProps<{
  result: PredictionResult & { nom?: string }
}>()

const confidencePct = computed(() => Math.round(props.result.confidence))
const advice = computed(() => {
  if (confidencePct.value < 70) {
    return {
      title: 'Essaie une nouvelle photo',
      text: 'Le résultat est incertain. Reprends une photo nette, bien éclairée, en cadrant uniquement le fruit ou le légume.',
    }
  }

  if (isRotten.value) {
    return {
      title: 'Vérifie attentivement son état',
      text: 'Le modèle a repéré des signes visuels pouvant indiquer une dégradation. En cas de moisissure, d’odeur anormale ou de texture inhabituelle, ne le consomme pas.',
    }
  }

  return {
    title: 'Continue à vérifier l’aliment',
    text: 'Le modèle n’a pas repéré de signe visible de dégradation. Vérifie tout de même son odeur et sa texture, et conserve-le correctement.',
  }
})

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

    <div class="mt-5 rounded-2xl border border-white/80 bg-white/80 p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-stone-500">Conseil</p>
      <h3 class="mt-1 font-semibold text-stone-800">{{ advice.title }}</h3>
      <p class="mt-2 text-sm leading-6 text-stone-600">{{ advice.text }}</p>
      <p class="mt-3 border-t border-stone-100 pt-3 text-xs leading-5 text-stone-500">
        Cette analyse visuelle ne garantit pas qu’un aliment est propre à la consommation.
      </p>
    </div>
  </div>
</template>