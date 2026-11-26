import { promises as fs } from 'fs'
import path from 'path'
import { cv } from '@/data/cv'
import ScrollReveal from './ScrollReveal'
import ProjectCard from './ProjectCard'

const imageExtensions = /\.(png|jpe?g|webp|avif|gif)$/i

async function getProjectImages(project) {
  if (project.gambar?.length > 0) {
    return project.gambar
  }

  try {
    const folder = path.join(process.cwd(), 'public', 'images', 'projects', project.id)
    const files = await fs.readdir(folder)

    return files
      .filter((file) => imageExtensions.test(file))
      .sort((a, b) => a.localeCompare(b))
      .map((file) => `/images/projects/${project.id}/${file}`)
  } catch {
    return []
  }
}

export default async function ProjectsSection() {
  const projects = await Promise.all(
    cv.proyek.map(async (project) => ({
      ...project,
      gambar: await getProjectImages(project),
    })),
  )

  return (
    <ScrollReveal>
      <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Proyek
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Kumpulan proyek akademik, bootcamp, dan skripsi.
            </p>
          </div>
          <span className="text-sm font-medium text-zinc-500">{cv.proyek.length} proyek</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </ScrollReveal>
  )
}
