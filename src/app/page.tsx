import { HeroSection } from "@/components/sections/hero-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { SetupSection } from "@/components/sections/setup-section"
import { FaqSection } from "@/components/sections/faq-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SetupSection />
      <FeaturesSection />
      <FaqSection />
    </>
  )
}
