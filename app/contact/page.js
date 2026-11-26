import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { cv } from '@/data/cv'
import ContactForm from '@/components/ContactForm'
import ScrollReveal from '@/components/ScrollReveal'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: cv.kontak.email,
    href: `mailto:${cv.kontak.email}`,
  },
  ...(cv.kontak.tampilkanTelepon
    ? [
        {
          icon: Phone,
          label: 'Telepon',
          value: cv.kontak.telepon,
          href: `tel:${cv.kontak.telepon}`,
        },
      ]
    : []),
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat WhatsApp',
    href: `https://wa.me/${cv.kontak.whatsapp}`,
  },
  {
    icon: MapPin,
    label: 'Lokasi',
    value: cv.lokasi,
    href: null,
  },
]

const socials = [
  cv.kontak.linkedin && { label: 'LinkedIn', href: cv.kontak.linkedin },
  cv.kontak.github && { label: 'GitHub', href: cv.kontak.github },
  cv.kontak.instagram && { label: 'Instagram', href: cv.kontak.instagram },
].filter(Boolean)

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <ScrollReveal>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          Hubungi Saya
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
          Punya pertanyaan, ingin berkolaborasi, atau sekadar menyapa? Silakan
          isi form di bawah atau hubungi saya lewat kontak yang tersedia.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contactInfo.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className="shrink-0 text-emerald-500 dark:text-emerald-400" />
                <div>
                  <p className="text-xs text-zinc-500">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {value}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {socials.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
              >
                {social.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        )}

        <div className="mt-10">
          <ContactForm />
        </div>
      </ScrollReveal>
    </div>
  )
}
