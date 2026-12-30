<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

const emit = defineEmits<{ fileSelected: [file: File] }>()
const apercu = ref('')
const erreur = ref('')
const survol = ref(false)
const galerie = ref<HTMLInputElement>()
const camera = ref<HTMLInputElement>()

function traiter(file?: File) {
  if (!file) return
  if (!['image/jpeg', 'image/png'].includes(file.type)) { erreur.value = 'Choisissez une photo JPG ou PNG.'; return }
  if (file.size > 10 * 1024 * 1024) { erreur.value = 'La photo dépasse 10 Mo.'; return }
  erreur.value = ''
  URL.revokeObjectURL(apercu.value)
  apercu.value = URL.createObjectURL(file)
  emit('fileSelected', file)
}
function choisir(e: Event) {
  const input = e.target as HTMLInputElement
  traiter(input.files?.[0])
  input.value = '' // permet de reprendre le même fichier
}
onUnmounted(() => URL.revokeObjectURL(apercu.value))
</script>

<template>
  <div class="rounded-3xl border-2 border-dashed p-6 text-center"
       :class="survol ? 'border-lime-500 bg-lime-50' : 'border-stone-300 bg-white'"
       @dragover.prevent="survol = true" @dragleave="survol = false"
       @drop.prevent="survol = false; traiter($event.dataTransfer?.files[0])">
    <img v-if="apercu" :src="apercu" alt="Photo analysée" class="mx-auto mb-4 max-h-64 rounded-2xl" />
    <p v-else class="mb-4 text-stone-600">Déposez une photo ici, ou choisissez :</p>
    <div class="flex flex-wrap justify-center gap-3">
      <button type="button" class="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white" @click="camera?.click()">Prendre une photo</button>
      <button type="button" class="rounded-full border px-5 py-2.5 text-sm font-semibold" @click="galerie?.click()">Choisir une image</button>
    </div>
    <p v-if="erreur" role="alert" class="mt-3 text-sm text-rose-600">{{ erreur }}</p>
    <input ref="camera" type="file" accept="image/jpeg,image/png" capture="environment" class="hidden" @change="choisir" />
    <input ref="galerie" type="file" accept="image/jpeg,image/png" class="hidden" @change="choisir" />
  </div>
</template>
