// Shared types. Change only via a joint PR both humans approve (see AGENTS.md).

export type Discipline = 'MS' | 'WS' | 'MD' | 'WD' | 'XD'

export interface Player {
  id: string
  name: string
  country: string
  birthYear: number
  discipline: Discipline
  /** Career-prime anchor rating, e.g. Lin Dan 97. */
  baseRating: number
  /** Season modifier per year, e.g. { 2019: 6, 2021: -7 } for Momota. */
  seasonModifiers: Record<number, number>
  attributes: {
    smash: number
    netPlay: number
    defence: number
    deception: number
    serveReturn: number
    consistency: number
    footwork: number
    speed: number
    stamina: number
    composure: number
    tactics: number
    determination: number
  }
}

/** Displayed rating for a season: base + modifier, clamped 40-105. 100+ = historic prime. */
export function seasonRating(player: Player, year: number): number {
  const raw = player.baseRating + (player.seasonModifiers[year] ?? 0)
  return Math.max(40, Math.min(105, raw))
}
