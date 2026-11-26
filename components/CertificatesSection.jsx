import { promises as fs } from 'fs'
import path from 'path'
import { cv } from '@/data/cv'
import ScrollReveal from './ScrollReveal'
import CertificateCard from './CertificateCard'
import CertificateCarousel from './CertificateCarousel'

const imageExtensions = /\.(png|jpe?g|webp|avif|gif)$/i

async function getCertificateImages(folder) {
  try {
    const directory = path.join(process.cwd(), 'public', 'images', 'certificates', folder)
    const files = await fs.readdir(directory)

    return files
      .filter((file) => imageExtensions.test(file))
      .sort((a, b) => a.localeCompare(b))
      .map((file) => `/images/certificates/${folder}/${file}`)
  } catch {
    return []
  }
}

export default async function CertificatesSection() {
  const [certificates, supportingImages] = await Promise.all([
    Promise.all(
      cv.sertifikasi.map(async (certificate) => ({
        ...certificate,
        gambar:
          certificate.gambar?.length > 0
            ? certificate.gambar
            : await getCertificateImages(certificate.id),
      })),
    ),
    getCertificateImages('pendukung'),
  ])

  const total = certificates.length + supportingImages.length

  return (
    <ScrollReveal>
      <section id="certificates" className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Sertifikasi &amp; Pelatihan
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Sertifikasi utama dan pendukung yang mendukung kompetensi saya.
            </p>
          </div>
          <span className="text-sm font-medium text-zinc-500">{total} sertifikat</span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </div>

        <CertificateCarousel images={supportingImages} />
      </section>
    </ScrollReveal>
  )
}
