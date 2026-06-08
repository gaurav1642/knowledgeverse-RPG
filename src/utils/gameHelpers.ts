import type {
  BossQuestion,
  ChestType,
  DungeonState,
  InventoryItem,
  LootItem,
  PetProfile,
  RealLifeQuest,
  RealLifeQuestType,
  SeasonEntry,
  SpinRewardType,
} from '@/types'
import { getTodayString } from '@/utils/date'
import lootItems from '@/data/loot-items.json'
import dungeonThemes from '@/data/dungeon-themes.json'
import petsData from '@/data/pets.json'
import realLifeQuestData from '@/data/real-life-quests.json'

const lootList = lootItems as LootItem[]
const themes = dungeonThemes as { id: string; name: string; description: string; icon: string }[]
const allPets = petsData as PetProfile[]
type RealLifeQuestSeed = Omit<RealLifeQuest, 'createdDate' | 'type'> & { type?: RealLifeQuestType }
const realLifeQuestsData = realLifeQuestData as RealLifeQuestSeed[]

export function randomFromArray<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function chooseLootRarity(): string {
  const roll = Math.random()
  if (roll < 0.45) return 'Common'
  if (roll < 0.72) return 'Uncommon'
  if (roll < 0.88) return 'Rare'
  if (roll < 0.96) return 'Epic'
  if (roll < 0.995) return 'Legendary'
  return 'Mythic'
}

export function createSeasonEntry(startDate: string): SeasonEntry {
  const end = new Date(startDate)
  end.setDate(end.getDate() + 29)
  return {
    id: `season-${startDate}`,
    title: `Season of Discovery`,
    startDate,
    endDate: end.toISOString().split('T')[0],
    xpEarned: 0,
    goldEarned: 0,
    achievementsUnlocked: [],
    leaderboard: [{ name: 'You', score: 0 }],
    archived: false,
  }
}

export function preloadRealLifeQuests(): RealLifeQuest[] {
  return realLifeQuestsData.map((quest) => ({
    ...quest,
    createdDate: getTodayString(),
    type: quest.type ?? 'bonus',
  }))
}

export function createDungeonState(): DungeonState {
  const today = getTodayString()
  const theme = randomFromArray(themes)
  const roomTypes = ['Study Hall', 'Archive Vault', 'Puzzle Chamber', 'Quiz Wing', 'Lore Gallery']
  const rooms = roomTypes.map((room, index) => ({
    id: `${theme.id}-room-${index + 1}`,
    title: `${room}`,
    description: `Read secrets and answer a quick challenge in the ${room}.`,
    completed: false,
    rewardXp: 60 + index * 15,
    rewardGold: 30 + index * 8,
    itemId: randomFromArray(lootList).id,
  }))

  const buildBoss = (count: number, prefix: string): { completed: boolean; questions: BossQuestion[]; currentQuestionIndex: number } => ({
    completed: false,
    currentQuestionIndex: 0,
    questions: Array.from({ length: count }, (_, i) => ({
      id: `${theme.id}-${prefix}-${i + 1}`,
      cardId: `${theme.id}-boss-${i + 1}`,
      type: 'multiple_choice' as const,
      question: `What insight does ${theme.name} reveal in challenge ${i + 1}?`,
      options: ['Knowledge', 'Fortune', 'Focus', 'Courage'],
      correctIndex: i % 4,
      explanation: `The ${theme.name} challenge reward deep learning by choosing the right insight.`,
    })),
  })

  const rewardItems = Array.from({ length: 2 }, () => randomFromArray(lootList).id)

  return {
    id: `dungeon-${today}`,
    theme: theme.name,
    themeIcon: theme.icon,
    generatedDate: today,
    rooms,
    miniBoss: buildBoss(5, 'mini'),
    finalBoss: buildBoss(10, 'final'),
    completed: false,
    rewards: { xp: 400, gold: 220, itemIds: rewardItems },
  }
}

export function createInventoryItem(itemId: string, source: string): InventoryItem {
  const item = lootList.find((loot) => loot.id === itemId) ?? lootList[0]
  return {
    ...item,
    favorite: false,
    acquiredDate: getTodayString(),
    source,
  }
}

export function getPetProfile(petId: string): PetProfile | undefined {
  return allPets.find((pet) => pet.id === petId)
}

export function rollSpinReward(): { type: SpinRewardType; amount?: number; itemId?: string; description: string } {
  const roll = Math.random()
  if (roll < 0.33) return { type: 'XP', amount: 100 + Math.floor(Math.random() * 100), description: 'Instant knowledge surge' }
  if (roll < 0.58) return { type: 'Gold', amount: 60 + Math.floor(Math.random() * 60), description: 'Treasure from the wheel' }
  if (roll < 0.72) return { type: 'Rare Item', itemId: randomFromArray(lootList.filter((item) => item.rarity === 'Rare')).id, description: 'A rare artifact appears' }
  if (roll < 0.88) return { type: 'Epic Item', itemId: randomFromArray(lootList.filter((item) => item.rarity === 'Epic')).id, description: 'An epic find gleams' }
  if (roll < 0.96) return { type: 'Bonus Quest', description: 'A special bonus quest is unlocked' }
  return { type: 'Skill Point', amount: 1, description: 'A precious skill point granted' }
}

export function chestRewardForType(type: ChestType): { xp: number; gold: number; itemIds: string[] } {
  const itemCount = type === 'Wooden Chest' ? 1 : type === 'Silver Chest' ? 2 : type === 'Golden Chest' ? 3 : 4
  const xp = type === 'Wooden Chest' ? 30 : type === 'Silver Chest' ? 60 : type === 'Golden Chest' ? 110 : 220
  const gold = type === 'Wooden Chest' ? 20 : type === 'Silver Chest' ? 45 : type === 'Golden Chest' ? 90 : 180
  const items = Array.from({ length: itemCount }, () => randomFromArray(lootList).id)
  return { xp, gold, itemIds: items }
}

export function getChestTitles(): { type: ChestType; name: string; description: string; icon: string }[] {
  return [
    { type: 'Wooden Chest', name: 'Wooden Chest', description: 'A humble treasure chest with modest loot.', icon: '🪵' },
    { type: 'Silver Chest', name: 'Silver Chest', description: 'A sturdy chest with uncommon finds.', icon: '🥈' },
    { type: 'Golden Chest', name: 'Golden Chest', description: 'A gilded chest filled with valuable rewards.', icon: '🥇' },
    { type: 'Mythic Chest', name: 'Mythic Chest', description: 'A legendary chest containing rare relics.', icon: '🗝️' },
  ]
}

export function getActivePet(): PetProfile | undefined {
  return allPets[0]
}
