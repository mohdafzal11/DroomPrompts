import { Check, Zap, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const icons = {
  Check,
  Zap,
  Sparkles,
}

const HERO_BADGES = [
  { label: "No credit card required", icon: "Check" as const },
  { label: "Instant setup", icon: "Zap" as const },
  { label: "Supports multiple AI providers", icon: "Sparkles" as const },
]

export function HeroSection() {
  return (
    <section id="hero" className="py-20 md:py-32">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Drive AI-Powered Engagement
          <br />
          From Any Page
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          PromptPush buttons open pre-prompted AI chats about your content
          designed for engagement, discoverability, and SEO.
        </p>

        <div className="mt-8">
          <a href="#setup">
            <Button size="lg" className="text-base">
              Add to Your Site
            </Button>
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {HERO_BADGES.map((badge) => {
            const Icon = icons[badge.icon]
            return (
              <Badge
                key={badge.label}
                variant="secondary"
                className="gap-1.5 px-3 py-1.5 text-sm font-normal"
              >
                <Icon className="h-3.5 w-3.5" />
                {badge.label}
              </Badge>
            )
          })}
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="aspect-video overflow-hidden rounded-xl border bg-muted/50">
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  Add buttons like this anywhere on your site
                </p>
                <div className="mt-4 flex items-center justify-center gap-2">
                  <div className="rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-sm">
                    Ask ChatGPT
                  </div>
                  <div className="rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-sm">
                    Ask Claude
                  </div>
                  <div className="rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-sm">
                    Ask Perplexity
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Powered by PromptPush
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
