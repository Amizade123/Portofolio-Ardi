'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images } from 'lucide-react'
import ImageGallery from './ImageGallery'

function formatName(filename) {
  return filename
    .replace(/\.(jpg|jpeg|png|webp|avif|gif)$/i, '')
    .replace(/_page-\d+$/i, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function CertificateCarousel({ images = [] }) {
  const scrollRef = useRef(null)
  const [galleryIndex, setGalleryIndex] = useState(null)

  if (images.length === 0) return null

  function scroll(direction) {
    const container = scrollRef.current
    if (!container) return

    container.scrollBy({
      left: direction * container.clientWidth * 0.85,
      behavior: 'smooth',
    })
  }

  return (
    <div className="mt-10">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Sertifikat Pendukung
          </h3>
          <p className="mt-1 text-sm text-zinc-500">
            Geser untuk melihat {images.length} sertifikat pendukung.
          </p>
        </div>

        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            aria-label="Sertifikat sebelumnya"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            aria-label="Sertifikat berikutnya"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => {
          const filename = image.split('/').pop() || ''
          const displayName = formatName(filename)
          return (
            <article
              key={image}
              className="group relative flex flex-col shrink-0 snap-start w-[78%] sm:w-[46%] lg:w-[31.5%]"
            >
              <button
                type="button"
                onClick={() => setGalleryIndex(index)}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 transition-colors hover:border-zinc-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-800 dark:hover:border-zinc-700"
                aria-label={`Lihat ${displayName}`}
              >
                <Image
                  src={image}
                  alt={displayName}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 46vw, 78vw"
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  unoptimized
                />

                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm backdrop-blur">
                  <Images size={11} />
                  Pendukung
                </span>

                <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-900">
                    <Images size={18} />
                  </span>
                </span>
              </button>

              <div className="mt-3 text-center">
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                  {displayName}
                </h4>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Klik untuk perbesar
                </p>
              </div>
            </article>
          )
        })}
      </div>

      <ImageGallery
        open={galleryIndex !== null}
        onClose={() => setGalleryIndex(null)}
        images={images}
        title="Sertifikat pendukung"
        index={galleryIndex ?? 0}
        onIndexChange={setGalleryIndex}
      />
    </div>
  )
}
