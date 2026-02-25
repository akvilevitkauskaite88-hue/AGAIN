"use client"

import { useEffect, useRef, useState } from "react"
import { ImageIcon, Mic, Video, Globe, Check } from "lucide-react"

const steps = [
  {
    icon: ImageIcon,
    number: "01",
    title: "Avataro nuotrauka",
    description:
      "Su ChatGPT arba Gemini sugeneruojama avataro nuotrauka pagal pasirinkta tema - saugesne planeta ir klimato kaita.",
    tool: "ChatGPT / Gemini",
    color: "text-primary",
    detail: "AI modelis sukuria fotorealistini avataro atvaizda pagal pateikta aprasyma.",
  },
  {
    icon: Mic,
    number: "02",
    title: "Audio irasymas",
    description:
      "Parasomas tekstas, kuri avataras kalbes. Per ElevenLabs siuos zodzius paverciame naturaiu, emocingu balsu.",
    tool: "ElevenLabs",
    color: "text-primary",
    detail: "Teksto pavertimas kalba (TTS) su naturaiu lietuvisko balso skambejimo imantacija.",
  },
  {
    icon: Video,
    number: "03",
    title: "Video su avataru",
    description:
      "Per HeyGen sukuriamas video irasas su kalbanciu avataru ir subtitrais, naudojant ElevenLabs audio.",
    tool: "HeyGen",
    color: "text-primary",
    detail: "Avataras atgyja - lupu judesiai sinchronizuojami su garsu, pridedami subtitrai.",
  },
  {
    icon: Globe,
    number: "04",
    title: "Svetaines publikavimas",
    description:
      "Sukuriama interaktyvi svetaine su visu turiniu ir paviesinama internete per GitHub Pages arba Vercel.",
    tool: "Cursor / Vercel",
    color: "text-primary",
    detail: "Visas kurimo procesas surenkamas i viena interaktyvia, animuota svetaine.",
  },
]

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(-1)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step"))
            setActiveStep((prev) => Math.max(prev, index))
          }
        })
      },
      { threshold: 0.4 }
    )

    const steps = section.querySelectorAll("[data-step]")
    steps.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="procesas" ref={sectionRef} className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-20">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">
            Kurimo procesas
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-foreground tracking-tight text-balance">
            Nuo idejos iki kalbancio avataro
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Keturi pagrindiniai zingsniai, kaip AI irankiais sukuriamas kalbantis
            avataras klimato kaitos tema.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-border lg:-translate-x-px" />

          <div className="flex flex-col gap-16">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index <= activeStep
              const isLeft = index % 2 === 0

              return (
                <div
                  key={step.number}
                  data-step={index}
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-8 transition-all duration-700 ${
                    isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                >
                  {/* Content - switches sides on desktop */}
                  <div
                    className={`flex-1 pl-20 lg:pl-0 ${
                      isLeft ? "lg:pr-20 lg:text-right" : "lg:pl-20 lg:order-2"
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
                        isActive
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border bg-secondary text-muted-foreground"
                      }`}
                    >
                      {step.tool}
                    </div>
                    <h3 className="text-xl font-mono font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">
                      {step.description}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground/70 italic">
                      {step.detail}
                    </p>
                  </div>

                  {/* Center node */}
                  <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                    <div
                      className={`flex items-center justify-center w-16 h-16 rounded-xl border-2 transition-all duration-500 ${
                        isActive
                          ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                          : "border-border bg-card"
                      }`}
                    >
                      {isActive ? (
                        <Check className="w-6 h-6 text-primary" />
                      ) : (
                        <Icon className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-xs font-mono ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Spacer for opposite side on desktop */}
                  <div
                    className={`hidden lg:block flex-1 ${
                      isLeft ? "lg:order-2" : ""
                    }`}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
