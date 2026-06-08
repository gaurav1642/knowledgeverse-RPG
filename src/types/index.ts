export type Category =
  | 'Psychology'
  | 'Space'
  | 'History'
  | 'Science'
  | 'AI'
  | 'Programming'
  | 'Business'
  | 'Philosophy'
  | 'Geography'
  | 'Human Behavior'

export type Difficulty = 'easy' | 'medium' | 'hard'

export type Rank =
  | 'Beginner'
  | 'Explorer'
  | 'Scholar'
  | 'Researcher'
  | 'Sage'
  | 'Master'
  | 'Grandmaster'
  | 'Knowledge Monarch'

export type Title =
  | 'Curious Mind'
  | 'Knowledge Hunter'
  | 'Scholar'
  | 'Research Sage'
  | 'Information Lord'
  | 'Knowledge Monarch'

export interface PlayerStats {
  knowledge: number
  discipline: number
  intelligence: number
  creativity: number
  consistency: number
}

export interface Player {
  name: string
  avatar: string
  level: number
  xp: number
  gold: number
  rank: Rank
  title: Title
  streak: number
  longestStreak: number
  lastActiveDate: string
  skillPoints: number
  stats: PlayerStats
}

export interface KnowledgeCard {
  id: string
  title: string
  fact: string
  category: Category
  difficulty: Difficulty
  xpReward: number
  quiz?: QuizQuestion
}

export interface QuizQuestion {
  id: string
  cardId: string
  type: 'multiple_choice' | 'true_false'
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: 'learning' | 'streak' | 'level' | 'quiz' | 'category' | 'boss' | 'special'
  requirement: number
  xpReward: number
  goldReward: number
  hidden?: boolean
}

export interface DailyQuest {
  id: string
  title: string
  description: string
  type: 'learn_cards' | 'complete_quizzes' | 'earn_xp' | 'maintain_streak' | 'boss_battle'
  target: number
  progress: number
  xpReward: number
  goldReward: number
  completed: boolean
}

export interface SkillNode {
  id: string
  name: string
  description: string
  treeId: string
  tier: number
  position: number
  cost: number
  prerequisiteIds: string[]
  statBonus: Partial<PlayerStats>
  icon: string
}

export interface SkillTree {
  id: string
  name: string
  description: string
  icon: string
  color: string
  nodes: SkillNode[]
}

export interface Boss {
  id: string
  name: string
  title: string
  category: Category
  maxHp: number
  description: string
  icon: string
  color: string
  xpReward: number
  goldReward: number
  achievementId: string
  questions: BossQuestion[]
}

export interface BossQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface BossBattleState {
  bossId: string
  bossHp: number
  playerHp: number
  currentQuestionIndex: number
  completed: boolean
  victory: boolean
}

export interface QuizStats {
  totalQuizzes: number
  correctAnswers: number
  totalAnswers: number
}

export interface CategoryMastery {
  category: Category
  learned: number
  total: number
}

export interface GameSettings {
  darkMode: boolean
  soundEffects: boolean
  animations: boolean
}

export interface GameState {
  player: Player
  learnedCardIds: string[]
  savedCardIds: string[]
  likedCardIds: string[]
  unlockedAchievementIds: string[]
  unlockedSkillNodeIds: string[]
  dailyQuests: DailyQuest[]
  questsDate: string
  quizStats: QuizStats
  defeatedBossIds: string[]
  cardsLearnedSinceQuiz: number
  categoryLearnCounts: Record<Category, number>
  settings: GameSettings
  feedIndex: number
  totalXpEarned: number
}

export interface Notification {
  id: string
  type: 'xp' | 'gold' | 'achievement' | 'level_up' | 'quest' | 'streak'
  title: string
  message: string
  amount?: number
}

export const CATEGORIES: Category[] = [
  'Psychology',
  'Space',
  'History',
  'Science',
  'AI',
  'Programming',
  'Business',
  'Philosophy',
  'Geography',
  'Human Behavior',
]

export const RANKS: { rank: Rank; minLevel: number; color: string }[] = [
  { rank: 'Beginner', minLevel: 1, color: '#6b7280' },
  { rank: 'Explorer', minLevel: 3, color: '#22c55e' },
  { rank: 'Scholar', minLevel: 7, color: '#3b82f6' },
  { rank: 'Researcher', minLevel: 12, color: '#8b5cf6' },
  { rank: 'Sage', minLevel: 20, color: '#a855f7' },
  { rank: 'Master', minLevel: 30, color: '#f59e0b' },
  { rank: 'Grandmaster', minLevel: 45, color: '#ef4444' },
  { rank: 'Knowledge Monarch', minLevel: 60, color: '#fbbf24' },
]

export const TITLES: { title: Title; minLevel: number }[] = [
  { title: 'Curious Mind', minLevel: 1 },
  { title: 'Knowledge Hunter', minLevel: 5 },
  { title: 'Scholar', minLevel: 15 },
  { title: 'Research Sage', minLevel: 25 },
  { title: 'Information Lord', minLevel: 40 },
  { title: 'Knowledge Monarch', minLevel: 60 },
]
