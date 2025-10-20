import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function EnergyTypes() {
  return (
    <section id="tipos-energia" className="py-16 px-4 bg-background scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Tipos de Energía</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            La energía se manifiesta en la naturaleza de diversas formas. Cada tipo tiene características únicas y puede
            transformarse en otros tipos.
          </p>
        </div>

        <Tabs defaultValue="mecanica" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2 h-auto bg-muted/50 p-2">
            <TabsTrigger
              value="mecanica"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Mecánica
            </TabsTrigger>
            <TabsTrigger
              value="electrica"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Eléctrica
            </TabsTrigger>
            <TabsTrigger
              value="termica"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Térmica
            </TabsTrigger>
            <TabsTrigger
              value="luminica"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Lumínica
            </TabsTrigger>
            <TabsTrigger
              value="quimica"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Química
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mecanica" className="mt-6">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    ⚙️
                  </div>
                  <CardTitle className="text-2xl">Energía Mecánica</CardTitle>
                </div>
                <CardDescription className="text-base">
                  La suma de la energía cinética y la energía potencial
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed">
                    La <strong>energía mecánica</strong> es la suma de la energía cinética (energía de movimiento) y la
                    energía potencial (energía de posición). Se expresa mediante la ecuación:
                  </p>
                  <div className="bg-muted p-4 rounded-lg my-4 text-center">
                    <p className="font-mono text-lg font-semibold">
                      E<sub>M</sub> = E<sub>c</sub> + E<sub>p</sub>
                    </p>
                  </div>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">
                    Energía Cinética (E<sub>c</sub>)
                  </h4>
                  <p className="text-foreground/90 leading-relaxed">
                    Es la energía asociada al movimiento de un objeto. Cuando vemos un perro corriendo, el viento
                    moviendo las hojas o el agua cayendo en una cascada, todos poseen energía cinética.
                  </p>
                  <div className="bg-muted p-4 rounded-lg my-4 text-center">
                    <p className="font-mono text-lg font-semibold">
                      E<sub>c</sub> = ½ × m × v²
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      donde m es la masa (kg) y v es la velocidad (m/s)
                    </p>
                  </div>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">
                    Energía Potencial (E<sub>p</sub>)
                  </h4>
                  <p className="text-foreground/90 leading-relaxed">
                    Es la energía que los cuerpos tienen almacenada debido a su posición. La energía potencial
                    gravitatoria depende de la altura del objeto:
                  </p>
                  <div className="bg-muted p-4 rounded-lg my-4 text-center">
                    <p className="font-mono text-lg font-semibold">
                      E<sub>p</sub> = m × g × h
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      donde m es la masa (kg), g es la gravedad (9.8 m/s²) y h es la altura (m)
                    </p>
                  </div>

                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg mt-6">
                    <p className="font-semibold text-accent-foreground mb-2">💡 Ejemplo:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Una montaña rusa en la cima tiene máxima energía potencial. Al descender, esta se convierte en
                      energía cinética. La energía mecánica total se conserva (sin considerar la fricción).
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="electrica" className="mt-6">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    ⚡
                  </div>
                  <CardTitle className="text-2xl">Energía Eléctrica</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Energía producida por el movimiento de cargas eléctricas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed">
                    La <strong>energía eléctrica</strong> es la forma de energía que resulta del movimiento de
                    electrones a través de un conductor. Es una de las formas de energía más utilizadas en la vida
                    cotidiana.
                  </p>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Características</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>Se genera en centrales eléctricas (hidroeléctricas, térmicas, nucleares, eólicas)</li>
                    <li>Se transporta fácilmente a través de cables conductores</li>
                    <li>Puede transformarse en otras formas de energía (lumínica, térmica, mecánica)</li>
                    <li>Se mide en kilovatios-hora (kWh) o joules (J)</li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Transformaciones</h4>
                  <p className="text-foreground/90 leading-relaxed">La energía eléctrica puede transformarse en:</p>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>Energía lumínica:</strong> en lámparas y bombillas
                    </li>
                    <li>
                      <strong>Energía térmica:</strong> en estufas, hornos y calefactores
                    </li>
                    <li>
                      <strong>Energía mecánica:</strong> en motores eléctricos
                    </li>
                    <li>
                      <strong>Energía química:</strong> al cargar baterías
                    </li>
                  </ul>

                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg mt-6">
                    <p className="font-semibold text-accent-foreground mb-2">💡 Ejemplo:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Una pila o batería transforma energía química en energía eléctrica. Cuando conectamos una
                      lamparita a la pila, la energía eléctrica se transforma en energía lumínica y térmica.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="termica" className="mt-6">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    🔥
                  </div>
                  <CardTitle className="text-2xl">Energía Térmica</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Energía relacionada con la temperatura y el calor
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed">
                    La <strong>energía térmica</strong> es la energía interna de un sistema relacionada con el
                    movimiento aleatorio de sus moléculas y átomos. A mayor temperatura, mayor es la energía térmica.
                  </p>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Características</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>Se relaciona directamente con la temperatura del cuerpo</li>
                    <li>Se transfiere de cuerpos calientes a cuerpos fríos</li>
                    <li>Puede propagarse por conducción, convección o radiación</li>
                    <li>Se mide en calorías (cal) o joules (J)</li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Fuentes de Energía Térmica</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>El Sol:</strong> principal fuente de energía térmica en la Tierra
                    </li>
                    <li>
                      <strong>Combustión:</strong> quema de madera, gas, petróleo o carbón
                    </li>
                    <li>
                      <strong>Fricción:</strong> rozamiento entre superficies
                    </li>
                    <li>
                      <strong>Reacciones químicas:</strong> como las que ocurren en nuestro cuerpo
                    </li>
                    <li>
                      <strong>Energía geotérmica:</strong> calor del interior de la Tierra
                    </li>
                  </ul>

                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg mt-6">
                    <p className="font-semibold text-accent-foreground mb-2">💡 Ejemplo:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Cuando encendemos una estufa de gas, la energía química del gas se transforma en energía térmica
                      mediante la combustión. Esta energía térmica aumenta la temperatura del aire de la habitación.
                    </p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg mt-6">
                    <p className="font-semibold text-foreground mb-2">📊 Dato importante:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      1 kilocaloría (kcal) = 4186 joules (J). Esta es la cantidad de energía necesaria para elevar la
                      temperatura de 1 kg de agua en 1°C.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="luminica" className="mt-6">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    💡
                  </div>
                  <CardTitle className="text-2xl">Energía Lumínica</CardTitle>
                </div>
                <CardDescription className="text-base">Energía transportada por la luz</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed">
                    La <strong>energía lumínica</strong> es la energía transportada por las ondas electromagnéticas de
                    la luz. Es fundamental para la vida en la Tierra y para muchos procesos tecnológicos.
                  </p>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Características</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>Se propaga en forma de ondas electromagnéticas</li>
                    <li>Viaja a la velocidad de la luz (300,000 km/s en el vacío)</li>
                    <li>No necesita un medio material para propagarse</li>
                    <li>Puede ser absorbida, reflejada o refractada por diferentes materiales</li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Fuentes de Energía Lumínica</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>Naturales:</strong> El Sol, las estrellas, el fuego, los relámpagos
                    </li>
                    <li>
                      <strong>Artificiales:</strong> Lámparas incandescentes, LED, tubos fluorescentes, láseres
                    </li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Aplicaciones</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>Fotosíntesis:</strong> Las plantas convierten energía lumínica en química
                    </li>
                    <li>
                      <strong>Paneles solares:</strong> Transforman luz en energía eléctrica
                    </li>
                    <li>
                      <strong>Visión:</strong> Permite a los seres vivos ver su entorno
                    </li>
                    <li>
                      <strong>Comunicaciones:</strong> Fibra óptica para transmitir información
                    </li>
                  </ul>

                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg mt-6">
                    <p className="font-semibold text-accent-foreground mb-2">💡 Ejemplo:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Una lámpara LED transforma energía eléctrica en energía lumínica de manera muy eficiente. A
                      diferencia de las lámparas incandescentes, los LED producen muy poca energía térmica como
                      "desperdicio".
                    </p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg mt-6">
                    <p className="font-semibold text-foreground mb-2">🌞 El Sol:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      El Sol es la principal fuente de energía lumínica para la Tierra. Emite energía mediante
                      reacciones nucleares de fusión en su núcleo, donde átomos de hidrógeno se fusionan para formar
                      helio.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quimica" className="mt-6">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
                    🧪
                  </div>
                  <CardTitle className="text-2xl">Energía Química</CardTitle>
                </div>
                <CardDescription className="text-base">Energía almacenada en los enlaces químicos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground/90 leading-relaxed">
                    La <strong>energía química</strong> es la energía almacenada en los enlaces entre átomos y
                    moléculas. Se libera o absorbe durante las reacciones químicas cuando se rompen o forman nuevos
                    enlaces.
                  </p>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Características</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>Se almacena en los enlaces químicos de las sustancias</li>
                    <li>Se libera durante reacciones químicas exotérmicas (combustión, respiración)</li>
                    <li>Se absorbe durante reacciones endotérmicas (fotosíntesis)</li>
                    <li>Es una forma muy eficiente de almacenar energía</li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Fuentes de Energía Química</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>Alimentos:</strong> Carbohidratos, proteínas y grasas
                    </li>
                    <li>
                      <strong>Combustibles fósiles:</strong> Petróleo, gas natural, carbón
                    </li>
                    <li>
                      <strong>Baterías y pilas:</strong> Almacenan energía química
                    </li>
                    <li>
                      <strong>Biomasa:</strong> Madera, biogás, biodiésel
                    </li>
                  </ul>

                  <h4 className="font-semibold text-foreground mt-6 mb-3">Transformaciones</h4>
                  <p className="text-foreground/90 leading-relaxed">La energía química puede transformarse en:</p>
                  <ul className="space-y-2 text-foreground/90">
                    <li>
                      <strong>Energía térmica:</strong> Durante la combustión de combustibles
                    </li>
                    <li>
                      <strong>Energía mecánica:</strong> En los músculos de los seres vivos
                    </li>
                    <li>
                      <strong>Energía eléctrica:</strong> En pilas y baterías
                    </li>
                    <li>
                      <strong>Energía lumínica:</strong> En luciérnagas y otros organismos bioluminiscentes
                    </li>
                  </ul>

                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg mt-6">
                    <p className="font-semibold text-accent-foreground mb-2">💡 Ejemplo:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Cuando comemos, nuestro cuerpo transforma la energía química de los alimentos en energía que
                      utilizamos para movernos, pensar y mantener nuestras funciones vitales. Este proceso se llama
                      metabolismo.
                    </p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg mt-6">
                    <p className="font-semibold text-foreground mb-2">🔋 Las pilas:</p>
                    <p className="text-foreground/90 leading-relaxed">
                      Una pila almacena energía química en sus componentes. Cuando se conecta a un circuito, las
                      reacciones químicas internas liberan electrones que fluyen como corriente eléctrica, transformando
                      energía química en eléctrica.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-xl">Principio de Conservación de la Energía</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 leading-relaxed mb-4">
              Una de las leyes más importantes de la Física establece que:
            </p>
            <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg">
              <p className="font-semibold text-lg text-foreground">
                "La energía no se crea ni se destruye, solo se transforma de una forma a otra, aunque la cantidad total
                permanece constante."
              </p>
            </div>
            <p className="text-foreground/90 leading-relaxed mt-4">
              Esto significa que en cualquier transformación energética, la energía total inicial es igual a la energía
              total final. Sin embargo, en cada transformación, parte de la energía se degrada a formas menos útiles
              (generalmente energía térmica).
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
