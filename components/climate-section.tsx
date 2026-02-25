"use client"

import { Thermometer, Droplets, Wind, TreePine } from "lucide-react"

const facts = [
  {
    icon: Thermometer,
    stat: "+1.1\u00B0C",
    label: "Vidutines temperaturos padidejimas nuo pramoniu revoliucijos",
  },
  {
    icon: Droplets,
    stat: "3.6 mm",
    label: "Kasmetinis juru lygio kilimas per paskutini desimtmeti",
  },
  {
    icon: Wind,
    stat: "421 ppm",
    label: "CO\u2082 koncentracija atmosferoje 2024 metais",
  },
  {
    icon: TreePine,
    stat: "10 mln ha",
    label: "Misku plotas, prarandamas kasmet del iskirtimo",
  },
]

export function ClimateSection() {
  return (
    <section id="klimatas" className="relative py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,var(--primary)_0%,transparent_70%)] opacity-[0.02]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">
            Tema
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-foreground tracking-tight text-balance">
            Klimato kaita skaiciais
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Musu avataras kalba apie viena svarbiausiu siuolaikinio pasaulio temu -
            klimato kaita ir tvaru vystymasi.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {facts.map((fact) => {
            const Icon = fact.icon
            return (
              <div
                key={fact.stat}
                className="rounded-2xl border border-border bg-card p-6 text-center hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-mono font-bold text-foreground mb-2">
                  {fact.stat}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {fact.label}
                </p>
              </div>
            )
          })}
        </div>

        {/* Message from the avatar */}
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <p className="text-sm font-mono text-primary uppercase tracking-wider">
                Avataro pranesimas
              </p>
            </div>
            <blockquote className="text-lg lg:text-xl text-foreground leading-relaxed text-pretty">
              {'"'}Klimato kaita yra viena didziausiu musu laikmecio problemu.
              Taciau tai nera beviltiska situacija. Kiekvienas is musu gali
              prisideti prie pokycio - mazindami anglies dvideginimo ismetimus,
              taupydami energija, rinkdamiesi tvaresni gyvenimo buda ir
              palaikydami aplinkosaugos iniciatyvas. Kartu mes galime sukurti
              saugesne planeta ateinancioms kartoms.{'"'}
            </blockquote>
            <p className="mt-6 text-sm text-muted-foreground">
              -- AI Avataras, klimato kaitos atstovas
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
