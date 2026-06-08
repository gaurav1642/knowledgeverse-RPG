import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react'
import type {
  AICacheEntry,
  AIAnalytics,
  AISettings,
  Category,
  ChestHistoryEntry,
  ChestType,
  DailyQuest,
  DungeonState,
  GameState,
  InventoryItem,
  KnowledgeGraph,
  Notification,
  QuizQuestion,
  RealLifeQuest,
  SeasonState,
  TopicRegistryEntry,
} from '@/types'
import { ACHIEVEMENTS } from '@/data/achievements'
import { createInitialGameState } from '@/data/defaultState'
import { generateDailyQuests } from '@/data/quests'
import { SKILL_TREES } from '@/data/skillTrees'
import { getTodayString, isConsecutiveDay, isSameDay } from '@/utils/date'
import { loadGameState, saveGameState } from '@/utils/storage'
import {
  getRankForLevel,
  getSkillPointsForLevel,
  getTitleForLevel,
  getXpForLevel,
} from '@/utils/xp'
import {
  createDungeonState,
  createInventoryItem,
  createSeasonEntry,
  preloadRealLifeQuests,
  rollSpinReward,
  chestRewardForType,
} from '@/utils/gameHelpers'
import { createFingerprint } from '@/utils/aiHelpers'
import { generateKnowledgeConcept, isGeminiConfigured, testGeminiConnection } from '@/services/geminiService'

type Action =
  | { type: 'SET_STATE'; payload: GameState }
  | { type: 'ADD_XP'; payload: { amount: number; source?: string } }
  | { type: 'ADD_GOLD'; payload: number }
  | { type: 'LEARN_CARD'; payload: { cardId: string; category: Category; xp: number } }
  | { type: 'SAVE_CARD'; payload: string }
  | { type: 'LIKE_CARD'; payload: string }
  | { type: 'ADD_ITEM'; payload: InventoryItem }
  | { type: 'TOGGLE_FAVORITE_ITEM'; payload: string }
  | { type: 'UNLOCK_COLLECTION_CARD'; payload: string }
  | { type: 'UNLOCK_PET'; payload: string }
  | { type: 'SET_ACTIVE_PET'; payload: string }
  | { type: 'UPDATE_PET_XP'; payload: { petId: string; amount: number } }
  | { type: 'SET_CURRENT_DUNGEON'; payload: DungeonState }
  | { type: 'COMPLETE_DUNGEON'; payload: { result: 'victory' | 'defeat'; xp: number; gold: number; itemIds: string[]; date: string; theme: string } }
  | { type: 'COMPLETE_DUNGEON_ROOM'; payload: string }
  | { type: 'ADVANCE_BOSS_QUESTION'; payload: { encounter: 'miniBoss' | 'finalBoss'; correct: boolean } }
  | { type: 'SET_LAST_SPIN_DATE'; payload: string }
  | { type: 'ADD_CHEST_HISTORY'; payload: ChestHistoryEntry }
  | { type: 'COMPLETE_REAL_LIFE_QUEST'; payload: string }
  | { type: 'UPDATE_SEASON'; payload: SeasonState }
  | { type: 'ANSWER_QUIZ'; payload: { correct: boolean; xp: number } }
  | { type: 'COMPLETE_QUEST'; payload: string }
  | { type: 'UNLOCK_SKILL'; payload: string }
  | { type: 'DEFEAT_BOSS'; payload: { bossId: string; xp: number; gold: number; achievementId: string } }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<GameState['settings']> }
  | { type: 'UPDATE_PLAYER'; payload: Partial<GameState['player']> }
  | { type: 'SET_FEED_INDEX'; payload: number }
  | { type: 'UPDATE_AI_SETTINGS'; payload: Partial<AISettings> }
  | { type: 'SET_KNOWLEDGE_GRAPH'; payload: KnowledgeGraph }
  | { type: 'ADD_TOPIC_REGISTRY_ENTRY'; payload: TopicRegistryEntry }
  | { type: 'ADD_AI_CACHE_ENTRY'; payload: AICacheEntry }
  | { type: 'CLEAR_AI_CACHE' }
  | { type: 'UPDATE_AI_ANALYTICS'; payload: Partial<AIAnalytics> }
  | { type: 'RESET_PROGRESS' }

interface GameContextValue {
  state: GameState
  notifications: Notification[]
  dismissNotification: (id: string) => void
  addXp: (amount: number, source?: string) => void
  addGold: (amount: number) => void
  learnCard: (cardId: string, category: Category, xp: number) => void
  saveCard: (cardId: string) => void
  likeCard: (cardId: string) => void
  addItem: (itemId: string, source: string) => void
  toggleFavoriteItem: (itemId: string) => void
  unlockCollectionCard: (cardId: string) => void
  adoptPet: (petId: string) => void
  setActivePet: (petId: string) => void
  completeRealLifeQuest: (questId: string) => void
  startDungeon: () => void
  completeDungeon: (result: 'victory' | 'defeat') => void
  openChest: (type: ChestType) => void
  spinWheel: () => void
  completeDungeonRoom: (roomId: string) => void
  advanceBossQuestion: (encounter: 'miniBoss' | 'finalBoss', correct: boolean) => void
  answerQuiz: (question: QuizQuestion, selectedIndex: number) => boolean
  unlockSkillNode: (nodeId: string) => boolean
  defeatBoss: (bossId: string, xp: number, gold: number, achievementId: string) => void
  updateSettings: (settings: Partial<GameState['settings']>) => void
  updateAISettings: (settings: Partial<AISettings>) => void
  testAIConnection: () => Promise<boolean>
  clearAICache: () => void
  updatePlayer: (player: Partial<GameState['player']>) => void
  setFeedIndex: (index: number) => void
  resetProgress: () => void
  importState: (state: GameState) => void
  exportState: () => string
  refreshDailyQuests: () => void
  updateQuestProgress: (type: DailyQuest['type'], amount?: number) => void
  shouldShowQuiz: () => boolean
  resetQuizCounter: () => void
  checkAchievements: () => void
}

