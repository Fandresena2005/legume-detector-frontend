<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHistorique } from '@/composables/useHistorique'

const props = defineProps<{ recherche: string }>()
const { produits, erreur, retirer, basculerFrigo } = useHistorique()

const filtre = ref('tous')
const tri = ref('urgence')

const styles = {
  sain: { texte: 'Sain', fond: 'bg-emerald-600' },
  vite: { texte: 'À consommer vite', fond: 'bg-amber-500' },
  verifier: { texte: 'À vérifier', fond: 'bg-orange-600' },
  jeter: { texte: 'À jeter', fond: 'bg-rose-600' },
}
// Recherche sans tenir compte des majuscules ni des accents
const simple = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const visibles = computed(() => produits.value
  .filter(p => filtre.value === 'tous' || p.status === filtre.value)
  .filter(p => simple(`${p.nom} ${styles[p.status].texte}`).includes(simple(props.recherche.trim())))
  .sort((a, b) => tri.value === 'urgence' ? a.percent - b.percent : b.date.localeCompare(a.date)))

const groupes = computed(() => {
  const g: Record<string, typeof visibles.value> = {}
  for (const p of visibles.value) (g[p.nom] ??= []).push(p)
  return g
})
const total = (s: string) => produits.value.filter(p => p.status === s).length
const pourris = computed(() => produits.value.filter(p => p.status === 'jeter').map(p => p.id))
const confirmer = ref(false)
async function vider() {
  await retirer(pourris.value)
  confirmer.value = false
}
</script>

<template>
  <section>
    <h1 class="text-2xl font-black">Mes produits</h1>
    <p v-if="erreur" role="alert" class="mt-2 text-sm text-rose-600">{{ erreur }}</p>

    <div class="mt-4 flex flex-wrap items-center gap-2 text-sm">
      <button type="button" class="rounded-full border px-3 py-1" :class="filtre === 'tous' ? 'bg-stone-900 text-white' : 'bg-white'"
              @click="filtre = 'tous'">Tous ({{ produits.length }})</button>
      <button v-for="(s, cle) in styles" :key="cle" type="button" class="rounded-full border px-3 py-1"
              :class="filtre === cle ? 'bg-stone-900 text-white' : 'bg-white'" @click="filtre = cle">
        {{ s.texte }} ({{ total(cle) }})
      </button>
      <select v-model="tri" aria-label="Trier" class="ml-auto rounded-lg border bg-white px-2 py-1">
        <option value="urgence">Plus urgents d’abord</option>
        <option value="date">Plus récents d’abord</option>
      </select>
    </div>

    <div v-if="pourris.length" class="mt-3 text-sm">
      <button v-if="!confirmer" type="button" class="text-rose-700 underline" @click="confirmer = true">
        Retirer les produits à jeter
      </button>
      <template v-else>
        Retirer {{ pourris.length }} produit(s) ?
        <button type="button" class="ml-2 font-bold text-rose-700 underline" @click="vider">Oui, retirer</button>
        <button type="button" class="ml-3 underline" @click="confirmer = false">Annuler</button>
      </template>
    </div>

    <p v-if="!visibles.length" class="mt-6 text-stone-600">
      {{ produits.length ? 'Aucun produit ne correspond à votre recherche.' : 'Aucun produit. Analysez une photo pour commencer.' }}
    </p>

    <div v-for="(liste, nom) in groupes" :key="nom" class="mt-8">
      <h2 class="mb-3 text-lg font-bold">{{ nom }} ({{ liste.length }})</h2>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
        <article v-for="p in liste" :key="p.id" class="rounded-2xl border border-stone-200 bg-white p-4">
          <p class="text-2xl font-black">{{ p.percent }} %</p>
          <div class="my-2 h-2 rounded-full bg-stone-200">
            <div class="h-2 rounded-full" :class="styles[p.status].fond" :style="{ width: p.percent + '%' }" />
          </div>
          <p class="text-sm font-semibold">{{ styles[p.status].texte }}</p>
          <p class="text-xs text-stone-500">
            {{ p.status === 'jeter' ? 'Détecté pourri' : `Environ ${p.daysLeft} jour(s) restant(s)` }}{{ p.estimate ? ' (estimation)' : '' }}
          </p>
          <p class="text-xs text-stone-500">Ajouté le {{ new Date(p.date).toLocaleDateString('fr-FR') }}</p>
          <label class="mt-2 flex items-center gap-1 text-xs">
            <input type="checkbox" :checked="p.storage === 'fridge'" @change="basculerFrigo(p.id)" /> Au frigo
          </label>
          <button type="button" class="mt-2 text-xs underline" @click="retirer([p.id])">Retirer</button>
        </article>
      </div>
    </div>
  </section>
</template>
