<script setup lang="ts">
import { computed, ref, nextTick, watch, onMounted, onUnmounted } from "vue";
import ImageUploader from "@/components/ImageUploader.vue";
import PredictionResult from "@/components/PredictionResult.vue";
import LoadingSpinner from "@/components/LoadingSpinner.vue";
import Historique from "@/components/Historique.vue";
import SuggestionBubble from "@/components/SuggestionBubble.vue";
import { suggestion } from "@/composables/freshness";
import { usePrediction } from "@/composables/usePrediction";
import { useHistorique } from "@/composables/useHistorique";

const { predict, result, loading, error } = usePrediction();
const { produits, charger } = useHistorique();

const recherche = ref("");
watch(recherche, (v) => {
  if (v) window.location.hash = "historique";
});
const urgents = computed(
  () => produits.value.filter((p) => p.status !== "sain").length,
);

let minuteur: number;
onMounted(() => {
  charger();
  minuteur = window.setInterval(charger, 30_000);
});
onUnmounted(() => clearInterval(minuteur));

// Bulle de suggestion après chaque analyse
const message = ref("");
watch(result, (r) => {
  message.value = r ? suggestion(r.nom, r.prediction, r.confidence) : "";
  if (r) charger();
});

// Navigation : #historique affiche la page Historique
const page = ref(window.location.hash);
window.addEventListener("hashchange", async () => {
  page.value = window.location.hash;
  await nextTick();
  if (page.value === "#historique") return window.scrollTo(0, 0);
  document.getElementById(page.value.slice(1))?.scrollIntoView();
});

const caracteristiques = [
  {
    title: "Analyse instantanée",
    text: "Détection rapide de la qualité visuelle d’un fruit ou d’un légume à partir d’une simple photo.",
    icon: "bolt",
  },
  {
    title: "Conseil après analyse",
    text: "Un conseil visuel et un score de confiance pour vous aider à examiner le fruit ou le légume.",
    icon: "check",
  },
  {
    title: "Gaspillage réduit",
    text: "Identifiez les aliments encore consommables et évitez les déchets inutiles.",
    icon: "leaf",
  },
];

const etapes = [
  {
    number: "01",
    title: "Choisissez ou prenez une photo",
    text: "Importez une image ou utilisez la caméra de votre appareil pour photographier un fruit ou un légume.",
  },
  {
    number: "02",
    title: "L’IA analyse les détails",
    text: "Le modèle repère les signes de fraîcheur, moisissure ou dégradation.",
  },
  {
    number: "03",
    title: "Recevez un résultat et un conseil",
    text: "Consultez le résultat, son niveau de confiance et un conseil visuel adapté.",
  },
];

const statistiques = [
  { value: "96%", label: "Précision visuelle" },
  { value: "3x", label: "Plus rapide qu’un contrôle manuel" },
  { value: "24/7", label: "Disponibilité et simplicité" },
];
</script>

