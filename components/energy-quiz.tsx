"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "¿Qué establece el Principio de Conservación de la Energía?",
    options: [
      "La energía se crea constantemente en el universo",
      "La energía no se crea ni se destruye, solo se transforma",
      "La energía siempre se pierde en forma de calor",
      "La energía puede destruirse pero no crearse",
    ],
    correct: 1,
  },
  {
    id: 2,
    question: "¿Cuál es la fórmula de la energía cinética?",
    options: ["Ec = m × g × h", "Ec = m × v", "Ec = ½ × m × v²", "Ec = m × a"],
    correct: 2,
  },
  {
    id: 3,
    question: "¿Qué tipo de energía tiene un objeto en movimiento?",
    options: ["Energía potencial", "Energía cinética", "Energía química", "Energía térmica"],
    correct: 1,
  },
  {
    id: 4,
    question: "¿Qué tipo de energía se almacena en los alimentos?",
    options: ["Energía mecánica", "Energía eléctrica", "Energía química", "Energía lumínica"],
    correct: 2,
  },
  {
    id: 5,
    question: "¿Qué transformación de energía ocurre en una lámpara?",
    options: ["Química a mecánica", "Eléctrica a lumínica", "Térmica a química", "Mecánica a eléctrica"],
    correct: 1,
  },
  {
    id: 6,
    question: "¿Qué es la energía potencial gravitatoria?",
    options: [
      "La energía del movimiento",
      "La energía almacenada debido a la posición de un objeto",
      "La energía de los enlaces químicos",
      "La energía de la luz",
    ],
    correct: 1,
  },
  {
    id: 7,
    question: "¿Cuál es la principal fuente de energía en la Tierra?",
    options: ["El petróleo", "El carbón", "El Sol", "La energía nuclear"],
    correct: 2,
  },
  {
    id: 8,
    question: "¿Qué sucede con la energía mecánica en una montaña rusa?",
    options: [
      "Se pierde completamente",
      "Se transforma entre energía cinética y potencial",
      "Solo aumenta la energía cinética",
      "Solo aumenta la energía potencial",
    ],
    correct: 1,
  },
  {
    id: 9,
    question: "¿Qué tipo de energía produce una estufa encendida?",
    options: ["Energía mecánica", "Energía térmica", "Energía química", "Energía lumínica"],
    correct: 1,
  },
  {
    id: 10,
    question: "¿Qué transformación ocurre en una pila?",
    options: [
      "Energía mecánica a eléctrica",
      "Energía térmica a química",
      "Energía química a eléctrica",
      "Energía lumínica a térmica",
    ],
    correct: 2,
  },
]

export function EnergyQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnswerChange = (questionId: number, answerIndex: number) => {
    if (!submitted) {
      setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }))
    }
  }

  const handleSubmit = () => {
    let correctCount = 0
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        correctCount++
      }
    })
    setScore(correctCount)
    setSubmitted(true)
  }

  const handleReset = () => {
    setAnswers({})
    setSubmitted(false)
    setScore(0)
  }

  const allAnswered = questions.every((q) => answers[q.id] !== undefined)

  return (
    <section id="cuestionario" className="py-16 px-4 bg-background scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Cuestionario Evaluativo</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Pon a prueba tus conocimientos sobre las transformaciones de energía
          </p>
        </div>

        {submitted && (
          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="text-5xl font-bold text-primary">
                  {score} / {questions.length}
                </div>
                <p className="text-xl font-semibold text-foreground">
                  {score === questions.length && "¡Excelente! Respuestas perfectas 🎉"}
                  {score >= questions.length * 0.7 && score < questions.length && "¡Muy bien! Buen trabajo 👏"}
                  {score >= questions.length * 0.5 && score < questions.length * 0.7 && "Bien, pero puedes mejorar 📚"}
                  {score < questions.length * 0.5 && "Sigue estudiando, ¡tú puedes! 💪"}
                </p>
                <Button onClick={handleReset} variant="outline" className="gap-2 bg-transparent">
                  <RotateCcw className="w-4 h-4" />
                  Reintentar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-6">
          {questions.map((question, qIndex) => (
            <Card key={question.id} className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {qIndex + 1}
                  </span>
                  <span className="flex-1">{question.question}</span>
                  {submitted && (
                    <span className="flex-shrink-0">
                      {answers[question.id] === question.correct ? (
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[question.id]?.toString()}
                  onValueChange={(value) => handleAnswerChange(question.id, Number.parseInt(value))}
                  disabled={submitted}
                >
                  <div className="space-y-3">
                    {question.options.map((option, optIndex) => {
                      const isSelected = answers[question.id] === optIndex
                      const isCorrect = question.correct === optIndex
                      const showCorrect = submitted && isCorrect
                      const showIncorrect = submitted && isSelected && !isCorrect

                      return (
                        <div
                          key={optIndex}
                          className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                            showCorrect
                              ? "bg-green-50 border-green-500"
                              : showIncorrect
                                ? "bg-red-50 border-red-500"
                                : isSelected
                                  ? "bg-primary/5 border-primary"
                                  : "border-border hover:bg-muted/50"
                          }`}
                        >
                          <RadioGroupItem value={optIndex.toString()} id={`q${question.id}-${optIndex}`} />
                          <Label
                            htmlFor={`q${question.id}-${optIndex}`}
                            className="flex-1 cursor-pointer text-foreground/90"
                          >
                            {option}
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>

        {!submitted && (
          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={!allAnswered}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            >
              Enviar Respuestas
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
