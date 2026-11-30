import { Code2, Server, Database, Wrench, Languages } from "lucide-react"

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader number="01" title="Sobre mi" />

        <div className="mt-12 grid gap-8 md:grid-cols-5">
          <div className="md:col-span-3 space-y-5">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Soy <span className="text-foreground font-medium">Jose Fausti</span>, Desarrollador Web Full Stack
              egresado de la <span className="text-foreground font-medium">Universidad Tecnológica Nacional (UTN)</span> de
              Mendoza, con la Tecnicatura Superior en Programación.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Cuento con experiencia profesional en{" "}
              <span className="text-foreground font-medium">RST Software</span>, donde trabajé con{" "}
              <span className="text-primary">React, Next.js, NextAuth, Prisma, PostgreSQL</span> y más. Me
              especializo en construir aplicaciones web robustas de punta a
              punta.
            </p>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Ademas del desarrollo web, me encuentro perfeccionandome en{" "}
              <span className="text-foreground font-medium">ciberseguridad</span>. Actualmente estudio
              Hacking Etico con Kali Linux y Python.
              Manejo ingles en nivel intermedio-avanzado certificado.
            </p>
          </div>

          <div className="space-y-4 md:col-span-2">
            <HighlightCard
              icon={<Code2 size={20} />}
              title="Frontend"
              description="HTML5, CSS3, JavaScript, React.js, Next.js, Tailwind CSS"
            />
            <HighlightCard
              icon={<Server size={20} />}
              title="Backend"
              description="Node.js, Express, Spring Boot"
            />
            <HighlightCard
              icon={<Languages size={20} />}
              title="Lenguajes"
              description="JavaScript / TypeScript, Java, Python, PHP, C#"
            />
            <HighlightCard
              icon={<Database size={20} />}
              title="Bases de Datos"
              description="MySQL, PostgreSQL, MongoDB"
            />
            <HighlightCard
              icon={<Wrench size={20} />}
              title="Herramientas"
              description="Git, Docker, Postman, Prisma, Mongoose, Figma"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm text-primary">{number}.</span>
      <h2 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      <div className="hidden h-px flex-1 bg-border md:block" />
    </div>
  )
}

function HighlightCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

export { SectionHeader }