<template>
  <div class="page-shell text-stone-800">
    <header
      class="sticky top-0 z-30 border-b border-white/40 bg-[#f8f9f2]/80 backdrop-blur-xl"
    >
      <div
        class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-4 lg:px-8"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-bold text-white shadow-lg shadow-lime-200"
          >
            V
          </div>
          <div>
            <p class="text-base font-bold text-stone-900">
              Fruit &amp; Légumes Detector
            </p>
          </div>
        </div>

        <nav
          class="flex flex-wrap items-center gap-5 text-sm font-medium text-stone-600"
        >
          <a href="#fonctionnement" class="transition hover:text-stone-900">Fonctionnement</a>
          <a href="#avantages" class="transition hover:text-stone-900">Avantages</a>
          <a href="#demo" class="transition hover:text-stone-900">Analyser</a>
          <a href="#historique" class="transition hover:text-stone-900">
            Mes produits
            <span v-if="urgents" class="ml-1 rounded-full bg-rose-600 px-1.5 text-xs text-white">{{ urgents }}</span>
          </a>
        </nav>

        <input
          v-model="recherche"
          type="search"
          aria-label="Rechercher dans mes produits"
          placeholder="Rechercher un produit"
          class="w-full rounded-full border border-stone-200 bg-white px-5 py-2.5 text-sm shadow-lg shadow-stone-200 sm:w-64"
        />
      </div>
    </header>

    <main v-show="page !== '#historique'">
      <section class="relative overflow-hidden">
        <div class="absolute inset-0 bg-lime-100/60" />

        <div
          class="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28"
        >
          <div>
            <div
              class="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-200 bg-lime-50 px-4 py-2 text-sm font-medium text-lime-800"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4 text-lime-600"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v7M9 5h6M7 12h10M12 12v10" />
              </svg>
              IA pour réduire le gaspillage alimentaire
            </div>

            <h1
              class="max-w-xl text-4xl font-black tracking-tight text-stone-900 sm:text-5xl lg:text-6xl"
            >
              Détectez la fraîcheur des fruits et légumes en quelques secondes.
            </h1>

            <p class="mt-6 max-w-xl text-lg leading-8 text-stone-600">
              Une solution intelligente pour vérifier rapidement si un fruit ou
              un légume est sain, encore consommable ou à jeter, grâce à une
              analyse visuelle assistée par intelligence artificielle.
            </p>

            <div class="mt-8 flex flex-wrap gap-4">
              <a
                href="#demo"
                class="rounded-full bg-lime-500 px-6 py-3.5 text-sm font-semibold text-stone-900 shadow-lg shadow-lime-200 transition hover:-translate-y-0.5 hover:bg-lime-400"
              >
                Essayer le détecteur
              </a>
              <a
                href="#fonctionnement"
                class="rounded-full border border-stone-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-white"
              >
                Voir le fonctionnement
              </a>
            </div>

            <div class="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <div
                v-for="statistique in statistiques"
                :key="statistique.label"
                class="rounded-2xl border border-stone-200 bg-white/70 p-4 shadow-sm backdrop-blur-sm"
              >
                <p class="text-2xl font-black text-stone-900">
                  {{ statistique.value }}
                </p>
                <p class="mt-1 text-xs leading-5 text-stone-600">
                  {{ statistique.label }}
                </p>
              </div>
            </div>
          </div>

          <div class="relative">
            <div
              class="relative overflow-hidden rounded-[2rem] border border-lime-100 bg-white p-4 shadow-[0_30px_80px_rgba(15,23,42,0.08)]"
            >
              <div class="rounded-[1.5rem] bg-lime-50 p-5">
                <div
                  class="rounded-[1.25rem] bg-white p-4 shadow-sm ring-1 ring-stone-100"
                >
                  <div class="mb-4 flex items-center justify-between">
                    <div>
                      <p
                        class="text-xs font-semibold uppercase tracking-[0.2em] text-lime-700"
                      >
                        Analyse
                      </p>
                      <h2 class="mt-1 text-xl font-bold text-stone-900">
                        Fruit détecté
                      </h2>
                    </div>
                    <span
                      class="rounded-full bg-lime-100 px-2.5 py-1 text-xs font-bold text-lime-700"
                      >Sain</span
                    >
                  </div>

                  <div class="rounded-[1.25rem] bg-emerald-50 p-3">
                    <div
                      class="flex items-center justify-center rounded-[1rem] border border-dashed border-lime-200 bg-white/80 p-8"
                    >
                      <div
                        class="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-500 shadow-lg shadow-lime-200"
                      >
                        <svg
                          viewBox="0 0 64 64"
                          class="h-16 w-16 text-white"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-hidden="true"
                        >
                          <path
                            d="M28 18c-5 2-9 7-10 13-1 8 3 17 11 22 8-5 12-14 11-22-1-6-5-11-12-13Z"
                          />
                          <path
                            d="M31 18c0-6 5-11 11-11 5 0 9 3 10 8-4 2-8 5-10 9-2-2-7-4-11-6Z"
                          />
                          <path
                            d="M20 27c-7 2-12 8-12 15 0 9 8 17 18 17 5 0 9-2 12-5"
                          />
                          <path d="M31 30c3 2 6 5 8 9" />
                          <path d="M25 38c3 1 6 1 9-1" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div class="mt-5 space-y-3">
                    <div
                      class="flex items-center justify-between text-sm text-stone-600"
                    >
                      <span>Confiance</span>
                      <span class="font-semibold text-stone-900">94%</span>
                    </div>
                    <div
                      class="h-2.5 w-full overflow-hidden rounded-full bg-stone-100"
                    >
                      <div class="h-full w-[94%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="absolute -bottom-6 -left-3 rounded-2xl border border-emerald-200 bg-white px-4 py-3 shadow-xl shadow-emerald-100"
            >
              <p class="text-xs uppercase tracking-[0.2em] text-stone-500">
                Réduction
              </p>
              <p class="mt-1 text-2xl font-black text-stone-900">-32%</p>
              <p class="text-xs text-stone-600">de gaspillage alimentaire</p>
            </div>
          </div>
        </div>
      </section>

      <section id="avantages" class="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-lime-700"
          >
            Pourquoi c’est utile
          </p>
          <h2 class="mt-4 text-3xl font-black text-stone-900 sm:text-4xl">
            Un outil pensé pour agir plus vite et mieux.
          </h2>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3">
          <article
            v-for="caracteristique in caracteristiques"
            :key="caracteristique.title"
            class="rounded-[1.75rem] border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-100"
          >
            <div
              class="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 shadow-inner shadow-lime-200"
            >
              <svg
                v-if="caracteristique.icon === 'bolt'"
                viewBox="0 0 24 24"
                class="h-7 w-7 text-lime-700"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M13 2 4 13h6l-1 9 9-11h-6l1-9Z" />
              </svg>
              <svg
                v-else-if="caracteristique.icon === 'check'"
                viewBox="0 0 24 24"
                class="h-7 w-7 text-lime-700"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <svg
                v-else
                viewBox="0 0 24 24"
                class="h-7 w-7 text-lime-700"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 3c2.8 2.6 4 5.3 4 8.3A4 4 0 0 1 8 11.3C8 8.3 9.2 5.6 12 3Z"
                />
                <path d="M12 13c0 3 3 5 6 5" />
                <path d="M12 13c0 3-3 5-6 5" />
              </svg>
            </div>
            <h3 class="mt-6 text-xl font-bold text-stone-900">
              {{ caracteristique.title }}
            </h3>
            <p class="mt-3 text-base leading-7 text-stone-600">
              {{ caracteristique.text }}
            </p>
          </article>
        </div>
      </section>

      <section id="fonctionnement" class="bg-stone-950 py-20 text-white">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-lime-300"
            >
              Comment ça marche
            </p>
            <h2 class="mt-4 text-3xl font-black sm:text-4xl">
              Une expérience simple, claire et immédiate.
            </h2>
          </div>

          <div class="mt-12 grid gap-6 md:grid-cols-3">
            <div
              v-for="etape in etapes"
              :key="etape.number"
              class="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <p
                class="text-sm font-semibold uppercase tracking-[0.2em] text-lime-300"
              >
                {{ etape.number }}
              </p>
              <h3 class="mt-5 text-2xl font-bold">{{ etape.title }}</h3>
              <p class="mt-3 text-base leading-7 text-stone-300">
                {{ etape.text }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" class="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div class="mb-10 text-center">
          <p
            class="text-sm font-semibold uppercase tracking-[0.2em] text-lime-700"
          >
            Analyse
          </p>
          <h2 class="mt-4 text-3xl font-black text-stone-900 sm:text-4xl">
            Analysez votre produit
          </h2>
        </div>

        <div
          class="mx-auto max-w-4xl rounded-[2rem] border border-stone-200 bg-white p-5 shadow-[0_25px_60px_rgba(15,23,42,0.08)] md:p-8"
        >
          <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div class="rounded-[1.5rem] bg-stone-50 p-5 ring-1 ring-stone-200">
              <p class="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                Photo à analyser
              </p>
              <div class="mt-4">
                <ImageUploader @file-selected="predict" />
                <p class="mt-3 text-xs leading-5 text-stone-500">
                  L’accès à la caméra est demandé uniquement lorsque tu appuies sur « Prendre une photo ».
                </p>
              </div>
            </div>

            <div class="flex flex-col justify-center">
              <div class="space-y-4">
                <LoadingSpinner v-if="loading" />
                <p
                  v-if="error"
                  class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600"
                >
                  {{ error }}
                </p>
                <PredictionResult v-if="result" :result="result" />
                <a
                  v-if="result"
                  href="#historique"
                  class="block text-sm font-semibold text-lime-700 underline"
                >
                  Voir mes fruits et légumes
                </a>
              </div>

              <div
                v-if="!result"
                class="mt-6 rounded-[1.5rem] border border-dashed border-stone-300 bg-stone-50 p-6 text-stone-600"
              >
                <p class="text-lg font-semibold text-stone-800">
                  Prêt à analyser un fruit ou un légume ?
                </p>
                <p class="mt-2 text-sm leading-6">
                  Ajoutez ou prenez une photo pour voir le résultat du modèle,
                  son niveau de confiance et un conseil visuel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div
          class="overflow-hidden rounded-[2rem] border border-emerald-500 bg-emerald-500 p-px shadow-[0_30px_80px_rgba(16,185,129,0.25)]"
        >
          <div
            class="rounded-[calc(2rem-1px)] bg-white px-6 py-10 text-center md:px-10"
          >
            <p
              class="text-sm font-semibold uppercase tracking-[0.2em] text-lime-700"
            >
              Pour qui ?
            </p>
            <h2 class="mt-4 text-3xl font-black text-stone-900">
              Une solution utile pour les particuliers, commerçants et
              agriculteurs.
            </h2>
            <p
              class="mx-auto mt-4 max-w-2xl text-base leading-7 text-stone-600"
            >
              Que vous gériez un panier de fruits et légumes, une petite
              boutique ou une production locale, l’outil vous aide à prendre des
              décisions plus intelligentes et moins de gaspillage.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3">
              <span
                class="rounded-full bg-lime-50 px-4 py-2 text-sm font-medium text-lime-800"
                >Ménages</span
              >
              <span
                class="rounded-full bg-lime-50 px-4 py-2 text-sm font-medium text-lime-800"
                >Marchands</span
              >
              <span
                class="rounded-full bg-lime-50 px-4 py-2 text-sm font-medium text-lime-800"
                >Agriculteurs</span
              >
              <span
                class="rounded-full bg-lime-50 px-4 py-2 text-sm font-medium text-lime-800"
                >Restaurants</span
              >
            </div>
          </div>
        </div>
      </section>
    </main>

    <div v-if="page === '#historique'" class="mx-auto min-h-[70vh] max-w-5xl px-6 py-10">
      <Historique :recherche="recherche" />
    </div>

    <SuggestionBubble :message="message" @close="message = ''" />

    <footer class="border-t border-stone-200 bg-stone-50">
      <div
        class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-stone-600 md:flex-row lg:px-8"
      >
        <p class="font-medium text-stone-700">
          VeggieVision — Détection intelligente de la fraîcheur alimentaire
        </p>
        <p>© 2026 • IA pour un meilleur usage des légumes</p>
      </div>
    </footer>
  </div>
</template>