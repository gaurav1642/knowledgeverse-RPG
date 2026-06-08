import { useRef, type ChangeEvent } from 'react'
import { Settings as SettingsIcon, Download, Upload, Trash2, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'
import { importSaveData } from '@/utils/storage'

export function Settings() {
  const { state, updateSettings, updateAISettings, testAIConnection, clearAICache, resetProgress, importState, exportState } = useGame()
  const fileRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const data = exportState()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `knowledgeverse-save-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      const imported = importSaveData(text)
      if (imported) {
        importState(imported)
        alert('Save data imported successfully!')
      } else {
        alert('Invalid save data file.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleReset = () => {
    if (confirm('Are you sure? This will permanently delete all progress.')) {
      resetProgress()
    }
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2">
        <SettingsIcon className="h-6 w-6 text-primary" />
        Settings
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-muted-foreground">Dark fantasy theme (always on)</p>
            </div>
            <Switch checked={state.settings.darkMode} onCheckedChange={(v) => updateSettings({ darkMode: v })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Sound Effects</p>
              <p className="text-sm text-muted-foreground">Play sounds for actions and rewards</p>
            </div>
            <Switch checked={state.settings.soundEffects} onCheckedChange={(v) => updateSettings({ soundEffects: v })} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Animations</p>
              <p className="text-sm text-muted-foreground">XP popups, confetti, and transitions</p>
            </div>
            <Switch checked={state.settings.animations} onCheckedChange={(v) => updateSettings({ animations: v })} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Learning</CardTitle>
          <CardDescription>Enable adaptive learning tools and manage AI-generated learning content.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">AI Assistance</p>
              <p className="text-sm text-muted-foreground">Use Gemini-backed adaptive recommendations and concept generation.</p>
            </div>
            <Switch checked={state.settings.aiEnabled} onCheckedChange={(v) => updateSettings({ aiEnabled: v })} />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">Gemini API Key Override</label>
            <input
              value={state.aiSettings.apiKeyOverride}
              onChange={(event) => updateAISettings({ apiKeyOverride: event.target.value })}
              placeholder="Leave blank to use VITE_GEMINI_API_KEY"
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
            />
            <p className="text-xs text-muted-foreground">Your key is stored only in local state and never sent to any external server by the app.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Button variant="outline" className="w-full" onClick={async () => {
              const connected = await testAIConnection()
              alert(connected ? 'Gemini connection verified.' : 'Unable to verify Gemini connection. Check your API key.')
            }}>
              <ShieldCheck className="h-4 w-4" /> Test Connection
            </Button>
            <Button variant="outline" className="w-full" onClick={clearAICache}>
              <Trash2 className="h-4 w-4" /> Clear AI Cache
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium">Generated Cards</p>
              <p className="text-2xl font-semibold">{state.aiAnalytics.generatedCards}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium">API Calls</p>
              <p className="text-2xl font-semibold">{state.aiAnalytics.apiCalls}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium">Cache Hits</p>
              <p className="text-2xl font-semibold">{state.aiAnalytics.cacheHits}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Save Data</CardTitle>
          <CardDescription>Export or import your progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full" onClick={handleExport}>
            <Download className="h-4 w-4" /> Export Save Data
          </Button>
          <Button variant="outline" className="w-full" onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Import Save Data
          </Button>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible actions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" className="w-full" onClick={handleReset}>
            <Trash2 className="h-4 w-4" /> Reset All Progress
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
