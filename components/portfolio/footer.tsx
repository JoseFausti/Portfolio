export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3">
        <a
          href="#"
          className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          {"<JF />"}
        </a>
        <p className="text-center text-xs text-muted-foreground">
          {"Diseñado y desarrollado por Jose Fausti — "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
