import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import HeroSection from '@/features/home/components/hero-section'
import AboutSection from '@/features/home/components/about-section'
import TeamSection from '@/features/home/components/team-section'
import ActivitiesSection from '@/features/home/components/activities-section'
import JournalSection from '@/features/home/components/journal-section'

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TeamSection />
        <ActivitiesSection />
        <JournalSection />
      </main>

      <Footer />
    </>
  )
}
