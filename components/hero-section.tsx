"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown, Sparkles } from "lucide-react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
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
    const children = hero.querySelectorAll("[data-animate]")
    children.forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="pradzia"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(74,222,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 flex flex-col lg:flex-row items-center gap-16">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <div
            data-animate
            className="opacity-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI kurimo procesas</span>
          </div>

          <h1
            data-animate
            className="opacity-0 animation-delay-200 text-4xl sm:text-5xl lg:text-7xl font-mono font-bold tracking-tight text-foreground leading-[1.1] text-balance"
          >
            Kalbantis AI
            <br />
            <span className="text-primary">Avataras</span>
          </h1>

          <p
            data-animate
            className="opacity-0 animation-delay-400 mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 text-pretty"
          >
            Interaktyvi svetaine, pristatanti ismokta AI avataro kurimo procesa:
            nuo nuotraukos generavimo iki kalbancio video su subtitrais.
          </p>

          <div
            data-animate
            className="opacity-0 animation-delay-600 mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#procesas"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Suzinoti daugiau
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#avataras"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg border border-border bg-secondary/50 text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
            >
              Ziureti avatara
            </a>
          </div>
        </div>

        {/* Avatar preview */}
        <div
          data-animate
          className="opacity-0 animation-delay-400 flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-2xl scale-110" />
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border border-border animate-pulse-glow">
              <Image
                src="/avataro nuotrauka.png"
                alt="AI sugeneruotas avataras - jauna moteris, atstovaujanti klimato kaitos tema"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-3 -right-3 px-4 py-2 rounded-lg bg-card border border-border text-xs text-muted-foreground animate-float">
              Sukurta su <span className="text-primary font-semibold">ChatGPT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Slinkite zemyn</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  )
}
