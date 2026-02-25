"use client"

import { useEffect, useRef } from "react"
import { Brain, AudioWaveform, Clapperboard, Code2, ExternalLink } from "lucide-react"

const tools = [
  {
    icon: Brain,
    name: "ChatGPT / Gemini",
    category: "Vaizdu generavimas",
    description:
      "Didelis kalbos modelis (LLM), galintis generuoti fotorealistines nuotraukas pagal tekstini aprasyma.",
    features: ["Teksto i vaizda generavimas", "Nuotraukos redagavimas", "Stiliaus pritaikymas"],
    link: "https://chat.openai.com",
  },
  {
    icon: AudioWaveform,
    name: "ElevenLabs",
    category: "Teksto pavertimas kalba",
    description:
      "Pirmaujancios AI balso technologijos platforma, leidzianti kurti naturaliai skambanti audio is teksto.",
    features: ["Naturaius balsai", "Daugiakalbis palaikymas", "Emociju kontrole"],
    link: "https://elevenlabs.io",
  },
  {
    icon: Clapperboard,
    name: "HeyGen",
    category: "Video generavimas",
    description:
      "AI video platformas, kuri sinchronizuoja avataro lupu judesius su garsiniu irasu, sukurdama kalbanti avatara.",
    features: ["Lupu sinchronizacija", "Subtitru pridejimas", "Avataru biblioteka"],
    link: "https://heygen.com",
  },
  {
    icon: Code2,
    name: "Cursor / v0",
    category: "Svetaines kurimas",
    description:
      "AI palaikomas kodo redaktorius ir svetaines kurejas, palengvinantis interaktyviu svetainiu programavima.",
    features: ["AI kodo generavimas", "Greitas prototipavimas", "Automatinis deploymentas"],
    link: "https://cursor.sh",
  },
]

export function ToolsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )
    const cards = section.querySelectorAll("[data-card]")
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="irankiai" ref={sectionRef} className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">
            Technologijos
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-foreground tracking-tight text-balance">
            Naudoti AI irankiai
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Kiekvienas irankis atlieka svarbu vaidmeni avataro kurimo procese.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon
            return (
              <div
                key={tool.name}
                data-card
                className={`opacity-0 group relative rounded-2xl border border-border bg-card p-8 hover:border-primary/30 transition-all duration-300 ${
                  index === 0
                    ? ""
                    : index === 1
                    ? "animation-delay-200"
                    : index === 2
                    ? "animation-delay-400"
                    : "animation-delay-600"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-foreground">{tool.name}</h3>
                      <p className="text-xs text-muted-foreground">{tool.category}</p>
                    </div>
                  </div>
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                    aria-label={`Atidaryti ${tool.name}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
                  {tool.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {tool.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-md bg-secondary text-xs text-muted-foreground border border-border"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
