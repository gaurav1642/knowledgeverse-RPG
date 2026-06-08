import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cpu, Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'
import { buildLearningPaths } from '@/utils/aiHelpers'

export function AIMastery() {
  const { state } = useGame()
  const { player, aiSettings, knowledgeGraph, topicRegistry, conceptMastery } = state

  const masteredCount = Object.values(conceptMastery).filter((entry) => entry.level === 'mastered' || entry.level === 'expert').length
  const totalTopics = topicRegistry.length
  const recommendedPaths = buildLearningPaths(knowledgeGraph.nodes, topicRegistry)
  const nextTopic = topicRegistry.find((topic) => !topic.completed) ?? null

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold">AI Mastery Progress</h1>
            <p className="text-muted-foreground">Hello {player.name}, track your AI-generated knowledge graph and follow adaptive learning recommendations.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/ai">
              <Button variant="outline">AI Dashboard</Button>
            </Link>
            <Link to="/settings">
              <Button variant="secondary">AI Settings</Button>
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Cpu className="h-4 w-4 text-primary" /> Graph Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>AI assistance is {aiSettings.enabled ? 'enabled' : 'disabled'}.</p>
            <p>{knowledgeGraph.nodes.length} graph nodes created.</p>
            <p>{totalTopics} total topics in the AI registry.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Star className="h-4 w-4 text-gold" /> Mastery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>{masteredCount} mastered topics</p>
            <p>{Object.keys(conceptMastery).length} tracked concepts</p>
            <Badge className="bg-slate-900 text-white border-transparent">{nextTopic ? `Next: ${nextTopic.title}` : 'No next topic set'}</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>Gemini connection state: {aiSettings.lastConnectionStatus}</p>
            <p>Recommended path count: {recommendedPaths.length}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-gold" /> Recommended Learning Paths</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendedPaths.length === 0 ? (
              <p className="text-sm text-muted-foreground">AI has not generated enough knowledge graph concepts yet. Visit the AI Dashboard to bootstrap your graph.</p>
            ) : (
              recommendedPaths.map((path) => (
                <div key={path.id} className="rounded-xl border border-border p-4 hover:border-primary/40 transition-all">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{path.title}</h3>
                      <p className="text-sm text-muted-foreground">{path.description}</p>
                    </div>
                    <Badge>{path.progressLabel}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Mastery stage: {path.mastery}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ArrowRight className="h-5 w-5 text-primary" /> Next Recommended Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            {nextTopic ? (
              <div className="space-y-3">
                <p className="font-medium">Next topic:</p>
                <p>{nextTopic.title}</p>
                <p>{nextTopic.completed ? 'This topic is completed.' : 'Continue with this topic next to build mastery.'}</p>
              </div>
            ) : (
              <p>No next topic has been identified yet. Activate AI and generate new concepts from the AI Dashboard.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
