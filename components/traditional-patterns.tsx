"use client"

import type React from "react"
import { motion } from "framer-motion"

export function KolamPattern({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`absolute ${className}`}
      width="100"
      height="100"
      viewBox="0 0 100 100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.3 }}
      transition={{ duration: 2 }}
    >
      <motion.path
        d="M50 10 L90 50 L50 90 L10 50 Z M30 30 L70 30 L70 70 L30 70 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-primary/40"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, ease: "easeInOut" }}
      />
      <motion.circle
        cx="50"
        cy="50"
        r="5"
        fill="currentColor"
        className="text-accent/60"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      />
    </motion.svg>
  )
}

export function TempleMotif({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      className={`${className}`}
      width="60"
      height="80"
      viewBox="0 0 60 80"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 0.4, y: 0 }}
      transition={{ duration: 1.5 }}
    >
      {/* Temple dome */}
      <motion.path
        d="M30 5 L45 25 L15 25 Z"
        fill="currentColor"
        className="text-primary/30"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      />
      {/* Temple pillars */}
      <motion.rect
        x="20"
        y="25"
        width="4"
        height="30"
        fill="currentColor"
        className="text-secondary/40"
        initial={{ height: 0 }}
        animate={{ height: 30 }}
        transition={{ delay: 1, duration: 0.6 }}
      />
      <motion.rect
        x="36"
        y="25"
        width="4"
        height="30"
        fill="currentColor"
        className="text-secondary/40"
        initial={{ height: 0 }}
        animate={{ height: 30 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      />
      {/* Base */}
      <motion.rect
        x="10"
        y="55"
        width="40"
        height="8"
        fill="currentColor"
        className="text-accent/30"
        initial={{ width: 0 }}
        animate={{ width: 40 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
    </motion.svg>
  )
}

export function DeepamFlame({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="w-6 h-8 bg-gradient-to-t from-accent via-primary to-secondary rounded-full"
        animate={{
          scale: [1, 1.1, 0.95, 1.05, 1],
          opacity: [0.8, 1, 0.9, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1 left-1/2 transform -translate-x-1/2 w-3 h-5 bg-gradient-to-t from-yellow-400 to-orange-300 rounded-full"
        animate={{
          scale: [0.8, 1, 0.9, 1, 0.8],
          opacity: [0.9, 1, 0.8, 1, 0.9],
        }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.3,
        }}
      />
    </motion.div>
  )
}

export function PalmLeafBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`relative p-6 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-primary/30" />

      {/* Traditional dots */}
      <div className="absolute top-2 left-2 w-2 h-2 bg-accent/40 rounded-full" />
      <div className="absolute top-2 right-2 w-2 h-2 bg-accent/40 rounded-full" />
      <div className="absolute bottom-2 left-2 w-2 h-2 bg-accent/40 rounded-full" />
      <div className="absolute bottom-2 right-2 w-2 h-2 bg-accent/40 rounded-full" />

      {children}
    </motion.div>
  )
}
