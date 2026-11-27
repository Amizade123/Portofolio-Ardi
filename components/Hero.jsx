import Link from 'next/link'
import { Download, MapPin } from 'lucide-react'
import { cv } from '@/data/cv'
import { getCertificateCount } from '@/lib/certificates'
import ScrollReveal from './ScrollReveal'
import ProfilePhoto from './ProfilePhoto'

export default async function Hero() {
  const certificateCount = await getCertificateCount()
  const statistik = cv.statistik.map((stat) =>
    stat.label === 'Sertifikasi' ? { ...stat, nilai: String(certificateCount) } : stat,
  )

  return (
    <section id="home" className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-6 py-16">
      <ScrollReveal className="w-full">
        <div className="flex flex-col items-center gap-12 text-center md:flex-row md:items-center md:gap-20 md:text-left">
          <div className="order-1 flex w-full items-center justify-center md:order-2 md:w-2/5">
            <ProfilePhoto src={cv.foto} name={cv.nama} alt={`Foto ${cv.nama}`} />
          </div>

          <div className="order-2 w-full md:order-1 md:w-3/5">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {cv.ketersediaan}
            </p>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, Saya{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {cv.nama}
              </span>
            </h1>

            <h2 className="mt-4 text-xl font-semibold text-zinc-700 sm:text-2xl dark:text-zinc-300">
              {cv.headline}
            </h2>

            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-zinc-500 md:justify-start">
              <span>{cv.subjudul}</span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-400 sm:inline-block" />
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} />
                {cv.lokasi}
              </span>
            </p>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
              {statistik.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-center transition-colors dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{stat.nilai}</p>
                  <p className="mt-1 text-[11px] leading-tight text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#projects"
                className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
              >
                Lihat Proyek
              </a>

              {cv.kontak.cvPdf && (
                <a
                  href={cv.kontak.cvPdf}
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <Download size={16} />
                  Unduh CV
                </a>
              )}

              <Link
                href="/contact"
                className="rounded-lg border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
              >
                Hubungi Saya
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
