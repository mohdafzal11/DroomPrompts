import { TrendingUp, FileText, Settings } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const FEATURES = [
  {
    icon: TrendingUp,
    title: "Drive traffic, SEO, and engagement through AI",
    description:
      "When users click PromptPush buttons, they're sent to AI providers with pre-prompted content and links back to your site. This drives engagement, improves discoverability, and creates a feedback loop that benefits your SEO.",
  },
  {
    icon: FileText,
    title: "Summarize any content with one click",
    description:
      "Embed summarization buttons on any page, allowing visitors to instantly get AI-powered summaries of your content. Users can then ask follow-up questions, with AI citing your content as the source.",
  },
  {
    icon: Settings,
    title: "Customize PromptPush for any use case",
    description:
      "Customize every aspect of PromptPush — appearance, behavior, button text, prompts, and which AI services to support. Match your brand and optimize for your specific use case.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why Use PromptPush?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Your users are already chatting with AI about problems your product
            solves. PromptPush helps you control the narrative.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="border-0 bg-muted/50">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-background">
                  <feature.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
