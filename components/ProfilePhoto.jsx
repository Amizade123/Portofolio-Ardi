'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ProfilePhoto({ src, name = 'AP', alt }) {
  const [isColored, setIsColored] = useState(false)

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className={`relative h-48 w-48 shrink-0 overflow-hidden rounded-xl border-4 border-zinc-200 shadow-lg transition-all duration-500 ease-in-out hover:scale-105 dark:border-zinc-800 md:h-72 md:w-72 lg:h-80 lg:w-80 ${src ? 'cursor-pointer' : ''}`}
      onClick={() => src && setIsColored(!isColored)}
    >
      {src ? (
        <Image
          src={src}
          alt={alt || name}
          fill
          className={`object-cover transition-all duration-500 ease-in-out ${isColored ? 'grayscale-0' : 'grayscale'}`}
          unoptimized
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500 to-cyan-500 text-5xl font-bold text-white">
          {initials}
        </div>
      )}
    </div>
  )
}
