"use client"

import { motion } from "framer-motion"
import { Heart, Github, Twitter, Mail } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"
import { DeepamFlame, TempleMotif, KolamPattern } from "@/components/traditional-patterns"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: "#", label: "Email" },
  ]

  const quickLinks = [
    { name: "About Thirukkural", href: "#about" },
    { name: "All Verses", href: "#verses" },
    { name: "Search", href: "#search" },
    { name: "Languages", href: "#languages" },
  ]

  return (
    <footer className="bg-muted/30 border-t border-border temple-border relative overflow-hidden">
      <KolamPattern className="absolute top-4 left-4 opacity-10" />
      <TempleMotif className="absolute top-4 right-4 opacity-10 text-primary/20" />
      <KolamPattern className="absolute bottom-4 right-1/4 opacity-10" />

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 mb-4"
            >
              <DeepamFlame className="w-8 h-10" />
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold">Thirukkural</span>
                <span className="font-tamil-serif text-sm text-primary/70">திருக்குறள்</span>
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-muted-foreground mb-6 max-w-md leading-relaxed"
            >
              Experience the timeless wisdom of Thiruvalluvar through modern, interactive design. Explore ancient Tamil
              literature with beautiful animations and multi-language support.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              {socialLinks.map((link) => (
                <MagneticButton key={link.label} variant="ghost" size="sm" className="rounded-full" strength={0.2}>
                  <link.icon className="h-5 w-5" />
                </MagneticButton>
              ))}
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-semibold mb-4"
            >
              Quick Links
            </motion.h3>
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-2"
            >
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* About */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-semibold mb-4"
            >
              About
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-2 text-sm text-muted-foreground"
            >
              <p>1,330 verses of wisdom</p>
              <p>133 chapters across 3 sections</p>
              <p>Available in 6 languages</p>
              <p>Interactive & animated</p>
              <p className="font-tamil-sans text-primary/60">பழமொழி நூல்</p>
            </motion.div>
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-border pt-8 mt-8 flex flex-col md:flex-row items-center justify-between temple-border"
        >
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {currentYear} Thirukkural App. Made with <Heart className="inline h-4 w-4 text-red-500 fill-current" />{" "}
            for Tamil literature.
          </p>
          <p className="text-sm text-muted-foreground">Built with Next.js, Framer Motion & Tailwind CSS</p>
        </motion.div>
      </div>
    </footer>
  )
}
