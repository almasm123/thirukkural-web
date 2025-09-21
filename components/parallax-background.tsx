"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function ParallaxBackground() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {/* Layer 1 - Slowest */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-2xl" />
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-transparent blur-xl" />
        <div className="absolute bottom-40 left-1/4 w-40 h-40 rounded-full bg-gradient-to-br from-primary/15 to-transparent blur-3xl" />
      </motion.div>

      {/* Layer 2 - Medium */}
      <motion.div style={{ y: y2 }} className="absolute inset-0 opacity-20">
        <div className="absolute top-60 right-10 w-28 h-28 rounded-full bg-gradient-to-br from-accent/25 to-transparent blur-2xl" />
        <div className="absolute bottom-20 right-1/3 w-36 h-36 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-2xl" />
      </motion.div>

      {/* Layer 3 - Fastest */}
      <motion.div style={{ y: y3 }} className="absolute inset-0 opacity-40">
        <div className="absolute top-1/3 left-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-accent/30 to-transparent blur-xl" />
        <div className="absolute bottom-1/3 left-10 w-16 h-16 rounded-full bg-gradient-to-br from-primary/25 to-transparent blur-lg" />
      </motion.div>
    </div>
  )
}
