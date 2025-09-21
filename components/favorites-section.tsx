"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { VerseCard } from "@/components/verse-card"
import { getVerseByNumber, type ThirukuralVerse } from "@/lib/thirukkural-data"

export function FavoritesSection() {
  const [bookmarks, setBookmarks] = useState<number[]>([])
  const [language, setLanguage] = useState<
    "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  >("english")

  useEffect(() => {
    try {
      const raw = localStorage.getItem("bookmarkedVerses")
      const list: number[] = raw ? JSON.parse(raw) : []
      setBookmarks(list)
    } catch {
      setBookmarks([])
    }
  }, [])

  // Re-read when storage changes via other components (simple polling fallback)
  useEffect(() => {
    const id = setInterval(() => {
      try {
        const raw = localStorage.getItem("bookmarkedVerses")
        const list: number[] = raw ? JSON.parse(raw) : []
        setBookmarks((prev) => (JSON.stringify(prev) !== JSON.stringify(list) ? list : prev))
      } catch {}
    }, 1500)
    return () => clearInterval(id)
  }, [])

  const verses: ThirukuralVerse[] = useMemo(() => {
    return bookmarks
      .map((n) => getVerseByNumber(n))
      .filter((v): v is ThirukuralVerse => Boolean(v))
  }, [bookmarks])

  return (
    <section id="favorites" className="py-24 px-4 bg-muted/30" aria-labelledby="favorites-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 id="favorites-heading" className="text-4xl md:text-5xl font-serif font-bold text-balance mb-6">
            Your Favorites
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Bookmarked Kurals appear here for quick access
          </p>
        </motion.div>

        {verses.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">You have no favorites yet. Tap the bookmark icon on any Kural.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verses.map((verse) => (
              <VerseCard key={verse.number} verse={verse} language={language} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