export const GameContext = createContext<GameContextValue | null>(null)

function ensureDailyQuests(state: GameState): GameState {
  const today = getTodayString()
  if (state.questsDate !== today) {
    return { ...state, dailyQuests: generateDailyQuests(), questsDate: today }
  }
  return state
}

function ensureDungeon(state: GameState): GameState {
  const today = getTodayString()
  if (state.currentDungeon?.generatedDate !== today || state.currentDungeon?.completed) {
    return { ...state, currentDungeon: createDungeonState() }
  }
  return state
}

function ensureRealLifeQuests(state: GameState): GameState {
  const today = getTodayString()
  if (state.realLifeQuests.length === 0 || state.realLifeQuests[0].createdDate !== today) {
    return { ...state, realLifeQuests: preloadRealLifeQuests() }
  }
  return state
}

function ensureSeasonState(state: GameState): GameState {
  const today = getTodayString()
  const currentSeason = state.seasonState.seasons.find((season) => season.id === state.seasonState.currentSeasonId)
  if (!currentSeason || currentSeason.endDate < today) {
    const archivedSeasons = state.seasonState.seasons.map((season) =>
      season.id === state.seasonState.currentSeasonId ? { ...season, archived: true } : season
    )
    const nextSeason = createSeasonEntry(today)
    return {
      ...state,
      seasonState: {
        currentSeasonId: nextSeason.id,
        seasons: [nextSeason, ...archivedSeasons],
      },
    }
  }
  return state
}

function ensureAIEngineState(state: GameState): GameState {
  return {
    ...state,
    knowledgeGraph: state.knowledgeGraph ?? { nodes: [] },
    topicRegistry: state.topicRegistry ?? [],
    conceptMastery: state.conceptMastery ?? {},
    aiCache: state.aiCache ?? [],
    aiAnalytics: state.aiAnalytics ?? {
      generatedCards: 0,
      generatedQuizzes: 0,
      generatedDungeons: 0,
      generatedBosses: 0,
      masteredConcepts: 0,
      apiCalls: 0,
      cacheHits: 0,
      cacheMisses: 0,
    },
    aiSettings: state.aiSettings ?? {
      enabled: true,
      apiKeyOverride: '',
      cacheEnabled: true,
      connectionTested: false,
      lastConnectionStatus: 'Not tested',
    },
  }
}

function updateStreak(state: GameState): GameState {
  const today = getTodayString()
  const { lastActiveDate, streak, longestStreak } = state.player
  if (!lastActiveDate) {
    return { ...state, player: { ...state.player, lastActiveDate: today, streak: 1, longestStreak: 1 } }
  }
  if (isSameDay(lastActiveDate, today)) return state
  const newStreak = isConsecutiveDay(lastActiveDate, today) ? streak + 1 : 1
  return {
    ...state,
    player: {
      ...state.player,
      lastActiveDate: today,
      streak: newStreak,
      longestStreak: Math.max(longestStreak, newStreak),
    },
  }
}

