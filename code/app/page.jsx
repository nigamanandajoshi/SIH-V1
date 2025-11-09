import PMHeader from "@/components/pm-header"
import HeroSection from "@/components/hero-section"
import DashboardSection from "@/components/dashboard-section"
import EligibilitySection from "@/components/eligibility-section"
import BenefitsSection from "@/components/benefits-section"
import SectorsSection from "@/components/sectors-section"
import EventsGallery from "@/components/events-gallery"
import PartnersSection from "@/components/partners-section"
import PMFooter from "@/components/pm-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <PMHeader />
      <HeroSection />
      <DashboardSection />
      <EligibilitySection />
      <BenefitsSection />
      <SectorsSection />
      <EventsGallery />
      <PartnersSection />
      <PMFooter />
    </main>
  )
}
