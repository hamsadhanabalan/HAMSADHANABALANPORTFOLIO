'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card-custom'
import { Badge } from '@/components/ui/badge-custom'
import { ExternalLink, Code2 } from 'lucide-react'
import { portfolioData } from '@/lib/data'

export function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {portfolioData.projects.map((project, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="h-full flex flex-col group">
                {/* Project header */}
                <div className="mb-4">
                  <h3 className="text-xl font-display font-bold text-primary group-hover:text-accent transition-colors mb-2">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-muted-foreground flex-grow mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="primary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/20 px-4 py-3 text-primary transition hover:bg-primary/30"
                  >
                    <ExternalLink size={16} />
                    View
                  </a>
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-accent/30 bg-accent/20 px-4 py-3 text-accent transition hover:bg-accent/30"
                  >
                    <Code2 size={16} />
                    Code
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View all projects button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
          href="https://github.com/hamsadhanabalan/CRIYA-AI-resume-analyser"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-6 text-base font-semibold text-white transition hover:bg-primary/90"
        >
          View All Projects
        </a>
        </motion.div>
      </div>
    </section>
  )
}
