import type { Rank, Title } from '@/types'
import { RANKS, TITLES } from '@/types'

export function getXpForLevel(level: number): number {
  if (level <= 1) return 100
  return 100 * Math.pow(2, level - 1)
}

export function getTotalXpForLevel(level: number): number {
  let total = 0
  for (let i = 1; i < level; i++) {
    total += getXpForLevel(i)
  }
  return total
}

export function getXpProgress(level: number, currentXp: number): {
  current: number
  required: number
  percentage: number
} {
  const totalForCurrentLevel = getTotalXpForLevel(level)
  const xpInLevel = currentXp - totalForCurrentLevel
  const required = getXpForLevel(level)
  const percentage = Math.min(100, Math.max(0, (xpInLevel / required) * 100))
  return { current: xpInLevel, required, percentage }
}

export function calculateLevelFromXp(totalXp: number): number {
  let level = 1
  let accumulated = 0
  while (true) {
    const needed = getXpForLevel(level)
    if (accumulated + needed > totalXp) break
    accumulated += needed
    level++
  }
  return level
}

export function getRankForLevel(level: number): Rank {
  let rank: Rank = 'Beginner'
  for (const r of RANKS) {
    if (level >= r.minLevel) rank = r.rank
  }
  return rank
}

export function getTitleForLevel(level: number): Title {
  let title: Title = 'Curious Mind'
  for (const t of TITLES) {
    if (level >= t.minLevel) title = t.title
  }
  return title
}

export function getDifficultyXp(difficulty: 'easy' | 'medium' | 'hard'): number {
  switch (difficulty) {
    case 'easy': return 10
    case 'medium': return 20
    case 'hard': return 35
  }
}

export function getSkillPointsForLevel(level: number): number {
  if (level <= 1) return 0
  return level % 3 === 0 ? 2 : 1
}
