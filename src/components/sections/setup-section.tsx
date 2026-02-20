"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const CODE_EXAMPLES = [
  {
    label: "Light Mode",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Add a PromptPush button -->
<div class="promptpush"
  data-theme="light"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Dark Mode",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Add a PromptPush button (dark) -->
<div class="promptpush"
  data-theme="dark"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Text",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Custom button text -->
<div class="promptpush"
  data-theme="light"
  data-text="Ask AI about this article"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Prompt",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Custom prompt -->
<div class="promptpush"
  data-theme="light"
  data-prompt="Summarize this page and suggest 3 related topics"
  data-url="https://yoursite.com/page">
</div>`,
  },
  {
    label: "Custom Services",
    code: `<!-- Add the PromptPush script -->
<script src="https://cdn.promptpush.ai/promptpush.js"></script>

<!-- Choose specific AI services -->
<div class="promptpush"
  data-theme="light"
  data-services="chatgpt,claude,perplexity"
  data-url="https://yoursite.com/page">
</div>`,
  },
]

export function SetupSection() {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CODE_EXAMPLES[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="setup" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Add PromptPush with Two Lines of Code
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            PromptPush is a customizable JavaScript/HTML snippet that you can
            embed on any page.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="mb-4 flex flex-wrap gap-2">
            {CODE_EXAMPLES.map((example, index) => (
              <button
                key={example.label}
                onClick={() => {
                  setActiveTab(index)
                  setCopied(false)
                }}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  activeTab === index
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {example.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <pre className="overflow-x-auto rounded-lg border bg-muted/50 p-6">
              <code className="text-sm leading-relaxed">
                {CODE_EXAMPLES[activeTab].code}
              </code>
            </pre>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-3"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span className="sr-only">Copy code</span>
            </Button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Enter your email to get notified about new features and updates.
            </p>
            <div className="mx-auto mt-4 flex max-w-sm gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-md border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
