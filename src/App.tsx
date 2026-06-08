import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GameProvider } from '@/context/GameContext'
import { Layout } from '@/components/layout/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { KnowledgeFeed } from '@/pages/KnowledgeFeed'
import { Quests } from '@/pages/Quests'
import { Achievements } from '@/pages/Achievements'
import { Profile } from '@/pages/Profile'
import { SkillTrees } from '@/pages/SkillTrees'
import { BossBattles } from '@/pages/BossBattles'
import { Statistics } from '@/pages/Statistics'
import { Settings } from '@/pages/Settings'

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="feed" element={<KnowledgeFeed />} />
            <Route path="quests" element={<Quests />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="profile" element={<Profile />} />
            <Route path="skills" element={<SkillTrees />} />
            <Route path="bosses" element={<BossBattles />} />
            <Route path="stats" element={<Statistics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GameProvider>
  )
}
