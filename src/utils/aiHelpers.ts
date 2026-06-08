export function normalizeText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function createFingerprint(text: string): string {
  const normalized = normalizeText(text)
  let hash = 0
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i)
    hash |= 0
  }
  return `fp-${Math.abs(hash)}`
}

export function isDuplicateFingerprint(fingerprint: string, existing: string[]): boolean {
  return existing.includes(fingerprint)
}

export interface LearningPathEntry {
  id: string
  title: string
  description: string
  mastery: string
  progressLabel: string
}

export function buildLearningPaths(
  nodes: Array<{ id: string; title: string; description: string; mastery: string; score: number }> = [],
  registry: Array<{ title: string; learned: boolean; completed: boolean }> = []
): LearningPathEntry[] {
  if (nodes.length === 0) {
    return registry.slice(0, 4).map((entry) => ({
      id: entry.title,
      title: entry.title,
      description: `Build familiarity with ${entry.title}.`,
      mastery: entry.learned ? 'learning' : 'new',
      progressLabel: entry.completed ? 'Completed' : entry.learned ? 'In progress' : 'Recommended',
    }))
  }

  return nodes
    .sort((a, b) => a.score - b.score)
    .slice(0, 4)
    .map((node) => ({
      id: node.id,
      title: node.title,
      description: node.description,
      mastery: node.mastery,
      progressLabel: `${node.mastery.charAt(0).toUpperCase()}${node.mastery.slice(1)} stage`,
    }))
}

export function buildAIPrompt(intent: string, details: Record<string, string | number | boolean>): string {
  const payload = Object.entries(details)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n')
  return `${intent}\n\n${payload}`
}
