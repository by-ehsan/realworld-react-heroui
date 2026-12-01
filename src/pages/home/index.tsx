import { HeroSection } from './components/HeroSection'
import { ImpactSection } from './components/ImpactSection'
import { FeaturesSection } from './components/FeaturesSection'
import { ArchitectureSection } from './components/ArchitectureSection'

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ImpactSection />
      <FeaturesSection />
      <ArchitectureSection />
    </>
  )
}
