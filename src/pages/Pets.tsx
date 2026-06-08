import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'
import petProfiles from '@/data/pets.json'
import type { PetProfile } from '@/types'

export function Pets() {
  const { state, adoptPet, setActivePet } = useGame()
  const ownedPetIds = new Set(state.ownedPets.map((pet) => pet.id))
  const pets = petProfiles as PetProfile[]
  const activePet = pets.find((pet) => pet.id === state.activePetId)

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Pets</h1>
        <p className="text-muted-foreground">Manage companions, assign bonuses, and level up your pets.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glow-purple">
          <CardHeader>
            <CardTitle>Active Companion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activePet ? (
              <div className="space-y-3">
                <div className="text-5xl">{activePet.icon}</div>
                <p className="font-semibold">{activePet.name}</p>
                <p className="text-sm text-muted-foreground">{activePet.description}</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  <div>XP Boost: {activePet.bonus.xpBoost}x</div>
                  <div>Gold Boost: {activePet.bonus.goldBoost}x</div>
                  <div>Quiz Accuracy: +{activePet.bonus.quizAccuracy}%</div>
                  <div>Rarity: {activePet.rarity}</div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No active companion selected.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pet Roster</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {pets.map((pet, index) => {
              const isOwned = ownedPetIds.has(pet.id)
              return (
                <motion.div key={pet.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
                  <div className="rounded-2xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{pet.icon} {pet.name}</p>
                        <p className="text-sm text-muted-foreground">{pet.description}</p>
                      </div>
                      <Badge>{pet.rarity}</Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      {isOwned ? (
                        <Button size="sm" variant={state.activePetId === pet.id ? 'gold' : 'secondary'} onClick={() => setActivePet(pet.id)}>
                          {state.activePetId === pet.id ? <Heart className="h-4 w-4" /> : null} Select
                        </Button>
                      ) : (
                        <Button size="sm" onClick={() => adoptPet(pet.id)}>
                          Adopt
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
