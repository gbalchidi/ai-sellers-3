import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import SolutionSection from '@/components/sections/SolutionSection'
import IntegrationSection from '@/components/sections/IntegrationSection'
import CaseStudiesSection from '@/components/sections/CaseStudiesSection'
import PricingSection from '@/components/sections/PricingSection'
import GuaranteesSection from '@/components/sections/GuaranteesSection'
import CTASection from '@/components/sections/CTASection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <IntegrationSection />
      <CaseStudiesSection />
      <PricingSection />
      <GuaranteesSection />
      <CTASection />
    </main>
  )
}
