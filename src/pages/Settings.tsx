import { useRef } from 'react'
import { Settings as SettingsIcon, Download, Upload, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'
import { importSaveData } from '@/utils/storage'

export function Settings() {
  const { state, updateSettings, resetProgress, importState, exportState } = useGame()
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

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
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
