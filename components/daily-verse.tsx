"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { VerseCard } from "@/components/verse-card"
import { thirukuralVerses, getVerseByNumber, type ThirukuralVerse } from "@/lib/thirukkural-data"
import { DeepamFlame, KolamPattern } from "@/components/traditional-patterns"

function getDayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const oneDay = 1000 * 60 * 60 * 24
  return Math.floor(diff / oneDay)
}

export function DailyVerse() {
  const [language, setLanguage] = useState<
    "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  >("english")
  const [mode, setMode] = useState<"sequence" | "random">("sequence")
  const [manualVerse, setManualVerse] = useState<ThirukuralVerse | null>(null)

  const verse: ThirukuralVerse | undefined = useMemo(() => {
    if (manualVerse) return manualVerse
    const today = new Date()
    const total = thirukuralVerses.length
    if (mode === "sequence") {
      const dayIndex = getDayOfYear(today)
      const number = (dayIndex % total) + 1
      return getVerseByNumber(number) ?? thirukuralVerses[0]
    } else {
      const seedStr = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(
        today.getDate(),
      ).padStart(2, "0")}`
      let a = Number(seedStr)
      // Mulberry32 PRNG
      a |= 0
      a = (a + 0x6d2b79f5) | 0
      let t = Math.imul(a ^ (a >>> 15), 1 | a)
      t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t
      const rand = ((t ^ (t >>> 14)) >>> 0) / 4294967296
      const number = Math.floor(rand * total) + 1
      return getVerseByNumber(number) ?? thirukuralVerses[0]
    }
  }, [mode, manualVerse])

  // Respect preferred language from localStorage if set anywhere else
  useEffect(() => {
    try {
      const pref = localStorage.getItem("preferredLanguage")
      if (pref) {
        setLanguage(pref as any)
      }
    } catch {}
  }, [])

  if (!verse) {
    return null
  }

  return (
    <section className="py-24 px-4 relative overflow-hidden" aria-labelledby="daily-verse-heading">
      {/* Cultural background overlays */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url('/images/palm-leaf-scroll.jpg')` }}
      />
      <div className="absolute inset-0 pointer-events-none">
        <KolamPattern className="absolute top-10 left-10 text-primary/20" />
        <KolamPattern className="absolute bottom-10 right-10 text-accent/20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 id="daily-verse-heading" className="text-4xl md:text-5xl font-serif font-bold text-balance mb-3">
            Verse of the Day
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A daily selection to inspire your journey
          </p>
        </motion.div>

        {/* Controls */}
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Button
              variant={mode === "sequence" ? "default" : "outline"}
              onClick={() => {
                setMode("sequence")
                setManualVerse(null)
              }}
              className="rounded-full"
            >
              Sequence
            </Button>
            <Button
              variant={mode === "random" ? "default" : "outline"}
              onClick={() => {
                setMode("random")
                setManualVerse(null)
              }}
              className="rounded-full"
            >
              Random
            </Button>
          </div>
          <div>
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => {
                const r = Math.floor(Math.random() * thirukuralVerses.length)
                setManualVerse(thirukuralVerses[r])
              }}
            >
              Random Inspiration
            </Button>
          </div>
        </div>

        {/* Deepam glow */}
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, rotateX: -15, y: 10 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-6 -right-4 animate-deepam">
              <DeepamFlame className="w-6 h-9" />
            </div>
            <VerseCard verse={verse} language={language} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
