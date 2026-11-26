'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChartColumn, Code, ExternalLink, Images, Palette } from 'lucide-react'
import ImageGallery from './ImageGallery'

const kategoriMeta = {
  web: {
    label: 'Web Development',
    icon: Code,
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    panel: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
    iconColor: 'text-emerald-500/70 dark:text-emerald-400/70',
  },
  uiux: {
    label: 'UI/UX Design',
    icon: Palette,
    badge: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
    panel: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconColor: 'text-cyan-500/70 dark:text-cyan-400/70',
  },
  data: {
    label: 'Data Analysis',
    icon: ChartColumn,
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    panel: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconColor: 'text-violet-500/70 dark:text-violet-400/70',
  },
}

export default function ProjectCard({ project }) {
  const [galleryIndex, setGalleryIndex] = useState(null)

  const meta = kategoriMeta[project.kategori] || kategoriMeta.web
  const Icon = meta.icon
  const images = project.gambar || []
  const cover = images[0]
  const hasImages = images.length > 0

  function openGallery() {
    if (!hasImages) return
    setGalleryIndex(0)
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      {hasImages ? (
        <button
          type="button"
          onClick={openGallery}
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-zinc-200 text-left dark:bg-zinc-800"
          aria-label={`Lihat ${images.length} foto ${project.judul}`}
        >
          <div className="relative aspect-[2/1] w-full">
            <Image
              src={cover}
              alt={`Cover ${project.judul}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              unoptimized
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <Images size={14} />
            {images.length} foto
          </span>
        </button>
      ) : (
        <div
          className={`relative flex aspect-[2/1] items-center justify-center overflow-hidden bg-gradient-to-br ${meta.panel}`}
        >
          <Icon size={56} className={meta.iconColor} strokeWidth={1.5} />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            {project.unggulan && (
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 font-semibold uppercase tracking-wide text-white">
                Unggulan
              </span>
            )}
            <span className={`rounded-full px-2.5 py-1 font-semibold ${meta.badge}`}>
              {meta.label}
            </span>
            {project.jenis && <span>{project.jenis}</span>}
            {project.periode && <span>{project.periode}</span>}
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
            {project.judul}
          </h3>
          <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            {project.peran}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.konteks}
        </p>

        {project.poin?.length > 0 && (
          <ul className="space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.poin.map((poin, index) => (
              <li key={index} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{poin}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {project.tag?.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {(project.kode || project.demo) && (
            <div className="flex flex-wrap gap-3">
              {project.kode && (
                <a
                  href={project.kode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
                >
                  Kode
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-600"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      <ImageGallery
        open={galleryIndex !== null}
        onClose={() => setGalleryIndex(null)}
        images={images}
        title={project.judul}
        index={galleryIndex ?? 0}
        onIndexChange={setGalleryIndex}
      />
    </motion.article>
  )
}
