<script setup lang="ts">
import { onBeforeUnmount, nextTick, ref } from 'vue'

const emit = defineEmits<{
  fileSelected: [file: File]
}>()

const previewUrl = ref<string | null>(null)
const isDragging = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const videoElement = ref<HTMLVideoElement | null>(null)
const cameraActive = ref(false)
const cameraError = ref<string | null>(null)
let cameraStream: MediaStream | null = null

function stopCamera() {
  cameraStream?.getTracks().forEach((track) => track.stop())
  cameraStream = null
  cameraActive.value = false

  if (videoElement.value) {
    videoElement.value.srcObject = null
  }
}

function handleFile(file: File) {
  if (!file.type.startsWith('image/')) return

  cameraError.value = null
  stopCamera()
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = URL.createObjectURL(file)
  emit('fileSelected', file)
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  isDragging.value = false
  const file = e.dataTransfer?.files[0]
  if (file) handleFile(file)
}

function onFileInputChange(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) handleFile(file)
  input.value = ''
}

function openFilePicker() {
  fileInput.value?.click()
}

async function startCamera() {
  cameraError.value = null

  if (!window.isSecureContext) {
    cameraError.value = 'La caméra nécessite une connexion sécurisée (HTTPS ou localhost).'
    return
  }

  if (!navigator.mediaDevices?.getUserMedia) {
    cameraError.value = "Ce navigateur ne permet pas l'accès à la caméra."
    return
  }

  stopCamera()

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false,
    })
    cameraActive.value = true
    await nextTick()

    if (videoElement.value) {
      videoElement.value.srcObject = cameraStream
      await videoElement.value.play()
    }
  } catch (e) {
    const errorName = e instanceof DOMException ? e.name : ''
    if (errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError') {
      cameraError.value = "L'accès à la caméra a été refusé. Autorise-le dans les paramètres du navigateur."
    } else if (errorName === 'NotFoundError' || errorName === 'DevicesNotFoundError') {
      cameraError.value = 'Aucune caméra compatible n’a été trouvée sur cet appareil.'
    } else {
      cameraError.value = "Impossible de démarrer la caméra. Vérifie qu’elle n’est pas utilisée par une autre application."
    }
    stopCamera()
  }
}

async function capturePhoto() {
  const video = videoElement.value
  if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
    cameraError.value = "La caméra n'est pas encore prête. Réessaie dans un instant."
    return
  }

  const canvas = document.createElement('canvas')
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const context = canvas.getContext('2d')

  if (!context) {
    cameraError.value = "Impossible de préparer la photo. Réessaie ou choisis un fichier."
    return
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height)
  const image = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/jpeg', 0.92)
  })

  if (!image) {
    cameraError.value = "La photo n'a pas pu être créée. Réessaie ou choisis un fichier."
    return
  }

  handleFile(new File([image], `photo-legume-${Date.now()}.jpg`, { type: 'image/jpeg' }))
}

onBeforeUnmount(() => {
  stopCamera()
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
})

defineExpose({ previewUrl })
</script>

<template>
  <div class="space-y-4">
    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png"
      class="hidden"
      @change="onFileInputChange"
    />

    <div
      role="button"
      tabindex="0"
      @click="openFilePicker"
      @keydown.enter="openFilePicker"
      @drop="onDrop"
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      class="group relative cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed p-6 text-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-600 sm:p-10"
      :class="isDragging
        ? 'border-lime-500 bg-lime-50'
        : 'border-stone-300 hover:border-lime-400 hover:bg-stone-50'"
    >
      <div v-if="!previewUrl" class="flex flex-col items-center gap-3">
        <div class="flex h-14 w-14 items-center justify-center rounded-full bg-lime-100 text-lime-700">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0L7 9m5-5 5 5M5 20h14" />
          </svg>
        </div>
        <p class="font-medium text-stone-700">Dépose une photo du fruit ou légume ici</p>
        <p class="text-sm text-stone-400">ou clique pour choisir une image — JPG, PNG</p>
      </div>

      <div v-else class="mx-auto max-w-xs">
        <img :src="previewUrl" alt="Aperçu de la photo à analyser" class="rounded-2xl shadow-md" />
        <p class="mt-3 text-sm text-stone-500">Clique pour changer de photo</p>
      </div>
    </div>

    <div class="flex flex-wrap gap-3">
      <button
        type="button"
        @click="openFilePicker"
        class="rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-lime-400 hover:bg-lime-50"
      >
        Choisir une image
      </button>
      <button
        v-if="!cameraActive"
        type="button"
        @click="startCamera"
        class="rounded-full bg-lime-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-lime-700"
      >
        Prendre une photo
      </button>
    </div>

    <div v-if="cameraActive" class="space-y-3">
      <video
        ref="videoElement"
        autoplay
        playsinline
        muted
        aria-label="Aperçu en direct de la caméra"
        class="max-h-80 w-full rounded-2xl bg-stone-900 object-contain"
      />
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          @click="capturePhoto"
          class="rounded-full bg-lime-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-lime-700"
        >
          Capturer et analyser
        </button>
        <button
          type="button"
          @click="stopCamera"
          class="rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          Annuler
        </button>
      </div>
    </div>

    <p
      v-if="cameraError"
      role="alert"
      class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
    >
      {{ cameraError }}
    </p>
  </div>
</template>
