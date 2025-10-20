import { EnergyHero } from "@/components/energy-hero"
import { EnergyTypes } from "@/components/energy-types"
import { EnergySimulation } from "@/components/energy-simulation"
import { EnergyQuiz } from "@/components/energy-quiz"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <EnergyHero />
      <EnergyTypes />
      <EnergySimulation />
      <EnergyQuiz />
      <Footer />
    </main>
  )
}
