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
  Category,
  DailyQuest,
  GameState,
  Notification,
  QuizQuestion,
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

type Action =
  | { type: 'SET_STATE'; payload: GameState }
  | { type: 'ADD_XP'; payload: { amount: number; source?: string } }
  | { type: 'ADD_GOLD'; payload: number }
  | { type: 'LEARN_CARD'; payload: { cardId: string; category: Category; xp: number } }
  | { type: 'SAVE_CARD'; payload: string }
  | { type: 'LIKE_CARD'; payload: string }
  | { type: 'ANSWER_QUIZ'; payload: { correct: boolean; xp: number } }
  | { type: 'COMPLETE_QUEST'; payload: string }
  | { type: 'UNLOCK_SKILL'; payload: string }
  | { type: 'DEFEAT_BOSS'; payload: { bossId: string; xp: number; gold: number; achievementId: string } }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<GameState['settings']> }
  | { type: 'UPDATE_PLAYER'; payload: Partial<GameState['player']> }
  | { type: 'SET_FEED_INDEX'; payload: number }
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
  answerQuiz: (question: QuizQuestion, selectedIndex: number) => boolean
  unlockSkillNode: (nodeId: string) => boolean
  defeatBoss: (bossId: string, xp: number, gold: number, achievementId: string) => void
  updateSettings: (settings: Partial<GameState['settings']>) => void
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
    case 'UPDATE_PLAYER':
      return { ...state, player: { ...state.player, ...action.payload } }
    case 'SET_FEED_INDEX':
      return { ...state, feedIndex: action.payload }
    case 'ADD_GOLD':
      return { ...state, player: { ...state.player, gold: state.player.gold + action.payload } }
    case 'ADD_XP': {
      let newState = updateStreak({
        ...state,
        player: { ...state.player, xp: state.player.xp + action.payload.amount },
        totalXpEarned: state.totalXpEarned + action.payload.amount,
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
  return ensureDailyQuests(state)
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
    const { state: newState, newAchievements } = checkAndUnlockAchievements(state)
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
  }, [state, addNotification])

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
    const dailyQuests = state.dailyQuests.map((q) => {
      if (q.type !== type || q.completed) return q
      const progress = type === 'earn_xp' ? q.progress + amount : q.progress + 1
      if (progress >= q.target) {
        setTimeout(() => dispatch({ type: 'COMPLETE_QUEST', payload: q.id }), 0)
        addNotification({ type: 'quest', title: 'Quest Complete!', message: q.title })
        return { ...q, progress: q.target, completed: true }
      }
      return { ...q, progress }
    })
    dispatch({ type: 'SET_STATE', payload: { ...state, dailyQuests } })
  }, [state, addNotification])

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

  const value = useMemo<GameContextValue>(() => ({
    state,
    notifications,
    dismissNotification: (id) => setNotifications({ type: 'dismiss', payload: id }),
    addXp,
    addGold,
    learnCard,
    saveCard: (id) => dispatch({ type: 'SAVE_CARD', payload: id }),
    likeCard: (id) => dispatch({ type: 'LIKE_CARD', payload: id }),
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
  }), [state, notifications, addXp, addGold, learnCard, answerQuiz, checkAchievements, updateQuestProgress, addNotification])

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
