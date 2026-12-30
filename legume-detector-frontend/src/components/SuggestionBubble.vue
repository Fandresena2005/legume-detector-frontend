<script setup lang="ts">
defineProps<{ message: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div v-if="message" role="status"
       class="fixed bottom-4 right-4 z-40 flex max-w-xs items-start gap-3 rounded-2xl rounded-br-sm bg-emerald-900 p-4 text-sm text-white shadow-xl">
    <p>{{ message }}</p>
    <button type="button" aria-label="Fermer" class="cursor-pointer text-lg leading-none" @click="$emit('close')">×</button>
  </div>
</template>
