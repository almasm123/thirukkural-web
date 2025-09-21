"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen } from "lucide-react"
import { useEffect, useState } from "react"
import type { ThirukuralVerse } from "@/lib/thirukkural-data"
import { TiltCard } from "@/components/tilt-card"
import { AudioControls, ActionButtons, NavigationButtons, DownloadButton } from "@/components/enhanced-buttons"
import { PalmLeafBorder, DeepamFlame, KolamPattern } from "@/components/traditional-patterns"

interface VerseCardProps {
  verse: ThirukuralVerse
  language?: "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  onPrevious?: () => void
  onNext?: () => void
  onRandom?: () => void
  canGoPrevious?: boolean
  canGoNext?: boolean
}

export function VerseCard({
  verse,
  language = "english",
  onPrevious,
  onNext,
  onRandom,
  canGoPrevious = true,
  canGoNext = true,
}: VerseCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  // Initialize bookmark state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("bookmarkedVerses")
      const list: number[] = raw ? JSON.parse(raw) : []
      setIsBookmarked(list.includes(verse.number))
    } catch {}
  }, [verse.number])

  const toggleBookmark = () => {
    try {
      const raw = localStorage.getItem("bookmarkedVerses")
      const list: number[] = raw ? JSON.parse(raw) : []
      const exists = list.includes(verse.number)
      const next = exists ? list.filter((n) => n !== verse.number) : [...list, verse.number]
      localStorage.setItem("bookmarkedVerses", JSON.stringify(next))
      setIsBookmarked(!exists)
    } catch {
      // Fallback to local state toggle if storage fails
      setIsBookmarked((v: boolean) => !v)
    }
  }

  const getVerseText = () => {
    switch (language) {
      case "tamil":
        return verse.tamil
      case "hindi":
        return verse.hindi || verse.english
      case "telugu":
        return verse.telugu || verse.english
      case "kannada":
        return verse.kannada || verse.english
      case "malayalam":
        return verse.malayalam || verse.english
      default:
        return verse.english
    }
  }

  const getPaalColor = (paal: string) => {
    switch (paal) {
      case "Virtue":
        return "bg-primary/10 text-primary border-primary/20"
      case "Wealth":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20"
      case "Love":
        return "bg-accent/10 text-accent-foreground border-accent/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const speakVerse = () => {
    if ("speechSynthesis" in window) {
      if (isPlaying) {
        speechSynthesis.cancel()
        setIsPlaying(false)
      } else {
        const utterance = new SpeechSynthesisUtterance(getVerseText())
        utterance.lang = language === "tamil" ? "ta-IN" : "en-US"
        utterance.volume = isMuted ? 0 : 1
        utterance.onstart = () => setIsPlaying(true)
        utterance.onend = () => setIsPlaying(false)
        utterance.onerror = () => setIsPlaying(false)
        speechSynthesis.speak(utterance)
      }
    }
  }

  const handleShare = async () => {
    const shareText = `${getVerseText()}\n\n- Thirukkural ${verse.number}\n${verse.athigaram}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Thirukkural ${verse.number}`,
          text: shareText,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Share cancelled")
      }
    } else {
      // Fallback to clipboard
      await navigator.clipboard.writeText(shareText)
    }
  }

  const handleCopy = async () => {
    const copyText = `${getVerseText()}\n\n- Thirukkural ${verse.number}, ${verse.athigaram}`
    await navigator.clipboard.writeText(copyText)
  }

  const handleDownload = () => {
    const content = `Thirukkural ${verse.number}\n${verse.athigaram}\n\n${getVerseText()}\n\nMeaning: ${verse.meaning}\n\nExplanation: ${verse.explanation}\n\nKeywords: ${verse.keywords.join(", ")}`
    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `thirukkural-${verse.number}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleRefresh = () => {
    setIsFlipped(false)
    setIsPlaying(false)
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="perspective-1000 relative"
    >
      <KolamPattern className="top-4 right-4 opacity-20" />

      <TiltCard>
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          className="relative preserve-3d cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <Card className="backface-hidden border-2 hover:border-primary/20 transition-colors duration-300 h-[28rem] relative overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage: `url('/images/palm-leaf-scroll.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-orange-50/60 to-yellow-50/80" />

            <div className="relative z-10">
              <PalmLeafBorder className="h-full">
                <CardHeader className="pb-3 relative">
                  <div className="absolute top-2 right-2">
                    <DeepamFlame className="w-4 h-6" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs border temple-border text-yellow-700">
                      Verse {verse.number}
                    </Badge>
                    <Badge className={`text-xs border ${getPaalColor(verse.paal)}`}>{verse.paal}</Badge>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-yellow-700">{verse.athigaram}</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p
                      className={`${language === "tamil" ? "font-tamil-serif text-xl" : "font-serif text-lg"} leading-relaxed text-foreground/90 mb-4 whitespace-pre-line`}
                    >
                      {getVerseText()}
                    </p>
                    {verse.transliteration && (
                      <p className="text-sm italic text-muted-foreground mb-2 whitespace-pre-line">
                        {verse.transliteration}
                      </p>
                    )}
                    {language !== "english" && <p className="text-sm text-muted-foreground italic">{verse.english}</p>}
                  </div>

                  <div className="space-y-3 pt-4">
                    {/* Audio and Action Controls */}
                    <div className="flex items-center justify-between">
                      <AudioControls
                        isPlaying={isPlaying}
                        onPlayPause={speakVerse}
                        isMuted={isMuted}
                        onMuteToggle={() => setIsMuted(!isMuted)}
                      />
                      <ActionButtons
                        isLiked={isLiked}
                        onLike={() => setIsLiked(!isLiked)}
                        isBookmarked={isBookmarked}
                        onBookmark={toggleBookmark}
                        onShare={handleShare}
                        onCopy={handleCopy}
                      />
                    </div>

                    {/* Navigation Controls */}
                    {(onPrevious || onNext || onRandom) && (
                      <div className="flex items-center justify-center">
                        <NavigationButtons
                          onPrevious={onPrevious || (() => {})}
                          onNext={onNext || (() => {})}
                          onRandom={onRandom || (() => {})}
                          onRefresh={handleRefresh}
                          canGoPrevious={canGoPrevious}
                          canGoNext={canGoNext}
                        />
                      </div>
                    )}

                    {/* Download and Info */}
                    <div className="flex items-center justify-between">
                      <DownloadButton onDownload={handleDownload} />
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <BookOpen className="h-3 w-3" />
                          <span>Click to see meaning</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </PalmLeafBorder>
            </div>
          </Card>

          {/* Back of card */}
          <Card className="absolute inset-0 backface-hidden rotate-y-180 border-2 border-accent/20 h-[28rem] relative overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{
                backgroundImage: `url('/images/cultural-gradient.jpg')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-red-50/90 via-orange-50/80 to-yellow-50/70" />

            <div className="relative z-10">
              <PalmLeafBorder className="h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs border temple-border">
                      Chapter {verse.athigaramNumber}
                    </Badge>
                    <Badge className="text-xs bg-accent text-accent-foreground border-accent/20">Meaning</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <h4 className="font-serif text-xl font-semibold mb-4 text-accent">{verse.athigaram}</h4>
                    <p className="text-foreground/90 leading-relaxed mb-4">{verse.meaning}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{verse.explanation}</p>
                  </div>
                  <div className="pt-4 text-center">
                    <div className="flex flex-wrap gap-1 justify-center mb-2">
                      {verse.keywords.slice(0, 3).map((keyword) => (
                        <Badge key={keyword} variant="outline" className="text-xs border-primary/20">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">Click to flip back</p>
                  </div>
                </CardContent>
              </PalmLeafBorder>
            </div>
          </Card>
        </motion.div>
      </TiltCard>
    </motion.div>
  )
}
