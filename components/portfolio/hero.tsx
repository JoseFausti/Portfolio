import { Github, Linkedin, Mail, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20">
      {/* Subtle glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-4 font-mono text-sm tracking-widest text-primary uppercase">
          Full Stack Developer
        </p>

        <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
          Jose Fausti
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Desarrollador Web Full Stack egresado de la UTN. Apasionado por
          construir experiencias digitales accesibles, performantes y con
          atención al detalle.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="https://github.com/JoseFausti"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-2.5 text-sm text-foreground transition-all hover:border-primary hover:text-primary"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jose-fausti-a7798a2a0/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-2.5 text-sm text-foreground transition-all hover:border-primary hover:text-primary"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
          <a
            href="mailto:joseemilianofausti@gmail.com"
            className="group flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          >
            <Mail size={16} />
            Contacto
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground hover:text-primary"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
