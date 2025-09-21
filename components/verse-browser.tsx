"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect, useMemo } from "react"
import {
  thirukuralVerses,
  getRandomVerse,
  type ThirukuralVerse,
  athigarams,
  searchVerses,
} from "@/lib/thirukkural-data"
import { VerseCard } from "@/components/verse-card"
import { LanguageSelector } from "@/components/language-selector"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import { CompactVerseCard } from "@/components/compact-verse-card"

export function VerseBrowser() {
  const [currentVerseIndex, setCurrentVerseIndex] = useState(0)
  const [selectedLanguage, setSelectedLanguage] = useState<
    "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  >("english")
  const [randomVerse, setRandomVerse] = useState<ThirukuralVerse | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPaal, setSelectedPaal] = useState<"Virtue" | "Wealth" | "Love">("Virtue")
  const [selectedAthigaram, setSelectedAthigaram] = useState<string>("all")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [modalVerse, setModalVerse] = useState<ThirukuralVerse | null>(null)

  const filteredVerses: ThirukuralVerse[] = useMemo(() => {
    let list: ThirukuralVerse[] = thirukuralVerses

    // Search by kural number if numeric, else text search
    const q = searchQuery.trim()
    const maybeNum = Number.parseInt(q)
    if (q) {
      if (!Number.isNaN(maybeNum) && maybeNum > 0) {
        const found = thirukuralVerses.find((v) => v.number === maybeNum)
        list = found ? [found] : []
      } else {
        list = searchVerses(q)
      }
    }

    // Filter by Paal
    if (selectedPaal) {
      list = list.filter((v) => v.paal === selectedPaal)
    }

    // Filter by Athigaram
    if (selectedAthigaram !== "all") {
      const num = Number.parseInt(selectedAthigaram)
      if (!Number.isNaN(num)) list = list.filter((v) => v.athigaramNumber === num)
    }

    return list
  }, [searchQuery, selectedPaal, selectedAthigaram])

  // Clamp the index within the filtered list
  useEffect(() => {
    setCurrentVerseIndex((idx) => (filteredVerses.length === 0 ? 0 : Math.min(idx, filteredVerses.length - 1)))
  }, [filteredVerses.length])

  const currentVerse = filteredVerses[currentVerseIndex] ?? thirukuralVerses[0]

  const goToPrevious = () => {
    setCurrentVerseIndex((prev) => (prev > 0 ? prev - 1 : Math.max(filteredVerses.length - 1, 0)))
  }

  const goToNext = () => {
    setCurrentVerseIndex((prev) => (prev < filteredVerses.length - 1 ? prev + 1 : 0))
  }

  const goToRandom = () => {
    const random = getRandomVerse()
    // If filtered, try to pick a random from the filtered set
    if (filteredVerses.length > 0) {
      const r = Math.floor(Math.random() * filteredVerses.length)
      setCurrentVerseIndex(r)
      setRandomVerse(filteredVerses[r])
      return
    }
    const randomIndex = thirukuralVerses.findIndex((verse) => verse.number === random.number)
    setCurrentVerseIndex(randomIndex)
    setRandomVerse(random)
  }

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        goToPrevious()
      } else if (event.key === "ArrowRight") {
        goToNext()
      } else if (event.key === " ") {
        event.preventDefault()
        goToRandom()
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [])

  return (
    <section id="verses" className="py-24 px-4 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        {/* Controls: Search + Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search word or number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Paal filter */}
            <Select value={selectedPaal} onValueChange={(v) => setSelectedPaal(v as any)}>
              <SelectTrigger>
                <SelectValue placeholder="Paal (Section)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Virtue">Virtue (அறத்துப்பால்)</SelectItem>
                <SelectItem value="Wealth">Wealth (பொருட்பால்)</SelectItem>
                <SelectItem value="Love">Love (காமத்துப்பால்)</SelectItem>
              </SelectContent>
            </Select>

            {/* Athigaram quick jump */}
            <Select value={selectedAthigaram} onValueChange={setSelectedAthigaram}>
              <SelectTrigger>
                <SelectValue placeholder="Athigaram (Chapter)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Chapters</SelectItem>
                {athigarams.map((a) => (
                  <SelectItem key={a.number} value={String(a.number)}>
                    {a.number}. {a.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* View toggle */}
            <div className="flex items-center gap-2">
              <button
                className={`px-3 py-2 rounded border text-sm ${
                  viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-background"
                }`}
                onClick={() => setViewMode("list")}
              >
                List
              </button>
              <button
                className={`px-3 py-2 rounded border text-sm ${
                  viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-background"
                }`}
                onClick={() => setViewMode("grid")}
              >
                Grid
              </button>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance mb-6">Browse Verses</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Navigate through the complete collection of Thirukkural verses
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <LanguageSelector selectedLanguage={selectedLanguage} onLanguageChange={setSelectedLanguage} />
            <Badge variant="secondary" className="text-sm px-4 py-2 rounded-full">
              {filteredVerses.length === 0 ? 0 : currentVerseIndex + 1} of {filteredVerses.length}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {currentVerse.paal}
            </Badge>
            <Badge variant="outline" className="text-xs">Chapter {currentVerse.athigaramNumber}</Badge>
          </div>
        </motion.div>

        {viewMode === "list" ? (
          <motion.div
            key={`list-${currentVerseIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <VerseCard
              verse={currentVerse}
              language={selectedLanguage}
              onPrevious={goToPrevious}
              onNext={goToNext}
              onRandom={goToRandom}
              canGoPrevious={currentVerseIndex > 0}
              canGoNext={currentVerseIndex < filteredVerses.length - 1}
            />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filteredVerses.length === 0 ? (
              <div className="text-center text-muted-foreground py-12">No verses match your filters.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVerses.slice(0, 18).map((v) => (
                  <CompactVerseCard key={v.number} verse={v} language={selectedLanguage} onClick={() => setModalVerse(v)} />
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Simple Modal for details in grid mode */}
        {modalVerse && (
          <div
            className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4"
            onClick={() => setModalVerse(null)}
          >
            <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <VerseCard verse={modalVerse} language={selectedLanguage} />
            </div>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-8 space-y-2"
        >
          <p className="text-sm text-muted-foreground">Use arrow keys to navigate or spacebar for random verse</p>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-muted rounded text-xs">←</kbd>
              Previous
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-muted rounded text-xs">→</kbd>
              Next
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 bg-muted rounded text-xs">Space</kbd>
              Random
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 space-y-2"
        >
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progress</span>
            <span>{Math.round(((currentVerseIndex + 1) / thirukuralVerses.length) * 100)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-primary to-primary/80 h-3 rounded-full relative"
              initial={{ width: 0 }}
              animate={{ width: `${((currentVerseIndex + 1) / thirukuralVerses.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Verse 1</span>
            <span className="font-medium">{currentVerse.athigaram}</span>
            <span>Verse {thirukuralVerses.length}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