function checkAndUnlockAchievements(state: GameState): { state: GameState; newAchievements: string[] } {
  const newAchievements: string[] = []
  let { unlockedAchievementIds, player } = state
  const learned = state.learnedCardIds.length
  const accuracy = state.quizStats.totalAnswers > 0
    ? (state.quizStats.correctAnswers / state.quizStats.totalAnswers) * 100
    : 0

  const checks: { id: string; met: boolean }[] = [
    { id: 'first-knowledge', met: learned >= 1 },
    { id: 'facts-10', met: learned >= 10 },
    { id: 'facts-50', met: learned >= 50 },
    { id: 'facts-100', met: learned >= 100 },
    { id: 'facts-250', met: learned >= 250 },
    { id: 'facts-500', met: learned >= 500 },
    { id: 'level-5', met: player.level >= 5 },
    { id: 'level-10', met: player.level >= 10 },
    { id: 'level-20', met: player.level >= 20 },
    { id: 'level-30', met: player.level >= 30 },
    { id: 'level-50', met: player.level >= 50 },
    { id: 'streak-3', met: player.streak >= 3 },
    { id: 'streak-7', met: player.streak >= 7 },
    { id: 'streak-14', met: player.streak >= 14 },
    { id: 'streak-30', met: player.streak >= 30 },
    { id: 'streak-100', met: player.streak >= 100 },
    { id: 'quiz-10', met: state.quizStats.totalAnswers >= 10 },
    { id: 'quiz-50', met: state.quizStats.totalAnswers >= 50 },
    { id: 'quiz-100', met: state.quizStats.correctAnswers >= 100 },
    { id: 'quiz-accuracy-80', met: state.quizStats.totalQuizzes >= 20 && accuracy >= 80 },
    { id: 'psychology-10', met: state.categoryLearnCounts.Psychology >= 10 },
    { id: 'psychology-expert', met: state.categoryLearnCounts.Psychology >= 40 },
    { id: 'space-10', met: state.categoryLearnCounts.Space >= 10 },
    { id: 'space-expert', met: state.categoryLearnCounts.Space >= 40 },
    { id: 'history-10', met: state.categoryLearnCounts.History >= 10 },
    { id: 'history-expert', met: state.categoryLearnCounts.History >= 40 },
    { id: 'science-10', met: state.categoryLearnCounts.Science >= 10 },
    { id: 'science-expert', met: state.categoryLearnCounts.Science >= 40 },
    { id: 'ai-10', met: state.categoryLearnCounts.AI >= 10 },
    { id: 'ai-expert', met: state.categoryLearnCounts.AI >= 40 },
    { id: 'programming-10', met: state.categoryLearnCounts.Programming >= 10 },
    { id: 'programming-expert', met: state.categoryLearnCounts.Programming >= 40 },
    { id: 'business-10', met: state.categoryLearnCounts.Business >= 10 },
    { id: 'business-expert', met: state.categoryLearnCounts.Business >= 40 },
    { id: 'philosophy-10', met: state.categoryLearnCounts.Philosophy >= 10 },
    { id: 'philosophy-expert', met: state.categoryLearnCounts.Philosophy >= 40 },
    { id: 'geography-10', met: state.categoryLearnCounts.Geography >= 10 },
    { id: 'geography-expert', met: state.categoryLearnCounts.Geography >= 40 },
    { id: 'behavior-10', met: state.categoryLearnCounts['Human Behavior'] >= 10 },
    { id: 'behavior-expert', met: state.categoryLearnCounts['Human Behavior'] >= 40 },
    { id: 'boss-history', met: state.defeatedBossIds.includes('history-titan') },
    { id: 'boss-psychology', met: state.defeatedBossIds.includes('psychology-phantom') },
    { id: 'boss-science', met: state.defeatedBossIds.includes('science-dragon') },
    { id: 'boss-ai', met: state.defeatedBossIds.includes('ai-overlord') },
    { id: 'boss-business', met: state.defeatedBossIds.includes('business-king') },
    { id: 'all-bosses', met: state.defeatedBossIds.length >= 5 },
    { id: 'loot-10', met: state.inventory.length >= 10 },
    { id: 'loot-50', met: state.inventory.length >= 50 },
    { id: 'collection-10', met: state.unlockedCollectionIds.length >= 10 },
    { id: 'collection-25', met: state.unlockedCollectionIds.length >= 25 },
    { id: 'collection-50', met: state.unlockedCollectionIds.length >= 50 },
    { id: 'pets-5', met: state.ownedPets.filter((pet) => pet.unlocked).length >= 5 },
    { id: 'pets-15', met: state.ownedPets.filter((pet) => pet.unlocked).length >= 15 },
    { id: 'dungeons-1', met: state.dungeonHistory.filter((entry) => entry.result === 'victory').length >= 1 },
    { id: 'dungeons-10', met: state.dungeonHistory.filter((entry) => entry.result === 'victory').length >= 10 },
    { id: 'season-1', met: state.seasonState.seasons.some((season) => season.xpEarned >= 1000) },
    { id: 'season-gold-500', met: state.seasonState.seasons.some((season) => season.goldEarned >= 500) },
    { id: 'gold-500', met: player.gold >= 500 },
    { id: 'gold-1000', met: player.gold >= 1000 },
    { id: 'skill-5', met: state.unlockedSkillNodeIds.length >= 5 },
    { id: 'skill-15', met: state.unlockedSkillNodeIds.length >= 15 },
    { id: 'saved-25', met: state.savedCardIds.length >= 25 },
    { id: 'liked-50', met: state.likedCardIds.length >= 50 },
    { id: 'xp-1000', met: state.totalXpEarned >= 1000 },
    { id: 'xp-10000', met: state.totalXpEarned >= 10000 },
    { id: 'daily-quests-all', met: state.dailyQuests.length > 0 && state.dailyQuests.every((q) => q.completed) },
  ]

  let totalXpBonus = 0
  let totalGoldBonus = 0
  for (const check of checks) {
    if (check.met && !unlockedAchievementIds.includes(check.id)) {
      newAchievements.push(check.id)
      unlockedAchievementIds = [...unlockedAchievementIds, check.id]
      const ach = ACHIEVEMENTS.find((a) => a.id === check.id)
      if (ach) {
        totalXpBonus += ach.xpReward
        totalGoldBonus += ach.goldReward
      }
    }
  }

  if (newAchievements.length === 0) return { state, newAchievements }

  let newState = {
    ...state,
    unlockedAchievementIds,
    player: {
      ...player,
      xp: player.xp + totalXpBonus,
      gold: player.gold + totalGoldBonus,
    },
    totalXpEarned: state.totalXpEarned + totalXpBonus,
  }

  // Level up from achievement XP
  while (newState.player.xp >= getTotalXpNeeded(newState.player.level)) {
    newState = levelUp(newState)
  }

  return { state: newState, newAchievements }
}

function getTotalXpNeeded(level: number): number {
  let total = 0
  for (let i = 1; i <= level; i++) total += getXpForLevel(i)
  return total
}

