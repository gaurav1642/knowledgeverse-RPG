import type { Category, GameState } from '@/types'
import { CATEGORIES } from '@/types'
import { getTodayString } from '@/utils/date'

const categoryLearnCounts = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat] = 0
    return acc
  },
  {} as Record<Category, number>
)

export const DEFAULT_PLAYER = {
  name: 'Hunter',
  avatar: '⚔️',
  level: 1,
  xp: 0,
  gold: 50,
  rank: 'Beginner' as const,
  title: 'Curious Mind' as const,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  skillPoints: 0,
  stats: {
    knowledge: 10,
    discipline: 10,
    intelligence: 10,
    creativity: 10,
    consistency: 10,
  },
}

export function createDefaultGameState(): GameState {
  return {
    player: { ...DEFAULT_PLAYER },
    learnedCardIds: [],
    savedCardIds: [],
    likedCardIds: [],
    unlockedAchievementIds: [],
    unlockedSkillNodeIds: [],
    dailyQuests: [],
    questsDate: '',
    quizStats: { totalQuizzes: 0, correctAnswers: 0, totalAnswers: 0 },
    defeatedBossIds: [],
    cardsLearnedSinceQuiz: 0,
    categoryLearnCounts,
    settings: { darkMode: true, soundEffects: true, animations: true },
    feedIndex: 0,
    totalXpEarned: 0,
  }
}

export function createInitialGameState(): GameState {
  const state = createDefaultGameState()
  state.player.lastActiveDate = getTodayString()
  return state
}
