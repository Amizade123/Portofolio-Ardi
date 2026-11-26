'use client'

import { motion } from 'framer-motion'
import { cv } from '@/data/cv'

const skills = [...new Set(cv.keahlian.flatMap((group) => group.item))]
const duplicatedSkills = [...skills, ...skills]

export default function TechMarquee() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Keahlian &amp; Tools
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Kombinasi skill teknis dan non-teknis yang saya gunakan.
          </p>
        </div>
        <span className="text-sm font-medium text-zinc-500">{skills.length} skill</span>
      </div>

      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 45, ease: 'linear' }}
        >
          {duplicatedSkills.map((skill, index) => (
            <div
              key={`${skill}-${index}`}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="whitespace-nowrap text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {skill}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
