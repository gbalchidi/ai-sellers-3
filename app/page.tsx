import Hero from '@/components/sections/Hero'
import HiddenProblemSection from '@/components/sections/HiddenProblemSection'
import SolutionOverview from '@/components/sections/SolutionOverview'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import KeyFeatures from '@/components/sections/KeyFeatures'
import Calculator from '@/components/sections/Calculator'
import SocialProofSection from '@/components/sections/SocialProofSection'
import PricingSection from '@/components/sections/PricingSection'
import FAQ from '@/components/sections/FAQ'
import FinalCTA from '@/components/sections/FinalCTA'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <HiddenProblemSection />
      <SolutionOverview />
      <HowItWorksSection />
      <KeyFeatures />
      <Calculator />
      <SocialProofSection />
      <PricingSection />
      <FAQ />
      <FinalCTA />
    </main>
  )
}
