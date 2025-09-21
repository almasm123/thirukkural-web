"use client"

import { motion } from "framer-motion"
import { BookOpen, Globe, Heart, Users } from "lucide-react"
import { TiltCard } from "@/components/tilt-card"
import { AnimatedCounter } from "@/components/animated-counter"

export function StatsSection() {
  const stats = [
    {
      icon: BookOpen,
      number: 1330,
      label: "Verses",
      description: "Complete collection of Thirukkural",
    },
    {
      icon: Globe,
      number: 6,
      label: "Languages",
      description: "Multi-language translations",
    },
    {
      icon: Heart,
      number: 133,
      label: "Chapters",
      description: "Organized wisdom topics",
    },
    {
      icon: Users,
      number: 3,
      label: "Sections",
      description: "Virtue, Wealth, and Love",
    },
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-balance mb-6">Ancient Wisdom, Modern Access</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore the complete collection of Thiruvalluvar's teachings
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <TiltCard className="h-full">
                <div className="text-center border-2 hover:border-primary/20 transition-all duration-300 h-full p-8 rounded-lg bg-card">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6"
                  >
                    <stat.icon className="h-8 w-8 text-primary" />
                  </motion.div>

                  <div className="text-4xl font-bold text-primary mb-2">
                    <AnimatedCounter value={stat.number} />
                  </div>

                  <h3 className="text-xl font-semibold mb-2">{stat.label}</h3>
                  <p className="text-muted-foreground text-sm">{stat.description}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
