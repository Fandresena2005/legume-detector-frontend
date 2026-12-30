import { ref } from 'vue'
import type { PredictionResult } from '@/types/prediction'
import { API_URL } from '@/config'

export function usePrediction() {
  const result = ref<PredictionResult | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function predict(file: File) {
    loading.value = true
    error.value = null
    result.value = null

    try {
      const formData = new FormData()
      formData.append('file', file)

      let response: Response

      try {
        response = await fetch(`${API_URL}/predict`, {
          method: 'POST',
          body: formData,
        })
      } catch {
        throw new Error(
          "Impossible de contacter le serveur. Vérifie que le backend est démarré et que l'URL de l'API est correcte."
        )
      }

      let payload: unknown

      try {
        payload = await response.json()
      } catch {
        throw new Error(
          "Le serveur a renvoyé une réponse illisible. Réessaie plus tard."
        )
      }

      if (!response.ok) {
        const message =
          typeof payload === 'object' &&
          payload !== null &&
          'message' in payload &&
          typeof payload.message === 'string'
            ? payload.message
            : `Une erreur est survenue (HTTP ${response.status}).`

        throw new Error(message)
      }

      result.value = payload as PredictionResult
    } catch (e) {
      error.value =
        e instanceof Error
          ? e.message
          : "Une erreur inattendue est survenue pendant l'analyse."
    } finally {
      loading.value = false
    }
  }

  function reset() {
    result.value = null
    error.value = null
    loading.value = false
  }

  return { predict, reset, result, loading, error }
}
