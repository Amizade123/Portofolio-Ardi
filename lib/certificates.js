import { promises as fs } from 'fs'
import path from 'path'
import { cv } from '@/data/cv'

const imageExtensions = /\.(png|jpe?g|webp|avif|gif)$/i

export async function getCertificateImages(folder) {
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

export async function getCertificateCount() {
  const supportingImages = await getCertificateImages('pendukung')
  return cv.sertifikasi.length + supportingImages.length
}
