import {
  BadgeCheck,
  ChartColumn,
  Code,
  Database,
  GraduationCap,
  Languages,
  MapPin,
  Palette,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'
import { cv } from '@/data/cv'
import { getCertificateCount } from '@/lib/certificates'
import ProfilePhoto from '@/components/ProfilePhoto'
import ScrollReveal from '@/components/ScrollReveal'

const groupIcons = {
  'Bahasa & Framework': Code,
  'Basis Data': Database,
  'Desain & Prototyping': Palette,
  'Analisis Data': ChartColumn,
  'Tools Produktivitas': Wrench,
  'Soft Skills': Users,
}

export default async function AboutPage() {
  const certificateCount = await getCertificateCount()
  const statistik = cv.statistik.map((stat) =>
    stat.label === 'Sertifikasi' ? { ...stat, nilai: String(certificateCount) } : stat,
  )

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <ScrollReveal>
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:gap-14">
          <ProfilePhoto src={cv.foto} name={cv.nama} alt={`Foto ${cv.nama}`} />

          <div className="w-full text-center md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {cv.ketersediaan}
            </p>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              {cv.nama}
            </h1>

            <p className="mt-2 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
              {cv.headline}
            </p>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-zinc-500 md:justify-start">
              <span>{cv.subjudul}</span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-400 sm:inline-block" />
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} />
                {cv.lokasi}
              </span>
            </p>

            <p className="mt-6 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {cv.ringkasan}
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {statistik.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-center transition-colors dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stat.nilai}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Keahlian
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {cv.keahlian.map((group) => {
              const Icon = groupIcons[group.kelompok] || Sparkles

              return (
                <div
                  key={group.kelompok}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                >
                  <div className="mb-4 flex items-center gap-2">
                    <Icon size={20} className="text-emerald-500 dark:text-emerald-400" />
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                      {group.kelompok}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.item.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-300 bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-20">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            <GraduationCap size={26} className="text-emerald-500 dark:text-emerald-400" />
            Pendidikan
          </h2>

          <div className="relative mt-8 pl-8 before:absolute before:left-3 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-zinc-300 dark:before:bg-zinc-800">
            {cv.pendidikan.map((item) => (
              <div key={item.institusi} className="relative pb-10 last:pb-0">
                <div className="absolute left-[-1.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-500 bg-white dark:bg-zinc-950" />

                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                      {item.program}
                    </h3>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {item.periode}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-zinc-500">{item.institusi}</p>

                  <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} />
                      {item.lokasi}
                    </span>
                    {item.status && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <BadgeCheck size={13} />
                          {item.status}
                        </span>
                      </>
                    )}
                    {item.ipk && (
                      <>
                        <span>·</span>
                        <span>IPK {item.ipk}</span>
                      </>
                    )}
                  </p>

                  {item.poin?.length > 0 && (
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.poin.map((poin, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{poin}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-20">
          <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            <Languages size={26} className="text-emerald-500 dark:text-emerald-400" />
            Bahasa
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {cv.bahasa.map((item) => (
              <div
                key={item.nama}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-colors dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-white">
                  <Languages size={18} className="text-emerald-500 dark:text-emerald-400" />
                  {item.nama}
                </span>
                <span className="text-sm text-zinc-500">{item.tingkat}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  )
}