function levelUp(state: GameState): GameState {
  const newLevel = state.player.level + 1
  const skillPoints = state.player.skillPoints + getSkillPointsForLevel(newLevel)
  return {
    ...state,
    player: {
      ...state.player,
      level: newLevel,
      rank: getRankForLevel(newLevel),
      title: getTitleForLevel(newLevel),
      skillPoints,
      stats: {
        knowledge: state.player.stats.knowledge + 1,
        discipline: state.player.stats.discipline + 1,
        intelligence: state.player.stats.intelligence + 1,
        creativity: state.player.stats.creativity + 1,
        consistency: state.player.stats.consistency + 1,
      },
    },
  }
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload
    case 'RESET_PROGRESS':
      return createInitialGameState()
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } }
    case 'UPDATE_AI_SETTINGS':
      return { ...state, aiSettings: { ...state.aiSettings, ...action.payload } }
    case 'SET_KNOWLEDGE_GRAPH':
      return { ...state, knowledgeGraph: action.payload }
    case 'ADD_TOPIC_REGISTRY_ENTRY':
      return { ...state, topicRegistry: [...state.topicRegistry, action.payload] }
    case 'ADD_AI_CACHE_ENTRY':
      return { ...state, aiCache: [...state.aiCache, action.payload] }
    case 'CLEAR_AI_CACHE':
      return { ...state, aiCache: [] }
    case 'UPDATE_AI_ANALYTICS':
      return { ...state, aiAnalytics: { ...state.aiAnalytics, ...action.payload } }
    case 'UPDATE_PLAYER':
      return { ...state, player: { ...state.player, ...action.payload } }
    case 'SET_FEED_INDEX':
      return { ...state, feedIndex: action.payload }
    case 'ADD_GOLD': {
      const updatedSeasons = state.seasonState.seasons.map((season) =>
        season.id === state.seasonState.currentSeasonId ? { ...season, goldEarned: season.goldEarned + action.payload } : season
      )
      return {
        ...state,
        player: { ...state.player, gold: state.player.gold + action.payload },
        seasonState: { ...state.seasonState, seasons: updatedSeasons },
      }
    }
    case 'ADD_XP': {
      const updatedSeasons = state.seasonState.seasons.map((season) =>
        season.id === state.seasonState.currentSeasonId
          ? { ...season, xpEarned: season.xpEarned + action.payload.amount }
          : season
      )
      let newState = updateStreak({
        ...state,
        player: { ...state.player, xp: state.player.xp + action.payload.amount },
        totalXpEarned: state.totalXpEarned + action.payload.amount,
        seasonState: { ...state.seasonState, seasons: updatedSeasons },
      })
      while (newState.player.xp >= getTotalXpNeeded(newState.player.level)) {
        newState = levelUp(newState)
      }
      return newState
    }
    case 'LEARN_CARD': {
      if (state.learnedCardIds.includes(action.payload.cardId)) return state
      let newState = updateStreak({
        ...state,
        learnedCardIds: [...state.learnedCardIds, action.payload.cardId],
        cardsLearnedSinceQuiz: state.cardsLearnedSinceQuiz + 1,
        categoryLearnCounts: {
          ...state.categoryLearnCounts,
          [action.payload.category]: state.categoryLearnCounts[action.payload.category] + 1,
        },
      })
      newState = gameReducer(newState, { type: 'ADD_XP', payload: { amount: action.payload.xp } })
      return newState
    }
    case 'SAVE_CARD': {
      if (state.savedCardIds.includes(action.payload)) return state
      return { ...state, savedCardIds: [...state.savedCardIds, action.payload] }
    }
    case 'ADD_ITEM': {
      return {
        ...state,
        inventory: [...state.inventory, action.payload],
        recentLoot: [action.payload, ...state.recentLoot].slice(0, 10),
      }
    }
    case 'TOGGLE_FAVORITE_ITEM': {
      return {
        ...state,
        inventory: state.inventory.map((item) =>
          item.id === action.payload ? { ...item, favorite: !item.favorite } : item
        ),
      }
    }
    case 'UNLOCK_COLLECTION_CARD': {
      if (state.unlockedCollectionIds.includes(action.payload)) return state
      return { ...state, unlockedCollectionIds: [...state.unlockedCollectionIds, action.payload] }
    }
    case 'UNLOCK_PET': {
      if (state.ownedPets.some((pet) => pet.id === action.payload)) return state
      return { ...state, ownedPets: [...state.ownedPets, { id: action.payload, level: 1, xp: 0, unlocked: true, favorite: false }] }
    }
    case 'SET_ACTIVE_PET': {
      return { ...state, activePetId: action.payload }
    }
    case 'UPDATE_PET_XP': {
      return {
        ...state,
        ownedPets: state.ownedPets.map((pet) =>
          pet.id === action.payload.petId
            ? {
                ...pet,
                xp: pet.xp + action.payload.amount,
                level: Math.min(10, pet.level + Math.floor((pet.xp + action.payload.amount) / 100)),
              }
            : pet
        ),
      }
    }
    case 'SET_CURRENT_DUNGEON': {
      return { ...state, currentDungeon: action.payload }
    }
    case 'COMPLETE_DUNGEON': {
      const historyEntry = {
        date: action.payload.date,
        theme: action.payload.theme,
        result: action.payload.result,
        xp: action.payload.xp,
        gold: action.payload.gold,
        itemIds: action.payload.itemIds,
      }
      return {
        ...state,
        currentDungeon: { ...state.currentDungeon, completed: action.payload.result === 'victory' },
        dungeonHistory: [historyEntry, ...state.dungeonHistory].slice(0, 12),
      }
    }
    case 'COMPLETE_DUNGEON_ROOM': {
      return {
        ...state,
        currentDungeon: {
          ...state.currentDungeon,
          rooms: state.currentDungeon.rooms.map((room) =>
            room.id === action.payload ? { ...room, completed: true } : room
          ),
        },
      }
    }
    case 'ADVANCE_BOSS_QUESTION': {
      const encounter = state.currentDungeon[action.payload.encounter]
      const nextIndex = encounter.currentQuestionIndex + 1
      const completed = nextIndex >= encounter.questions.length
      return {
        ...state,
        currentDungeon: {
          ...state.currentDungeon,
          [action.payload.encounter]: {
            ...encounter,
            currentQuestionIndex: nextIndex,
            completed,
          },
        },
      }
    }
    case 'SET_LAST_SPIN_DATE': {
      return { ...state, lastSpinDate: action.payload }
    }
    case 'ADD_CHEST_HISTORY': {
      return { ...state, chestHistory: [action.payload, ...state.chestHistory].slice(0, 12) }
    }
    case 'COMPLETE_REAL_LIFE_QUEST': {
      return {
        ...state,
        realLifeQuests: state.realLifeQuests.map((quest) =>
          quest.id === action.payload ? { ...quest, completed: true } : quest
        ),
      }
    }
    case 'UPDATE_SEASON': {
      return { ...state, seasonState: action.payload }
    }
    case 'LIKE_CARD': {
      if (state.likedCardIds.includes(action.payload)) {
        return { ...state, likedCardIds: state.likedCardIds.filter((id) => id !== action.payload) }
      }
      return { ...state, likedCardIds: [...state.likedCardIds, action.payload] }
    }
    case 'ANSWER_QUIZ': {
      const quizStats = {
        totalQuizzes: state.quizStats.totalQuizzes + 1,
        correctAnswers: state.quizStats.correctAnswers + (action.payload.correct ? 1 : 0),
        totalAnswers: state.quizStats.totalAnswers + 1,
      }
      let newState: GameState = { ...state, quizStats, cardsLearnedSinceQuiz: 0 }
      if (action.payload.correct) {
        newState = gameReducer(newState, { type: 'ADD_XP', payload: { amount: action.payload.xp } })
      }
      return newState
    }
    case 'COMPLETE_QUEST': {
      const dailyQuests = state.dailyQuests.map((q) =>
        q.id === action.payload ? { ...q, completed: true, progress: q.target } : q
      )
      const quest = state.dailyQuests.find((q) => q.id === action.payload)
      if (!quest || quest.completed) return state
      let newState: GameState = { ...state, dailyQuests }
      newState = gameReducer(newState, { type: 'ADD_XP', payload: { amount: quest.xpReward } })
      newState = gameReducer(newState, { type: 'ADD_GOLD', payload: quest.goldReward })
      return newState
    }
    case 'UNLOCK_SKILL': {
      if (state.unlockedSkillNodeIds.includes(action.payload)) return state
      const node = SKILL_TREES.flatMap((t) => t.nodes).find((n) => n.id === action.payload)
      if (!node || state.player.skillPoints < node.cost) return state
      const prereqsMet = node.prerequisiteIds.every((id) => state.unlockedSkillNodeIds.includes(id))
      if (!prereqsMet) return state
      const newStats = { ...state.player.stats }
      for (const [key, val] of Object.entries(node.statBonus)) {
        if (val) newStats[key as keyof typeof newStats] += val
      }
      return {
        ...state,
        unlockedSkillNodeIds: [...state.unlockedSkillNodeIds, action.payload],
        player: { ...state.player, skillPoints: state.player.skillPoints - node.cost, stats: newStats },
      }
    }
    case 'DEFEAT_BOSS': {
      if (state.defeatedBossIds.includes(action.payload.bossId)) return state
      let newState: GameState = {
        ...state,
        defeatedBossIds: [...state.defeatedBossIds, action.payload.bossId],
      }
      newState = gameReducer(newState, { type: 'ADD_XP', payload: { amount: action.payload.xp } })
      newState = gameReducer(newState, { type: 'ADD_GOLD', payload: action.payload.gold })
      return newState
    }
    default:
      return state
  }
}

