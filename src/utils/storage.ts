import type { GameState } from '@/types'

const STORAGE_KEY = 'knowledgeverse-rpg-save'

export function loadGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as GameState
  } catch {
    return null
  }
}

export function saveGameState(state: GameState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.error('Failed to save game state:', e)
  }
}

export function exportSaveData(state: GameState): string {
  return JSON.stringify(state, null, 2)
}

export function importSaveData(json: string): GameState | null {
  try {
    const parsed = JSON.parse(json) as GameState
    if (!parsed.player || !parsed.settings) return null
    return parsed
  } catch {
    return null
  }
}

export function clearSaveData(): void {
  localStorage.removeItem(STORAGE_KEY)
}
