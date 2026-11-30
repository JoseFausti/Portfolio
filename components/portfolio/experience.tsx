import { SectionHeader } from "./about"
import { Briefcase, ExternalLink } from "lucide-react"

const experience = [
  {
    period: "2024 — Presente",
    company: "RST Software",
    role: "Desarrollador Full Stack",
    description:
      "Empresa de software especializada en gestión de turnos médicos, derivaciones a hospitales y comercialización de insumos médicos. Desarrollo de interfaces con React y Next.js, manejo de autenticación con NextAuth, ORM con Prisma, base de datos PostgreSQL.",
    tech: [
      "React",
      "Next.js",
      "NextAuth",
      "Prisma",
      "PostgreSQL",
      "Formik",
      "Zod",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
  },
]

const education = [
  {
    period: "2022 — 2025",
    institution: "Universidad Tecnológica Nacional (UTN)",
    title: "Tecnicatura Superior en Programación — Desarrollador Full Stack",
  },
  {
    period: "2024 — Presente",
    institution: "Udemy",
    title: "Ciberseguridad y Hacking Ético con Kali Linux y Python",
  },
  {
    period: "2023 — 2024",
    institution: "Fundación Telefónica",
    title: "Programación en Java Estándar",
  },
  {
    period: "2022 — 2023",
    institution: "Universidad de Rafaela",
    title: "Desarrollo de Videojuegos con Unity",
  },
  {
    period: "2012 — 2019",
    institution: "Liverpool English Centre",
    title: "Inglés Intermedio-Avanzado (Certificado)",
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader number="02" title="Experiencia" />

        <div className="mt-12 space-y-8">
          {experience.map((exp) => (
            <div
              key={exp.company}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 md:p-8"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Briefcase size={18} className="text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.role}
                    </h3>
                  </div>
                  <p className="mt-1 flex items-center gap-2 text-sm text-primary">
                    {exp.company}
                    <ExternalLink size={12} />
                  </p>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground md:mt-1">
                  {exp.period}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16">
          <h3 className="mb-8 flex items-center gap-3 text-xl font-bold text-foreground">
            <span className="font-mono text-sm text-primary">02.1</span>
            Educación
          </h3>
          <div className="relative space-y-0 border-l-2 border-border pl-8">
            {education.map((edu) => (
              <div key={edu.title} className="relative pb-8 last:pb-0">
                <div className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                <span className="font-mono text-xs text-muted-foreground">
                  {edu.period}
                </span>
                <h4 className="mt-1 font-semibold text-foreground">
                  {edu.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