function loadInitialState(): GameState {
  const saved = loadGameState()
  const state = saved ?? createInitialGameState()
  return ensureSeasonState(ensureRealLifeQuests(ensureDungeon(ensureDailyQuests(ensureAIEngineState(state)))))
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadInitialState)
  const [notifications, setNotifications] = useReducer(
    (prev: Notification[], action: { type: 'add'; payload: Notification } | { type: 'dismiss'; payload: string }) => {
      if (action.type === 'add') return [...prev.slice(-4), action.payload]
      return prev.filter((n) => n.id !== action.payload)
    },
    []
  )
  const prevLevel = useRef(state.player.level)
  const notifId = useRef(0)
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  const addNotification = useCallback((n: Omit<Notification, 'id'>) => {
    notifId.current += 1
    setNotifications({ type: 'add', payload: { ...n, id: `notif-${notifId.current}` } })
  }, [])

  useEffect(() => {
    saveGameState(state)
  }, [state])

  useEffect(() => {
    if (state.player.level > prevLevel.current) {
      addNotification({
        type: 'level_up',
        title: 'LEVEL UP!',
        message: `You reached Level ${state.player.level}!`,
      })
      prevLevel.current = state.player.level
    }
  }, [state.player.level, addNotification])

  const checkAchievements = useCallback(() => {
    const currentState = stateRef.current
    const { state: newState, newAchievements } = checkAndUnlockAchievements(currentState)
    if (newAchievements.length > 0) {
      dispatch({ type: 'SET_STATE', payload: newState })
      for (const id of newAchievements) {
        const ach = ACHIEVEMENTS.find((a) => a.id === id)
        if (ach) {
          addNotification({
            type: 'achievement',
            title: 'Achievement Unlocked!',
            message: ach.name,
            amount: ach.xpReward,
          })
        }
      }
    }
  }, [addNotification])

  const addXp = useCallback((amount: number, source?: string) => {
    dispatch({ type: 'ADD_XP', payload: { amount, source } })
    addNotification({ type: 'xp', title: '+XP', message: source ?? 'Experience gained', amount })
    setTimeout(checkAchievements, 100)
  }, [addNotification, checkAchievements])

  const addGold = useCallback((amount: number) => {
    dispatch({ type: 'ADD_GOLD', payload: amount })
    addNotification({ type: 'gold', title: '+Gold', message: 'Treasure acquired!', amount })
  }, [addNotification])

  const updateQuestProgress = useCallback((type: DailyQuest['type'], amount = 1) => {
    const currentState = stateRef.current
    const dailyQuests = currentState.dailyQuests.map((q) => {
      if (q.type !== type || q.completed) return q
      const progress = type === 'earn_xp' ? q.progress + amount : q.progress + 1
      if (progress >= q.target) {
        setTimeout(() => dispatch({ type: 'COMPLETE_QUEST', payload: q.id }), 0)
        addNotification({ type: 'quest', title: 'Quest Complete!', message: q.title })
        return { ...q, progress: q.target, completed: true }
      }
      return { ...q, progress }
    })
    dispatch({ type: 'SET_STATE', payload: { ...currentState, dailyQuests } })
  }, [addNotification])

  const learnCard = useCallback((cardId: string, category: Category, xp: number) => {
    dispatch({ type: 'LEARN_CARD', payload: { cardId, category, xp } })
    addNotification({ type: 'xp', title: 'Knowledge Absorbed!', message: `+${xp} XP`, amount: xp })
    setTimeout(() => {
      updateQuestProgress('learn_cards')
      updateQuestProgress('earn_xp', xp)
      checkAchievements()
    }, 50)
  }, [addNotification, updateQuestProgress, checkAchievements])

  const answerQuiz = useCallback((question: QuizQuestion, selectedIndex: number): boolean => {
    const correct = selectedIndex === question.correctIndex
    const xp = correct ? 25 : 0
    dispatch({ type: 'ANSWER_QUIZ', payload: { correct, xp } })
    if (correct) {
      addNotification({ type: 'xp', title: 'Quiz Correct!', message: `+${xp} XP`, amount: xp })
      updateQuestProgress('complete_quizzes')
      updateQuestProgress('earn_xp', xp)
    }
    setTimeout(checkAchievements, 100)
    return correct
  }, [addNotification, updateQuestProgress, checkAchievements])

  const addItem = useCallback((itemId: string, source: string) => {
    const item = createInventoryItem(itemId, source)
    dispatch({ type: 'ADD_ITEM', payload: item })
    addNotification({ type: 'gold', title: 'Loot Found!', message: `${item.icon} ${item.name} added to inventory`, amount: item.value })
    setTimeout(checkAchievements, 50)
  }, [addNotification, checkAchievements])

  const toggleFavoriteItem = useCallback((itemId: string) => {
    dispatch({ type: 'TOGGLE_FAVORITE_ITEM', payload: itemId })
  }, [])

  const unlockCollectionCard = useCallback((cardId: string) => {
    dispatch({ type: 'UNLOCK_COLLECTION_CARD', payload: cardId })
    addNotification({ type: 'xp', title: 'Collection Unlocked', message: 'A new historical card has joined your archive.' })
    setTimeout(checkAchievements, 50)
  }, [addNotification, checkAchievements])

  const adoptPet = useCallback((petId: string) => {
    dispatch({ type: 'UNLOCK_PET', payload: petId })
    addNotification({ type: 'xp', title: 'Pet Adopted', message: 'A new companion has joined your adventure.' })
    setTimeout(checkAchievements, 50)
  }, [addNotification, checkAchievements])

  const setActivePet = useCallback((petId: string) => {
    dispatch({ type: 'SET_ACTIVE_PET', payload: petId })
  }, [])

  const completeRealLifeQuest = useCallback((questId: string) => {
    const quest = state.realLifeQuests.find((q) => q.id === questId)
    if (!quest || quest.completed) return
    dispatch({ type: 'COMPLETE_REAL_LIFE_QUEST', payload: questId })
    addXp(quest.xpReward, 'Real-life Quest')
    addGold(quest.goldReward)
    dispatch({ type: 'UPDATE_PLAYER', payload: { skillPoints: state.player.skillPoints + quest.skillPointReward } })
    addNotification({ type: 'achievement', title: 'Quest Complete', message: quest.title, amount: quest.xpReward })
    setTimeout(checkAchievements, 50)
  }, [state.realLifeQuests, state.player.skillPoints, addXp, addGold, addNotification, checkAchievements])

  const startDungeon = useCallback(() => {
    dispatch({ type: 'SET_CURRENT_DUNGEON', payload: createDungeonState() })
  }, [])

  const completeDungeon = useCallback((result: 'victory' | 'defeat') => {
    const dungeon = state.currentDungeon
    if (!dungeon) return
    dispatch({ type: 'COMPLETE_DUNGEON', payload: { result, xp: dungeon.rewards.xp, gold: dungeon.rewards.gold, itemIds: dungeon.rewards.itemIds, date: getTodayString(), theme: dungeon.theme } })
    if (result === 'victory') {
      addXp(dungeon.rewards.xp, 'Dungeon Victory')
      addGold(dungeon.rewards.gold)
      dungeon.rewards.itemIds.forEach((itemId) => addItem(itemId, 'Dungeon Reward'))
      addNotification({ type: 'achievement', title: 'Dungeon Cleared', message: `Completed ${dungeon.theme}` })
    } else {
      addNotification({ type: 'quest', title: 'Dungeon Defeated', message: `Recover and try again in ${dungeon.theme}` })
    }
    setTimeout(checkAchievements, 50)
  }, [state.currentDungeon, addXp, addGold, addItem, addNotification, checkAchievements])

  const spinWheel = useCallback(() => {
    const today = getTodayString()
    if (state.lastSpinDate === today) {
      addNotification({ type: 'quest', title: 'Spin Locked', message: 'You already spun the wheel today.' })
      return
    }
    const reward = rollSpinReward()
    dispatch({ type: 'SET_LAST_SPIN_DATE', payload: today })
    if (reward.type === 'XP' && reward.amount) {
      addXp(reward.amount, 'Spin Wheel')
    }
    if (reward.type === 'Gold' && reward.amount) {
      addGold(reward.amount)
    }
    if ((reward.type === 'Rare Item' || reward.type === 'Epic Item') && reward.itemId) {
      addItem(reward.itemId, 'Spin Reward')
    }
    if (reward.type === 'Bonus Quest') {
      const bonusQuest: RealLifeQuest = {
        id: `spin-bonus-${Date.now()}`,
        title: 'Wheel Bonus Quest',
        description: 'A special challenge unlocked by the spin wheel.',
        xpReward: 80,
        goldReward: 30,
        skillPointReward: 1,
        completed: false,
        createdDate: today,
        type: 'bonus',
      }
      dispatch({ type: 'SET_STATE', payload: { ...state, realLifeQuests: [bonusQuest, ...state.realLifeQuests] } })
    }
    if (reward.type === 'Skill Point' && reward.amount) {
      dispatch({ type: 'UPDATE_PLAYER', payload: { skillPoints: state.player.skillPoints + reward.amount } })
    }
    addNotification({ type: 'gold', title: 'Spin Reward', message: reward.description, amount: reward.amount })
    setTimeout(checkAchievements, 50)
  }, [state.lastSpinDate, state.player.skillPoints, state.realLifeQuests, state, addXp, addGold, addItem, addNotification, checkAchievements])

  const openChest = useCallback((type: ChestType) => {
    const rewards = chestRewardForType(type)
    const entry: ChestHistoryEntry = {
      id: `${type}-${Date.now()}`,
      type,
      openedDate: getTodayString(),
      rewards: { xp: rewards.xp, gold: rewards.gold, itemIds: rewards.itemIds },
    }
    dispatch({ type: 'ADD_CHEST_HISTORY', payload: entry })
    addXp(rewards.xp, `${type} Opened`)
    addGold(rewards.gold)
    rewards.itemIds.forEach((itemId) => addItem(itemId, `${type} Reward`))
    addNotification({ type: 'xp', title: `${type} Opened`, message: 'Treasures spill out of the chest!', amount: rewards.gold })
    setTimeout(checkAchievements, 50)
  }, [addXp, addGold, addItem, addNotification, checkAchievements])

  const completeDungeonRoom = useCallback((roomId: string) => {
    dispatch({ type: 'COMPLETE_DUNGEON_ROOM', payload: roomId })
    addNotification({ type: 'gold', title: 'Room Cleared', message: 'You completed a learning room.' })
  }, [addNotification])

  const advanceBossQuestion = useCallback((encounter: 'miniBoss' | 'finalBoss', correct: boolean) => {
    dispatch({ type: 'ADVANCE_BOSS_QUESTION', payload: { encounter, correct } })
    if (correct) addNotification({ type: 'xp', title: 'Boss Question', message: 'Correct answer! Continue the fight.' })
    else addNotification({ type: 'quest', title: 'Boss Question', message: 'That answer missed. Try the next one.' })
  }, [addNotification])

  const aiBootstrapped = useRef(false)

  const updateAISettings = useCallback((payload: Partial<AISettings>) => {
    dispatch({ type: 'UPDATE_AI_SETTINGS', payload })
  }, [])

  const clearAICache = useCallback(() => {
    dispatch({ type: 'CLEAR_AI_CACHE' })
    addNotification({ type: 'quest', title: 'AI Cache Cleared', message: 'Generated AI content cache has been reset.' })
  }, [addNotification])

  const testAIConnection = useCallback(async (): Promise<boolean> => {
    const configured = isGeminiConfigured(state.aiSettings.apiKeyOverride)
    if (!configured) {
      dispatch({ type: 'UPDATE_AI_SETTINGS', payload: { connectionTested: false, lastConnectionStatus: 'API key missing' } })
      return false
    }
    const alive = await testGeminiConnection(state.aiSettings.apiKeyOverride)
    dispatch({ type: 'UPDATE_AI_SETTINGS', payload: { connectionTested: true, lastConnectionStatus: alive ? 'Connection successful' : 'Connection failed' } })
    return alive
  }, [state.aiSettings.apiKeyOverride])

  const bootstrapKnowledgeGraph = useCallback(async () => {
    if (!state.aiSettings.enabled || aiBootstrapped.current) return
    aiBootstrapped.current = true

    if (state.knowledgeGraph.nodes.length > 0) return

    const seedConcept = 'Adaptive learning systems'
    const generatedConcept = await generateKnowledgeConcept(seedConcept, 'AI', 'medium', state.aiSettings.apiKeyOverride)
    dispatch({ type: 'SET_KNOWLEDGE_GRAPH', payload: { nodes: [generatedConcept] } })
    dispatch({ type: 'ADD_TOPIC_REGISTRY_ENTRY', payload: {
      id: generatedConcept.id,
      title: generatedConcept.title,
      category: generatedConcept.category,
      learned: false,
      generated: true,
      completed: false,
      active: true,
    } })
    dispatch({ type: 'ADD_AI_CACHE_ENTRY', payload: {
      id: createFingerprint(`${generatedConcept.id}:${generatedConcept.title}`),
      fingerprint: createFingerprint(`${generatedConcept.id}:${generatedConcept.title}`),
      type: 'topic',
      createdAt: new Date().toISOString(),
      metadata: { source: 'bootstrap', title: generatedConcept.title },
    } })
    dispatch({ type: 'UPDATE_AI_ANALYTICS', payload: { apiCalls: state.aiAnalytics.apiCalls + 1, generatedCards: state.aiAnalytics.generatedCards + 1 } })
  }, [state.aiSettings.enabled, state.aiSettings.apiKeyOverride, state.aiAnalytics.apiCalls, state.aiAnalytics.generatedCards, state.knowledgeGraph.nodes.length])

  useEffect(() => {
    void bootstrapKnowledgeGraph()
  }, [bootstrapKnowledgeGraph])

  const value = useMemo<GameContextValue>(() => ({
    state,
    notifications,
    dismissNotification: (id) => setNotifications({ type: 'dismiss', payload: id }),
    addXp,
    addGold,
    learnCard,
    saveCard: (id) => dispatch({ type: 'SAVE_CARD', payload: id }),
    likeCard: (id) => dispatch({ type: 'LIKE_CARD', payload: id }),
    addItem,
    toggleFavoriteItem,
    unlockCollectionCard,
    adoptPet,
    setActivePet,
    completeRealLifeQuest,
    startDungeon,
    completeDungeon,
    completeDungeonRoom,
    advanceBossQuestion,
    spinWheel,
    openChest,
    answerQuiz,
    unlockSkillNode: (nodeId) => {
      dispatch({ type: 'UNLOCK_SKILL', payload: nodeId })
      setTimeout(checkAchievements, 100)
      return true
    },
    defeatBoss: (bossId, xp, gold, achievementId) => {
      dispatch({ type: 'DEFEAT_BOSS', payload: { bossId, xp, gold, achievementId } })
      addNotification({ type: 'xp', title: 'Boss Defeated!', message: `+${xp} XP, +${gold} Gold`, amount: xp })
      setTimeout(checkAchievements, 100)
    },
    updateSettings: (s) => dispatch({ type: 'UPDATE_SETTINGS', payload: s }),
    updateAISettings,
    testAIConnection,
    clearAICache,
    updatePlayer: (p) => dispatch({ type: 'UPDATE_PLAYER', payload: p }),
    setFeedIndex: (i) => dispatch({ type: 'SET_FEED_INDEX', payload: i }),
    resetProgress: () => dispatch({ type: 'RESET_PROGRESS' }),
    importState: (s) => dispatch({ type: 'SET_STATE', payload: ensureDailyQuests(s) }),
    exportState: () => JSON.stringify(state, null, 2),
    refreshDailyQuests: () => dispatch({ type: 'SET_STATE', payload: { ...state, dailyQuests: generateDailyQuests(), questsDate: getTodayString() } }),
    updateQuestProgress,
    shouldShowQuiz: () => state.cardsLearnedSinceQuiz >= 5,
    resetQuizCounter: () => dispatch({ type: 'SET_STATE', payload: { ...state, cardsLearnedSinceQuiz: 0 } }),
    checkAchievements,
  }), [
    state,
    notifications,
    addXp,
    addGold,
    learnCard,
    answerQuiz,
    addItem,
    toggleFavoriteItem,
    unlockCollectionCard,
    adoptPet,
    setActivePet,
    completeRealLifeQuest,
    startDungeon,
    completeDungeon,
    completeDungeonRoom,
    advanceBossQuestion,
    spinWheel,
    openChest,
    checkAchievements,
    updateQuestProgress,
    addNotification,
    testAIConnection,
    clearAICache,
  ])

  useEffect(() => {
    if (state.player.streak > 0) {
      const streakQuest = state.dailyQuests.find((q) => q.type === 'maintain_streak' && !q.completed)
      if (streakQuest && streakQuest.progress < 1) {
        updateQuestProgress('maintain_streak')
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
