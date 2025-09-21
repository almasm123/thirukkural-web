"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Heart,
  Share2,
  Bookmark,
  Copy,
  Download,
  RefreshCw,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react"
import { useState } from "react"
import { MagneticButton } from "@/components/magnetic-button"

interface AudioControlsProps {
  isPlaying: boolean
  onPlayPause: () => void
  isMuted: boolean
  onMuteToggle: () => void
}

export function AudioControls({ isPlaying, onPlayPause, isMuted, onMuteToggle }: AudioControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <MagneticButton
        variant="outline"
        size="sm"
        onClick={onPlayPause}
        className="rounded-full w-10 h-10 p-0 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </MagneticButton>

      <MagneticButton variant="ghost" size="sm" onClick={onMuteToggle} className="rounded-full w-8 h-8 p-0">
        {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
      </MagneticButton>
    </div>
  )
}

interface ActionButtonsProps {
  isLiked: boolean
  onLike: () => void
  isBookmarked: boolean
  onBookmark: () => void
  onShare: () => void
  onCopy: () => void
}

export function ActionButtons({ isLiked, onLike, isBookmarked, onBookmark, onShare, onCopy }: ActionButtonsProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    onCopy()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-1">
      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onLike}
          className={`rounded-full w-8 h-8 p-0 transition-all duration-300 ${
            isLiked ? "text-red-500 hover:text-red-600" : "hover:text-red-500"
          }`}
        >
          <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onBookmark}
          className={`rounded-full w-8 h-8 p-0 transition-all duration-300 ${
            isBookmarked ? "text-yellow-500 hover:text-yellow-600" : "hover:text-yellow-500"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onShare}
          className="rounded-full w-8 h-8 p-0 hover:text-blue-500 transition-all duration-300"
        >
          <Share2 className="h-4 w-4" />
        </Button>
      </motion.div>

      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className={`rounded-full w-8 h-8 p-0 transition-all duration-300 ${
            copied ? "text-green-500" : "hover:text-green-500"
          }`}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </motion.div>
    </div>
  )
}

interface NavigationButtonsProps {
  onPrevious: () => void
  onNext: () => void
  onRandom: () => void
  onRefresh: () => void
  canGoPrevious: boolean
  canGoNext: boolean
}

export function NavigationButtons({
  onPrevious,
  onNext,
  onRandom,
  onRefresh,
  canGoPrevious,
  canGoNext,
}: NavigationButtonsProps) {
  return (
    <div className="flex items-center gap-2">
      <MagneticButton
        variant="outline"
        size="sm"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="rounded-full w-10 h-10 p-0"
      >
        <SkipBack className="h-4 w-4" />
      </MagneticButton>

      <MagneticButton
        variant="outline"
        size="sm"
        onClick={onRandom}
        className="rounded-full w-10 h-10 p-0 hover:bg-purple-500 hover:text-white transition-all duration-300"
      >
        <Shuffle className="h-4 w-4" />
      </MagneticButton>

      <MagneticButton
        variant="outline"
        size="sm"
        onClick={onRefresh}
        className="rounded-full w-10 h-10 p-0 hover:bg-green-500 hover:text-white transition-all duration-300"
      >
        <RefreshCw className="h-4 w-4" />
      </MagneticButton>

      <MagneticButton
        variant="outline"
        size="sm"
        onClick={onNext}
        disabled={!canGoNext}
        className="rounded-full w-10 h-10 p-0"
      >
        <SkipForward className="h-4 w-4" />
      </MagneticButton>
    </div>
  )
}

export function DownloadButton({ onDownload }: { onDownload: () => void }) {
  return (
    <MagneticButton
      variant="outline"
      size="sm"
      onClick={onDownload}
      className="rounded-full gap-2 hover:bg-indigo-500 hover:text-white transition-all duration-300"
    >
      <Download className="h-4 w-4" />
      <span className="hidden sm:inline">Download</span>
    </MagneticButton>
  )
}
