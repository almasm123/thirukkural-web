"use client"

import { motion } from "framer-motion"
import { DeepamFlame } from "@/components/traditional-patterns"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden scroll-mt-24">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('/images/cultural-gradient.jpg')`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
                <img
                  src="/images/thiruvalluvar-portrait.jpg"
                  alt="Thiruvalluvar - The Great Tamil Poet and Philosopher"
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute -top-2 -right-2"
              >
                <DeepamFlame className="w-8 h-10" />
              </motion.div>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-balance">About Thirukkural</h2>
          <h3 className="font-tamil-serif text-2xl text-primary/80 mb-6">திருக்குறளைப் பற்றி</h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover the profound wisdom of Thiruvalluvar's masterpiece, a timeless collection of 1,330 couplets that
            illuminate the path to righteous living, prosperity, and love.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
