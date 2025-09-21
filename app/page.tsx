"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { VerseCard } from "@/components/verse-card"
import { SearchSection } from "@/components/search-section"
import { StatsSection } from "@/components/stats-section"
import { VerseBrowser } from "@/components/verse-browser"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"
import { LoadingScreen } from "@/components/loading-screen"
import { thirukuralVerses } from "@/lib/thirukkural-data"
import { motion } from "framer-motion"
import { DailyVerse } from "@/components/daily-verse"
import { FavoritesSection } from "@/components/favorites-section"
import { AboutSection } from "@/components/about-section"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [featuredLanguage, setFeaturedLanguage] = useState<
    "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  >("english")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <LoadingScreen />
  }

  const featuredVerses = thirukuralVerses.slice(0, 6)

  const getRandomFeaturedVerse = () => {
    const randomIndex = Math.floor(Math.random() * featuredVerses.length)
    return featuredVerses[randomIndex]
  }

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navigation />
      <main>
        <HeroSection />
        <SearchSection />
        <StatsSection />
        <VerseBrowser />

        {/* Daily Verse */}
        <DailyVerse />

        {/* Favorites */}
        <FavoritesSection />

        {/* About */}
        <AboutSection />

        {/* Featured Verses Section */}
        <section className="py-24 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance mb-6">Featured Verses</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Start your journey with these foundational teachings from the first chapter
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredVerses.map((verse, index) => (
                <VerseCard
                  key={verse.number}
                  verse={verse}
                  language={featuredLanguage}
                  onPrevious={index > 0 ? () => {} : undefined}
                  onNext={index < featuredVerses.length - 1 ? () => {} : undefined}
                  onRandom={() => getRandomFeaturedVerse()}
                  canGoPrevious={index > 0}
                  canGoNext={index < featuredVerses.length - 1}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
