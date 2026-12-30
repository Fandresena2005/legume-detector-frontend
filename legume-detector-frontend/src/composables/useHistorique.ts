import { computed, ref } from 'vue'
import { API_URL } from '@/config'
import { freshness, type Storage } from '@/composables/freshness'

interface Ligne { id: number; date: string; resultat: string; confiance: number }

const lignes = ref<Ligne[]>([])
const now = ref(new Date())
const erreur = ref('')

function lireFrigo(): number[] {
  try { return JSON.parse(localStorage.getItem('frigo') ?? '[]') } catch { return [] }
}
const frigo = ref(lireFrigo())

async function charger() {
  now.value = new Date()
  try {
    const res = await fetch(`${API_URL}/historique`)
    if (!res.ok) throw new Error()
    lignes.value = await res.json()
    erreur.value = ''
  } catch {
    erreur.value = 'Impossible de joindre le serveur.'
  }
}
async function retirer(ids: number[]) {
  try {
    for (const id of ids) {
      const res = await fetch(`${API_URL}/historique/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
    }
    await charger()
  } catch {
    erreur.value = 'La suppression a échoué.'
  }
}
function basculerFrigo(id: number) {
  frigo.value = frigo.value.includes(id) ? frigo.value.filter(i => i !== id) : [...frigo.value, id]
  try { localStorage.setItem('frigo', JSON.stringify(frigo.value)) } catch { /* stockage indisponible */ }
}

const produits = computed(() => lignes.value.flatMap(l => {
  const [nom = '', etat = ''] = l.resultat.split(' : ')
  if (!['healthy', 'rotten'].includes(etat) || l.confiance < 70) return []
  const storage: Storage = frigo.value.includes(l.id) ? 'fridge' : 'room'
  return [{ ...l, nom, storage, ...freshness(nom, etat === 'rotten', l.date, storage, now.value) }]
}))

export function useHistorique() {
  return { produits, erreur, charger, retirer, basculerFrigo }
}
