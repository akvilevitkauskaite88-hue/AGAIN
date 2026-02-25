import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20">
              <Leaf className="w-4 h-4 text-primary" />
            </div>
            <span className="font-mono text-sm font-bold text-foreground">
              AI Avataras
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span>ChatGPT</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>ElevenLabs</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>HeyGen</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>Cursor</span>
          </div>

          <p className="text-sm text-muted-foreground">
            2025 Mokyklinis projektas
          </p>
        </div>
      </div>
    </footer>
  )
}
