'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Images } from 'lucide-react'
import ImageGallery from './ImageGallery'

export default function CertificateCard({ certificate }) {
  const [galleryIndex, setGalleryIndex] = useState(null)

  const images = certificate.gambar || []
  const cover = images[0]
  const hasImages = images.length > 0

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
    >
      <button
        type="button"
        onClick={() => hasImages && setGalleryIndex(0)}
        disabled={!hasImages}
        className={`group relative block w-full overflow-hidden bg-zinc-100 text-left dark:bg-zinc-800 ${
          hasImages ? 'cursor-zoom-in' : 'cursor-default'
        }`}
        aria-label={
          hasImages
            ? `Lihat ${images.length} foto ${certificate.nama}`
            : `${certificate.nama} belum memiliki foto`
        }
      >
        <div className="relative aspect-[4/3] w-full">
          {hasImages ? (
            <Image
              src={cover}
              alt={`Sertifikat ${certificate.nama}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02]"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-500/15 via-cyan-500/10 to-transparent">
              <Award size={56} className="text-emerald-500/60 dark:text-emerald-400/60" strokeWidth={1.5} />
            </div>
          )}
        </div>

        {certificate.utama && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
            <Award size={13} />
            Utama
          </span>
        )}

        {hasImages && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <Images size={14} />
            {images.length} foto
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
          {certificate.nama}
        </h3>

        {certificate.penerbit && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{certificate.penerbit}</p>
        )}

        {certificate.detail && (
          <p className="mt-auto text-sm font-medium text-emerald-600 dark:text-emerald-400">
            {certificate.detail}
          </p>
        )}
      </div>

      <ImageGallery
        open={galleryIndex !== null}
        onClose={() => setGalleryIndex(null)}
        images={images}
        title={certificate.nama}
        index={galleryIndex ?? 0}
        onIndexChange={setGalleryIndex}
      />
    </motion.article>
  )
}
