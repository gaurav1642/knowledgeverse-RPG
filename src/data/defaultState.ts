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

function getSeasonEndDate(startDate: string): string {
  const end = new Date(startDate)
  end.setDate(end.getDate() + 29)
  return end.toISOString().split('T')[0]
}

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
  const today = getTodayString()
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
    settings: { darkMode: true, soundEffects: true, animations: true, aiEnabled: true },
    feedIndex: 0,
    totalXpEarned: 0,
    inventory: [],
    recentLoot: [],
    unlockedCollectionIds: [],
    ownedPets: [{ id: 'pet-01', level: 1, xp: 0, unlocked: true, favorite: true }],
    activePetId: 'pet-01',
    currentDungeon: {
      id: 'dungeon-empty',
      theme: 'Unknown',
      themeIcon: '🌀',
      generatedDate: today,
      rooms: [],
      miniBoss: { completed: false, questions: [], currentQuestionIndex: 0 },
      finalBoss: { completed: false, questions: [], currentQuestionIndex: 0 },
      completed: false,
      rewards: { xp: 0, gold: 0, itemIds: [] },
    },
    dungeonHistory: [],
    lastSpinDate: '',
    chestHistory: [],
    realLifeQuests: [],
    knowledgeGraph: { nodes: [] },
    topicRegistry: [],
    conceptMastery: {},
    aiCache: [],
    aiAnalytics: {
      generatedCards: 0,
      generatedQuizzes: 0,
      generatedDungeons: 0,
      generatedBosses: 0,
      masteredConcepts: 0,
      apiCalls: 0,
      cacheHits: 0,
      cacheMisses: 0,
    },
    aiSettings: {
      enabled: true,
      apiKeyOverride: '',
      cacheEnabled: true,
      connectionTested: false,
      lastConnectionStatus: 'Not tested',
    },
    seasonState: {
      currentSeasonId: `season-${today}`,
      seasons: [
        {
          id: `season-${today}`,
          title: 'Season of Discovery',
          startDate: today,
          endDate: getSeasonEndDate(today),
          xpEarned: 0,
          goldEarned: 0,
          achievementsUnlocked: [],
          leaderboard: [{ name: 'You', score: 0 }],
          archived: false,
        },
      ],
    },
  }
}

export function createInitialGameState(): GameState {
  const state = createDefaultGameState()
  state.player.lastActiveDate = getTodayString()
  return state
}
