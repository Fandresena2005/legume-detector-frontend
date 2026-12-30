export type Storage = 'room' | 'fridge'

// Durées indicatives en jours. estimate = valeur non vérifiée dans une source.
// Les clés sont les noms français renvoyés par l'API.
const P = (room: number, fridge: number, estimate: Storage[] = []) => ({ room, fridge, estimate })
const PRODUCTS: Record<string, ReturnType<typeof P>> = {
  'Pomme': P(7, 30), 'Banane': P(3, 5, ['fridge']), 'Orange': P(14, 21, ['fridge']),
  'Tomate': P(4, 6), 'Pomme de terre': P(10, 10, ['fridge']), 'Carotte': P(4, 21, ['room']),
  'Concombre': P(3, 7, ['room']), 'Fraise': P(1, 3, ['room']),
  'Poivron': P(4, 7, ['room', 'fridge']), 'Raisin': P(3, 10, ['room']),
  'Goyave': P(3, 7, ['room', 'fridge']), 'Jujube': P(4, 14, ['room', 'fridge']),
  'Mangue': P(4, 7, ['room', 'fridge']), 'Grenade': P(7, 30, ['room', 'fridge']),
}

export function freshness(nom: string, rotten: boolean, date: string, storage: Storage, now = new Date()) {
  const p = PRODUCTS[nom] ?? P(4, 7, ['room', 'fridge'])
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
  const elapsed = Math.max(0, Math.round((day(now) - day(new Date(date))) / 86_400_000))
  const shelf = p[storage]
  const percent = rotten ? 0 : Math.max(0, Math.round(100 * (1 - elapsed / shelf)))
  const daysLeft = rotten ? 0 : Math.max(0, shelf - elapsed)
  const status: 'sain' | 'vite' | 'verifier' | 'jeter' =
    rotten ? 'jeter' : percent === 0 ? 'verifier' : percent <= 40 ? 'vite' : 'sain'
  return { percent, daysLeft, status, estimate: p.estimate.includes(storage) }
}

export function suggestion(nom: string, prediction: string, confidence: number) {
  if (prediction === 'autre') return 'Aucun fruit ou légume reconnu : essayez une autre photo.'
  if (confidence < 70) return 'Je ne suis pas sûr. Reprenez une photo nette et bien éclairée.'
  if (prediction === 'rotten') return `${nom} : probablement pourri. Ne le consommez pas et séparez-le des autres.`
  const { daysLeft } = freshness(nom, false, new Date().toISOString(), 'room')
  return `${nom} : aspect sain. À température ambiante, comptez environ ${daysLeft} jour(s).`
}
