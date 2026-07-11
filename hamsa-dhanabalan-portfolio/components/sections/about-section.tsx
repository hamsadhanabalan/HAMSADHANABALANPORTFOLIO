'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card-custom'
import { Counter } from '@/components/ui/counter'
import { portfolioData } from '@/lib/data'

export function AboutSection() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {portfolioData.about.description}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With a strong foundation in Computer Science and a passion for creating elegant solutions, I combine technical expertise with creative thinking to deliver exceptional results. My work focuses on clean code, user-centric design, and performant applications.
            </p>

            <div className="space-y-3">
              {[
                '✓ Full-stack development with modern tech stack',
                '✓ Focus on performance and accessibility',
                '✓ Passionate about solving complex problems',
                '✓ Always learning and adapting to new technologies',
              ].map((item, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-muted-foreground"
                >
                  {item}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Right side - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {portfolioData.about.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-8">
                  <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
                    <Counter
                      to={parseInt(stat.value.replace(/\D/g, ''))}
                      suffix={stat.value.replace(/\d/g, '')}
                      duration={2}
                    />
                  </div>
                  <p className="text-muted-foreground font-medium">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
