"use client"

import { useState } from "react"
import { Loader2, MessageCircleQuestion } from "lucide-react"

export function AvatarQaSection() {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = question.trim()
    if (!trimmed) {
      setError("Pirmiausia irasykite klausima.")
      setAnswer(null)
      return
    }

    setIsLoading(true)
    setError(null)
    setAnswer(null)

    try {
      const response = await fetch("/api/avatar-qa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      })

      const data = (await response.json()) as {
        ok?: boolean
        answer?: string
        error?: string
      }

      if (!response.ok || !data.ok) {
        setError(data.error || "Nepavyko gauti atsakymo. Pabandykite dar karta.")
        return
      }

      setAnswer(data.answer ?? null)
    } catch (err) {
      console.error(err)
      setError("Ivyko tinklo klaida. Patikrinkite interneto rysi ir bandykite vel.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="klausimai" className="relative py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">
            Klausimai apie klimata
          </p>
          <h2 className="text-3xl sm:text-4xl font-mono font-bold text-foreground tracking-tight text-balance mb-4">
            Paklausk AI apie klimato kaita
          </h2>
          <p className="text-muted-foreground text-pretty leading-relaxed">
            Irasyk klausima apie klimato kaita, tvaruma ar ekologija. AI atsakys tik i
            su sia tema susijusius klausimus.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
              <MessageCircleQuestion className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Pvz.: Ka galiu padaryti namuose, kad sumazinciau savo klimato pedsaka?"
              className="w-full rounded-lg border border-border bg-background/80 px-10 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Gauti atsakyma
            </button>
          </div>
        </form>

        <div className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {answer && (
            <div className="rounded-lg border border-border bg-card px-4 py-4 text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {answer}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

