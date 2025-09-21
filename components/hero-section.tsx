"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"
import { FloatingElements } from "@/components/floating-elements"
import { ParallaxBackground } from "@/components/parallax-background"
import { TempleMotif, DeepamFlame, KolamPattern } from "@/components/traditional-patterns"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url('/images/temple-sunset.jpg')`,
        }}
      />

      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/cultural-gradient.jpg')`,
          mixBlendMode: "multiply",
        }}
      />

      <ParallaxBackground />
      <FloatingElements />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-24 md:top-28 left-4 md:left-12 z-40 w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl"
      >
        <img src="/images/thiruvalluvar-portrait.jpg" alt="Thiruvalluvar" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10"
      >
        <TempleMotif className="text-primary/30" />
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-20 right-10"
      >
        <KolamPattern className="text-accent/20" />
      </motion.div>

      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-1/2 right-1/4"
      >
        <DeepamFlame className="w-8 h-12" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <DeepamFlame className="w-16 h-20 mx-auto mb-4" />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-balance mb-4 text-white drop-shadow-2xl"
        >
          <motion.span
            className="bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            THIRUKKURAL
          </motion.span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-tamil-serif text-2xl md:text-3xl text-yellow-200 mb-8 drop-shadow-lg"
        >
          திருக்குறள்
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto mb-12 text-pretty leading-relaxed drop-shadow-lg"
        >
          Experience the timeless wisdom of ancient Tamil literature through modern, interactive design. Explore 1,330
          verses across multiple languages with beautiful animations and immersive storytelling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <MagneticButton
            className="text-lg px-8 py-6 rounded-full"
            strength={0.4}
            onClick={() => {
              const el = document.getElementById("verses")
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
            }}
          >
            Explore Verses
          </MagneticButton>
          <MagneticButton className="text-lg px-8 py-6 rounded-full bg-transparent border border-border" strength={0.3}>
            Learn More
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
            <ArrowDown className="h-6 w-6 text-white/80" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
