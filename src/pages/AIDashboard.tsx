import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cpu, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useGame } from '@/hooks/useGame'

export function AIDashboard() {
  const { state, testAIConnection, clearAICache } = useGame()
  const { player, aiSettings, aiAnalytics, knowledgeGraph, topicRegistry, conceptMastery } = state
  const masteredCount = Object.values(conceptMastery).filter((entry) => entry.level === 'mastered' || entry.level === 'expert').length
  const activeTopics = topicRegistry.filter((topic) => topic.active).length
  const knowledgeProgress = Math.min(100, Math.round((knowledgeGraph.nodes.length / 12) * 100))

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-bold">AI Learning Dashboard</h1>
        <p className="text-muted-foreground mt-1">Hello {player.name}, track your adaptive knowledge graph, generated content, and AI connection health.</p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="overflow-hidden border-transparent bg-linear-to-br from-violet-950/90 via-slate-950 to-slate-900 shadow-2xl">
          <CardContent className="p-6 text-white space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-violet-300">AI System Status</p>
                <h2 className="mt-2 text-3xl font-semibold">{aiSettings.enabled ? 'Adaptive Learning Active' : 'AI Assistance Paused'}</h2>
              </div>
              <Cpu className="h-10 w-10 text-violet-300" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-xs text-violet-200 uppercase tracking-[0.2em]">Connection</p>
                <p className="mt-2 text-xl font-semibold">{aiSettings.lastConnectionStatus}</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-xs text-violet-200 uppercase tracking-[0.2em]">Next Action</p>
                <p className="mt-2 text-xl font-semibold">{activeTopics > 0 ? `${activeTopics} active topics` : 'Generate AI topics'}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-sm text-violet-100">
              <div className="rounded-3xl bg-white/10 p-3">
                <p className="font-bold text-xl">{aiAnalytics.generatedCards}</p>
                <p className="text-violet-300">Generated Cards</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-3">
                <p className="font-bold text-xl">{knowledgeGraph.nodes.length}</p>
                <p className="text-violet-300">Graph Nodes</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-3">
                <p className="font-bold text-xl">{masteredCount}</p>
                <p className="text-violet-300">Mastered Concepts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-slate-950/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base"><ShieldCheck className="h-4 w-4 text-primary" /> AI Tools</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <Button variant="outline" className="w-full" onClick={async () => {
              const ok = await testAIConnection()
              alert(ok ? 'Gemini connection is healthy.' : 'Gemini connection failed. Check your API key.')
            }}>
              Test Connection
            </Button>
            <Button variant="destructive" className="w-full" onClick={clearAICache}>
              Clear AI Cache
            </Button>
            <Link to="/ai/mastery" className="block">
              <Button variant="default" className="w-full">View Mastery Progress</Button>
            </Link>
            <Link to="/settings" className="block mt-3">
              <Button variant="secondary" className="w-full">Open AI Settings</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle>AI Analytics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div className="rounded-2xl border border-border p-4 bg-slate-950/70">
              <div className="flex justify-between">
                <span>API calls</span>
                <span>{aiAnalytics.apiCalls}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-border p-4 bg-slate-950/70">
              <div className="flex justify-between">
                <span>Cache hits</span>
                <span>{aiAnalytics.cacheHits}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-border p-4 bg-slate-950/70">
              <div className="flex justify-between">
                <span>Cache misses</span>
                <span>{aiAnalytics.cacheMisses}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-border p-4 bg-slate-950/70">
              <div className="flex justify-between">
                <span>Generated quizzes</span>
                <span>{aiAnalytics.generatedQuizzes}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle>Graph Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">First AI-generated topic</div>
            <div className="rounded-2xl border border-border p-4 bg-muted/40">
              {knowledgeGraph.nodes[0] ? (
                <>
                  <p className="font-semibold">{knowledgeGraph.nodes[0].title}</p>
                  <p className="text-xs text-muted-foreground">{knowledgeGraph.nodes[0].difficulty} · {knowledgeGraph.nodes[0].mastery}</p>
                </>
              ) : (
                <p>No AI concept has been generated yet.</p>
              )}
            </div>
            <div className="rounded-2xl border border-border p-4 bg-muted/40">
              <p className="text-sm text-muted-foreground">Knowledge growth</p>
              <div className="mt-3">
                <Progress value={knowledgeProgress} className="h-2 rounded-full" />
                <p className="mt-2 text-xs text-muted-foreground">{knowledgeProgress}% of the first learning path built</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
