import { ExternalLink, ClipboardList } from "lucide-react"

export function QuickLinks() {
  return (
    <section className="bg-secondary/30 border-b border-secondary/50 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <span className="text-sm font-medium text-foreground/80 hidden sm:inline">Accesos Rápidos:</span>

          <a
            href="#simulacion"
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors text-sm font-medium w-full sm:w-auto justify-center"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Simulación Interactiva</span>
          </a>

          <a
            href="#cuestionario"
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors text-sm font-medium w-full sm:w-auto justify-center"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Cuestionario Evaluativo</span>
          </a>
        </div>
      </div>
    </section>
  )
}
