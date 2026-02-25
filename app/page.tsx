import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ProcessTimeline } from "@/components/process-timeline"
import { AvatarShowcase } from "@/components/avatar-showcase"
import { AvatarQaSection } from "@/components/avatar-qa"
import { ToolsSection } from "@/components/tools-section"
import { ClimateSection } from "@/components/climate-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ProcessTimeline />
      <AvatarShowcase />
      <AvatarQaSection />
      <ToolsSection />
      <ClimateSection />
      <Footer />
    </main>
  )
}
