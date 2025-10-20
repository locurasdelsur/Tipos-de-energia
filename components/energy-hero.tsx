import Image from "next/image"

export function EnergyHero() {
  return (
    <section className="relative bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="E.E.S.T. Nº 6 Banfield"
                width={80}
                height={80}
                className="bg-white/95 rounded-lg p-2"
              />
              <div>
                <h2 className="text-sm font-medium opacity-90">E.E.S.T. Nº 6 BANFIELD</h2>
                <p className="text-xs opacity-75">Lomas de Zamora</p>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight">
              Transformaciones de Energía
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/90 text-pretty max-w-2xl">
              Descubre cómo la energía se transforma y manifiesta en diferentes formas: mecánica, eléctrica, térmica,
              lumínica y química.
            </p>

            <p className="text-sm opacity-80">Profesora: Elisabet Martin</p>

            <nav className="flex flex-wrap gap-3 pt-2">
              <a
                href="#tipos-energia"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg border border-white/30 transition-all duration-200 text-sm font-medium"
              >
                <span>📚</span>
                <span>Tipos de Energía</span>
              </a>
              <a
                href="#simulacion"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg border border-white/30 transition-all duration-200 text-sm font-medium"
              >
                <span>🔬</span>
                <span>Simulación Interactiva</span>
              </a>
              <a
                href="#cuestionario"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg border border-white/30 transition-all duration-200 text-sm font-medium"
              >
                <span>✏️</span>
                <span>Cuestionario Evaluativo</span>
              </a>
            </nav>
          </div>

          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-2xl">⚡</div>
                    <span className="text-sm font-medium">Eléctrica</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl">
                      🔥
                    </div>
                    <span className="text-sm font-medium">Térmica</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-2xl">💡</div>
                    <span className="text-sm font-medium">Lumínica</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl">
                      ⚙️
                    </div>
                    <span className="text-sm font-medium">Mecánica</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
