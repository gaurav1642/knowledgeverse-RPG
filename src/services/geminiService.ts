import type { Category, Difficulty, KnowledgeConcept, QuizQuestion } from '@/types'
import { normalizeText, createFingerprint } from '@/utils/aiHelpers'

const GEMINI_MODEL = 'gemini-1.5'
const GEMINI_ENDPOINT = `https://gemini.googleapis.com/v1/models/${GEMINI_MODEL}:generateMessage`

function getApiKey(apiKeyOverride?: string): string {
  return apiKeyOverride?.trim() || import.meta.env.VITE_GEMINI_API_KEY || ''
}

export function isGeminiConfigured(apiKeyOverride?: string): boolean {
  return Boolean(getApiKey(apiKeyOverride))
}

async function requestGemini(prompt: string, apiKeyOverride?: string): Promise<string> {
  const apiKey = getApiKey(apiKeyOverride)
  if (!apiKey) {
    throw new Error('Gemini API key is not configured')
  }

  const response = await fetch(GEMINI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      messages: [{
        role: 'user',
        content: [{ type: 'text', text: prompt }],
      }],
      temperature: 0.6,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Gemini API request failed: ${errorText}`)
  }

  const payload = await response.json()
  const content = payload?.candidates?.[0]?.content?.[0]?.text || payload?.output?.text
  if (!content) {
    throw new Error('Invalid Gemini response format')
  }
  return content
}

export async function testGeminiConnection(apiKeyOverride?: string): Promise<boolean> {
  try {
    await requestGemini('Confirm that the Gemini API key is valid by replying with OK.', apiKeyOverride)
    return true
  } catch {
    return false
  }
}

export async function generateKnowledgeConcept(
  concept: string,
  category: Category,
  difficulty: Difficulty,
  apiKeyOverride?: string
): Promise<KnowledgeConcept> {
  const role = `Create a knowledge graph node for the educational concept "${concept}" in the ${category} category.`
  const prompt = `${role}\n
Provide a JSON object with the following fields: id, title, description, category, difficulty, relatedConcepts, prerequisites, nextConcepts, mastery, score, lastReviewed. Use only valid JSON.`
  try {
    const output = await requestGemini(prompt, apiKeyOverride)
    const parsed = JSON.parse(output)
    const id = normalizeText(parsed.title || concept)

    return {
      id,
      title: parsed.title || concept,
      description: parsed.description || `A concise overview of ${concept}.`,
      category,
      difficulty,
      relatedConceptIds: parsed.relatedConcepts || [],
      prerequisiteIds: parsed.prerequisites || [],
      nextConceptIds: parsed.nextConcepts || [],
      mastery: parsed.mastery || 'new',
      score: typeof parsed.score === 'number' ? parsed.score : 0,
      lastReviewed: parsed.lastReviewed || new Date().toISOString().split('T')[0],
    }
  } catch {
    return {
      id: normalizeText(concept),
      title: concept,
      description: `Learn about ${concept} and how it connects to your knowledge journey.`,
      category,
      difficulty,
      relatedConceptIds: [],
      prerequisiteIds: [],
      nextConceptIds: [],
      mastery: 'new',
      score: 0,
      lastReviewed: new Date().toISOString().split('T')[0],
    }
  }
}

export async function generateQuizForCard(
  cardId: string,
  title: string,
  apiKeyOverride?: string
): Promise<QuizQuestion> {
  const prompt = `Generate a multiple choice quiz question for the educational card titled "${title}". Provide JSON with id, cardId, type, question, options, correctIndex, explanation.`
  try {
    const output = await requestGemini(prompt, apiKeyOverride)
    const parsed = JSON.parse(output)
    return {
      id: parsed.id || createFingerprint(`${cardId}:${title}`),
      cardId,
      type: parsed.type || 'multiple_choice',
      question: parsed.question || `What is the key idea of ${title}?`,
      options: parsed.options || ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: typeof parsed.correctIndex === 'number' ? parsed.correctIndex : 0,
      explanation: parsed.explanation || 'Review the concept and select the most accurate option.',
      stage: 'understanding',
    }
  } catch {
    return {
      id: createFingerprint(`${cardId}:${title}`),
      cardId,
      type: 'multiple_choice',
      question: `What is the primary idea behind ${title}?`,
      options: ['A related concept', 'A different concept', 'A wrong answer', 'An unrelated idea'],
      correctIndex: 0,
      explanation: 'Review the card to confirm the correct concept.',
      stage: 'understanding',
    }
  }
}

export async function generateDailyQuestRecommendation(
  level: number,
  mastery: number,
  streak: number,
  apiKeyOverride?: string
): Promise<string> {
  const prompt = `Create one adaptive daily quest for a learner at level ${level} with mastery score ${mastery} and streak ${streak}. Return a single sentence.`
  try {
    return await requestGemini(prompt, apiKeyOverride)
  } catch {
    return `Complete a curated learning challenge aligned with your current progress.`
  }
}

export { createFingerprint }
