import { SectionHeader } from "./about"

const sections: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Spring Boot"],
  },
  {
    title: "Lenguajes",
    items: ["JavaScript / TypeScript", "Java", "Python", "PHP", "C#"],
  },
  {
    title: "ORM / ODM",
    items: ["Prisma", "Mongoose"],
  },
  {
    title: "Bases de Datos",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Herramientas & Testing",
    items: ["Git", "Docker", "Postman", "Figma", "VS Code"],
  },
]

const libraries = [
  "JWT",
  "Zod",
  "Yup",
  "Formik",
  "Axios",
  "React Router",
  "Redux Toolkit",
  "Zustand",
  "NextAuth",
  "SweetAlert",
  "MercadoPago",
  "Multer",
  "Nodemailer",
  "Cloudinary",
]

function SkillCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-5 font-mono text-sm font-semibold text-primary uppercase tracking-wider">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader number="04" title="Skills & Tecnologias" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <SkillCard key={section.title} title={section.title} items={section.items} />
          ))}
        </div>

        {/* Librerias */}
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 font-mono text-sm font-semibold text-primary uppercase tracking-wider">
            Librerias
          </h3>
          <div className="flex flex-wrap gap-2">
            {libraries.map((lib) => (
              <span
                key={lib}
                className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {lib}
              </span>
            ))}
          </div>
        </div>

        {/* En formacion */}
        <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-primary">En formacion:</span>{" "}
            Ciberseguridad y Hacking Etico con Kali Linux y Python (Udemy)
          </p>
        </div>
      </div>
    </section>
  )
}
