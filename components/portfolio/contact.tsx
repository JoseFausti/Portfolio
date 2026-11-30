import { SectionHeader } from "./about"
import { Mail, Linkedin, Github, MapPin, Globe, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader number="05" title="Contacto" />

        <div className="mt-12 flex flex-col items-center text-center">
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Si quieres hablar sobre un proyecto, una oportunidad laboral o
            simplemente saludar, no dudes en contactarme.
          </p>

          <a
            href="mailto:joseemilianofausti@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          >
            <Mail size={16} />
            joseemilianofausti@gmail.com
          </a>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <ContactLink
              icon={<Phone size={16} />}
              label="+54 9 2634592686"
              href="tel:+5492634592686"
            />
            <ContactLink
              icon={<MapPin size={16} />}
              label="Mendoza, Argentina"
              href="#"
            />
            <ContactLink
              icon={<Globe size={16} />}
              label="Inglés Intermedio-Avanzado"
              href="#"
            />
          </div>

          <div className="mt-10 flex items-center gap-6">
            <SocialLink
              href="https://github.com/JoseFausti"
              icon={<Github size={20} />}
              label="GitHub"
            />
            <SocialLink
              href="https://www.linkedin.com/in/jose-fausti-a7798a2a0/"
              icon={<Linkedin size={20} />}
              label="LinkedIn"
            />
            <SocialLink
              href="mailto:joseemilianofausti@gmail.com"
              icon={<Mail size={20} />}
              label="Email"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactLink({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode
  label: string
  href: string
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
    >
      {icon}
      {label}
    </a>
  )
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string
  icon: React.ReactNode
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-all hover:border-primary hover:text-primary"
      aria-label={label}
    >
      {icon}
    </a>
  )
}
