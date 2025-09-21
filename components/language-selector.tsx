"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Globe, Check, Search } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { DeepamFlame } from "@/components/traditional-patterns"

interface LanguageSelectorProps {
  selectedLanguage: "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"
  onLanguageChange: (language: "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam") => void
  className?: string
}

export function LanguageSelector({ selectedLanguage, onLanguageChange, className = "" }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const dropdownRef = useRef<HTMLDivElement>(null)

  const languages = [
    {
      code: "tamil" as const,
      name: "Tamil",
      flag: "🇮🇳",
      native: "தமிழ்",
      description: "Original language",
      fontClass: "font-tamil-serif",
    },
    {
      code: "english" as const,
      name: "English",
      flag: "🇺🇸",
      native: "English",
      description: "Global language",
      fontClass: "font-serif",
    },
    {
      code: "hindi" as const,
      name: "Hindi",
      flag: "🇮🇳",
      native: "हिन्दी",
      description: "National language",
      fontClass: "font-serif",
    },
    {
      code: "telugu" as const,
      name: "Telugu",
      flag: "🇮🇳",
      native: "తెలుగు",
      description: "Dravidian language",
      fontClass: "font-serif",
    },
    {
      code: "kannada" as const,
      name: "Kannada",
      flag: "🇮🇳",
      native: "ಕನ್ನಡ",
      description: "South Indian language",
      fontClass: "font-serif",
    },
    {
      code: "malayalam" as const,
      name: "Malayalam",
      flag: "🇮🇳",
      native: "മലയാളം",
      description: "Kerala language",
      fontClass: "font-serif",
    },
  ]

  const filteredLanguages = languages.filter(
    (lang) => lang.name.toLowerCase().includes(searchTerm.toLowerCase()) || lang.native.includes(searchTerm),
  )

  const currentLanguage = languages.find((lang) => lang.code === selectedLanguage)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchTerm("")
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false)
      setSearchTerm("")
    }
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full flex items-center gap-2 bg-background/50 backdrop-blur-sm border-2 hover:border-primary/50 transition-all duration-300 temple-border"
        >
          <Globe className="h-4 w-4 text-primary" />
          <span className="text-lg">{currentLanguage?.flag}</span>
          <span className="hidden sm:inline font-medium">{currentLanguage?.name}</span>
          <span className={`hidden md:inline text-xs text-muted-foreground ${currentLanguage?.fontClass}`}>
            ({currentLanguage?.native})
          </span>
        </Button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full mt-2 right-0 bg-card/95 backdrop-blur-md border-2 border-border rounded-xl shadow-2xl p-3 z-50 min-w-80 palm-leaf-texture"
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center justify-center mb-3">
              <DeepamFlame className="w-4 h-6" />
            </div>

            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search languages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary temple-border"
                autoFocus
              />
            </div>

            <div className="space-y-1 max-h-64 overflow-y-auto">
              {filteredLanguages.map((language, index) => (
                <motion.div
                  key={language.code}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Button
                    variant={selectedLanguage === language.code ? "default" : "ghost"}
                    className="w-full justify-start rounded-lg p-3 h-auto group hover:bg-primary/10 transition-all duration-200"
                    onClick={() => {
                      onLanguageChange(language.code)
                      setIsOpen(false)
                      setSearchTerm("")
                    }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{language.flag}</span>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{language.name}</span>
                            {selectedLanguage === language.code && <Check className="h-4 w-4 text-primary" />}
                          </div>
                          <div className={`text-sm text-muted-foreground ${language.fontClass}`}>{language.native}</div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                        {language.description}
                      </div>
                    </div>
                  </Button>
                </motion.div>
              ))}
            </div>

            {filteredLanguages.length === 0 && (
              <div className="text-center py-4 text-muted-foreground text-sm">No languages found</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
