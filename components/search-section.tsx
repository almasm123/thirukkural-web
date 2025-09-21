"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Globe, X } from "lucide-react"
import { useState, useEffect } from "react"
import { searchVerses, athigarams, type ThirukuralVerse, getVerseByNumber } from "@/lib/thirukkural-data"
import { VerseCard } from "@/components/verse-card"

type LanguageKey = "tamil" | "english" | "hindi" | "telugu" | "kannada" | "malayalam"

export function SearchSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [kuralNumber, setKuralNumber] = useState<string>("")
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("english")
  const [selectedPaal, setSelectedPaal] = useState<"Virtue" | "Wealth" | "Love">("Virtue")
  const [selectedAthigaram, setSelectedAthigaram] = useState("")
  const [searchResults, setSearchResults] = useState<ThirukuralVerse[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const languages: { code: string; name: string; flag: string; key: LanguageKey }[] = [
    { code: "ta", name: "Tamil", flag: "🇮🇳", key: "tamil" },
    { code: "en", name: "English", flag: "🇺🇸", key: "english" },
    { code: "hi", name: "Hindi", flag: "🇮🇳", key: "hindi" },
    { code: "te", name: "Telugu", flag: "🇮🇳", key: "telugu" },
    { code: "kn", name: "Kannada", flag: "🇮🇳", key: "kannada" },
    { code: "ml", name: "Malayalam", flag: "🇮🇳", key: "malayalam" },
  ]

  const quickFilters = ["Virtue", "Friendship", "Love", "Wisdom", "Justice", "Truth", "Compassion", "Gratitude"]

  const handleSearch = () => {
    setIsSearching(true)
    let results: ThirukuralVerse[] = []

    // If a specific Kural number is entered, search by number first
    const num = Number.parseInt(kuralNumber)
    if (!Number.isNaN(num) && num > 0) {
      const verse = getVerseByNumber(num)
      results = verse ? [verse] : []
    } else {
      // Search by query text
      if (searchQuery.trim()) {
        results = searchVerses(searchQuery)
      } else {
        // If no search query, show all verses
        results = searchVerses("")
      }
    }

    // Filter by Paal if selected
    if (selectedPaal) {
      results = results.filter((verse) => verse.paal === selectedPaal)
    }

    // Filter by Athigaram if selected
    if (selectedAthigaram && selectedAthigaram !== "all") {
      results = results.filter((verse) => verse.athigaramNumber === Number.parseInt(selectedAthigaram))
    }

    setSearchResults(results)
    setShowResults(true)
    setIsSearching(false)
  }

  const handleQuickFilter = (filter: string) => {
    setSearchQuery(filter)
    const results = searchVerses(filter)
    setSearchResults(results)
    setShowResults(true)
  }

  const clearSearch = () => {
    setSearchQuery("")
    setKuralNumber("")
    setSelectedPaal("Virtue")
    setSelectedAthigaram("")
    setSearchResults([])
    setShowResults(false)
  }

  // Auto-search when query changes
  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(() => {
        handleSearch()
      }, 500)
      return () => clearTimeout(timeoutId)
    } else if (showResults) {
      setShowResults(false)
      setSearchResults([])
    }
  }, [searchQuery, selectedPaal, selectedAthigaram])

  return (
    <section id="search" className="py-24 px-4 bg-muted/30 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance mb-6">Discover Wisdom</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Search through 1,330 verses by keyword, chapter, or explore in your preferred language
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="border-2 hover:border-primary/20 transition-colors duration-300 mb-8">
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* Search Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative md:col-span-2">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Search by keyword or Athigaram..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-14 text-lg rounded-full border-2 focus:border-primary"
                    />
                    {(searchQuery || kuralNumber) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearSearch}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div>
                    <Input
                      type="number"
                      min={1}
                      placeholder="Kural number (1 - 1330)"
                      value={kuralNumber}
                      onChange={(e) => setKuralNumber(e.target.value)}
                      className="h-14 text-lg rounded-full border-2 focus:border-primary"
                    />
                  </div>
                </div>

                {/* Language Selection */}
                <div id="languages" className="flex items-center justify-center scroll-mt-24">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe className="h-4 w-4" />
                    <span>Display Language:</span>
                  </div>
                  <div className="flex flex-wrap gap-2 ml-4">
                    {languages.map((lang) => (
                      <Button
                        key={lang.code}
                        variant={selectedLanguage === lang.key ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedLanguage(lang.key)}
                        className="rounded-full text-xs"
                      >
                        <span className="mr-1">{lang.flag}</span>
                        {lang.name}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Select value={selectedPaal} onValueChange={(value) => setSelectedPaal(value as any)}>
                    <SelectTrigger className="h-12 rounded-full">
                      <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        <SelectValue placeholder="Paal (Section)" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Virtue">Virtue (அறத்துப்பால்)</SelectItem>
                      <SelectItem value="Wealth">Wealth (பொருட்பால்)</SelectItem>
                      <SelectItem value="Love">Love (காமத்துப்பால்)</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedAthigaram} onValueChange={setSelectedAthigaram}>
                    <SelectTrigger className="h-12 rounded-full">
                      <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        <SelectValue placeholder="Athigaram (Chapter)" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Chapters</SelectItem>
                      {athigarams.map((athigaram) => (
                        <SelectItem key={athigaram.number} value={athigaram.number.toString()}>
                          {athigaram.number}. {athigaram.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button size="lg" className="h-12 rounded-full" onClick={handleSearch} disabled={isSearching}>
                    {isSearching ? "Searching..." : "Search Verses"}
                  </Button>
                </div>

                {/* Quick Filters */}
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="text-sm text-muted-foreground">Quick filters:</span>
                  {quickFilters.map((filter) => (
                    <Button
                      key={filter}
                      variant="outline"
                      size="sm"
                      className="rounded-full text-xs hover:bg-primary hover:text-primary-foreground bg-transparent"
                      onClick={() => handleQuickFilter(filter)}
                    >
                      {filter}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-serif font-semibold">
                  Search Results ({searchResults.length} verses found)
                </h3>
                <Button variant="outline" onClick={clearSearch} className="rounded-full bg-transparent">
                  <X className="h-4 w-4 mr-2" />
                  Clear Search
                </Button>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {searchResults.slice(0, 12).map((verse) => (
                    <VerseCard key={verse.number} verse={verse} language={selectedLanguage} />
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground text-lg">
                    No verses found matching your search criteria. Try different keywords or filters.
                  </p>
                </Card>
              )}

              {searchResults.length > 12 && (
                <div className="text-center">
                  <Button variant="outline" className="rounded-full bg-transparent">
                    Load More Results
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
