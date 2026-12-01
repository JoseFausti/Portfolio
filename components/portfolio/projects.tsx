import { SectionHeader } from "./about"
import { Github } from "lucide-react"

const projects = [
  {
    title: "Adidas E-Commerce",
    description:
      "Simulacion de la tienda virtual de Adidas. Aplicacion fullstack con catalogo de productos, carrito de compras, autenticacion y panel de administracion.",
    tech: ["React", "Redux", "Java", "Spring Boot", "Spring Security", "MySQL"],
    github: "https://github.com/JoseFausti/UTN/tree/main/Examen-Final-Programacion",
    featured: true,
  },
  {
    title: "Unbound Clothes Store",
    description:
      "E-commerce completo para tienda de ropa con sistema de pagos, gestion de inventario y panel de usuario.",
    tech: ["React", "Redux", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    github: "https://github.com/JoseFausti/UTN/tree/main/Proyecto-Final",
    featured: true,
  },
  {
    title: "Wallpaper Provider",
    description:
      "Un wallpaper provider moderno tipo Unsplash, optimizado para dispositivos móviles, escritorio y tablets. Enfocado en UI/UX, performance visual y consumo eficiente de imágenes desde CDN.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Embla-Carousel", "Supabase"],
    github: "https://github.com/JoseFausti/wallpaper-provider-p01",
    featured: true,
  },
  {
    title: "Sistema de Ventas",
    description:
      "Sistema de gestion de ventas que permite rastrear ventas, manejar inventario y generar informes con autenticacion de usuarios. Proyecto local.",
    tech: ["C#", ".NET", "SQL Server"],
    github: null,
    featured: true,
  },
  {
    title: "Heroes App",
    description:
      "Aplicación web de gestión de héroes con CRUD completo, búsqueda y filtrado.",
    tech: ["React", "Redux", "Node.js"],
    github: "https://github.com/JoseFausti/UTN/tree/main/Programacion_3/heroesApp/heroesApp",
    featured: false,
  },
  {
    title: "To Do List",
    description:
      "App de gestión de tareas con funcionalidades de creación, edición, eliminación y marcado de tareas.",
    tech: ["React", "TypeScript", "Zustand"],
    github: "https://github.com/JoseFausti/UTN/tree/main/TodoList_DevHype-C4",
    featured: false,
  },
]

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const other = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader number="03" title="Proyectos" />

        {/* Featured projects */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* Other projects */}
        {other.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-6 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Otros Proyectos
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {other.map((project) => (
                <ProjectCardSmall key={project.title} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

type Project = (typeof projects)[number]

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
        </div>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label={`Ver ${project.title} en GitHub`}
          >
            <Github size={18} />
          </a>
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function ProjectCardSmall({ project }: { project: Project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40"
    >
      <div className="flex-1">
        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h4>
        <p className="mt-1 text-xs text-muted-foreground">
          {project.tech.join(" · ")}
        </p>
      </div>
      <Github size={16} className="shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
    </a>
  )
}
