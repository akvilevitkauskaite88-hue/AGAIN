"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ImageIcon, Mic, Video, Play, Pause } from "lucide-react"

const tabs = [
  {
    id: "photo",
    label: "Nuotrauka",
    icon: ImageIcon,
    description: "AI sugeneruota avataro nuotrauka, sukurta su ChatGPT / Gemini.",
  },
  {
    id: "audio",
    label: "Audio",
    icon: Mic,
    description: "ElevenLabs igarsinta kalba apie klimato kaita.",
  },
  {
    id: "video",
    label: "Video",
    icon: Video,
    description: "HeyGen sukurtas video su kalbanciu avataru ir subtitrais.",
  },
]

export function AvatarShowcase() {
  const [activeTab, setActiveTab] = useState("photo")
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleAudioToggle = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      void audio.play()
    }

    setIsPlaying(!isPlaying)
  }

  return (
    <section id="avataras" className="relative py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--primary)_0%,transparent_70%)] opacity-[0.03]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-primary uppercase tracking-widest mb-3">
            Rezultatas
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-foreground tracking-tight text-balance">
            AI Avataras veikime
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Perziurekite kiekviena kurimo etapo rezultata - nuo nuotraukos iki
            galutinio video su subtitrais.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-1 p-1.5 rounded-xl bg-secondary/50 border border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content area */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            {/* Photo tab */}
            {activeTab === "photo" && (
              <div className="flex flex-col md:flex-row">
                <div className="relative w-full md:w-1/2 aspect-square">
                  <Image
                    src="/avataro nuotrauka.png"
                    alt="AI sugeneruotas avataras klimato kaitos tematika"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 p-8 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-4 w-fit">
                    <ImageIcon className="w-3 h-3" />
                    ChatGPT / Gemini
                  </div>
                  <h3 className="text-xl font-mono font-bold text-foreground mb-3">
                    Avataro nuotrauka
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">
                    Si nuotrauka buvo sugeneruota naudojant AI vaizdu generavimo
                    modeli. Avataras atspindi jauna aplinkosaugos aktyviste, kuri
                    kalbes apie klimato kaitos problemas ir sprendimus.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["AI generuota", "Fotorealistine", "Klimato tema"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md bg-secondary text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Audio tab */}
            {activeTab === "audio" && (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-8">
                  <button
                    onClick={handleAudioToggle}
                    className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
                    aria-label={isPlaying ? "Sustabdyti" : "Groti"}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-1" />
                    )}
                  </button>
                </div>

                {/* Waveform visualization */}
                <div className="flex items-end gap-1 h-16 mb-8">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const height = 20 + Math.sin(i * 0.5) * 30 + Math.random() * 20
                    return (
                      <div
                        key={i}
                        className={`w-1.5 rounded-full transition-all duration-300 ${
                          isPlaying ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                        style={{
                          height: `${height}%`,
                          animationDelay: `${i * 50}ms`,
                        }}
                      />
                    )
                  })}
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-4">
                  <Mic className="w-3 h-3" />
                  ElevenLabs
                </div>
                <h3 className="text-xl font-mono font-bold text-foreground mb-3">
                  Audio irasas
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-lg text-pretty">
                  Tekstas buvo igarsinta naudojant ElevenLabs teksto pavertimo
                  kalba (TTS) technologija. Balsas skamba naturaliai ir
                  emocingai, puikiai perduodant pranesima apie klimato kaita.
                </p>

                <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border max-w-lg">
                  <p className="text-sm text-muted-foreground italic leading-relaxed">
                    {'"'}Klimato kaita yra viena didziausiu musu laikmecio
                    problemu. Kiekvienas is musu gali prisideti prie pokycio -
                    mazindami anglies dvideginimo ismetimus, taupydami energija
                    ir rinkdamiesi tvaresni gyvenimo buda.{'"'}
                  </p>
                </div>

                <audio
                  ref={audioRef}
                  src="/audio.mp3"
                  controls
                  className="mt-6 w-full max-w-lg"
                  onEnded={() => setIsPlaying(false)}
                />
              </div>
            )}

            {/* Video tab */}
            {activeTab === "video" && (
              <div className="p-8 flex flex-col items-center text-center">
                <div className="relative w-full max-w-2xl aspect-video rounded-xl bg-secondary/50 border border-border overflow-hidden mb-8 flex items-center justify-center">
                  <video
                    src="/Video.mp4"
                    poster="/avataro nuotrauka.png"
                    controls
                    className="w-full h-full object-cover bg-black"
                  >
                    Jusu narsykle nepalaiko video elemento.
                  </video>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono mb-4">
                  <Video className="w-3 h-3" />
                  HeyGen
                </div>
                <h3 className="text-xl font-mono font-bold text-foreground mb-3">
                  Kalbantis avataras
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-lg text-pretty">
                  Galutinis rezultatas - video su kalbanciu avataru ir
                  subtitrais. HeyGen sinchronizuoja lupu judesius su ElevenLabs
                  audio, sukurdamas realistiska kalbejimo efekta.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
