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
import { AIDashboard } from '@/pages/AIDashboard'
import { AIMastery } from '@/pages/AIMastery'
import { Dungeons } from '@/pages/Dungeons'
import { Inventory } from '@/pages/Inventory'
import { Collection } from '@/pages/Collection'
import { SpinWheel } from '@/pages/SpinWheel'
import { Chests } from '@/pages/Chests'
import { Pets } from '@/pages/Pets'
import { RealLifeQuests } from '@/pages/RealLifeQuests'
import { Seasons } from '@/pages/Seasons'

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
            <Route path="dungeons" element={<Dungeons />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="collection" element={<Collection />} />
            <Route path="spin-wheel" element={<SpinWheel />} />
            <Route path="chests" element={<Chests />} />
            <Route path="pets" element={<Pets />} />
            <Route path="real-life-quests" element={<RealLifeQuests />} />
            <Route path="seasons" element={<Seasons />} />
            <Route path="ai" element={<AIDashboard />} />
            <Route path="ai/mastery" element={<AIMastery />} />
            <Route path="stats" element={<Statistics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GameProvider>
  )
}
