"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import type { ThirukuralVerse } from "@/lib/thirukkural-data"

interface CompactVerseCardProps {
  verse: ThirukuralVerse
  language?: "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  onClick?: () => void
}

export function CompactVerseCard({ verse, language = "english", onClick }: CompactVerseCardProps) {
  const getText = () => {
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

  const preview = getText().split("\n").join(" ").slice(0, 120) + (getText().length > 120 ? "…" : "")

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card
        role="button"
        onClick={onClick}
        className="border-2 hover:border-primary/30 transition-colors duration-300 p-4 h-full cursor-pointer relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50/40 via-orange-50/20 to-yellow-50/40 pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold">#{verse.number}</span>
            <span className="px-2 py-0.5 rounded-full border text-[10px]">{verse.paal}</span>
          </div>
          <div>
            <p className="font-tamil-serif text-sm mb-1 line-clamp-2 whitespace-pre-line">{verse.tamil}</p>
            <p className="text-xs text-muted-foreground line-clamp-2">{preview}</p>
          </div>
          <div className="text-[11px] text-muted-foreground">{verse.athigaram}</div>
        </div>
      </Card>
    </motion.div>
  )
}
