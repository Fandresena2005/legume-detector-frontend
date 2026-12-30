<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

interface Ligne {
  id: number;
  date: string;
  resultat: string;
  confiance: number;
  suggestion: string;
}

const lignes = ref<Ligne[]>([]);
let minuteur: number;

async function charger() {
  try {
    const res = await fetch("http://127.0.0.1:8000/historique");
    if (res.ok) lignes.value = await res.json();
  } catch {
    // backend arrêté : on réessaie au prochain tour
  }
}

onMounted(() => {
  charger();
  minuteur = window.setInterval(charger, 3000);
});
onUnmounted(() => clearInterval(minuteur));
</script>

<template>
  <section id="historique" class="mx-auto max-w-4xl px-6 pb-20">
    <h2 class="text-2xl font-black text-stone-900">Historique et suggestions</h2>
    <p v-if="!lignes.length" class="mt-4 text-stone-600">Aucune analyse pour le moment.</p>
    <ul class="mt-4 space-y-3">
      <li v-for="l in lignes" :key="l.id" class="rounded-2xl border border-stone-200 bg-white p-4">
        <p class="font-bold">{{ l.resultat }} ({{ Math.round(l.confiance) }} %)</p>
        <p class="text-stone-700">{{ l.suggestion }}</p>
        <p class="text-xs text-stone-500">{{ new Date(l.date).toLocaleString("fr-FR") }}</p>
      </li>
    </ul>
  </section>
</template>