'use client'

import { motion } from 'framer-motion'
import { Mail, Code2, Share2, MessageSquare } from 'lucide-react'
import { portfolioData } from '@/lib/data'

const iconMap: Record<string, React.ComponentType<any>> = {
  Mail: Mail,
  Github: Code2,
  Linkedin: Share2,
  Twitter: MessageSquare,
}

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-display font-bold gradient-text mb-2">
              Hamsa Dhanabalan
            </h3>
            <p className="text-muted-foreground text-sm">
              Building beautiful, performant digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {portfolioData.social.map((social) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap]
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IconComponent size={20} />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Hamsa Dhanabalan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
