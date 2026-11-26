'use client'

import { useEffect, useEffectEvent, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export default function ImageGallery({
  open,
  onClose,
  images = [],
  title = 'Galeri foto',
  index = 0,
  onIndexChange,
}) {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  const activeIndex = Math.min(index, Math.max(images.length - 1, 0))

  const handleKeyDown = useEffectEvent((event) => {
    if (event.key === 'Escape') {
      onClose()
    }

    if (event.key === 'ArrowLeft' && images.length > 1) {
      onIndexChange((index - 1 + images.length) % images.length)
    }

    if (event.key === 'ArrowRight' && images.length > 1) {
      onIndexChange((index + 1) % images.length)
    }
  })

  useEffect(() => {
    if (!open) return

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, images.length])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri foto ${title}`}
        >
          <motion.div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-zinc-400">
                  Foto {activeIndex + 1} dari {images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                aria-label="Tutup galeri"
                autoFocus
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/40 p-3 sm:p-6">
              <div className="relative h-[45vh] w-full sm:h-[60vh]">
                <Image
                  key={images[activeIndex]}
                  src={images[activeIndex]}
                  alt={`${title} — foto ${activeIndex + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  unoptimized
                />
              </div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onIndexChange((activeIndex - 1 + images.length) % images.length)
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-emerald-500 sm:left-5"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onIndexChange((activeIndex + 1) % images.length)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-emerald-500 sm:right-5"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3 sm:p-4">
                {images.map((image, imageIndex) => (
                  <button
                    type="button"
                    key={image}
                    onClick={() => onIndexChange(imageIndex)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                      imageIndex === activeIndex
                        ? 'border-emerald-400 opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`Lihat foto ${imageIndex + 1}`}
                  >
                    <Image
                      src={image}
                      alt={`${title} thumbnail ${imageIndex + 1}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
