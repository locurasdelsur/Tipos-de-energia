import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

export function EnergySimulation() {
  return (
    <section id="simulacion" className="py-16 px-4 bg-muted/30 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <Card className="border-primary/20 shadow-lg">
          <CardHeader className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl mx-auto mb-4">
              🔬
            </div>
            <CardTitle className="text-3xl">Simulación Interactiva</CardTitle>
            <CardDescription className="text-base mt-2">
              Explora las transformaciones de energía con PhET Colorado
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-foreground/90 leading-relaxed text-center">
              Utiliza esta simulación interactiva para observar cómo la energía se transforma entre diferentes formas.
              Podrás experimentar con sistemas térmicos, ver cómo se transfiere el calor y comprender mejor los
              conceptos de energía.
            </p>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 space-y-4">
              <h4 className="font-semibold text-foreground text-lg">¿Qué podrás hacer en la simulación?</h4>
              <ul className="space-y-2 text-foreground/90">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Observar cómo se transfiere la energía térmica entre objetos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Experimentar con diferentes materiales y sus propiedades térmicas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Visualizar las transformaciones de energía en tiempo real</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Comprender los conceptos de energía cinética y potencial</span>
                </li>
              </ul>
            </div>

            <div className="flex justify-center pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-lg px-8 py-6"
                asChild
              >
                <a
                  href="https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=es"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir Simulación
                  <ExternalLink className="w-5 h-5" />
                </a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center italic">
              La simulación se abrirá en una nueva pestaña
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
