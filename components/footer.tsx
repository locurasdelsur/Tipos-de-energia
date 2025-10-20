export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-lg mb-1">E.E.S.T. Nº 6 BANFIELD</h3>
            <p className="text-sm opacity-90">Lomas de Zamora</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm opacity-90">Profesora: Elisabet Martin</p>
            <p className="text-xs opacity-75 mt-1">Ciencias Naturales - Física</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-primary-foreground/20 text-center text-sm opacity-75">
          <p>Material educativo sobre Transformaciones de Energía</p>
        </div>
      </div>
    </footer>
  )
}
